# ValenCRM web sitesi

Statik site. İçerik `src/` altında, `node tools/build.mjs` ile `site/` klasörüne düz HTML olarak derlenir (ek paket gerekmez).

- `src/pages/*.html`: sayfalar. İlk satır JSON meta: title, desc, nav.
- `src/blog/*.html`: blog yazıları. Meta'da date (YYYY-AA-GG), h, desc, icon, mins. Yeni dosya eklemek blog listesine otomatik girer.
- `src/sprite.html`: ortak simgeler. `tools/build.mjs`: ortak üst menü, alt bilgi, çerez bandı, açılış animasyonu, sitemap.xml, robots.txt, CNAME.
- `site/assets/`: style.css, app.js, kendi sunucumuzdan yazı tipleri.
- Formlar: Supabase Edge Function `valencrm-talep` (Emlak CRM projesi, ayrı `valencrm` şeması). Yalnızca valencrm.com ve *.github.io üzerinde gönderir.
- `supabase/`: fonksiyon kaynağı ve geri alma SQL'i.

## Yayın (GitHub Pages)
`.github/workflows/pages.yml` main dalına her gönderimde siteyi derleyip yayınlar. Ayrıntılı adımlar: YAYIN-PLANI.md.
