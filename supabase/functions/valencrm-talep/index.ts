// ValenCRM web sitesi: demo ve iletişim formu talepleri.
// Talebi valencrm.talepler tablosuna yazar ve Brevo ile bildirim e-postası gönderir.
// Herkese açık bir form olduğu için JWT istenmez; korumalar fonksiyonun içinde:
//  - izinli kaynak (Origin) listesi, alan doğrulama ve uzunluk sınırları
//  - bot tuzağı (web alanı) ve çok hızlı doldurma kontrolü (sure < 2,5 sn)
//  - spam sınırı: aynı IP 10 dakikada 3, aynı e-posta 1 saatte 3, toplam 1 saatte 60 talep
// Tabloya API üzerinden erişim yoktur; fonksiyon SUPABASE_DB_URL ile doğrudan bağlanır.
// Ortam değişkenleri: BREVO_API_KEY (var), VALENCRM_BILDIRIM (varsayılan sggunaydinn@gmail.com),
//   VALENCRM_ORIGINS (virgüllü, varsayılan aşağıda).
import postgres from 'npm:postgres@3.4.5';

const env = (k: string) => Deno.env.get(k) ?? '';
const ORIGINS = (env('VALENCRM_ORIGINS') ||
  'https://valencrm.com,https://www.valencrm.com').split(',').map((s) => s.trim());
const TO = env('VALENCRM_BILDIRIM') || 'sggunaydinn@gmail.com';
const SENDER = 'info@valencrm.com'; // Brevo'da doğrulanmış gönderen (valencrm.com alan adı DKIM/DMARC ile, 20.12.2026)

const sql = postgres(env('SUPABASE_DB_URL'), { max: 1, prepare: false, idle_timeout: 20 });

const headers = (origin: string) => ({
  'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  Vary: 'Origin',
  'Content-Type': 'application/json',
});
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Tek satırlık alanlar: kontrol karakterleri ve satır sonları atılır (e-posta başlığı enjeksiyonuna karşı).
const str = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '';
// Çok satırlı mesaj: satır sonları kalır, diğer kontrol karakterleri atılır.
const text = (v: unknown, max: number) =>
  typeof v === 'string' ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]+/g, ' ').trim().slice(0, max) : '';
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

async function sha256(s: string) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') ?? '';
  const h = headers(origin);
  const out = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: h });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: h });
  if (req.method !== 'POST') return out(405, { hata: 'Yalnızca POST' });
  if (origin && !ORIGINS.includes(origin)) return out(403, { hata: 'İzin verilmeyen kaynak' });

  let b: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > 12000) return out(413, { hata: 'Çok büyük' });
    b = JSON.parse(raw);
  } catch {
    return out(400, { hata: 'Geçersiz istek' });
  }

  // Bot tuzağı veya insanüstü hız: kaydetmeden "tamam" de.
  const sure = Number(b.sure);
  if (str(b.web, 200) || (Number.isFinite(sure) && sure < 2500)) return out(200, { tamam: true });

  const form = b.form === 'demo' ? 'demo' : b.form === 'iletisim' ? 'iletisim' : '';
  const r = {
    form,
    ad: str(b.ad, 80),
    eposta: str(b.eposta, 120).toLowerCase(),
    telefon: str(b.telefon, 20).replace(/[^0-9 +()-]/g, '') || null,
    sirket: str(b.sirket, 120) || null,
    sektor: str(b.sektor, 60) || null,
    ekip: str(b.ekip, 40) || null,
    zaman: str(b.zaman, 60) || null,
    konu: str(b.konu, 60) || null,
    mesaj: text(b.mesaj ?? b.not, 3000) || null,
    aydinlatma_okundu: b.aydinlatma === 'okudum',
    aydinlatma_surumu: str(b.aydinlatma_surumu, 20) || 'bilinmiyor',
    ticari_ileti_onay: b.ticari_ileti === 'evet',
  };
  if (!r.form || !r.ad || !EMAIL.test(r.eposta)) return out(400, { hata: 'Eksik veya hatalı alan' });
  if (!r.aydinlatma_okundu) return out(400, { hata: 'Aydınlatma metni onayı gerekli' });
  if (r.form === 'demo' && !r.sirket) return out(400, { hata: 'Şirket adı gerekli' });
  if (r.form === 'iletisim' && !r.mesaj) return out(400, { hata: 'Mesaj gerekli' });

  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  const ip_ozet = ip ? (await sha256(ip + '|' + env('SUPABASE_SERVICE_ROLE_KEY'))).slice(0, 32) : null;
  const tarayici = str(req.headers.get('user-agent'), 300) || null;

  try {
    const [c] = await sql`
      select
        count(*) filter (where ip_ozet = ${ip_ozet} and created_at > now() - interval '10 minutes') as ip_n,
        count(*) filter (where eposta = ${r.eposta} and created_at > now() - interval '1 hour') as eposta_n,
        count(*) as toplam_n
      from valencrm.talepler where created_at > now() - interval '1 hour'`;
    if (Number(c.ip_n) >= 3 || Number(c.eposta_n) >= 3 || Number(c.toplam_n) >= 60) {
      return out(429, { hata: 'Çok fazla talep, lütfen biraz sonra tekrar deneyin' });
    }
    const [row] = await sql`
      insert into valencrm.talepler ${sql({ ...r, ip_ozet, tarayici })}
      returning id, created_at`;

    // KVKK saklama süresi: 2 yıldan eski talepleri sil. Kampanya onayı verilmişse onayın ispatı için kayıt kalır
    // (onay geri alınınca elle silinir: ticari_ileti_onay = false yapılır, 2 yıl kuralına girer).
    await sql`delete from valencrm.talepler where created_at < now() - interval '2 years' and not ticari_ileti_onay`;

    const key = env('BREVO_API_KEY');
    if (key) {
      const label = r.form === 'demo' ? 'demo talebi' : 'iletişim mesajı';
      const rows: [string, string | null][] = [
        ['Form', r.form === 'demo' ? 'Demo talebi' : 'İletişim'],
        ['Ad soyad', r.ad], ['E-posta', r.eposta], ['Telefon', r.telefon], ['Şirket', r.sirket],
        ['Sektör', r.sektor], ['Ekip', r.ekip], ['Uygun zaman', r.zaman], ['Konu', r.konu],
        ['Mesaj', r.mesaj], ['Kampanya izni', r.ticari_ileti_onay ? 'Verdi' : 'Vermedi'],
        ['Aydınlatma metni', 'Okudu (sürüm ' + r.aydinlatma_surumu + ')'], ['Talep no', String(row.id)],
      ];
      const filled = rows.filter(([, v]) => v);
      const plain = filled.map(([k, v]) => `${k}: ${v}`).join('\n') + '\n\nYanıtla dediğinizde e-posta doğrudan talep sahibine gider.';
      const html = `<div style="font:15px/1.6 -apple-system,'Segoe UI',Roboto,sans-serif;color:#111;max-width:620px">
<h2 style="margin:0 0 12px;font-size:18px">Yeni ValenCRM ${esc(label)}</h2>
<table style="border-collapse:collapse;width:100%">${filled
        .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v as string)}</td></tr>`)
        .join('')}</table>
<p style="color:#666;font-size:13px;margin-top:16px">Yanıtla dediğinizde e-posta doğrudan talep sahibine gider.</p></div>`;
      const res = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          sender: { email: SENDER, name: 'ValenCRM' },
          to: [{ email: TO }],
          replyTo: { email: r.eposta, name: r.ad },
          subject: `Yeni ValenCRM ${label}: ${r.ad}${r.sirket ? ' (' + r.sirket + ')' : ''}`.slice(0, 200),
          textContent: plain,
          htmlContent: html,
          tags: ['valencrm-talep'],
        }),
      });
      if (res.ok) await sql`update valencrm.talepler set bildirim_gonderildi = true where id = ${row.id}`;
      else console.error('brevo', res.status, (await res.text()).slice(0, 300));
    }
    return out(200, { tamam: true });
  } catch (e) {
    console.error('talep', e instanceof Error ? e.message : String(e));
    return out(500, { hata: 'Talep kaydedilemedi' });
  }
});
