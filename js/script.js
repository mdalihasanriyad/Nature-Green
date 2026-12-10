'use strict';
/* ===== Data ===== */
const U = id => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=70`;
const IMGS = ['1416879595882-3373a0480b5b','1466692476868-aef1dfb1e735','1459411552884-841db9b3cc2a','1485955900006-10f4d324d411','1463936575829-25148e1db1b8','1501004318641-b39e6451bec6','1518531933037-91b2f5f229cc'];
const I = n => U(IMGS[n % IMGS.length]);
const PLANTS = [
 ['Money Plant','Hardy trailing vine said to bring good luck.','Indirect light','Weekly','Indoor',0],
 ['Snake Plant','Upright, nearly unkillable air purifier.','Low to bright','Every 2–3 weeks','Indoor',3],
 ['Aloe Vera','Succulent whose gel soothes skin burns.','Bright light','Every 2 weeks','Medicinal',4],
 ['Peace Lily','Glossy leaves and elegant white blooms.','Low to medium','Weekly','Flowering',6],
 ['Rose','Classic fragrant bloomer for sunny beds.','Full sun (6h+)','2–3 times weekly','Flowering',2],
 ['Sunflower','Tall, cheerful flowers that follow the sun.','Full sun','Weekly, deeply','Outdoor',5],
 ['Tulsi','Holy basil used in teas and home remedies.','Full sun','Every 2 days','Medicinal',1],
 ['Spider Plant','Easy arching leaves with baby plantlets.','Bright indirect','Weekly','Indoor',3]];
const TIPS = [['💧','Water plants regularly','Water early morning at the base; keep soil moist, not soggy.'],['☀️','Ensure proper sunlight','Match each plant to its light needs and rotate pots weekly.'],['🍂','Use organic fertilizer','Compost and vermicast feed soil life and boost growth.'],['🪴','Prepare healthy soil','Loose, well-drained soil rich in organic matter is the foundation.'],['🐞','Prevent pests naturally','Try neem oil, companion planting and beneficial insects.'],['🧹','Maintain garden cleanliness','Remove dead leaves and weeds to stop disease spreading.']];
const GAL = [['Flower Gardens',2],['Flower Gardens',5],['Indoor Gardens',0],['Indoor Gardens',3],['Rooftop Gardens',1],['Rooftop Gardens',6],['Succulent Plants',4],['Succulent Plants',4],['Garden Decorations',1],['Garden Decorations',3]];
const REVIEWS = [['Ayesha Rahman','🧑‍🌾',5,'My balcony went from bare to beautiful in two months. The plant guide is spot on!'],['Daniel Carter','👨‍🌾',5,'Simple, clear steps. My tomatoes and herbs have never been healthier.'],['Priya Nair','👩‍🌾',4,'Loved the natural pest tips. Saved my roses without any chemicals.']];
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ===== Image fallback (no broken images) ===== */
const FALLBACK = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="700" height="500"><defs><linearGradient id="g"><stop offset="0" stop-color="#168A38"/><stop offset="1" stop-color="#064E24"/></linearGradient></defs><rect width="700" height="500" fill="url(#g)"/><text x="350" y="290" font-size="120" text-anchor="middle">🌿</text></svg>');
document.addEventListener('error', e => { if (e.target.tagName === 'IMG' && e.target.src !== FALLBACK) e.target.src = FALLBACK; }, true);
const loadStatic = () => $$('img[data-img]').forEach(i => i.src = U(i.dataset.img));

/* ===== Preloader, hero, leaves ===== */
window.addEventListener('load', () => setTimeout(() => $('#preloader').classList.add('done'), 600));
function leaves() {
  const box = $('.leaves');
  for (let i = 0; i < 12; i++) {
    const l = document.createElement('span');
    l.className = 'leaf'; l.textContent = ['🍃','🌿','🍂'][i % 3];
    l.style.cssText = `left:${Math.random()*100}%;font-size:${14+Math.random()*16}px;animation-duration:${10+Math.random()*12}s;animation-delay:${-Math.random()*15}s`;
    box.appendChild(l);
  }
}

/* ===== Renderers ===== */
const tipsHTML = () => TIPS.map(t => `<article class="card tip reveal"><span class="ic">${t[0]}</span><div><h3>${t[1]}</h3><p>${t[2]}</p></div></article>`).join('');
function makeFilters(el, cats, cb) {
  el.innerHTML = cats.map((c, i) => `<button class="fbtn${i ? '' : ' on'}" data-c="${c}">${c}</button>`).join('');
  el.addEventListener('click', e => {
    const b = e.target.closest('.fbtn'); if (!b) return;
    $$('.fbtn', el).forEach(x => x.classList.toggle('on', x === b)); cb(b.dataset.c);
  });
}
/* Plant search + filter */
let pCat = 'All';
function renderPlants() {
  const q = $('#plantQ').value.trim().toLowerCase();
  const list = PLANTS.filter(p => (pCat === 'All' || p[4] === pCat) && (p[0] + ' ' + p[1]).toLowerCase().includes(q));
  $('#plantGrid').innerHTML = list.map(p => `<article class="card plant"><img src="${I(p[5])}" alt="${p[0]} plant" loading="lazy"><div class="pb"><span class="chip">${p[4]}</span><h3>${p[0]}</h3><p>${p[1]}</p><ul><li>☀️ ${p[2]}</li><li>💧 ${p[3]}</li></ul></div></article>`).join('');
  $('#plantEmpty').hidden = list.length > 0;
}
/* Gallery + lightbox */
function renderGallery(cat = 'All') {
  $('#galGrid').innerHTML = GAL.filter(g => cat === 'All' || g[0] === cat).map((g, i) => `<figure class="gi" data-src="${I(g[1])}" tabindex="0"><img src="${I(g[1])}" alt="${g[0]}" loading="lazy" style="aspect-ratio:${i % 3 ? '4/3' : '3/4'};object-fit:cover"><span>${g[0]}</span></figure>`).join('');
}
const lb = $('#lb');
const openLB = f => { $('#lbImg').src = f.dataset.src; $('#lbImg').alt = $('img', f).alt; lb.hidden = false; };
const closeLB = () => lb.hidden = true;

/* ===== Reveal + counters ===== */
function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.reveal').forEach(el => io.observe(el));
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    (function tick(t) {
      const p = Math.min((t - t0) / 1800, 1);
      el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3))) + (p === 1 ? el.dataset.suf : '');
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    co.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => co.observe(el));
}

/* ===== Nav ===== */
function nav() {
  const burger = $('#burger'), menu = $('#menu');
  const toggle = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.onclick = () => toggle(!menu.classList.contains('open'));
  $$('a', menu).forEach(a => a.onclick = () => toggle(false));
  const links = $$('a', menu), secs = links.map(a => $(a.getAttribute('href')));
  const onScroll = () => {
    const y = scrollY + 120; let cur = 0;
    secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
    links.forEach((a, i) => a.classList.toggle('active', i === cur));
    $('#toTop').classList.toggle('show', scrollY > 500);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#toTop').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== Slider ===== */
function slider() {
  const box = $('#slides'), dots = $('#dots'); let n = 0, timer;
  box.innerHTML = REVIEWS.map(r => `<figure class="slide"><div class="av">${r[1]}</div><div class="stars" aria-label="${r[2]} out of 5">${'★'.repeat(r[2])}${'☆'.repeat(5 - r[2])}</div><blockquote><p>“${r[3]}”</p></blockquote><figcaption><strong>${r[0]}</strong></figcaption></figure>`).join('');
  dots.innerHTML = REVIEWS.map((_, i) => `<button aria-label="Review ${i + 1}"></button>`).join('');
  const show = i => {
    n = (i + REVIEWS.length) % REVIEWS.length;
    $$('.slide').forEach((s, k) => s.classList.toggle('on', k === n));
    $$('button', dots).forEach((d, k) => d.classList.toggle('on', k === n));
  };
  const auto = () => { clearInterval(timer); timer = setInterval(() => show(n + 1), 6000); };
  $('#prev').onclick = () => { show(n - 1); auto(); };
  $('#next').onclick = () => { show(n + 1); auto(); };
  $$('button', dots).forEach((d, k) => d.onclick = () => { show(k); auto(); });
  show(0); auto();
}

/* ===== Forms ===== */
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function form(id, rules, okMsg) {
  const f = $(id), msg = $('.msg', f);
  f.addEventListener('submit', e => {
    e.preventDefault(); let bad = null;
    $$('input,textarea', f).forEach(i => {
      const r = rules[i.id], fail = r && !r(i.value.trim());
      i.classList.toggle('bad', !!fail); i.setAttribute('aria-invalid', !!fail);
      if (fail && !bad) bad = i;
    });
    msg.className = 'msg ' + (bad ? 'err' : 'ok');
    if (bad) { msg.textContent = '⚠️ Please check the highlighted fields: valid email and all fields are required.'; bad.focus(); }
    else { msg.textContent = okMsg; f.reset(); }
  });
}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', () => {
  loadStatic(); leaves(); nav(); slider();
  $('#tipGrid').innerHTML = tipsHTML();
  $('#allTips').onclick = () => { $('#tipGrid').innerHTML = tipsHTML() + TIPS.slice(0, 3).map(t => `<article class="card tip"><span class="ic">${t[0]}</span><div><h3>${t[1]} (advanced)</h3><p>Observe your plants daily and adjust care with the seasons.</p></div></article>`).join(''); $('#allTips').hidden = true; observe(); };
  makeFilters($('#plantFilters'), ['All', 'Indoor', 'Outdoor', 'Flowering', 'Medicinal'], c => { pCat = c; renderPlants(); });
  $('#plantQ').addEventListener('input', renderPlants);
  $('#navSearch').addEventListener('submit', e => { e.preventDefault(); $('#plantQ').value = $('#navQ').value; renderPlants(); $('#plants').scrollIntoView({ behavior: 'smooth' }); });
  renderPlants();
  makeFilters($('#galFilters'), ['All', 'Flower Gardens', 'Indoor Gardens', 'Rooftop Gardens', 'Succulent Plants', 'Garden Decorations'], renderGallery);
  renderGallery();
  $('#galGrid').addEventListener('click', e => { const f = e.target.closest('.gi'); if (f) openLB(f); });
  $('#galGrid').addEventListener('keydown', e => { if (e.key === 'Enter') { const f = e.target.closest('.gi'); if (f) openLB(f); } });
  $('#lbClose').onclick = closeLB; lb.onclick = e => { if (e.target === lb) closeLB(); };
  addEventListener('keydown', e => { if (e.key === 'Escape') closeLB(); });
  $('#videoBtn').onclick = () => alert('🎬 Video coming soon! Subscribe to our newsletter to be notified.');
  form('#newsForm', { nEmail: v => EMAIL.test(v) }, '🌱 Thank you for subscribing! Check your inbox soon.');
  form('#contactForm', { cName: v => v.length > 1, cEmail: v => EMAIL.test(v), cSub: v => v.length > 1, cMsg: v => v.length > 9 }, '✅ Message sent! We will reply within 24 hours.');
  observe();
});
