/* ValenCRM – ortak betik */
{
  const $ = (id) => document.getElementById(id);

  // Mobil menü
  const nav = $('nav'), burger = $('burger');
  if (nav && burger) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Fiyat dönemi
  const pm = $('pm'), py = $('py'), pp = $('pp'), pn = $('pn');
  const setPeriod = (yearly) => {
    if (!pm) return;
    pm.setAttribute('aria-pressed', String(!yearly));
    py.setAttribute('aria-pressed', String(yearly));
    pp.innerHTML = yearly ? '₺1.490 <small>/ yıl</small>' : '₺149 <small>/ ay</small>';
    pn.textContent = yearly ? 'Yıllık ödemede iki ay bizden: aylık 124 TL’ye denk gelir.' : 'Aylık faturalandırılır, istediğiniz zaman iptal edin.';
  };
  if (pm) { pm.addEventListener('click', () => setPeriod(false)); py.addEventListener('click', () => setPeriod(true)); }

  // Çerez bildirimi
  const KEY = 'valencrm-cerez';
  const ck = $('cookie');
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify({ secim: v, tarih: new Date().toLocaleString('tr-TR') })); } catch (e) {} ck.classList.remove('show'); };
  if (ck) {
    if (!read()) ck.classList.add('show');
    $('cka').addEventListener('click', () => save('zorunlu'));
    const r2 = $('ckr'); if (r2) r2.addEventListener('click', () => save('zorunlu'));
    const again = $('ck');
    if (again) again.addEventListener('click', () => ck.classList.add('show'));
  }


  // Sinematik açılış: siteye dışarıdan her girişte oynar (site içi gezinmede oynamaz), atlanabilir.
  // Sayfa görünür olana ve yazı tipleri yüklenene kadar bekler, böylece yükleme ekranının arkasında kaybolmaz.
  const html = document.documentElement;
  if (html.classList.contains('intro')) {
    let t = 0;
    const end = () => { clearTimeout(t); html.classList.remove('intro', 'go'); const i = $('intro'); if (i) i.remove(); };
    const start = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      html.classList.add('go');
      const calm = html.classList.contains('calm');
      t = setTimeout(end, calm ? 2600 : 4300);
      if (!calm) decode();
    }));
    // Yazı rastgele karakterlerden ValenCRM'e çözülür (yazı görünür olduğu an başlar).
    const decode = () => {
      const el = $('iword');
      if (!el) return;
      const target = 'ValenCRM', pool = '01#%&$@<>/ABCDEFXYZ';
      const show = (chars) => { el.textContent = ''; const b = document.createElement('b'); b.textContent = chars.slice(0, 5); el.append(b, chars.slice(5)); };
      setTimeout(() => {
        const t0 = performance.now();
        const tick = () => {
          const k = Math.min(1, (performance.now() - t0) / 900), done = Math.floor(k * target.length);
          let out = '';
          for (let i = 0; i < target.length; i++) out += i < done ? target[i] : pool[Math.floor(Math.random() * pool.length)];
          show(k < 1 ? out : target);
          if (k < 1 && html.classList.contains('intro')) setTimeout(tick, 45);
        };
        tick();
      }, 1100);
    };
    const whenVisible = () => {
      if (document.visibilityState !== 'hidden') return start();
      const f = () => { if (document.visibilityState !== 'hidden') { removeEventListener('visibilitychange', f); start(); } };
      addEventListener('visibilitychange', f);
    };
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 1200))]).then(() => setTimeout(whenVisible, 250));
    const sk = $('iskip');
    if (sk) sk.addEventListener('click', end);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && html.classList.contains('intro')) end(); });
  }

  // Tablo hücrelerine telefonda sütun adı
  for (const tb of document.querySelectorAll('table.stack')) {
    const hd = [...tb.querySelectorAll('thead th')].map((c) => c.textContent.trim());
    for (const tr of tb.querySelectorAll('tbody tr')) [...tr.children].forEach((c, i) => { if (c.tagName === 'TD') c.dataset.l = hd[i] || ''; });
  }

  // Formlar: doğrulama ve açık rıza. data-endpoint boşsa hiçbir yere gönderilmez (önizleme).
  for (const f of document.querySelectorAll('form[data-form]')) {
    const done = f.parentElement.querySelector('.done');
    // Talepler yalnızca gerçek sitede gönderilir; önizlemede hiçbir yere gitmez ve bu ekranda söylenir.
    const live = /(^|\.)valencrm\.com$/.test(location.hostname);
    const endpoint = live ? f.dataset.endpoint : '';
    const pv = done && done.querySelector('[data-preview]');
    if (pv && endpoint) pv.remove();
    const opened = Date.now();
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      for (const fl of f.querySelectorAll('.fld')) {
        const el = fl.querySelector('input,select,textarea');
        const bad = el && !el.checkValidity();
        fl.classList.toggle('bad', !!bad);
        if (el) el.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad && ok) { el.focus(); ok = false; }
      }
      for (const c of f.querySelectorAll('.chk')) {
        const el = c.querySelector('input');
        const bad = el.required && !el.checked;
        c.classList.toggle('bad', bad);
        if (bad && ok) { el.focus(); ok = false; }
      }
      if (!ok) return;
      if (f.querySelector('.hp input')?.value) return; // bot tuzağı
      const data = Object.fromEntries(new FormData(f));
            data.form = f.dataset.form;
      data.onay_zamani = new Date().toLocaleString('tr-TR');
      data.aydinlatma_surumu = '2026-12-20';
      data.sure = Date.now() - opened;
      const url = endpoint;
      const btn = f.querySelector('button[type=submit]');
      btn.disabled = true;
      try {
        if (url) {
          const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error('HTTP ' + r.status);
        }
        f.hidden = true;
        done.classList.add('show');
        done.focus();
      } catch (err) {
        btn.disabled = false;
        const n = f.querySelector('.fnote.err');
        if (n) n.hidden = false;
      }
    });
    f.addEventListener('input', (e) => { const fl = e.target.closest('.fld,.chk'); if (fl) fl.classList.remove('bad'); e.target.removeAttribute('aria-invalid'); });
  }

  // Panel görseline hafif fare eğimi
  const dev = $('device');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (dev && !still && matchMedia('(pointer:fine) and (min-width:961px)').matches) {
    const stage = dev.closest('.stage');
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      dev.style.transform = `rotateY(${-16 + x * 8}deg) rotateX(${7 - y * 6}deg) rotateZ(1deg)`;
    });
    stage.addEventListener('pointerleave', () => { dev.style.transform = ''; });
  }
}
