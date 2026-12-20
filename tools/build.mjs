// ValenCRM sitesi: src/pages/*.html dosyalarını ortak üst menü, alt bilgi ve
// çerez bandıyla sarar, site/ klasörüne düz HTML olarak yazar.
// Kullanım: node tools/build.mjs   (Node 18+, ek paket gerekmez)
// Her sayfanın ilk satırı bir JSON yorumu: <!--{"title":"…","desc":"…","nav":"platform"}-->
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://valencrm.com';
const APP = 'https://fztg2h6ztt-debug.github.io/emlak-crm-mobil/';
// Hesap aç sekmesiyle açılan kayıt adresi (Ücretsiz başla düğmeleri)
const SIGNUP = APP + '?mod=kayit';
// iPhone uygulaması (Türkiye App Store)
const STORE = 'https://apps.apple.com/tr/app/id6846528890';
const sprite = readFileSync(join(root, 'src/sprite.html'), 'utf8');

const NAV = [
  ['platform', 'platform.html', 'Platform'],
  ['cozumler', 'cozumler.html', 'Çözümler'],
  ['ozellikler', 'ozellikler.html', 'Özellikler'],
  ['sektorler', 'sektorler.html', 'Sektörler'],
  ['fiyatlandirma', 'fiyatlandirma.html', 'Fiyatlandırma'],
  ['blog', 'blog.html', 'Blog'],
  ['iletisim', 'iletisim.html', 'İletişim'],
];

const FX = `<svg class="fx" viewBox="0 0 1440 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="M-80 470C300 380 600 520 900 380S1260 120 1540 170" stroke="url(#rbx)" stroke-width="70" opacity=".08"/><path d="M-80 470C300 380 600 520 900 380S1260 120 1540 170" stroke="url(#rbx)" stroke-width="2"/><path d="M-60 540C360 440 660 560 960 420S1300 230 1520 260" stroke="url(#rbx)" stroke-width="1.2" opacity=".6"/></g></svg>`;


// Açılış animasyonunu başlatan küçük satır içi betik. İçerik Güvenliği Politikası (CSP) bunu SHA-256 özetiyle izinler.
const INTRO_JS = `{const d=document.documentElement;let s=location.hash==='#ana';if(!s)try{const u=new URL(document.referrer).pathname;s=u.indexOf('/blog/')>-1||/(platform|cozumler|ozellikler|sektorler|fiyatlandirma|hakkimizda|blog|iletisim|demo|kvkk|gizlilik|cerez|kosullar)[.]html$/.test(u)}catch(e){}if(!s){d.classList.add('intro');if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('calm');setTimeout(()=>d.classList.add('go'),1600);setTimeout(()=>d.classList.remove('intro','go'),6000)}}`;
// Site şifresiz (http) adresle açılırsa hemen https'e geçer; aksi halde bazı tarayıcılar
// CSP nedeniyle stil dosyasını yüklemeyip sayfayı stilsiz gösteriyor. CSP satırından önce durduğu için özet gerekmez.
const HTTPS_JS = `if(location.protocol==='http:'&&/(^|\\.)valencrm\\.com$/.test(location.hostname))location.replace('https://'+location.host+location.pathname+location.search+location.hash)`;
const INTRO_HASH = createHash('sha256').update(INTRO_JS).digest('base64');
const FORM_API = 'https://wbqhewfysavzhswcodmn.supabase.co';
const csp = (intro) => [
  "default-src 'self'",
  `script-src 'self'${intro ? ` 'sha256-${INTRO_HASH}'` : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self' ${FORM_API}`,
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  'upgrade-insecure-requests',
].join('; ');
const LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: 'ValenCRM', url: SITE + '/', logo: SITE + '/apple-touch-icon.png', email: 'info@valencrm.com' },
    { '@type': 'WebSite', name: 'ValenCRM', url: SITE + '/', inLanguage: 'tr' },
    { '@type': 'SoftwareApplication', name: 'ValenCRM', applicationCategory: 'BusinessApplication', operatingSystem: 'Web, iOS', inLanguage: 'tr',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' } },
  ],
});

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const intro = `
<div class="vintro" id="intro" aria-hidden="true">
  <div class="i-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
  <div class="i-lines"></div>
  <div class="i-box">
    <div class="i-mark">
      <svg class="i-c1" viewBox="0 0 34 30"><path d="M1 3h8l8 17 3.4-7.2 4.4 8.6L19.6 29h-5.2z" fill="#ff3df0"/><path d="M21.4 10.6 25.6 1H33L25.6 18z" fill="#ff3df0"/></svg>
      <svg class="i-c2" viewBox="0 0 34 30"><path d="M1 3h8l8 17 3.4-7.2 4.4 8.6L19.6 29h-5.2z" fill="#2fff9a"/><path d="M21.4 10.6 25.6 1H33L25.6 18z" fill="#2fff9a"/></svg>
      <svg class="i-base" viewBox="0 0 34 30"><path d="M1 3h8l8 17 3.4-7.2 4.4 8.6L19.6 29h-5.2z" fill="url(#lg)"/><path d="M21.4 10.6 25.6 1H33L25.6 18z" fill="#3fe0ff"/></svg>
    </div>
    <div class="i-word" id="iword"><b>Valen</b>CRM</div>
    <div class="i-tag">SİSTEM HAZIR</div>
  </div>
  <button class="i-skip" id="iskip" type="button">Geç</button>
</div>`;

function layout(meta, body, file, depth) {
  const up = '../'.repeat(depth);
  const nav = NAV.map(([k, h, t]) => `<a href="${up}${h}"${meta.nav === k ? ' aria-current="page"' : ''}>${t}</a>`).join('\n      ');
  const url = SITE + '/' + (file === 'index.html' ? '' : file);
  return `<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="utf-8">
<script>${HTTPS_JS}</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${csp(meta.intro)}">
<meta name="referrer" content="strict-origin-when-cross-origin">${meta.redirect ? `\n<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="4; url=${up}${meta.redirect}">` : ''}
<title>${esc(meta.title)}</title>
<meta name="claude:search" content="${esc(meta.search || 'ValenCRM web sitesinin bir sayfası. Gece siyahı zemin, elektrik mavisi ve camgöbeği ışıklar, cam efektli kartlarla koyu, premium bir kurumsal yazılım sitesi. CRM yazılımı, SaaS web sitesi.')}">
<meta name="description" content="${esc(meta.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.desc)}">
<meta property="og:type" content="${meta.og || 'website'}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="ValenCRM">
<meta name="theme-color" content="#04060c">
<meta property="og:image" content="${SITE}/og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${up}apple-touch-icon.png">
<link rel="stylesheet" href="${up}assets/fonts.css">
<link rel="stylesheet" href="${up}assets/style.css">
${meta.intro ? `<script>${INTRO_JS}</script>\n` : ''}${meta.intro ? `<script type="application/ld+json">${LD}</script>\n` : ''}</head>
<body>
${meta.intro ? intro : ''}
${sprite}
<a class="skip" href="#icerik">İçeriğe geç</a>
<header class="top">
  <div class="wrap">
    <a class="logo" href="${up}index.html" aria-label="ValenCRM ana sayfa"><svg><use href="#logo"/></svg><span><b>Valen</b>CRM</span></a>
    <nav class="nav" id="nav" aria-label="Ana menü">
      ${nav}
    </nav>
    <div class="acts">
      <a class="in" href="${APP}">Giriş Yap</a>
      <a class="btn pri sm" href="${SIGNUP}">Ücretsiz başla <svg><use href="#arr"/></svg></a>
      <button class="burger" id="burger" aria-label="Menüyü aç" aria-expanded="false" aria-controls="nav"><svg><use href="#menu"/></svg></button>
    </div>
  </div>
</header>

<main id="icerik">
${body.trim().replaceAll('{{up}}', up).replaceAll('{{signup}}', SIGNUP).replaceAll('{{store}}', STORE).replaceAll('{{fx}}', FX)}
</main>

<footer class="foot">
  <div class="wrap">
    <div class="fgrid">
      <div class="about"><a class="logo" href="${up}index.html"><svg><use href="#logo"/></svg><span><b>Valen</b>CRM</span></a><p>Müşteri ilişkileri, satış ve iş akışlarını tek platformda toplayan Türkçe CRM yazılımı.</p></div>
      <div><h5>Platform</h5><ul><li><a href="${up}platform.html">Genel bakış</a></li><li><a href="${up}ozellikler.html">Özellikler</a></li><li><a href="${up}fiyatlandirma.html">Fiyatlandırma</a></li><li><a href="${APP}">Giriş yap</a></li></ul></div>
      <div><h5>Çözümler</h5><ul><li><a href="${up}cozumler.html">Ekiplere göre</a></li><li><a href="${up}sektorler.html#emlak">Emlak ofisleri</a></li><li><a href="${up}sektorler.html#insaat">İnşaat ve konut</a></li><li><a href="${up}sektorler.html#hizmet">Hizmet işletmeleri</a></li></ul></div>
      <div><h5>Şirket</h5><ul><li><a href="${up}hakkimizda.html">Hakkımızda</a></li><li><a href="${up}blog.html">Blog</a></li><li><a href="${up}iletisim.html">İletişim</a></li><li><a href="${STORE}" rel="noopener">iPhone uygulaması</a></li></ul></div>
      <div><h5>Yasal</h5><ul><li><a href="${up}kvkk.html">KVKK aydınlatma metni</a></li><li><a href="${up}gizlilik.html">Gizlilik politikası</a></li><li><a href="${up}cerez.html">Çerez politikası</a></li><li><a href="${up}kosullar.html">Kullanım koşulları</a></li><li><a href="${up}guvenlik.html">Güven ve veri güvenliği</a></li><li><button class="linkbtn" id="ck" type="button">Çerez tercihleri</button></li></ul></div>
    </div>
    <div class="fbot"><span>© 2026 ValenCRM. Tüm hakları saklıdır.</span><span>Türkiye'de geliştirildi</span></div>
  </div>
</footer>

<div class="cookie glass" id="cookie" role="dialog" aria-live="polite" aria-label="Çerez bildirimi">
  <p>Bu sitede yalnızca sitenin çalışması için gerekli çerezler ve tarayıcı kayıtları kullanılır. Ölçüm veya pazarlama çerezi eklenirse önce onayınız istenecek. Ayrıntılar <a href="${up}cerez.html">Çerez Politikası</a>'nda.</p>
  <div class="b"><button class="btn pri sm" id="cka" type="button">Anladım</button><a class="btn sec sm" href="${up}cerez.html">Ayrıntılar</a></div>
</div>

<script src="${up}assets/app.js"></script>
</body>
</html>
`;
}

const POSTS = [];
const REDIRECTS = []; // yönlendirme sayfaları site haritasına girmez
function build(dirIn, dirOut, depth, list) {
  for (const f of readdirSync(dirIn).sort()) {
    if (!f.endsWith('.html')) continue;
    const raw = readFileSync(join(dirIn, f), 'utf8');
    const m = raw.match(/^<!--(\{.*?\})-->\n/s);
    if (!m) throw new Error('Meta satırı yok: ' + f);
    const meta = JSON.parse(m[1]);
    const rel = (depth ? 'blog/' : '') + f;
    let body = raw.slice(m[0].length);
    if (depth) POSTS.push({ ...meta, href: rel });
    if (meta.redirect) REDIRECTS.push(rel);
    body = body.replaceAll('{{posts}}', () => postCards());
    mkdirSync(dirOut, { recursive: true });
    // Site içinden ana sayfaya dönüşte #ana eklenir; açılış animasyonu yalnızca dışarıdan girişte oynar.
    writeFileSync(join(dirOut, f), layout(meta, body, rel, depth).replaceAll('index.html"', 'index.html#ana"'));
    list.push(rel);
  }
}

// Blog kartları: src/blog içindeki yazıların meta satırından (tarih, başlık, özet, simge) üretilir.
const trDate = (d) => { const [y, mo, da] = d.split('-').map(Number); return `${da} ${['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'][mo - 1]} ${y}`; };
function postCards() {
  return POSTS.slice().sort((a, b) => b.date.localeCompare(a.date)).map((p) => `<a class="post glass" href="${p.href}">
        <div class="art">${FX}<span class="ico"><svg><use href="#${p.icon || 'doc'}"/></svg></span></div>
        <div class="bd"><small>${trDate(p.date)} · ${p.mins || 4} dk okuma</small><h3>${esc(p.h || p.title)}</h3><p>${esc(p.desc)}</p></div>
      </a>`).join('\n      ');
}

const out = join(root, 'site');
const pages = [];
try { build(join(root, 'src/blog'), join(out, 'blog'), 1, pages); } catch (e) { if (e.code !== 'ENOENT') throw e; }
build(join(root, 'src/pages'), out, 0, pages);

// 404: her derinlikte çalışsın diye mutlak yollar, arama motoruna kapalı, site haritasında yok.
{
  const f = join(out, '404.html');
  let t = readFileSync(f, 'utf8');
  t = t.replace(/(href|src)="(?!https?:|\/|#|mailto)([^"]+)"/g, '$1="/$2"').replace('<head>', '<head>\n<meta name="robots" content="noindex">');
  writeFileSync(f, t);
  pages.splice(pages.indexOf('404.html'), 1);
}
writeFileSync(join(out, 'CNAME'), 'valencrm.com\n');
writeFileSync(join(out, '.nojekyll'), '');

const today = new Date();
const d = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
for (const r of REDIRECTS) { const k = pages.indexOf(r); if (k > -1) pages.splice(k, 1); }
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.sort().map((p) => `  <url><loc>${SITE}/${p === 'index.html' ? '' : p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(pages.length + ' sayfa yazıldı');
