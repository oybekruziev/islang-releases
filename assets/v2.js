// Live island demo for islang.xyz: the real island pages (rendered from Figma) with sample data.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const screen = $('#demo'), isl = $('#isl'), perch = $('.perch-closed');
  if (!screen || !isl) return;
  const pages = $$('.pg', isl), H = {};
  pages.forEach(p => { H[p.dataset.page] = +p.dataset.ht; p.inert = !p.classList.contains('on'); });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = matchMedia('(hover: none)').matches;
  let cur = 'home', open = true, hoverTimer = 0;

  // ------------------------------------------------------------ size & scale
  function fit() {
    const w = screen.clientWidth, mobile = innerWidth <= 720;
    const s = mobile ? (w - 32) / 680 : Math.min(0.8, w * 0.567 / 680);
    screen.style.setProperty('--s', s.toFixed(4));
    screen.style.height = Math.round(mobile ? 684 * s + 16 : Math.max(w * 560 / 960, 684 * s + 16)) + 'px';
    // phones narrower than a card: shrink the bento so nothing overflows
    const b = $('.bento');
    if (b) b.style.setProperty('--z', mobile ? Math.min(1, (innerWidth - 32) / 336).toFixed(3) : '1');
  }
  function size() {
    isl.style.width = open ? '680px' : '';
    isl.style.height = open ? H[cur] + 'px' : '';
    isl.classList.toggle('open', open);
    perch.classList.toggle('on', !open);
    isl.setAttribute('aria-expanded', open);
  }
  function setOpen(v) { if (open === v) return; open = v; size(); }
  function go(p) {
    if (!H[p]) return;
    cur = p;
    pages.forEach(x => { const on = x.dataset.page === p; x.classList.toggle('on', on); x.inert = !on; });
    open = true; size();
  }

  // ------------------------------------------------------------ open / close like the real notch
  if (!touch) {
    screen.addEventListener('mouseleave', () => { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => setOpen(false), 700); });
    screen.addEventListener('mouseenter', () => clearTimeout(hoverTimer));
    isl.addEventListener('mouseenter', () => { clearTimeout(hoverTimer); setOpen(true); });
  }
  isl.addEventListener('click', e => { if (!open) { e.stopImmediatePropagation(); setOpen(true); } });
  screen.addEventListener('click', e => { if (open && !isl.contains(e.target)) setOpen(false); });

  // ------------------------------------------------------------ navigation hooks
  const TOOL = { 'Tool/Capture': 'capture', 'Tool/Clipboard': 'clipboard', 'Tool/Modes': 'modes', 'Tool/Cleaner': 'cleaner',
    'Tool/Reminders': 'reminders', 'Tool/Inbox': 'inbox', 'Tool/World clock': 'clock', 'Tool/Shelf': 'clipboard',
    'Action/Timer': 'focus', 'Action/Text': 'capture', 'Action/Shot': 'capture', 'Action/Clipboard': 'clipboard',
    'Action/Shelf': 'clipboard', 'Action/Clocks': 'clock', 'Action/Prompter': 'capture',
    'Tile/Focus': 'focus', 'Tile/Next': 'reminders', 'Tile/Battery': 'cleaner', 'Now playing': 'media' };
  function target(h) {
    if (h.startsWith('Tab/')) return h.slice(4);
    if (h.startsWith('go:')) return h.slice(3);
    return TOOL[h];
  }

  // ------------------------------------------------------------ music (shared by Home and Media)
  let playing = true, pos = 80;
  const DUR = 204, MDUR = 204;
  const fmt = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const hProg = $('[data-page=home] [data-h=Progress]'), hKnob = $('[data-page=home] [data-h=Knob]');
  const hProgX = hProg ? parseFloat(hProg.style.left) : 0, hKnobW = hKnob ? parseFloat(hKnob.style.width) : 12;
  const bars = $$('[data-page=media] [data-h=w]');
  const PINK = bars.length ? getComputedStyle(bars[0]).backgroundColor : '';
  const GREY = bars.length ? getComputedStyle(bars[bars.length - 1]).backgroundColor : '';
  function drawMusic() {
    const f = pos / DUR;
    if (hProg) hProg.style.width = (224 * f).toFixed(1) + 'px';
    if (hKnob) hKnob.style.left = (hProgX + 224 * f - hKnobW / 2).toFixed(1) + 'px';
    $$('[data-h=hpos]').forEach(t => t.textContent = fmt(pos));
    const mp = pos * MDUR / DUR;
    $$('[data-h=mpos]').forEach(t => t.textContent = fmt(mp));
    $$('[data-h=mrem]').forEach(t => t.textContent = '\u2212' + fmt(MDUR - mp));
    bars.forEach((b, i) => { b.style.backgroundColor = (i + 0.5) / bars.length < f ? PINK : GREY; });
    $$('[data-h=pp] use').forEach(u => u.setAttribute('href', playing ? u.dataset.pause || u.getAttribute('href') : '#sPlay'));
    isl.classList.toggle('playing', playing && !reduce);
  }
  $$('[data-h=pp] use').forEach(u => u.dataset.pause = u.getAttribute('href'));

  // ------------------------------------------------------------ focus timer
  let running = true, left = 18 * 60 + 42, round = 2;
  const fUse = $$('[data-h=fpp] use'); fUse.forEach(u => u.dataset.pause = u.getAttribute('href'));
  function drawFocus() {
    $$('[data-h=ftime]').forEach(t => t.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0'));
    $$('[data-h=fleft]').forEach(t => t.textContent = Math.ceil(left / 60) + ' min left of 25');
    $$('[data-h=flabel]').forEach(t => t.textContent = running ? 'Pause' : 'Resume');
    fUse.forEach(u => u.setAttribute('href', running ? u.dataset.pause : '#sPlay'));
    $$('[data-page=focus] [data-h=Status] p').forEach(t => t.textContent = 'Round ' + round + ' of 4');
  }

  setInterval(() => {
    if (document.hidden) return;
    if (playing) { pos = (pos + 1) % DUR; drawMusic(); }
    if (running) { left = left > 0 ? left - 1 : 25 * 60; drawFocus(); }
  }, 1000);

  // ------------------------------------------------------------ clicks inside the island
  isl.addEventListener('click', e => {
    if (!open) return;
    const el = e.target.closest('[data-h]');
    if (!el || !isl.contains(el)) return;
    const h = el.dataset.h;
    if (h === 'Play' || h === 'pp' || (el.closest('[data-h=Play]'))) { playing = !playing; drawMusic(); return; }
    if (h === 'Pause' || el.closest('[data-h=Pause]')) { running = !running; drawFocus(); return; }
    if (h === 'Skip' || el.closest('[data-h=Skip]')) { round = round % 4 + 1; left = 25 * 60; running = true; drawFocus(); return; }
    const tg = el.closest('[data-h=Toggle]');
    if (tg) {
      const knob = tg.querySelector('div');
      const on = tg.dataset.on ? tg.dataset.on === '1' : true;
      if (!tg.dataset.c) tg.dataset.c = tg.style.background || tg.style.backgroundColor;
      tg.dataset.on = on ? '0' : '1';
      tg.style.background = on ? '#262626' : tg.dataset.c;
      if (knob) knob.style.left = (on ? 2 : 22) + 'px';
      return;
    }
    const ap = el.closest('[data-h="Approve plan"]');
    if (ap) {
      const card = ap.closest('[data-h="Needs you"]');
      const lbl = ap.querySelector('p'); if (lbl) lbl.textContent = 'Approved';
      if (card) card.querySelectorAll('[data-h="Request changes"]').forEach(x => x.classList.add('gone'));
      return;
    }
    const mr = el.closest('[data-h="Mark read"]');
    if (mr) { const d = mr.closest('[data-h=Done]'); if (d) d.classList.add('gone'); return; }
    // navigation: the innermost hook with a destination wins
    let n = el;
    while (n && isl.contains(n)) {
      const t = n.dataset.h && target(n.dataset.h);
      if (t) { go(t); return; }
      n = n.parentElement && n.parentElement.closest('[data-h]');
    }
  });
  // keyboard: tabs and tools are reachable with Tab
  $$('[data-h^="Tab/"],[data-h^="Tool/"]', isl).forEach(x => {
    x.tabIndex = 0; x.setAttribute('role', 'button');
    x.setAttribute('aria-label', x.dataset.h.split('/')[1]);
    x.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); x.click(); } });
    x.addEventListener('focus', () => setOpen(true));
  });

  // ------------------------------------------------------------ bento cards open their page in the demo
  $$('.card[data-go]').forEach(c => c.addEventListener('click', e => {
    e.preventDefault();
    go(c.dataset.go);
    screen.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
  }));

  // ------------------------------------------------------------ menu bar clock
  const clk = $('#clk');
  function tick() {
    if (!clk) return;
    const d = new Date();
    const day = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
    clk.textContent = day + '\u00a0\u00a0 ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  tick(); setInterval(tick, 20000);

  // ------------------------------------------------------------ start: closed for a beat, then the island opens
  addEventListener('resize', fit);
  fit(); drawMusic(); drawFocus();
  if (!reduce) {
    open = false; size();
    const io = new IntersectionObserver(es => {
      if (es.some(x => x.isIntersecting)) { io.disconnect(); setTimeout(() => setOpen(true), 500); }
    }, { threshold: 0.4 });
    io.observe(screen);
  }
})();
