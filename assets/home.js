/* islang.xyz — the live island demo, bento shortcuts and the FAQ. Sample data only; nothing is sent anywhere. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phone = matchMedia('(max-width: 759px)');
  const screen = $('#screen'), box = $('#islbox'), isl = $('#isl'), toastEl = $('.toast', isl);
  if (!isl) return;
  const pages = Object.fromEntries($$('.pg', isl).map(p => [p.dataset.page, p]));
  const LABEL = {home: 'Home', ai: 'Agents', focus: 'Focus', capture: 'Capture', clipboard: 'Clipboard', modes: 'Modes', cleaner: 'Cleaner', media: 'Music', reminders: 'Reminders', inbox: 'Inbox', clock: 'World clock'};
  let state = 'closed', cur = 'home', touched = false;

  /* ---------- fit the island to the stage ---------- */
  function fit() {
    const w = screen.clientWidth;
    const s = Math.min(1, (w - 30) / 680);
    box.style.setProperty('--s', s.toFixed(4));
    screen.classList.toggle('compact', s < 0.8);
    screen.classList.toggle('nobar', w < 1000);
    screen.style.height = s >= 1 ? '' : Math.round(Math.max(300, 581 * s)) + 'px';
  }
  fit();
  addEventListener('resize', fit, {passive: true});

  /* ---------- open, close, switch page ---------- */
  function setPage(k) {
    if (!pages[k]) return;
    cur = k;
    for (const [n, p] of Object.entries(pages)) {
      const on = n === k;
      p.classList.toggle('on', on);
      p.setAttribute('aria-hidden', String(!(on && state === 'open')));
    }
    isl.style.setProperty('--h', pages[k].style.height);
    const chip = k === 'clock' ? 'reminders' : k;
    $$('.chips button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.go === chip)));
  }
  function open(k) {
    setPage(k || cur);
    state = 'open';
    isl.dataset.state = 'open';
    isl.removeAttribute('role'); isl.removeAttribute('tabindex'); isl.removeAttribute('aria-label');
    isl.setAttribute('aria-expanded', 'true');
    pages[cur].setAttribute('aria-hidden', 'false');
  }
  function close() {
    state = 'closed';
    isl.dataset.state = 'closed';
    isl.setAttribute('role', 'button'); isl.setAttribute('tabindex', '0');
    isl.setAttribute('aria-label', 'Islang island. Press to open.');
    isl.setAttribute('aria-expanded', 'false');
    Object.values(pages).forEach(p => p.setAttribute('aria-hidden', 'true'));
  }
  setPage('home');

  isl.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && state === 'closed') { touched = true; open(); } });
  isl.addEventListener('click', () => { if (state === 'closed') { touched = true; open(); } });
  isl.addEventListener('keydown', e => {
    if (state === 'closed' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); touched = true; open(); }
  });
  screen.addEventListener('click', e => { if (!isl.contains(e.target) && state === 'open') { touched = true; close(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && state === 'open') { close(); isl.focus(); } });

  // open on its own the first time the stage comes into view
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => {
      if (es.some(x => x.isIntersecting)) { io.disconnect(); setTimeout(() => { if (!touched) open('home'); }, reduce ? 0 : 700); }
    }, {threshold: 0.45});
    io.observe(screen);
  } else open('home');

  /* ---------- make the converted layers usable ---------- */
  const txt = el => (el.textContent || '').trim();
  const tabName = el => el.dataset.h.slice(4);
  $$('[data-h^="Tab/"]', isl).forEach(t => {
    t.setAttribute('role', 'button'); t.tabIndex = 0;
    t.setAttribute('aria-label', LABEL[tabName(t)] || tabName(t));
  });
  $$('[data-h=Toggle],[data-h=Checkbox],[data-h=Play],[data-h=Segment],[data-h=Button]', isl).forEach(el => {
    el.setAttribute('role', el.dataset.h === 'Toggle' || el.dataset.h === 'Checkbox' ? 'switch' : 'button');
    el.tabIndex = 0;
    const label = txt(el) || (el.dataset.h === 'Play' ? 'Play or pause' : el.dataset.h === 'Checkbox' ? 'Done' : 'Switch');
    el.setAttribute('aria-label', label);
  });
  $$('[data-h=Toggle]', isl).forEach(t => { const k = t.firstElementChild; t.setAttribute('aria-checked', String(!!k && parseFloat(k.style.left) > 6)); });
  $$('[data-h=Checkbox]', isl).forEach(c => c.setAttribute('aria-checked', String(!!$('use', c))));
  isl.addEventListener('keydown', e => {
    if (state !== 'open' || !(e.key === 'Enter' || e.key === ' ')) return;
    const t = e.target.closest('[data-h]');
    if (t && t.tabIndex === 0) { e.preventDefault(); t.click(); }
  });

  let tt;
  function toast(m) {
    toastEl.textContent = m; toastEl.classList.add('on');
    clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 1600);
  }

  /* ---------- music ---------- */
  let playing = true, elapsed = 80;
  const DUR = 204;
  const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  const players = $$('[data-h="Now playing"],[data-h=Player]', isl).map(c => {
    const prog = $('[data-h=Progress]', c);
    return {
      fill: prog && prog.firstElementChild, track: prog,
      time: $$('p.t', c).find(p => /^\d+:\d\d$/.test(txt(p))),
      icons: $$('[data-h=Play] use', c)
    };
  });
  const pauseHref = players.length && players[0].icons[0] ? players[0].icons[0].getAttribute('href') : '';
  function drawMusic() {
    for (const p of players) {
      if (p.fill && p.track) p.fill.style.width = (parseFloat(p.track.style.width) * elapsed / DUR).toFixed(1) + 'px';
      if (p.time) p.time.textContent = fmt(elapsed);
      p.icons.forEach(u => u.setAttribute('href', playing ? pauseHref : '#sPlay'));
    }
    isl.classList.toggle('playing', playing);
  }
  drawMusic();

  /* ---------- focus timer ---------- */
  const focusPg = pages.focus;
  const ring = focusPg && $('[data-h=Ring]', focusPg);
  const timerTxt = ring && $$('p.t', ring).find(p => /^\d\d:\d\d$/.test(txt(p)));
  let total = 25 * 60, left = 18 * 60 + 42, running = true;
  const C = 2 * Math.PI * 91.65;
  let circle;
  if (ring) {
    const arc = $('[data-h=arc]', ring); if (arc) arc.style.display = 'none';
    ring.insertAdjacentHTML('beforeend', '<svg class="v ringsvg" viewBox="0 0 188 188" style="left:0;top:0;width:188px;height:188px" aria-hidden="true"><circle cx="94" cy="94" r="91.65" fill="none" stroke="#F2A33C" stroke-width="4.7" transform="rotate(-90 94 94)"/></svg>');
    circle = $('.ringsvg circle', ring);
  }
  function drawFocus() {
    if (timerTxt) timerTxt.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    if (circle) circle.setAttribute('stroke-dasharray', (C * left / total).toFixed(2) + ' ' + C.toFixed(2));
  }
  drawFocus();
  const btnByText = (root, re) => $$('[data-h=Button]', root).find(b => re.test(txt(b)));
  function setRunLabel() {
    const b = focusPg && $$('[data-h=Button]', focusPg).find(x => /^(Pause|Start|Resume)$/.test(txt(x)));
    const p = b && $('p.t', b); if (p) p.textContent = running ? 'Pause' : 'Resume';
  }

  setInterval(() => {
    if (document.hidden) return;
    if (playing) { elapsed = (elapsed + 1) % DUR; drawMusic(); }
    if (running) { left = left > 0 ? left - 1 : total; drawFocus(); }
  }, 1000);

  /* ---------- clicks inside the open island ---------- */
  function flipToggle(t) {
    const knob = t.firstElementChild; if (!knob) return;
    const on = parseFloat(knob.style.left) > 6;
    t.style.background = on ? 'rgba(255,255,255,.11)' : '#f2a33c';
    knob.style.left = on ? '2px' : (parseFloat(t.style.width) - parseFloat(knob.style.width) - 2) + 'px';
    t.setAttribute('aria-checked', String(!on));
  }
  const checkSym = (() => { const c = $('[data-h=Checkbox] use', isl); return c ? c.getAttribute('href') : ''; })();
  function flipTask(task) {
    const cb = $('[data-h=Checkbox]', task), title = $$('p.t', task)[0];
    if (!cb) return;
    const done = !!$('use', cb);
    if (done) { cb.innerHTML = ''; cb.style.background = ''; cb.style.boxShadow = 'inset 0 0 0 1px rgba(255,255,255,.36)'; }
    else { cb.style.background = '#f2a33c'; cb.style.boxShadow = 'none'; cb.innerHTML = '<svg class="v" style="left:3px;top:3px;width:10px;height:10px" aria-hidden="true"><use href="' + checkSym + '"/></svg>'; }
    if (title) { title.style.textDecoration = done ? 'none' : 'line-through'; title.style.color = done ? '#fff' : 'rgba(255,255,255,.36)'; }
    cb.setAttribute('aria-checked', String(!done));
    const pg = task.closest('.pg'), cnt = pg && $$('p.t', pg).find(p => /^\d+ of \d+ done$/.test(txt(p)));
    if (cnt) { const all = $$('[data-h=Checkbox]', pg); cnt.textContent = all.filter(c => $('use', c)).length + ' of ' + all.length + ' done'; }
  }
  function selectSegment(seg) {
    const group = seg.parentElement;
    const segs = $$(':scope > [data-h=Segment]', group);
    const on = segs.find(s => s.style.background);
    const onBg = on ? on.style.background : 'rgba(255,255,255,.11)';
    segs.forEach(s => {
      const sel = s === seg;
      s.style.background = sel ? onBg : '';
      $$('p.t', s).forEach(p => { p.style.color = sel ? '#fff' : 'rgba(255,255,255,.6)'; });
    });
    return txt(seg);
  }

  isl.addEventListener('click', e => {
    if (state !== 'open') return;
    const el = e.target.closest('[data-h]');
    if (!el || !isl.contains(el)) return;
    const h = el.dataset.h, page = el.closest('.pg') && el.closest('.pg').dataset.page;
    if (h.startsWith('Tab/')) { setPage(tabName(el)); return; }
    const hit = sel => e.target.closest(sel);
    if (hit('[data-h=Play]')) { playing = !playing; drawMusic(); return; }
    if (hit('[data-h=Toggle]')) { flipToggle(hit('[data-h=Toggle]')); return; }
    if (hit('[data-h=Task]')) { flipTask(hit('[data-h=Task]')); return; }
    if (hit('[data-h=Segment]')) {
      const label = selectSegment(hit('[data-h=Segment]'));
      if (page === 'reminders' && /World clock/.test(label)) setPage('clock');
      else if (page === 'clock' && /Reminders/.test(label)) setPage('reminders');
      else if (page === 'focus') {
        const m = label.match(/(\d+)/); if (m) { total = +m[1] * 60; left = total; running = true; setRunLabel(); drawFocus(); }
      }
      return;
    }
    const btn = hit('[data-h=Button]');
    if (btn) {
      const label = txt(btn);
      const p = $('p.t', btn);
      if (/^(Pause|Resume|Start)$/.test(label)) { running = !running; setRunLabel(); return; }
      if (label === 'Skip') { left = 5 * 60; total = 5 * 60; running = true; setRunLabel(); drawFocus(); toast('Short break: 5 min'); return; }
      if (label === 'Approve plan') { if (p) p.textContent = 'Approved'; toast('Plan approved. Claude carries on.'); return; }
      if (label === 'Request changes') { toast('Type what to change below'); return; }
      if (/^Clean/.test(label)) { toast('Moved to the Trash, nothing else touched'); return; }
      if (label === 'Review') { toast('Every item is listed before it goes'); return; }
      if (page === 'inbox') { toast('Sent to Aziz: “' + label + '”'); return; }
      toast(label);
      return;
    }
    if (hit('[data-h=Area],[data-h=Window],[data-h=Screen]')) { toast(page === 'capture' ? 'Saved to Desktop' : 'Done'); return; }
    if (page === 'modes' && hit('[data-h=Work],[data-h=Home],[data-h=Sleep],[data-h=Focus]')) {
      const card = hit('[data-h=Work],[data-h=Home],[data-h=Sleep],[data-h=Focus]'); toast(card.dataset.h + ' mode is on'); return;
    }
    const row = e.target.closest('[data-h=Items] > div');
    if (row) { toast('Copied'); return; }
  });

  /* ---------- chips and bento tiles open a page in the demo ---------- */
  $$('.chips button').forEach(b => b.addEventListener('click', () => { touched = true; open(b.dataset.go); }));
  $$('a.tile[data-go]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    touched = true;
    const go = a.dataset.go;
    $('#demo').scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'});
    setTimeout(() => open(go), reduce ? 0 : 450);
    history.replaceState(null, '', '#demo');
  }));

  /* ---------- bento panels follow the tile width ---------- */
  const panels = $$('.pn');
  function fitPanels() {
    for (const pn of panels) {
      const tile = pn.parentElement, w = tile.clientWidth;
      const k = phone.matches ? parseFloat(pn.style.getPropertyValue('--ps') || 0) * w / 350 : Math.min(1.25, w / parseFloat(pn.dataset.dw));
      pn.style.setProperty('--k', k.toFixed(4));
    }
  }
  fitPanels();
  if ('ResizeObserver' in window) new ResizeObserver(fitPanels).observe($('.grid'));
  else addEventListener('resize', fitPanels);

  /* ---------- the menu bar shows your own time ---------- */
  if (!/Mac|iPhone|iPad/.test(navigator.userAgent)) { const a = $('.apple'); if (a) a.style.visibility = 'hidden'; }
  const clock = $('#clock');
  function tick() {
    const d = new Date();
    const day = d.toLocaleDateString('en-GB', {weekday: 'short', day: 'numeric', month: 'short'}).replace(',', '');
    const t = d.toLocaleTimeString('en-GB', {hour: '2-digit', minute: '2-digit'});
    if (clock) clock.innerHTML = day + '&nbsp;&nbsp;&nbsp;' + t;
  }
  tick(); setInterval(tick, 20000);

  /* ---------- FAQ: animate open and close ---------- */
  $$('.list details').forEach(d => {
    const sum = $('summary', d), body = $('.ans', d);
    sum.addEventListener('click', e => {
      if (reduce) return;
      e.preventDefault();
      if (d.dataset.busy) return; d.dataset.busy = 1;
      const start = d.offsetHeight;
      if (d.open) {
        const end = sum.offsetHeight + 1;
        d.style.overflow = 'hidden';
        d.classList.add('closing');
        d.animate({height: [start + 'px', end + 'px']}, {duration: 300, easing: 'cubic-bezier(.3,.7,.2,1)'}).onfinish = () => { d.open = false; d.style.overflow = ''; d.classList.remove('closing'); delete d.dataset.busy; };
      } else {
        d.open = true; const end = d.offsetHeight;
        d.style.overflow = 'hidden';
        body.animate({opacity: [0, 1], transform: ['translateY(-4px)', 'none']}, {duration: 320, easing: 'ease-out'});
        d.animate({height: [start + 'px', end + 'px']}, {duration: 340, easing: 'cubic-bezier(.3,.7,.2,1)'}).onfinish = () => { d.style.overflow = ''; delete d.dataset.busy; };
      }
    });
  });
})();
