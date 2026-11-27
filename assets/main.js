(() => {
  const WA = '201006385597';
  const wa = t => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t);
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  // whatsapp links
  $$('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || 'السلام عليكم'); a.target = '_blank'; a.rel = 'noopener'; });

  // header state
  const head = $('.site-head');
  if (head && !head.classList.contains('light')) {
    const onScroll = () => head.classList.toggle('solid', scrollY > 60);
    onScroll(); addEventListener('scroll', onScroll, { passive: true });
  }
  const burger = $('.burger');
  if (burger) burger.addEventListener('click', () => {
    const open = head.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // current page in menu
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('.menu a').forEach(a => { if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page'); });

  // year
  $$('[data-year]').forEach(e => e.textContent = new Date().getFullYear());

  // image reveal (one treatment, images only)
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
    $$('.reveal-img').forEach(el => io.observe(el));
  } else $$('.reveal-img').forEach(el => el.classList.add('in'));

  // gallery filter
  $$('.filters').forEach(group => {
    const target = $(group.dataset.target);
    group.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      group.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      const f = b.dataset.filter;
      target.querySelectorAll('[data-cat]').forEach(it => it.classList.toggle('hide', f !== 'all' && !it.dataset.cat.split(' ').includes(f)));
    }));
  });

  // lightbox
  const lb = $('dialog.lb');
  if (lb) {
    const img = lb.querySelector('img'), cap = lb.querySelector('p');
    let list = [], i = 0;
    const show = n => { i = (n + list.length) % list.length; img.src = list[i].querySelector('img').src; cap.textContent = list[i].querySelector('figcaption')?.textContent || ''; };
    $$('.mosaic figure').forEach(f => {
      f.tabIndex = 0;
      const open = () => { list = $$('.mosaic figure:not(.hide)'); show(list.indexOf(f)); lb.showModal(); };
      f.addEventListener('click', open);
      f.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
    });
    lb.querySelector('.x').onclick = () => lb.close();
    lb.querySelector('.next').onclick = () => show(i + 1);
    lb.querySelector('.prev').onclick = () => show(i - 1);
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i + 1); if (e.key === 'ArrowRight') show(i - 1); });
  }

  // installment calculator
  const price = $('#price');
  if (price) {
    const down = $('#down'), years = $('#years'), nf = new Intl.NumberFormat('en-US');
    const calc = () => {
      const p = +price.value, d = +down.value, y = +years.value, dp = p * d / 100, m = (p - dp) / (y * 12);
      $('#oPrice').textContent = nf.format(p) + ' ج';
      $('#oDown').textContent = d + '%';
      $('#oYears').textContent = y + (y > 2 ? ' سنين' : y === 2 ? ' سنتين' : ' سنة');
      $('#rDown').textContent = nf.format(Math.round(dp)) + ' ج';
      $('#rMonth').textContent = nf.format(Math.round(m)) + ' ج';
      $('#calcWa').href = wa(`السلام عليكم، بدوّر على وحدة في حدود ${p.toLocaleString('en')} جنيه، بمقدم ${d}% وتقسيط ${y} سنين. إيه المتاح؟`);
    };
    [price, down, years].forEach(el => el.addEventListener('input', calc)); calc();
    $('#calcWa').target = '_blank';
  }

  // contact form -> whatsapp
  const form = $('#leadForm');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form);
    const msg = `السلام عليكم، أنا ${f.get('name')}\nرقمي: ${f.get('phone')}\nمهتم بـ: ${f.get('interest')}\nالميزانية: ${f.get('budget')}\n${f.get('msg') || ''}`;
    window.open(wa(msg), '_blank', 'noopener');
  });
})();
