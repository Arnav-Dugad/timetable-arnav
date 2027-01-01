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
const OPEN = 480, SHUT = 990;

// Academic calendar, even semester 2027. kind: off = no classes, exam = no classes,
// sat = runs the Saturday timetable, fest = festival (calendar does not cancel classes), info = a date to know
const START = '2027-01-02', LAST = '2027-04-21';
const DATES = [
  ['2027-01-02', '', 'info', 'VI semester classes start'],
  ['2027-01-16', '', 'off', 'Holiday'],
  ['2027-01-26', '', 'off', 'Republic Day'],
  ['2027-02-04', '2027-02-06', 'info', 'First class committee meeting'],
  ['2027-02-17', '2027-02-19', 'fest', 'Revels'],
  ['2027-02-20', '', 'off', 'Holiday, Revels'],
  ['2027-03-01', '2027-03-06', 'exam', 'Mid-term exams'],
  ['2027-03-10', '', 'off', 'Ramzan', 'Date may change'],
  ['2027-03-13', '', 'info', 'Last date to apply for the mid-term re-test'],
  ['2027-03-15', '', 'sat', 'Saturday timetable'],
  ['2027-03-15', '2027-03-16', 'info', 'Mid-term answer script view'],
  ['2027-03-19', '2027-04-19', 'info', 'Mid-term re-test window', 'Tentative'],
  ['2027-03-20', '', 'off', 'Holiday'],
  ['2027-03-22', '', 'off', 'Holi', 'Holiday for students'],
  ['2027-03-23', '2027-03-25', 'info', 'Second class committee meeting'],
  ['2027-03-26', '', 'off', 'Good Friday'],
  ['2027-04-05', '2027-04-09', 'fest', 'Utsav'],
  ['2027-04-13', '', 'sat', 'Saturday timetable'],
  ['2027-04-17', '', 'off', 'Holiday'],
  ['2027-04-21', '', 'info', 'Last instructional day'],
  ['2027-04-23', '', 'info', 'Last day for finalizing internal marks'],
  ['2027-04-24', '2027-05-08', 'exam', 'End semester exams'],
  ['2027-05-01', '', 'off', 'May Day'],
  ['2027-05-10', '', 'info', 'Summer labs start'],
  ['2027-05-12', '2027-05-13', 'info', 'Answer script view, round 1'],
  ['2027-05-15', '', 'off', 'Holiday, answer script view round 2'],
  ['2027-05-17', '', 'off', 'Bakrid', 'Holiday for students, date may change'],
  ['2027-05-24', '', 'info', 'End semester results'],
  ['2027-05-28', '2027-06-01', 'info', 'Registration for makeup exams'],
  ['2027-06-12', '2027-06-26', 'info', 'Makeup exams'],
  ['2027-07-22', '', 'info', 'VII semester classes start'],
].map(([a, b, kind, text, note]) => ({a: num(a), b: num(b || a), kind, text, note}));

// ---- Helpers ----
// Calendar days are whole numbers (days since 1970), so no time zone can shift them
function num(iso) { return Date.parse(iso + 'T00:00Z') / 864e5; }
const wday = n => (n + 3) % 7;
const fmt = (n, o = {day: 'numeric', month: 'short'}) => new Intl.DateTimeFormat('en-GB', {...o, timeZone: 'UTC'}).format(n * 864e5);
const on = (n, ...kinds) => DATES.find(e => n >= e.a && n <= e.b && kinds.includes(e.kind));
const inTerm = n => n >= num(START) && n <= num(LAST);
// What a date holds: why it is off, and whose weekday pattern it runs
const plan = n => { const off = wday(n) === 6 ? {text: 'Sunday'} : on(n, 'off', 'exam'), sat = on(n, 'sat');
  return {off, note: off || sat || on(n, 'fest'), list: CLASSES.filter(k => k.d === (sat ? 5 : wday(n))), runs: inTerm(n) && !off}; };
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
// Minutes since 1970 on a clock in India, wherever the device is
const nowMin = () => Date.now() / 60000 + 330;
// Every class of the semester, in order
const ALL = [];
for (let n = num(START); n <= num(LAST); n++) if (plan(n).runs)
  for (const k of plan(n).list) ALL.push({...k, id: ALL.length, n, d: wday(n), at: n * 1440 + k.s, end: n * 1440 + k.e});

let icmRoom = COURSES.ICM.rooms.includes(load('room')) ? load('room') : null;
let view = ['day', 'week'].includes(load('view')) ? load('view') : narrow.matches ? 'day' : 'week';
let pick = null;      // class shown on the sign, or null to follow the clock
let hit = null;       // highlighted course
let day = 0;          // day shown in day view
let shown = null, curWas, week = null, dayLock = 0;

const place = k => { // [building, [numbers]]
  if (k.lab) return COURSES[k.c].lab.split(' ').map((x, i) => i ? [x] : x);
  if (k.c === 'ICM') return ['AB5', icmRoom ? [icmRoom] : COURSES.ICM.rooms];
  const [b, n] = COURSES[k.c].room.split(' '); return [b, [n]];
};
const roomText = k => { const [b, n] = place(k); return `${b}${k.lab ? '-' : ' '}${n.join(' or ')}`; };
const state = () => { const t = nowMin(), live = ALL.find(k => t >= k.at && t < k.end), next = ALL.find(k => k.at > t);
  return {t, today: Math.floor(t / 1440), live, next, cur: live || next}; };
// After the last class the sign turns to exams, then to next semester
const coda = today => { const ex = DATES.find(e => e.text === 'End semester exams'), vii = DATES.at(-1);
  const e = today < ex.a ? {n: ex.a, name: 'End semester exams', say: 'Exams start', meta: `They run until ${fmt(ex.b, {day: 'numeric', month: 'long'})}.`}
    : today <= ex.b ? {n: ex.b, name: 'End semester exams', say: 'Exams end', meta: 'Classes are over. Good luck.'}
    : {n: vii.a, name: 'VI semester is over', say: 'VII semester starts', meta: 'This timetable has finished.'};
  const left = e.n - today; return {...e, c: 'ICM', say: left > 0 ? `${e.say} in ${left} day${left > 1 ? 's' : ''}` : left ? 'All done' : `${e.say} today`}; };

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
  const st = state(), k = pick === null ? st.cur : ALL[pick], end = k ? null : coda(st.today), key = k ? k.id : end.name + end.n;
  if (shown !== key || from === 'room') {
    shown = key; paint(k || end, from === 'room' ? null : from);
    $('name').textContent = k ? COURSES[k.c].name + (k.lab ? ' lab' : '') : end.name;
    const [b, n] = k ? place(k) : [fmt(end.n, {month: 'long'}), [fmt(end.n, {day: 'numeric'})]];
    $('room').className = n.length > 1 ? 'two' : '';
    $('room').setAttribute('role', 'img'); $('room').setAttribute('aria-label', k ? 'Room ' + roomText(k) : n[0] + ' ' + b);
    $('room').innerHTML = `<small>${b}</small>` + n.map(x => `<div>${[...x].map(c => `<span>${c}</span>`).join('')}</div>`).join('');
    if (!calm.matches) {
      $('room').querySelectorAll('span').forEach((e, i) => e.animate({transform: [`translateY(${dir * 105}%)`, 'none']}, {duration: 900, delay: 80 + i * 70, easing: EASE, fill: 'backwards'}));
      [$('status'), $('name'), $('meta')].forEach((e, i) => e.animate({transform: [`translateX(${dir * 48}px)`, 'none'], opacity: [0, 1]}, {duration: 650, delay: 60 + i * 50, easing: EASE, fill: 'backwards'}));
    }
  }
  const isLive = k && st.live === k;
  $('now').hidden = !k || k === st.cur; $('bar').hidden = !isLive;
  if (k) {
    const count = m => m < 60 ? `${Math.floor(m)}:${String(Math.floor(m * 60 % 60)).padStart(2, '0')}` : long(Math.ceil(m));
    const why = k === st.next && inTerm(st.today) && plan(st.today).off, name = why && why.text !== 'Sunday' ? why.text + ' today. ' : '';
    $('status').textContent = isLive ? `On now, ${count(k.end - st.t)} left` : k.end <= st.t ? 'Finished' : `${name}${k === st.next ? 'Next class' : 'Starts'} in ${count(k.at - st.t)}`;
    const gap = k.n - st.today, rel = {0: 'Today', 1: 'Tomorrow', '-1': 'Yesterday'}[gap] || `${DAYS[k.d]} ${fmt(k.n)}`;
    $('meta').textContent = `${rel}, ${span(k)}. ${k.lab ? COURSES[k.c].labWho : COURSES[k.c].who}`;
    const a = ALL[k.id + 1];
    $('after').innerHTML = a ? `Then ${title(a)}<br>${a.n === k.n ? '' : `${DAYS[a.d].slice(0, 3)}${a.n - k.n > 6 ? ' ' + fmt(a.n) : ''} `}${clock(a.s)}, ${roomText(a)}` : 'Last class of the semester';
    if (isLive) $('bar').firstElementChild.style.transform = `scaleX(${(st.t - k.at) / (k.end - k.at)})`;
  } else { $('status').textContent = end.say; $('meta').textContent = end.meta; $('after').textContent = ''; }
  $('prev').disabled = k?.id === 0; $('next').disabled = !k || (k.id === ALL.length - 1 && !!st.cur);
  return st;
}
function step(n, el) { const to = (typeof shown === 'number' ? shown : ALL.length) + n, cur = state().cur;
  if (to < 0 || (to >= ALL.length && cur)) return;
  pick = to >= ALL.length || to === cur?.id ? null : to; sign(el, n); }
$('prev').onclick = e => step(-1, e.currentTarget);
$('next').onclick = e => step(1, e.currentTarget);
$('now').onclick = e => { const b = e.currentTarget; pick = null; sign(b, -1); $('next').focus({preventScroll: true}); };
let sx = null, sy;
$('sign').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive: true});
$('sign').addEventListener('touchend', e => { const t = e.changedTouches[0], dx = t.clientX - sx;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(t.clientY - sy)) step(dx < 0 ? 1 : -1, dx < 0 ? $('next') : $('prev')); }, {passive: true});

// ---- Board ----
const cls = (k, d, off) => `class="cls${hit === k.c ? ' hit' : ''}${off ? ' off' : ''}" data-k="${k.i}" data-on="${d}" aria-label="${title(k)}, ${DAYS[d]} ${span(k)}, ${roomText(k)}${off ? `, no class: ${off.text}` : ''}"`;
// The week on show: the one with the current or next class. Days outside the semester show the usual pattern.
const weekDay = d => { const n = week === null ? null : week + d;
  return n !== null && inTerm(n) ? {n, ...plan(n)} : {n: null, off: null, note: null, list: CLASSES.filter(k => k.d === d)}; };
function weekHTML() {
  return `<div class="week"><div class="axis" aria-hidden="true"><em></em><div>${[480, 540, 630, 690, 750, 840, 930].map(m => `<span style="--a:${frac(m)}">${clock(m, false)}</span>`).join('')}</div></div>` +
    DAYS.slice(0, 6).map((n, d) => { const w = weekDay(d); return `<div class="row" data-d="${d}"><button data-day="${d}" aria-label="Open ${n}${w.note ? ', ' + w.note.text : ''}"><s>${n}</s><span>${n.slice(0, 3)}</span><small>${w.n ? `<s>${fmt(w.n)}</s><span>${fmt(w.n, {day: 'numeric'})}</span>` : '&nbsp;'}</small></button><div class="lane">${w.note ? `<em class="why">${w.note.text}</em>` : ''}${
      w.list.map(k => `<button ${cls(k, d, w.off)} style="--c:var(--${k.c});--a:${frac(k.s)};--b:${(k.e - k.s) / (SHUT - OPEN)};--n:${k.i}"><b><s>${title(k)}</s><u>${k.c}${k.lab ? '<br>lab' : ''}</u></b><span><s>${place(k)[0]}${k.lab ? '-' : ' '}</s>${place(k)[1].join(' / ')}</span></button>`).join('')
    }</div></div>`; }).join('') + '</div>';
}
function dayHTML() {
  const free = (s, e, text) => `<div class="free${e - s <= 30 ? ' short' : ''}" style="--d:${e - s}">${text}</div>`;
  return `<div class="tabs" role="tablist" aria-label="Day" style="--i:${day}">${DAYS.slice(0, 6).map((n, d) => `<button role="tab" id="tab-${d}" aria-controls="day-${d}" data-tab="${d}"><s>${n}</s><u>${n.slice(0, 3)}</u></button>`).join('')}<i></i></div><div class="days">` +
    DAYS.slice(0, 6).map((n, d) => { const w = weekDay(d); let t = OPEN, h = '';
      for (const k of w.list) {
        if (k.s > t) h += free(t, k.s, t === OPEN ? `Free until ${clock(k.s)}` : k.s - t <= 30 ? 'Break' : `Free until ${clock(k.s)}, lunch from 12:30`);
        h += `<button ${cls(k, d, w.off)} style="--c:var(--${k.c});--d:${k.e - k.s};--n:${k.i % 6}"><b>${title(k)}</b><span class="rm">${place(k)[0]}${k.lab ? '-' : ' '}${place(k)[1].join('<br> or ')}</span><span>${span(k)}</span></button>`;
        t = k.e;
      }
      if (t < SHUT) h += free(t, SHUT, `Done for the day at ${clock(t)}`);
      return `<div class="day" role="tabpanel" id="day-${d}" aria-labelledby="tab-${d}"><p class="date">${w.n ? fmt(w.n, {day: 'numeric', month: 'long'}) : 'Usual ' + n}${w.note ? `: <b>${w.note.text}</b>${w.off ? ', no classes' : w.note.kind === 'fest' ? ', check whether classes run' : ''}` : ''}</p><div class="line-up">${h}</div></div>`; }).join('') + '</div>';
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
  b.querySelectorAll('.cls').forEach(e => e.classList.toggle('live', !!st.live && +e.dataset.k === st.live.i && +e.dataset.on === st.live.d));
  b.querySelectorAll('.row').forEach(r => { const on = week !== null && week + +r.dataset.d === st.today, m = st.t % 1440; r.classList.toggle('today', on);
    let l = r.querySelector('.line');
    if (on && m >= OPEN && m <= SHUT) { if (!l) { l = document.createElement('div'); l.className = 'line'; r.lastElementChild.append(l); } l.style.setProperty('--a', frac(m)); }
    else l?.remove(); });
}
function swap(v, then) {
  if (v === view) return;
  const name = set => $('board').querySelectorAll(view === 'week' ? '.cls' : `#day-${day} .cls`).forEach(e => e.style.viewTransitionName = set ? `k${e.dataset.on}-${e.dataset.k}` : '');
  const go = () => { view = v; save('view', v); board(); then?.(); };
  $('board').classList.remove('grow');
  if (!document.startViewTransition || calm.matches) return go();
  name(1);
  document.startViewTransition(() => { go(); name(1); }).finished.finally(() => name(0));
}
$('view').onclick = e => { const b = e.target.closest('button'); if (b) swap(b.dataset.view); };
$('board').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.k) info({...CLASSES[b.dataset.k], d: +b.dataset.on});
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
  tiles(); board(); if (ALL[shown]?.c === 'ICM') sign('room');
  if (b.closest('dialog')) info(open);
  box?.querySelector(`[data-room="${icmRoom}"]`)?.focus({preventScroll: true}); });

// ---- Semester calendar ----
let chosen = null, all = false;
const KIND = {off: 'Holiday', exam: 'Exams', fest: 'Festival', sat: 'Saturday timetable'};
const kindOf = n => on(n, 'off')?.kind || on(n, 'exam')?.kind || on(n, 'sat')?.kind || on(n, 'fest')?.kind || (plan(n).runs && plan(n).list.length ? 'run' : '');
function months() {
  const {today} = state();
  $('months').innerHTML = [1, 2, 3, 4, 5].map(m => { const a = num(`2027-0${m}-01`), b = num(`2027-0${m + 1}-01`);
    return `<div class="month" data-m="${m}"><h3>${fmt(a, {month: 'long'})}</h3><div>${[...'MTWTFSS'].map(x => `<i aria-hidden="true">${x}</i>`).join('')}${
      Array.from({length: b - a}, (_, i) => a + i).map(n => { const c = kindOf(n);
        return `<button data-n="${n}" class="${c}${n === today ? ' today' : ''}" aria-pressed="${n === chosen}" aria-label="${fmt(n, {weekday: 'long', day: 'numeric', month: 'long'})}${KIND[c] ? ', ' + KIND[c] : ''}"${n === a ? ` style="grid-column:${wday(n) + 1}"` : ''}>${n - a + 1}</button>`; }).join('')}</div></div>`; }).join('');
}
function about() {
  const n = chosen, p = plan(n), ev = DATES.filter(e => n >= e.a && n <= e.b);
  const classes = p.runs ? p.list.map(k => `<span class="pill" style="--c:var(--${k.c})"><b>${clock(k.s)}</b> ${title(k)}, ${roomText(k)}</span>`).join('') : '';
  $('about').innerHTML = `<h3>${fmt(n, {weekday: 'long', day: 'numeric', month: 'long'})}</h3><p>${ev.map(e => e.text + (e.note ? ` (${e.note.toLowerCase()})` : '')).join('. ') || (p.runs ? 'Regular class day' : p.off ? 'Sunday' : 'No classes scheduled')}</p>${classes ? `<div>${classes}</div>` : ''}`;
}
function coming() {
  const {today} = state(), list = DATES.filter(e => e.b >= today), cut = all ? list : list.slice(0, 6);
  $('coming').innerHTML = cut.map(e => { const d = e.a - today;
    return `<li><time>${e.a === e.b ? fmt(e.a) : `${fmt(e.a)} to ${fmt(e.b)}`}</time><span><b>${e.text}</b>${e.note ? `<br>${e.note}` : ''}</span><em>${d < 0 ? 'On now' : d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : `${d} days`}</em></li>`; }).join('');
  $('more').hidden = list.length <= 6; $('more').textContent = all ? 'Show fewer' : `Show all ${list.length} dates`; $('more').setAttribute('aria-expanded', all);
}
$('months').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  chosen = +b.dataset.n; $('months').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); about(); };
$('more').onclick = () => { all = !all; coming(); };
function calendar() {
  const {today, cur} = state(), lo = num('2027-01-01'), hi = num('2027-05-31');
  chosen = Math.min(hi, Math.max(lo, plan(today).runs || !cur ? today : cur.n));
  months(); about(); coming();
  const m = $('months').querySelector(`[data-m="${new Date(chosen * 864e5).getUTCMonth() + 1}"]`);
  $('months').scrollLeft += m.getBoundingClientRect().left - $('months').getBoundingClientRect().left - parseFloat(getComputedStyle($('months')).paddingLeft);
}

// ---- Start ----
const aim = cur => { week = cur ? cur.n - cur.d : null; };
const st0 = sign(); aim(st0.cur); day = st0.cur ? st0.cur.d : 0;
tiles(); $('board').classList.add('grow'); board(); calendar();
setTimeout(() => $('board').classList.remove('grow'), 1400);
curWas = st0.cur?.id; let dayWas = st0.today;
setInterval(() => { const st = state(), id = st.cur?.id;
  if (id !== curWas) { curWas = id; if (pick === id) pick = null; const w = week; aim(st.cur); if (w !== week) { day = st.cur ? st.cur.d : 0; board(); } }
  if (st.today !== dayWas) { dayWas = st.today; calendar(); }
  sign(pick === null && id !== shown ? $('next') : null); mark(st); }, 1000);
if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
}
