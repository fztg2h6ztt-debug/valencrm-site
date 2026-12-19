# valencrm.com yayın planı (hazır, uygulanmadı)

## 1. Barındırma: GitHub Pages (ücretsiz)
- Yeni depo: fztg2h6ztt-debug/valencrm-site. Ücretsiz GitHub'da Pages için depo HERKESE AÇIK olmalı (içinde gizli anahtar yok; yalnız site kaynağı).
- Settings > Pages > Source: GitHub Actions. Her gönderimde .github/workflows/pages.yml siteyi derler ve yayınlar.
- Settings > Pages > Custom domain: valencrm.com → DNS kontrolü geçince "Enforce HTTPS" işaretlenir (sertifika birkaç dakika - 24 saat sürebilir).
- Önerilen: GitHub > Settings (hesap) > Pages > Add a verified domain → verilen TXT kaydı Natro'ya girilir (alan adının başkasınca ele geçirilmesini önler).

## 2. Natro DNS kayıtları (Alan adı > DNS yönetimi)
Natro'nun varsayılan park/yönlendirme kayıtları (@ ve www için A, CNAME, URL yönlendirme) silinir, yerine:

| Tür | Ad | Değer |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| AAAA | @ | 2606:50c0:8000::153 |
| AAAA | @ | 2606:50c0:8001::153 |
| AAAA | @ | 2606:50c0:8002::153 |
| AAAA | @ | 2606:50c0:8003::153 |
| CNAME | www | fztg2h6ztt-debug.github.io. |
| TXT | _github-pages-challenge-fztg2h6ztt-debug | (GitHub'ın vereceği kod) |

Natro e-posta (MX) kayıtları varsa dokunulmaz. www.valencrm.com otomatik olarak valencrm.com'a yönlenir.
Kaynak: GitHub Docs "Managing a custom domain for your GitHub Pages site".

## 3. Formlar
- Fonksiyon zaten valencrm.com ve www.valencrm.com kökenini kabul ediyor; app.js valencrm.com'da gönderimi açıyor. Ek iş yok.
- Yayından sonra: sitedeki iletişim formundan bir deneme, sggunaydinn@gmail.com'a bildirim geldiğini kontrol.

## 4. Emlak CRM bağlantısı
- "Giriş Yap" ve "Ücretsiz başla" şimdilik fztg2h6ztt-debug.github.io/emlak-crm-mobil/ adresine gider; bu adres değişmez.
- İleride app.valencrm.com istenirse: Emlak CRM deposuna özel alan adı + Supabase Auth Redirect URL ve Site URL güncellemesi gerekir (ayrı iş, Salih onayıyla).

## 5. Yayından önce Salih'in kontrol edeceği tahmini içerikler
- Fiyatlandırma tablosu: Ücretsiz'de "Sözleşmeler ve raporlar: Sınırlı", "Ekip yetkileri: Yok", "Destek: E-posta"; Premium "Ekip", "Sınırsız"; Kurumsal "Çok şube", "Özel alan ve eğitim", "Öncelikli destek".
- Fiyat kartları: Kurumsal madde listesi (veri aktarımı, eğitim, entegrasyon desteği).
- SSS: "Kredi kartı istenmez, süre sınırı yok", iptal ve fatura cevapları.
- Hakkımızda: "yıllarını satış ofislerinde geçirmiş bir ekip" hikayesi, değerler, zaman çizelgesi (Aralık 2026 tarihleri).
- Destek saatleri: hafta içi 09.00–18.00. Demo süresi: 30 dakika.
- İletişim e-postası: sggunaydinn@gmail.com (istenirse Natro e-posta ile info@valencrm.com açılır).
- Özellik iddiaları: harita, hızlı paylaşım, hesaplama araçları, ofis ağı, iki adımlı doğrulama (yayında olduğu varsayıldı); otomasyon, çevrimdışı, değişiklik geçmişi, entegrasyon "yakında".
- Blogdaki 3 yazı (genel bilgi; KVKK yazısı hukuki danışmanlık değildir notlu).
- Yasal metinler: avukat/KVKK uzmanı kontrolü, sonra sayfalardaki sarı "Taslak metin" notu kaldırılır (src/pages/kvkk|gizlilik|cerez|kosullar.html içindeki <p class="draft">).
