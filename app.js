{
// ---- Data: edit here when the timetable changes ----
const COURSES = {
  CF:   {name: 'Cyber Forensics', code: 'CSE 4418', kind: 'Program elective 1', cr: 3, who: 'Dr K Krishna Prakasha', room: 'AB5 201'},
  SE:   {name: 'Software Engineering', code: 'CSE 3225', kind: 'Core, with lab', cr: 4, who: 'Mr Ranjith K', room: 'AB5 205', lab: 'CL 17', labWho: 'Mr Ranjith K, Dr Lella Kranthi Kumar'},
  EEFM: {name: 'Engineering Economics and Financial Management', short: 'Economics and Finance', code: 'HUM 3021', kind: 'Core', cr: 3, who: 'Visiting or new faculty', room: 'AB5 205'},
  ICM:  {name: 'Introduction to Composite Materials', short: 'Composite Materials', code: 'MIE 4311', kind: 'Open elective', cr: 3, who: 'Faculty not listed yet', rooms: ['208', '306']},
  NS:   {name: 'Network Security', code: 'CSE 4417', kind: 'Program elective 2', cr: 3, who: 'Dr Manoj T', room: 'AB5 201'},
  POC:  {name: 'Principles of Cryptography', short: 'Cryptography', code: 'CSE 3224', kind: 'Core, with lab', cr: 4, who: 'Dr Nisha P Shetty', room: 'AB5 205', lab: 'CL 03', labWho: 'Dr Nisha P Shetty, Dr Krishnaraj Chadaga'},
};
// day (0 = Monday), start, end, course, lab?
const CLASSES = [
  [0, '8:00', '9:00', 'CF'], [0, '9:00', '10:00', 'SE'], [0, '10:30', '11:30', 'EEFM'], [0, '11:30', '12:30', 'ICM'], [0, '14:00', '16:30', 'SE', 1],
  [1, '8:00', '10:30', 'POC', 1], [1, '14:00', '15:00', 'NS'], [1, '15:30', '16:30', 'SE'],
  [2, '8:00', '9:00', 'NS'], [2, '9:00', '10:00', 'POC'], [2, '10:30', '11:30', 'CF'], [2, '11:30', '12:30', 'SE'],
  [3, '14:00', '15:00', 'ICM'], [3, '15:30', '16:30', 'POC'],
  [4, '8:00', '9:00', 'EEFM'], [4, '9:00', '10:00', 'ICM'], [4, '10:30', '11:30', 'NS'], [4, '11:30', '12:30', 'POC'],
  [5, '14:00', '15:00', 'EEFM'], [5, '15:30', '16:30', 'CF'],
].map(([d, s, e, c, lab], i) => ({i, d, s: mins(s), e: mins(e), c, lab}));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const OPEN = 480, SHUT = 990, WEEK = 10080;

// ---- Helpers ----
function mins(t) { const [h, m] = t.split(':'); return h * 60 + +m; }
const $ = id => document.getElementById(id);
const clock = (m, ap = true) => `${(Math.floor(m / 60) + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')}${ap ? (m < 720 ? ' am' : ' pm') : ''}`;
const span = k => `${clock(k.s, (k.s < 720) !== (k.e < 720))} to ${clock(k.e)}`;
const long = m => { const d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), r = Math.floor(m % 60);
  return d ? `${d} d ${h} h` : h ? `${h} h${r ? ` ${r} min` : ''}` : `${r} min`; };
const short = c => COURSES[c].short || COURSES[c].name;
const title = k => k.lab ? short(k.c) + ' lab' : short(k.c);
const frac = m => (m - OPEN) / (SHUT - OPEN);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const narrow = matchMedia('(max-width: 760px)');
const EASE = 'cubic-bezier(.16,1,.3,1)';
const save = (k, v) => { try { localStorage.setItem('tt-' + k, v); } catch {} };
const load = k => { try { return localStorage.getItem('tt-' + k); } catch { return null; } };
// Minutes since Monday 00:00 in India, wherever the device is
const nowMin = () => { const t = new Date(Date.now() + 330 * 60000);
  return (t.getUTCDay() + 6) % 7 * 1440 + t.getUTCHours() * 60 + t.getUTCMinutes() + t.getUTCSeconds() / 60; };

let icmRoom = COURSES.ICM.rooms.includes(load('room')) ? load('room') : null;
let view = ['day', 'week'].includes(load('view')) ? load('view') : narrow.matches ? 'day' : 'week';
let pick = null;      // class shown on the sign, or null to follow the clock
let hit = null;       // highlighted course
let day = 0;          // day shown in day view
let shown = -1, liveWas = null, dayLock = 0;

const place = k => { // [building, [numbers]]
  if (k.lab) return COURSES[k.c].lab.split(' ').map((x, i) => i ? [x] : x);
  if (k.c === 'ICM') return ['AB5', icmRoom ? [icmRoom] : COURSES.ICM.rooms];
  const [b, n] = COURSES[k.c].room.split(' '); return [b, [n]];
};
const roomText = k => { const [b, n] = place(k); return `${b}${k.lab ? '-' : ' '}${n.join(' or ')}`; };
const state = () => { const t = nowMin();
  const live = CLASSES.find(k => t >= k.d * 1440 + k.s && t < k.d * 1440 + k.e);
  const until = k => (k.d * 1440 + k.s - t + WEEK) % WEEK;
  const next = CLASSES.reduce((a, b) => until(b) < until(a) ? b : a);
  return {t, today: Math.floor(t / 1440), live, next, until, cur: live || next}; };

// ---- Sign ----
function paint(k, from) {
  const col = getComputedStyle(document.documentElement).getPropertyValue('--' + k.c).trim();
  const f = document.createElement('div'); f.style.background = col; $('fields').append(f);
  document.querySelector('meta[name=theme-color]').content = col;
  const done = () => { while (f.previousSibling) f.previousSibling.remove(); };
  if (from && !calm.matches) {
    const r = from.getBoundingClientRect(), h = $('sign').getBoundingClientRect();
    const at = `${r.left + r.width / 2 - h.left}px ${r.top + r.height / 2 - h.top}px`;
    f.animate({clipPath: [`circle(0 at ${at})`, `circle(150% at ${at})`]}, {duration: 750, easing: 'cubic-bezier(.5,0,.2,1)'}).finished.then(done, done);
  } else done();
}
function sign(from, dir = 1) {
  const st = state(), k = pick === null ? st.cur : CLASSES[pick];
  if (shown !== k.i || from === 'room') {
    shown = k.i; paint(k, from === 'room' ? null : from);
    $('name').textContent = COURSES[k.c].name + (k.lab ? ' lab' : '');
    const [b, n] = place(k);
    $('room').className = n.length > 1 ? 'two' : '';
    $('room').setAttribute('role', 'img'); $('room').setAttribute('aria-label', 'Room ' + roomText(k));
    $('room').innerHTML = `<small>${b}</small>` + n.map(x => `<div>${[...x].map(c => `<span>${c}</span>`).join('')}</div>`).join('');
    if (!calm.matches) {
      $('room').querySelectorAll('span').forEach((e, i) => e.animate({transform: [`translateY(${dir * 105}%)`, 'none']}, {duration: 900, delay: 80 + i * 70, easing: EASE, fill: 'backwards'}));
      [$('status'), $('name'), $('meta')].forEach((e, i) => e.animate({transform: [`translateX(${dir * 48}px)`, 'none'], opacity: [0, 1]}, {duration: 650, delay: 60 + i * 50, easing: EASE, fill: 'backwards'}));
    }
  }
  const isLive = st.live === k, u = st.until(k);
  const end = k.d * 1440 + k.e - st.t;
  const count = m => m < 60 ? `${Math.floor(m)}:${String(Math.floor(m * 60 % 60)).padStart(2, '0')}` : long(m);
  $('status').textContent = isLive ? `On now, ${count(end)} left` : `${k === st.next ? 'Next class' : 'Starts'} in ${count(u)}`;
  const when = k.d === st.today && (isLive || u < 1440) ? 'Today' : k.d === (st.today + 1) % 7 ? 'Tomorrow' : DAYS[k.d];
  $('meta').textContent = `${when}, ${span(k)}. ${k.lab ? COURSES[k.c].labWho : COURSES[k.c].who}`;
  $('now').hidden = k === st.cur;
  const a = CLASSES[(k.i + 1) % CLASSES.length];
  $('after').innerHTML = `Then ${title(a)}<br>${a.d === k.d ? '' : DAYS[a.d].slice(0, 3) + ' '}${clock(a.s)}, ${roomText(a)}`;
  $('bar').hidden = !isLive;
  if (isLive) $('bar').firstElementChild.style.transform = `scaleX(${1 - end / (k.e - k.s)})`;
  return st;
}
function step(n, el) { pick = (shown + n + CLASSES.length) % CLASSES.length; if (pick === state().cur.i) pick = null; sign(el, n); }
$('prev').onclick = e => step(-1, e.currentTarget);
$('next').onclick = e => step(1, e.currentTarget);
$('now').onclick = e => { const b = e.currentTarget; pick = null; sign(b, -1); $('next').focus({preventScroll: true}); };
let sx = null, sy;
$('sign').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
$('sign').addEventListener('touchend', e => { const t = e.changedTouches[0], dx = t.clientX - sx;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(t.clientY - sy)) step(dx < 0 ? 1 : -1, dx < 0 ? $('next') : $('prev')); }, {passive: true});

// ---- Board ----
const label = k => `${title(k)}, ${DAYS[k.d]} ${span(k)}, ${roomText(k)}`;
const cls = k => `class="cls${hit === k.c ? ' hit' : ''}" data-k="${k.i}" aria-label="${label(k)}"`;
function weekHTML() {
  return `<div class="week"><div class="axis" aria-hidden="true"><em></em><div>${[480, 540, 630, 690, 750, 840, 930].map(m => `<span style="--a:${frac(m)}">${clock(m, false)}</span>`).join('')}</div></div>` +
    DAYS.slice(0, 6).map((n, d) => `<div class="row" data-d="${d}"><button data-day="${d}" aria-label="Open ${n}"><s>${n}</s><span>${n.slice(0, 3)}</span></button><div class="lane">${
      CLASSES.filter(k => k.d === d).map(k => `<button ${cls(k)} style="--c:var(--${k.c});--a:${frac(k.s)};--b:${(k.e - k.s) / (SHUT - OPEN)};--n:${k.i}"><b><s>${title(k)}</s><u>${k.c}${k.lab ? '<br>lab' : ''}</u></b><span><s>${place(k)[0]}${k.lab ? '-' : ' '}</s>${place(k)[1].join(' / ')}</span></button>`).join('')
    }</div></div>`).join('') + '</div>';
}
function dayHTML() {
  const free = (s, e, text) => `<div class="free${e - s <= 30 ? ' short' : ''}" style="--d:${e - s}">${text}</div>`;
  return `<div class="tabs" role="tablist" aria-label="Day" style="--i:${day}">${DAYS.slice(0, 6).map((n, d) => `<button role="tab" id="tab-${d}" aria-controls="day-${d}" data-tab="${d}"><s>${n}</s><u>${n.slice(0, 3)}</u></button>`).join('')}<i></i></div><div class="days">` +
    DAYS.slice(0, 6).map((n, d) => { let t = OPEN, h = '';
      for (const k of CLASSES.filter(k => k.d === d)) {
        if (k.s > t) h += free(t, k.s, t === OPEN ? `Free until ${clock(k.s)}` : k.s - t <= 30 ? 'Break' : `Free until ${clock(k.s)}, lunch from 12:30`);
        h += `<button ${cls(k)} style="--c:var(--${k.c});--d:${k.e - k.s};--n:${k.i % 6}"><b>${title(k)}</b><span class="rm">${place(k)[0]}${k.lab ? '-' : ' '}${place(k)[1].join('<br> or ')}</span><span>${span(k)}</span></button>`;
        t = k.e;
      }
      if (t < SHUT) h += free(t, SHUT, `Done for the day at ${clock(t)}`);
      return `<div class="day" role="tabpanel" id="day-${d}" aria-labelledby="tab-${d}">${h}</div>`; }).join('') + '</div>';
}
function tabs() {
  const t = $('board').querySelector('.tabs'); if (!t) return;
  t.style.setProperty('--i', day);
  t.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-selected', i === day); b.tabIndex = i === day ? 0 : -1; });
  $('board').querySelectorAll('.day').forEach((p, i) => p.inert = i !== day);
  const s = $('board').querySelector('.days');
  s.style.height = narrow.matches ? $('day-' + day).offsetHeight + 12 + 'px' : '';
}
function goDay(d, smooth = true) {
  day = d; tabs();
  const s = $('board').querySelector('.days'); if (!s) return;
  clearTimeout(dayLock); dayLock = setTimeout(() => dayLock = 0, smooth ? 700 : 80);
  s.scrollTo({left: d * s.clientWidth, behavior: smooth && !calm.matches ? 'smooth' : 'instant'});
}
function board() {
  $('board').innerHTML = view === 'week' ? weekHTML() : dayHTML();
  $('board').classList.toggle('dim', !!hit);
  document.querySelectorAll('#view button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === view));
  const s = $('board').querySelector('.days');
  if (s) { goDay(day, false);
    s.onscroll = () => { if (dayLock) return; const d = Math.round(s.scrollLeft / s.clientWidth); if (d !== day) { day = d; tabs(); } }; }
  mark(state());
}
function mark(st) { // now line and live outline
  const b = $('board');
  b.querySelectorAll('.cls').forEach(e => e.classList.toggle('live', +e.dataset.k === st.live?.i));
  b.querySelectorAll('.row').forEach(r => { const on = +r.dataset.d === st.today, m = st.t % 1440; r.classList.toggle('today', on);
    let l = r.querySelector('.line');
    if (on && m >= OPEN && m <= SHUT) { if (!l) { l = document.createElement('div'); l.className = 'line'; r.lastElementChild.append(l); } l.style.setProperty('--a', frac(m)); }
    else l?.remove(); });
}
function swap(v, then) {
  if (v === view) return;
  const name = on => $('board').querySelectorAll(view === 'week' ? '.cls' : `#day-${day} .cls`).forEach(e => e.style.viewTransitionName = on ? 'k' + e.dataset.k : '');
  const go = () => { view = v; save('view', v); board(); then?.(); };
  $('board').classList.remove('grow');
  if (!document.startViewTransition || calm.matches) return go();
  name(1);
  document.startViewTransition(() => { go(); name(1); }).finished.finally(() => name(0));
}
$('view').onclick = e => { const b = e.target.closest('button'); if (b) swap(b.dataset.view); };
$('board').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) info(CLASSES[b.dataset.k]);
  else if (b.dataset.tab) goDay(+b.dataset.tab);
  else { day = +b.dataset.day; swap('day', () => $('tab-' + day).focus({preventScroll: true})); } };
$('board').onkeydown = e => { if (!e.target.dataset.tab) return;
  const n = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!n) return;
  e.preventDefault(); goDay((day + n + 6) % 6); $('tab-' + day).focus({preventScroll: true}); };
addEventListener('resize', () => { if (view === 'day') goDay(day, false); });

$('chips').innerHTML = Object.keys(COURSES).map(c => `<button data-c="${c}" aria-pressed="false" style="--c:var(--${c})"><i></i>${short(c)}</button>`).join('');
$('chips').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  hit = hit === b.dataset.c ? null : b.dataset.c;
  $('chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === hit));
  $('board').classList.toggle('dim', !!hit);
  $('board').querySelectorAll('.cls').forEach(x => x.classList.toggle('hit', CLASSES[x.dataset.k].c === hit)); };

// ---- Courses, details, room choice ----
const seg = () => COURSES.ICM.rooms.map(r => `<button data-room="${r}" aria-pressed="${r === icmRoom}">AB5 ${r}</button>`).join('');
const times = c => `<dl>${CLASSES.filter(k => k.c === c).map(k => `<dt>${DAYS[k.d].slice(0, 3)}</dt><dd><span>${span(k)}${k.lab ? ', lab' : ''}</span><b>${roomText(k).replace(' or ', '/')}</b></dd>`).join('')}</dl>`;
function tiles() {
  $('tiles').innerHTML = Object.entries(COURSES).map(([c, o]) => `<article class="tile" style="--c:var(--${c})"><p class="code">${o.code}, ${o.cr} credits</p><h3>${o.name}</h3><p>${o.kind}<br>${o.who}${o.lab ? `<br>Lab: ${o.labWho}` : ''}</p>${c === 'ICM' ? `<div class="seg rooms" role="group" aria-label="Your room" style="align-self:start">${seg()}</div>` : ''}${times(c)}</article>`).join('');
  $('ask').hidden = !!icmRoom; $('ask').querySelector('.rooms').innerHTML = seg();
}
let open = null;
function info(k) {
  open = k; const o = COURSES[k.c], d = $('info'), [b, n] = place(k);
  d.style.setProperty('--c', `var(--${k.c})`);
  d.innerHTML = `<div class="top"><h3 id="info-name">${o.name}${k.lab ? ' lab' : ''}</h3><button class="x" aria-label="Close" autofocus><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
    <div class="big"><small>${b}</small>${n.join(' / ')}</div><p><b>${DAYS[k.d]}, ${span(k)}</b><br>${k.lab ? o.labWho : o.who}<br>${o.code}, ${o.kind.toLowerCase()}</p>
    ${k.c === 'ICM' ? `<div class="seg rooms" role="group" aria-label="Your room">${seg()}</div>` : ''}${times(k.c)}`;
  if (!d.open) d.showModal();
}
$('info').onclick = e => { if (e.target === $('info') || e.target.closest('.x')) $('info').close(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (!b) return;
  const box = b.closest('dialog') || b.closest('#tiles');
  icmRoom = b.dataset.room; save('room', icmRoom); $('board').classList.remove('grow');
  tiles(); board(); if (CLASSES[shown].c === 'ICM') sign('room');
  if (b.closest('dialog')) info(open);
  box?.querySelector(`[data-room="${icmRoom}"]`)?.focus({preventScroll: true}); });

// ---- Start ----
const st0 = sign();
const ahead = st0.cur; day = ahead.d;
tiles(); $('board').classList.add('grow'); board();
setTimeout(() => $('board').classList.remove('grow'), 1400);
liveWas = st0.cur.i;
setInterval(() => { const st = state();
  if (st.cur.i !== liveWas) { liveWas = st.cur.i; if (pick === liveWas) pick = null; }
  sign(pick === null && st.cur.i !== shown ? $('next') : null); mark(st); }, 1000);
if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
}
