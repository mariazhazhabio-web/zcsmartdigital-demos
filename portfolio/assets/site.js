
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // mobile nav
  const nav = $('.nav'), mb = $('.menu-btn');
  if (mb) { mb.onclick = () => { const o = !nav.classList.contains('open'); nav.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
    $$('.nav ul a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); })); }
  // reveal on scroll
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  // modal helper
  let last = null;
  function openModal(html, label) {
    last = document.activeElement;
    const m = document.createElement('div'); m.className = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', label);
    m.innerHTML = `<div class="inner"><button class="x" aria-label="Close">✕</button>${html}</div>`;
    document.body.appendChild(m); document.body.style.overflow = 'hidden';
    const close = () => { m.querySelector('video')?.pause(); m.remove(); document.body.style.overflow = ''; document.removeEventListener('keydown', key); last?.focus(); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = $$('button,video,a', m); if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } } };
    m.addEventListener('click', e => { if (e.target === m) close(); }); m.querySelector('.x').onclick = close; document.addEventListener('keydown', key);
    m.querySelector('.x').focus(); return m;
  }
  // video modal
  $$('[data-video]').forEach(b => b.addEventListener('click', e => {
    e.preventDefault();
    const src = b.dataset.video, vtt = b.dataset.vtt;
    const m = openModal(`<video controls autoplay playsinline preload="metadata" poster="${b.dataset.poster || ''}"><source src="${src}" type="video/mp4">${vtt ? `<track kind="subtitles" srclang="en" label="English" src="${vtt}" default>` : ''}</video><p>English subtitles on by default · <a href="${src}" download style="color:#E4C677">Download MP4</a></p>`, 'Portfolio showreel');
  }));
  // lightbox
  $$('[data-zoom]').forEach(b => b.addEventListener('click', () => openModal(`<img src="${b.dataset.zoom}" alt="${b.querySelector('img')?.alt || ''}"><p>${b.querySelector('img')?.alt || ''} · Esc to close</p>`, 'Image preview')));
  // project filters
  const fb = $$('.filters button');
  fb.forEach(b => b.onclick = () => { fb.forEach(x => x.setAttribute('aria-pressed', x === b)); const k = b.dataset.f;
    let n = 0; $$('.pcard').forEach(c => { const show = k === 'all' || c.dataset.k.includes(k); c.hidden = !show; if (show) n++; }); $('#pcount').textContent = `${n} project${n === 1 ? '' : 's'} shown`; });
  // chapters
  const v = $('#reel');
  if (v) {
    $$('.chapters button').forEach(b => b.onclick = () => { v.currentTime = +b.dataset.t; v.play(); });
    v.addEventListener('timeupdate', () => { let cur = null; $$('.chapters button').forEach(b => { if (v.currentTime >= +b.dataset.t) cur = b; }); $$('.chapters button').forEach(b => b.setAttribute('aria-current', b === cur)); });
  }
})();
