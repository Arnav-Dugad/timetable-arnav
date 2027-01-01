{
// ---- Starting data: used until something is edited on the page, and by "Start again" ----
const COURSES0 = {
  CF:   {color: '#ff6a48', name: 'Cyber Forensics', code: 'CSE 4418', kind: 'Program elective 1', cr: 3, who: 'Dr K Krishna Prakasha', room: 'AB5 201'},
  SE:   {color: '#b3a4ff', name: 'Software Engineering', code: 'CSE 3225', kind: 'Core, with lab', cr: 4, who: 'Mr Ranjith K', room: 'AB5 205', lab: 'CL-17', labWho: 'Mr Ranjith K, Dr Lella Kranthi Kumar'},
  EEFM: {color: '#63bcff', name: 'Engineering Economics and Financial Management', short: 'Economics and Finance', code: 'HUM 3021', kind: 'Core', cr: 3, who: 'Visiting or new faculty', room: 'AB5 205'},
  ICM:  {color: '#ffd02e', name: 'Introduction to Composite Materials', short: 'Composite Materials', code: 'MIE 4311', kind: 'Open elective', cr: 3, who: 'Faculty not listed yet', rooms: ['208', '306']},
  NS:   {color: '#25cdb0', name: 'Network Security', code: 'CSE 4417', kind: 'Program elective 2', cr: 3, who: 'Dr Manoj T', room: 'AB5 201'},
  POC:  {color: '#ff9ccf', name: 'Principles of Cryptography', short: 'Cryptography', code: 'CSE 3224', kind: 'Core, with lab', cr: 4, who: 'Dr Nisha P Shetty', room: 'AB5 205', lab: 'CL-03', labWho: 'Dr Nisha P Shetty, Dr Krishnaraj Chadaga'},
};
// day (0 = Monday), start, end, course, lab?
const CLASSES0 = [
  [0, '8:00', '9:00', 'CF'], [0, '9:00', '10:00', 'SE'], [0, '10:30', '11:30', 'EEFM'], [0, '11:30', '12:30', 'ICM'], [0, '14:00', '16:30', 'SE', 1],
  [1, '8:00', '10:30', 'POC', 1], [1, '14:00', '15:00', 'NS'], [1, '15:30', '16:30', 'SE'],
  [2, '8:00', '9:00', 'NS'], [2, '9:00', '10:00', 'POC'], [2, '10:30', '11:30', 'CF'], [2, '11:30', '12:30', 'SE'],
  [3, '14:00', '15:00', 'ICM'], [3, '15:30', '16:30', 'POC'],
  [4, '8:00', '9:00', 'EEFM'], [4, '9:00', '10:00', 'ICM'], [4, '10:30', '11:30', 'NS'], [4, '11:30', '12:30', 'POC'],
  [5, '14:00', '15:00', 'EEFM'], [5, '15:30', '16:30', 'CF'],
].map(([d, s, e, c, lab]) => ({d, s: mins(s), e: mins(e), c, lab: !!lab}));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Academic calendar, even semester 2027. kind: off = no classes, exam = no classes,
// sat = runs another day's timetable (Saturday unless it says otherwise), fest = festival (calendar does not cancel classes), info = a date to know
const DATES0 = [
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
].map(([a, b, kind, text, note]) => ({a, b: b || a, kind, text, note}));
const PAGE0 = {title: "Arnav's timetable", start: '2027-01-02', last: '2027-04-21', order: ['timetable', 'semester', 'courses'],
  noteTitle: 'Worth checking',
  note: "On the official sheet, the 3:30 pm classes on Tuesday (Software Engineering) and Thursday (Cryptography) carry each other's slot letter and colour. This page follows the course names.",
  about: 'VI semester B.Tech CSE, section D, batch D2. January to May 2027, from the sheet updated 1 January 2027.\nDates follow the Academic Calendar 2026-27. It lists Revels (17 to 19 February) and Utsav (5 to 9 April) without cancelling classes, so this page keeps them. Times are Indian Standard Time.'};
const COLORS = ['#ff6a48', '#ffab3d', '#ffd02e', '#c6e04a', '#7fd66b', '#25cdb0', '#5fd4ec', '#63bcff', '#b3a4ff', '#e3a1f5', '#ff9ccf', '#d8cfc0'];
const KINDS = {off: 'Holiday, no classes', exam: 'Exams, no classes', fest: 'Festival, classes still run', sat: "Runs another day's timetable", info: 'Just a date to know'};

// ---- Helpers ----
// Calendar days are whole numbers (days since 1970), so no time zone can shift them
function num(iso) { return Date.parse(iso + 'T00:00Z') / 864e5; }
const wday = n => (n + 3) % 7;
const fmt = (n, o = {day: 'numeric', month: 'short'}) => new Intl.DateTimeFormat('en-GB', {...o, timeZone: 'UTC'}).format(n * 864e5);
const on = (n, ...kinds) => DATES.find(e => n >= e.a && n <= e.b && kinds.includes(e.kind));
const inTerm = n => n >= num(START) && n <= num(LAST);
// What a date holds: why it is off, and whose weekday pattern it runs
const plan = n => { const off = on(n, 'off', 'exam') || (wday(n) === 6 && ND < 7 ? {text: 'Sunday'} : undefined), sat = on(n, 'sat');
  return {off, note: off || sat || on(n, 'fest'), list: CLASSES.filter(k => k.d === (sat ? sat.as : wday(n))), runs: inTerm(n) && !off}; };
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

// ---- The timetable itself. DB is what gets saved; the rest is worked out from it ----
let DB, COURSES, CLASSES, DATES, START, LAST, OPEN, SHUT, ND, ALL;
const start0 = () => ({...PAGE0, courses: Object.entries(COURSES0).map(([id, o]) => ({id, abbr: id, ...o})), classes: CLASSES0, dates: DATES0});
// Everything typed or pasted passes through here. Markup characters are swapped for look-alikes, so text can never become HTML.
function tidy(raw) {
  const str = (v, max = 90) => String(v ?? '').replace(/</g, '\u2039').replace(/>/g, '\u203a').replace(/"/g, '\u201d').trim().slice(0, max);
  const iso = v => /^\d{4}-\d\d-\d\d$/.test(v) && !isNaN(num(v)) ? v : null;
  const whole = (v, lo, hi) => Number.isInteger(+v) && v !== '' && v !== null && +v >= lo && +v <= hi ? +v : null;
  if (!raw || !Array.isArray(raw.courses) || !Array.isArray(raw.classes) || !Array.isArray(raw.dates)) throw Error('That is not a timetable backup.');
  const db = {title: str(raw.title, 40) || 'Timetable', start: iso(raw.start), last: iso(raw.last), noteTitle: str(raw.noteTitle), note: str(raw.note, 1500), about: str(raw.about, 1500)};
  if (!db.start || !db.last || db.last < db.start) throw Error('The last class day has to be after the first.');
  if (num(db.last) - num(db.start) > 370) throw Error('A semester can be at most a year long.');
  const known = PAGE0.order; db.order = [...new Set((Array.isArray(raw.order) ? raw.order : []).filter(x => known.includes(x)).concat(known))];
  db.courses = raw.courses.slice(0, 40).filter(o => o && /^[A-Za-z]\w{0,20}$/.test(o.id)).map(o => ({id: o.id, name: str(o.name) || 'Untitled course', short: str(o.short, 40), abbr: str(o.abbr, 5), code: str(o.code, 20), kind: str(o.kind, 40),
    cr: whole(o.cr, 0, 40) ?? 0, who: str(o.who), room: str(o.room, 30), lab: str(o.lab, 30), labWho: str(o.labWho, 160), color: /^#[0-9a-f]{6}$/i.test(o.color) ? o.color : COLORS[0],
    ...(Array.isArray(o.rooms) && o.rooms.length ? {rooms: o.rooms.slice(0, 4).map(x => str(x, 8))} : {})}));
  const ids = new Set(db.courses.map(o => o.id));
  db.classes = raw.classes.slice(0, 200).filter(Boolean).map(k => ({d: whole(k.d, 0, 6), s: whole(k.s, 0, 1439), e: whole(k.e, 1, 1439), c: k.c, lab: !!k.lab, room: str(k.room, 30)}))
    .filter(k => k.d !== null && k.s !== null && k.e > k.s && ids.has(k.c)).sort((a, b) => a.d - b.d || a.s - b.s);
  db.dates = raw.dates.slice(0, 200).filter(e => e && iso(e.a) && Object.hasOwn(KINDS, e.kind)).map(e => ({a: e.a, b: iso(e.b) && e.b > e.a ? e.b : e.a, kind: e.kind, text: str(e.text) || 'Untitled', note: str(e.note), ...(e.kind === 'sat' ? {as: whole(e.as, 0, 6) ?? 5} : {})}))
    .sort((a, b) => a.a < b.a ? -1 : a.a > b.a ? 1 : 0);
  return db;
}
function derive() {
  COURSES = Object.fromEntries(DB.courses.map(o => [o.id, o])); CLASSES = DB.classes.map((k, i) => ({...k, i}));
  DATES = DB.dates.map((e, i) => ({...e, i, a: num(e.a), b: num(e.b)})); START = DB.start; LAST = DB.last;
  OPEN = Math.min(480, ...CLASSES.map(k => k.s)); SHUT = Math.max(990, ...CLASSES.map(k => k.e)); ND = CLASSES.some(k => k.d === 6) ? 7 : 6;
  ALL = []; // every class of the semester, in order
  for (let n = num(START); n <= num(LAST); n++) if (plan(n).runs)
    for (const k of plan(n).list) ALL.push({...k, id: ALL.length, n, d: wday(n), at: n * 1440 + k.s, end: n * 1440 + k.e});
}
const stored = () => { try { return tidy(JSON.parse(load('data'))); } catch { return tidy(start0()); } };
DB = stored(); derive();

const multi = () => DB.courses.find(o => o.rooms); // a course whose room is still a choice
let icmRoom = multi()?.rooms.includes(load('room')) ? load('room') : null;
let editing = false;
let view = ['day', 'week'].includes(load('view')) ? load('view') : narrow.matches ? 'day' : 'week';
let pick = null;      // class shown on the sign, or null to follow the clock
let hit = null;       // highlighted course
let day = 0;          // day shown in day view
let shown = null, curWas, week = null, dayLock = 0;

const split = s => { const m = /^(.*\S)([\s-]+)(\S+)$/.exec(s); return m ? [m[1], [m[3]], m[2]] : ['', [s || 'TBA'], '']; };
const place = k => { const o = COURSES[k.c]; // [building, [numbers], separator]
  if (k.room) return split(k.room);
  if (k.lab && o.lab) return split(o.lab);
  return o.rooms ? ['AB5', icmRoom ? [icmRoom] : o.rooms, ' '] : split(o.room); };
const roomText = k => { const [b, n, sep] = place(k); return b + sep + n.join(' or '); };
const who = k => (k.lab && COURSES[k.c].labWho) || COURSES[k.c].who;
const state = () => { const t = nowMin(), live = ALL.find(k => t >= k.at && t < k.end), next = ALL.find(k => k.at > t);
  return {t, today: Math.floor(t / 1440), live, next, cur: live || next}; };
// After the last class the sign turns to exams, then to the next thing in the calendar
const coda = today => { const last = num(LAST), ex = DATES.find(e => e.kind === 'exam' && e.a > last), nx = DATES.filter(e => e.a > today).at(-1);
  const e = !ALL.length ? {n: today, name: 'No classes yet', say: 'Nothing scheduled', meta: 'Choose Edit to add your classes.'}
    : ex && today < ex.a ? {n: ex.a, name: ex.text, say: 'Exams start', meta: `They run until ${fmt(ex.b, {day: 'numeric', month: 'long'})}.`}
    : ex && today <= ex.b ? {n: ex.b, name: ex.text, say: 'Exams end', meta: 'Classes are over. Good luck.'}
    : {n: nx ? nx.a : last, name: 'Semester is over', say: nx?.text, meta: 'This timetable has finished.'};
  const left = e.n - today; return {...e, color: '#ffd02e', say: left > 0 ? `${e.say} in ${left} day${left > 1 ? 's' : ''}` : left ? 'All done' : `${e.say} today`}; };

// ---- Sign ----
function paint(k, from) {
  const col = k.color || COURSES[k.c].color;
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
    $('room').style.setProperty('--len', Math.max(3, ...n.map(x => x.length))); $('room').setAttribute('role', 'img'); $('room').setAttribute('aria-label', k ? 'Room ' + roomText(k) : n[0] + ' ' + b);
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
    $('meta').textContent = `${rel}, ${span(k)}. ${who(k)}`;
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
const weekDay = d => { const n = week === null || editing ? null : week + d;
  return n !== null && inTerm(n) ? {n, ...plan(n)} : {n: null, off: null, note: null, list: CLASSES.filter(k => k.d === d)}; };
function weekHTML() {
  return `<div class="week"><div class="axis" aria-hidden="true"><em></em><div>${[...new Set([...CLASSES.map(k => k.s), 750])].sort((a, b) => a - b).filter((m, i, l) => !i || m - l[i - 1] >= 30).map(m => `<span style="--a:${frac(m)}">${clock(m, false)}</span>`).join('')}</div></div>` +
    DAYS.slice(0, ND).map((n, d) => { const w = weekDay(d); return `<div class="row" data-d="${d}"><button data-day="${d}" aria-label="Open ${n}${w.note ? ', ' + w.note.text : ''}"><s>${n}</s><span>${n.slice(0, 3)}</span><small>${w.n ? `<s>${fmt(w.n)}</s><span>${fmt(w.n, {day: 'numeric'})}</span>` : '&nbsp;'}</small></button><div class="lane">${w.note ? `<em class="why">${w.note.text}</em>` : ''}${
      w.list.map(k => `<button ${cls(k, d, w.off)} style="--c:${COURSES[k.c].color};--a:${frac(k.s)};--b:${(k.e - k.s) / (SHUT - OPEN)};--n:${k.i}"><b><s>${title(k)}</s><u>${COURSES[k.c].abbr || k.c}${k.lab ? '<br>lab' : ''}</u></b><span><s>${place(k)[0]}${place(k)[2]}</s>${place(k)[1].join(' / ')}</span></button>`).join('')
    }</div></div>`; }).join('') + '</div>';
}
function dayHTML() {
  const free = (s, e, text) => `<div class="free${e - s <= 30 ? ' short' : ''}" style="--d:${e - s}">${text}</div>`;
  return `<div class="tabs" role="tablist" aria-label="Day" style="--i:${day}">${DAYS.slice(0, ND).map((n, d) => `<button role="tab" id="tab-${d}" aria-controls="day-${d}" data-tab="${d}"><s>${n}</s><u>${n.slice(0, 3)}</u></button>`).join('')}<i></i></div><div class="days">` +
    DAYS.slice(0, ND).map((n, d) => { const w = weekDay(d); let t = OPEN, h = '';
      for (const k of w.list) {
        if (k.s > t) h += free(t, k.s, t === OPEN ? `Free until ${clock(k.s)}` : k.s - t <= 30 ? 'Break' : `Free until ${clock(k.s)}${t <= 750 && k.s > 750 ? ', lunch from 12:30' : ''}`);
        h += `<button ${cls(k, d, w.off)} style="--c:${COURSES[k.c].color};--d:${k.e - k.s};--n:${k.i % 6}"><b>${title(k)}</b><span class="rm">${place(k)[0]}${place(k)[2]}${place(k)[1].join('<br> or ')}</span><span>${span(k)}</span></button>`;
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
  day = Math.min(day, ND - 1); $('board').style.setProperty('--nd', ND);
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
  const go = () => { view = v; save('view', v); board(); words(); then?.(); };
  $('board').classList.remove('grow');
  if (!document.startViewTransition || calm.matches) return go();
  name(1);
  document.startViewTransition(() => { go(); name(1); }).finished.finally(() => name(0));
}
$('view').onclick = e => { const b = e.target.closest('button'); if (b) swap(b.dataset.view); };
$('board').onclick = e => { const b = e.target.closest('button'), lane = e.target.closest('.lane');
  if (dragged) return;
  if (!b && editing && lane) { const s = Math.floor(at(lane, e) / 30) * 30; return classForm(null, {d: +lane.parentNode.dataset.d, s, e: Math.min(s + 60, 1439)}); }
  if (!b) return;
  if (b.dataset.k && editing) classForm(+b.dataset.k);
  else if (b.dataset.k) info({...CLASSES[b.dataset.k], d: +b.dataset.on});
  else if (b.dataset.tab) goDay(+b.dataset.tab);
  else { day = +b.dataset.day; swap('day', () => $('tab-' + day).focus({preventScroll: true})); } };
$('board').onkeydown = e => { if (!e.target.dataset.tab) return;
  const n = {ArrowRight: 1, ArrowLeft: -1}[e.key]; if (!n) return;
  e.preventDefault(); goDay((day + n + ND) % ND); $('tab-' + day).focus({preventScroll: true}); };
addEventListener('resize', () => { if (view === 'day') goDay(day, false); });

const chips = () => $('chips').innerHTML = Object.keys(COURSES).map(c => `<button data-c="${c}" aria-pressed="${hit === c}" style="--c:${COURSES[c].color}"><i></i>${short(c)}</button>`).join('');
$('chips').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  hit = hit === b.dataset.c ? null : b.dataset.c;
  $('chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === hit));
  $('board').classList.toggle('dim', !!hit);
  $('board').querySelectorAll('.cls').forEach(x => x.classList.toggle('hit', CLASSES[x.dataset.k].c === hit)); };

// ---- Courses, details, room choice ----
const seg = () => (multi()?.rooms || []).map(r => `<button data-room="${r}" aria-pressed="${r === icmRoom}">AB5 ${r}</button>`).join('');
const times = c => `<dl>${CLASSES.filter(k => k.c === c).map(k => `<dt>${DAYS[k.d].slice(0, 3)}</dt><dd><span>${span(k)}${k.lab ? ', lab' : ''}</span><b>${roomText(k).replace(' or ', '/')}</b></dd>`).join('')}</dl>`;
const ARROWS = (what, id, i, n) => `<button data-move="-1" data-${what}="${id}" aria-label="Move earlier"${i ? '' : ' disabled'}><svg viewBox="0 0 24 24"><path d="M12 20V5m-7 6 7-7 7 7"/></svg></button><button data-move="1" data-${what}="${id}" aria-label="Move later"${i < n - 1 ? '' : ' disabled'}><svg viewBox="0 0 24 24"><path d="M12 4v15m-7-6 7 7 7-7"/></svg></button>`;
function tiles() {
  $('tiles').innerHTML = DB.courses.map((o, i) => `<article class="tile" data-tile="${o.id}" style="--c:${o.color}">${editing ? `<div class="tools"><button class="btn" data-course="${o.id}">Edit</button>${ARROWS('c', o.id, i, DB.courses.length)}</div>` : ''}<p class="code">${[o.code, `${o.cr} credits`].filter(Boolean).join(', ')}</p><h3>${o.name}</h3><p>${[o.kind, o.who, o.lab && o.labWho && `Lab: ${o.labWho}`].filter(Boolean).join('<br>')}</p>${o.rooms ? `<div class="seg rooms" role="group" aria-label="Your room" style="align-self:start">${seg()}</div>` : ''}${times(o.id)}</article>`).join('');
  $('ask').hidden = !multi() || !!icmRoom; $('ask').querySelector('.rooms').innerHTML = seg();
}
let open = null;
function info(k) {
  open = k; const o = COURSES[k.c], d = $('info'), [b, n] = place(k);
  d.style.setProperty('--c', `${COURSES[k.c].color}`);
  d.innerHTML = `<div class="top"><h3 id="info-name">${o.name}${k.lab ? ' lab' : ''}</h3><button class="x" aria-label="Close" autofocus><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
    <div class="big"><small>${b}</small>${n.join(' / ')}</div><p><b>${DAYS[k.d]}, ${span(k)}</b><br>${who(k)}<br>${[o.code, o.kind].filter(Boolean).join(', ')}</p>
    ${o.rooms ? `<div class="seg rooms" role="group" aria-label="Your room">${seg()}</div>` : ''}${times(k.c)}<div class="acts"><button class="btn" data-do="class">Edit class</button><button class="btn ghost" data-do="course">Edit course</button></div>`;
  if (!d.open) d.showModal();
}
$('info').onclick = e => { const go = e.target.closest('[data-do]')?.dataset.do;
  if (go) { $('info').close(); return go === 'class' ? classForm(open.i) : courseForm(open.c); }
  if (e.target === $('info') || e.target.closest('.x')) $('info').close(); };
document.addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (!b) return;
  const box = b.closest('dialog') || b.closest('#tiles');
  icmRoom = b.dataset.room; save('room', icmRoom); $('board').classList.remove('grow');
  tiles(); board(); if (ALL[shown] && COURSES[ALL[shown].c].rooms) sign('room');
  if (b.closest('dialog')) info(open);
  box?.querySelector(`[data-room="${icmRoom}"]`)?.focus({preventScroll: true}); });

// ---- Semester calendar ----
let chosen = null, all = false;
const KIND = {off: 'Holiday', exam: 'Exams', fest: 'Festival', sat: "Another day's timetable"};
const kindOf = n => on(n, 'off')?.kind || on(n, 'exam')?.kind || on(n, 'sat')?.kind || on(n, 'fest')?.kind || (plan(n).runs && plan(n).list.length ? 'run' : '');
// First days of each month from the first class to the last class or exam
const monthList = () => { const end = Math.max(num(LAST), ...DATES.filter(e => e.kind === 'exam' && e.b < num(LAST) + 90).map(e => e.b)), out = [], d = new Date(num(START) * 864e5);
  for (let y = d.getUTCFullYear(), m = d.getUTCMonth(); Date.UTC(y, m) / 864e5 <= end; m++) out.push([Date.UTC(y, m) / 864e5, Date.UTC(y, m + 1) / 864e5]);
  return out; };
function months() {
  const {today} = state();
  const list = monthList(); $('months').style.setProperty('--mc', list.length);
  $('months').innerHTML = list.map(([a, b]) => {
    return `<div class="month" data-m="${a}"><h3>${fmt(a, {month: 'long'})}</h3><div>${[...'MTWTFSS'].map(x => `<i aria-hidden="true">${x}</i>`).join('')}${
      Array.from({length: b - a}, (_, i) => a + i).map(n => { const c = kindOf(n);
        return `<button data-n="${n}" class="${c}${n === today ? ' today' : ''}" aria-pressed="${n === chosen}" aria-label="${fmt(n, {weekday: 'long', day: 'numeric', month: 'long'})}${KIND[c] ? ', ' + KIND[c] : ''}"${n === a ? ` style="grid-column:${wday(n) + 1}"` : ''}>${n - a + 1}</button>`; }).join('')}</div></div>`; }).join('');
}
function about() {
  const n = chosen, p = plan(n), ev = DATES.filter(e => n >= e.a && n <= e.b);
  const classes = p.runs ? p.list.map(k => `<span class="pill" style="--c:${COURSES[k.c].color}"><b>${clock(k.s)}</b> ${title(k)}, ${roomText(k)}</span>`).join('') : '';
  $('about').innerHTML = `<h3>${fmt(n, {weekday: 'long', day: 'numeric', month: 'long'})}</h3><p>${ev.map(e => e.text + (e.note ? ` (${e.note.toLowerCase()})` : '')).join('. ') || (p.runs ? 'Regular class day' : p.off ? 'Sunday' : 'No classes scheduled')}</p>${classes ? `<div>${classes}</div>` : ''}`;
}
function coming() {
  const {today} = state(), list = DATES.filter(e => editing || e.b >= today), cut = all || editing ? list : list.slice(0, 6);
  $('coming').innerHTML = cut.map(e => { const d = e.a - today;
    return `<li><time>${e.a === e.b ? fmt(e.a) : `${fmt(e.a)} to ${fmt(e.b)}`}</time><span><b>${e.text}</b>${e.note ? `<br>${e.note}` : ''}</span>${editing ? `<button class="btn" data-date="${e.i}">Edit</button>` : `<em>${d < 0 ? 'On now' : d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : `${d} days`}</em>`}</li>`; }).join('');
  $('more').hidden = editing || list.length <= 6; $('more').textContent = all ? 'Show fewer' : `Show all ${list.length} dates`; $('more').setAttribute('aria-expanded', all);
}
$('months').onclick = e => { const b = e.target.closest('button'); if (!b) return;
  chosen = +b.dataset.n; $('months').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); about(); };
$('more').onclick = () => { all = !all; coming(); };
function calendar(keep) {
  const {today, cur} = state(), list = monthList(), lo = list[0][0], hi = list.at(-1)[1] - 1;
  chosen = Math.min(hi, Math.max(lo, keep && chosen ? chosen : plan(today).runs || !cur ? today : cur.n));
  months(); about(); coming();
  if (keep) return;
  const m = $('months').querySelector(`[data-m="${list.find(([, b]) => chosen < b)[0]}"]`);
  $('months').scrollLeft += m.getBoundingClientRect().left - $('months').getBoundingClientRect().left - parseFloat(getComputedStyle($('months')).paddingLeft);
}

// ---- Editing ----
let dragged = false, undo = [], toastT;
const PEN = {timetable: ['Add class', () => classForm(null)], semester: ['Add date', () => dateForm(null)], courses: ['Add course', () => courseForm(null)]};
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
function words() { // headings and sentences that follow from the data
  $('title').textContent = document.title = DB.title;
  const free = (test) => list(DAYS.slice(0, ND).filter((_, d) => !CLASSES.some(k => k.d === d && test(k)))), am = free(k => k.s < 750), pm = free(k => k.e > 750);
  $('say-timetable').textContent = editing ? (view === 'day' ? 'Tap a class to change, move or delete it. Switch to Week to drag classes around.' : `${matchMedia('(pointer: coarse)').matches ? 'Hold and drag' : 'Drag'} a class to a new time, or onto another to swap them. Tap a class to change it, or a gap to add one.`)
    : am || pm ? `${am ? `Mornings are free on ${am}` : ''}${am && pm ? ', afternoons on ' : pm ? 'Afternoons are free on ' : ''}${pm}.` : `${CLASSES.length} classes a week.`;
  const day = {day: 'numeric', month: 'long'}, hours = CLASSES.reduce((a, k) => a + k.e - k.s, 0) / 60, n = DB.courses.length;
  $('say-semester').textContent = `Classes run from ${fmt(num(START), day)} to ${fmt(num(LAST), day)}. Pick a date to see what is on.`;
  $('say-courses').textContent = `${n} course${n === 1 ? '' : 's'}, ${DB.courses.reduce((a, o) => a + o.cr, 0)} credits, ${+hours.toFixed(1)} hours a week.`;
  $('note-title').textContent = DB.noteTitle; $('note').textContent = DB.note; $('about-page').textContent = DB.about;
  // Re-attaching a section resets its scroll position, so only do it when the order changed
  if ([...document.querySelectorAll('main > section')].map(x => x.id).join() !== DB.order.join()) {
    const x = $('months').scrollLeft;
    for (const id of DB.order) { document.querySelector('main').append($(id)); $('links').insertBefore($('links').querySelector(`[href="#${id}"]`), $('pen')); }
    $('months').scrollLeft = x;
  }
  DB.order.forEach((id, i) => {
    document.querySelector(`#${id} .tools`).innerHTML = editing ? `<button class="btn" data-add="${id}">${PEN[id][0]}</button>${ARROWS('s', id, i, DB.order.length)}` : ''; });
  $('undo').disabled = !undo.length;
}
function refresh() {
  derive(); pick = null; shown = null; if (!COURSES[hit]) hit = null;
  if (!multi()?.rooms.includes(icmRoom)) icmRoom = null;
  aim(state().cur); sign(); curWas = state().cur?.id; $('board').classList.remove('grow'); words(); chips(); tiles(); board(); calendar(true);
}
// Move things on screen from where they were to where they are now
function glide(fn) {
  if (!document.startViewTransition || calm.matches) return fn();
  const name = () => document.querySelectorAll('.tile, main > section').forEach(e => e.style.viewTransitionName = 'v-' + (e.dataset.tile || e.id));
  name();
  const v = document.startViewTransition(() => { fn(); name(); });
  v.ready.catch(() => {}); v.finished.finally(() => document.querySelectorAll('.tile, main > section').forEach(e => e.style.viewTransitionName = ''));
}
function commit(change, say, move) { // returns an error message, or nothing when it worked
  const was = JSON.stringify(DB); let next = structuredClone(DB);
  try { change(next); next = tidy(next); } catch (e) { return e.message; }
  if (JSON.stringify(next) === was) return;
  undo.push(was); if (undo.length > 100) undo.shift();
  put(next, move); toast(say);
}
function put(next, move) { DB = next; keep(); move ? glide(refresh) : refresh(); }
let kept = true;
function keep() { try { localStorage.setItem('tt-data', JSON.stringify(DB)); kept = true; } catch { kept = false; } }
function toast(say) {
  clearTimeout(toastT); $('toast').hidden = false; $('toast').firstElementChild.textContent = kept ? say : `${say}. This browser is blocking storage, so it will be lost when you close the page.`;
  toastT = setTimeout(() => $('toast').hidden = true, 6000);
}
function back() { if (!undo.length) return; put(JSON.parse(undo.pop()), true); toast('Undone'); $('undo').disabled = !undo.length; }
function edit(onOff) {
  editing = onOff; document.body.classList.toggle('editing', editing); $('bar2').hidden = !editing; $('pen').textContent = editing ? 'Done' : 'Edit'; $('pen').setAttribute('aria-pressed', editing);
  refresh();
}
$('pen').onclick = () => { edit(!editing); if (editing) $(DB.order[0]).scrollIntoView({behavior: calm.matches ? 'instant' : 'smooth'}); };
$('done').onclick = () => { edit(false); $('pen').focus({preventScroll: true}); };
$('undo').onclick = back; $('toast').lastElementChild.onclick = back;
$('page').onclick = () => pageForm();
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key === 'z' && !document.querySelector('dialog[open]') && undo.length) { e.preventDefault(); back(); } });
addEventListener('storage', e => { if (e.key === 'tt-data') { DB = stored(); undo = []; $('form').close(); refresh(); } });
document.querySelector('main').addEventListener('click', e => { const b = e.target.closest('.tools button, [data-date]'); if (!b) return; const q = b.dataset;
  if (q.add) PEN[q.add][1](); else if (q.course) courseForm(q.course); else if (q.date) dateForm(+q.date);
  else { const id = q.c || q.s;
    commit(db => { const l = q.c ? db.courses : db.order, i = l.findIndex(x => (x.id || x) === id); l.splice(i + +q.move, 0, l.splice(i, 1)[0]); }, 'Order changed', true);
    setTimeout(() => { const again = [...document.querySelectorAll(`[data-${q.c ? 'c' : 's'}="${id}"][data-move]`)]; (again.find(x => x.dataset.move === q.move && !x.disabled) || again.find(x => !x.disabled))?.focus({preventScroll: !!q.c}); }, 120); } });

// Dragging classes in the week view
const at = (lane, e) => { const r = lane.getBoundingClientRect(), f = narrow.matches ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width; return OPEN + Math.min(.9999, Math.max(0, f)) * (SHUT - OPEN); };
const clash = (k, skip) => CLASSES.find(x => !skip.includes(x.i) && x.d === k.d && x.s < k.e && k.s < x.e);
let drag = null;
$('board').addEventListener('pointerdown', e => { dragged = false; const el = e.target.closest('.lane .cls'); if (!editing || !el || e.button) return;
  const k = CLASSES[el.dataset.k]; drag = {el, k, x: e.clientX, y: e.clientY, grab: at(el.parentNode, e) - k.s, on: false, touch: e.pointerType === 'touch', id: e.pointerId};
  if (drag.touch) drag.hold = setTimeout(() => { lift(); navigator.vibrate?.(12); }, 260); });
function lift() { drag.on = dragged = true; drag.text = drag.el.lastElementChild.innerHTML; drag.el.classList.add('lifted'); drag.drop = document.createElement('div'); drag.drop.className = 'drop'; }
addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return;
  const far = Math.hypot(e.clientX - drag.x, e.clientY - drag.y);
  if (!drag.on) { if (drag.touch) { if (far > 10) { clearTimeout(drag.hold); drag = null; } return; } if (far < 6) return; lift(); }
  drag.el.style.transform = `translate(${e.clientX - drag.x}px,${e.clientY - drag.y}px) scale(1.04)`;
  const under = document.elementFromPoint(e.clientX, e.clientY), lane = under?.closest('.lane'), other = under?.closest('.lane .cls');
  $('board').querySelectorAll('.target').forEach(x => x.classList.toggle('target', x === other)); drag.to = null; drag.drop.remove();
  const tell = x => drag.el.lastElementChild.textContent = x;
  if (other) { other.classList.add('target'); drag.to = {swap: +other.dataset.k}; tell('Swap'); }
  else if (lane) { const len = drag.k.e - drag.k.s, s = Math.max(OPEN, Math.min(SHUT - len, Math.round((at(lane, e) - drag.grab) / 30) * 30));
    drag.to = {d: +lane.parentNode.dataset.d, s, e: s + len}; tell(clock(s, false)); drag.drop.style.cssText = `--a:${frac(s)};--b:${len / (SHUT - OPEN)}`;
    drag.drop.classList.toggle('bad', !!clash(drag.to, [drag.k.i])); lane.append(drag.drop); }
  else tell('Put back'); });
function release(ok) { if (!drag) return; const {el, k, on, to, drop, hold, text} = drag; clearTimeout(hold); drag = null; if (!on) return;
  drop.remove(); el.lastElementChild.innerHTML = text; el.classList.remove('lifted'); el.style.transform = ''; $('board').querySelectorAll('.target').forEach(x => x.classList.remove('target'));
  setTimeout(() => dragged = false, 60);
  if (!ok || !to) return;
  if ('swap' in to) return trade(k.i, to.swap);
  const hitOn = clash(to, [k.i]); if (hitOn) return toast(`That overlaps ${title(hitOn)}, ${span(hitOn)}. Nothing moved`);
  commit(db => Object.assign(db.classes[k.i], to), `${title(k)} moved to ${DAYS[to.d]}, ${clock(to.s)}`); }
addEventListener('pointerup', e => drag?.id === e.pointerId && release(true)); addEventListener('pointercancel', e => drag?.id === e.pointerId && release(false));
addEventListener('keydown', e => e.key === 'Escape' && release(false));
$('board').addEventListener('touchmove', e => { if (drag?.on) e.preventDefault(); }, {passive: false});
$('board').addEventListener('contextmenu', e => { if (editing) e.preventDefault(); });
const trade = (a, b) => commit(db => { const x = db.classes[a], y = db.classes[b], {d, s, e} = x; Object.assign(x, {d: y.d, s: y.s, e: y.e}); Object.assign(y, {d, s, e}); }, `${title(CLASSES[a])} and ${title(CLASSES[b])} swapped`);

// Forms
const field = (id, label, value = '', more = '') => `<label for="f-${id}"><span>${label}</span><input id="f-${id}" name="${id}" value="${value}" ${more}></label>`;
const area = (id, label, value = '') => `<label class="full" for="f-${id}"><span>${label}</span><textarea id="f-${id}" name="${id}" rows="4">${value}</textarea></label>`;
const choose = (id, label, opts, value) => `<label for="f-${id}"><span>${label}</span><select id="f-${id}" name="${id}">${opts.map(([v, x]) => `<option value="${v}"${String(v) === String(value) ? ' selected' : ''}>${x}</option>`).join('')}</select></label>`;
const hhmm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
function form(head, body, submit, acts = {}, color = '') {
  const d = $('form'); d.style.setProperty('--c', color || 'var(--bg)');
  d.innerHTML = `<form novalidate><div class="top"><h3 id="form-name">${head}</h3><button type="button" class="x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div><div class="fields">${body}</div><p class="err" role="alert"></p>
    <div class="acts"><button class="btn">Save</button>${Object.keys(acts).map((a, i) => `<button type="button" class="btn ghost" data-act="${i}">${a}</button>`).join('')}</div></form>`;
  const f = d.querySelector('form'), end = err => err ? f.querySelector('.err').textContent = err : d.close();
  f.onsubmit = e => { e.preventDefault(); end(submit(Object.fromEntries(new FormData(f)))); };
  f.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.className === 'x') d.close(); else if (b.dataset.act) end(Object.values(acts)[b.dataset.act](f)); };
  if (!d.open) d.showModal(); d.scrollTop = 0; return f;
}
function classForm(i, preset) {
  if (!DB.courses.length) return courseForm(null);
  const k = i === null ? {d: view === 'day' ? day : 0, s: 540, e: 600, c: DB.courses[0].id, lab: false, room: '', ...preset} : CLASSES[i];
  const read = v => { const s = v.s ? mins(v.s) : null, e = v.e ? mins(v.e) : null;
    if (s === null || e === null) throw Error('Enter a start and an end time.'); if (e <= s) throw Error('The end has to be after the start.');
    const n = {d: +v.d, s, e, c: v.c, lab: v.lab === '1', room: v.room.trim()}, x = clash(n, i === null ? [] : [i]);
    if (x) throw Error(`That overlaps ${title(x)}, ${span(x)}. Move that class first, or choose another time.`); return n; };
  const sib = i === null ? [] : CLASSES.filter(x => x.d === k.d), p = sib.findIndex(x => x.i === i), acts = {};
  if (p > 0) acts['Move earlier'] = () => trade(i, sib[p - 1].i);
  if (i !== null && p < sib.length - 1) acts['Move later'] = () => trade(i, sib[p + 1].i);
  if (i !== null) acts.Delete = () => commit(db => { db.classes.splice(i, 1); }, `${title(k)} deleted`);
  form(i === null ? 'Add class' : 'Edit class', choose('c', 'Course', DB.courses.map(o => [o.id, o.name]), k.c) + choose('d', 'Day', DAYS.map((n, d) => [d, n]), k.d) + choose('lab', 'Type', [[0, 'Class'], [1, 'Lab']], +k.lab)
    + field('s', 'Starts', hhmm(k.s), 'type="time"') + field('e', 'Ends', hhmm(k.e), 'type="time"') + field('room', 'Room, if not the usual one', k.room, 'placeholder="Usual room" maxlength="30"'),
    v => commit(db => { const n = read(v); i === null ? db.classes.push(n) : db.classes[i] = n; }, i === null ? 'Class added' : 'Class saved'), acts);
}
function courseForm(id) {
  const o = id ? COURSES[id] : {name: '', short: '', abbr: '', code: '', kind: '', cr: 3, who: '', room: '', lab: '', labWho: '', color: COLORS.find(c => !DB.courses.some(x => x.color === c)) || COLORS[0]};
  const room = o.rooms ? `AB5 ${icmRoom || o.rooms.join(' / ')}` : o.room, n = CLASSES.filter(k => k.c === id).length, acts = {};
  if (id) acts[n ? `Delete with its ${n} class${n > 1 ? 'es' : ''}` : 'Delete'] = () => commit(db => { db.courses = db.courses.filter(x => x.id !== id); db.classes = db.classes.filter(k => k.c !== id); }, `${o.name} deleted`);
  const colors = COLORS.includes(o.color) ? COLORS : [o.color, ...COLORS];
  form(id ? 'Edit course' : 'Add course', `<div class="full">${field('name', 'Course name', o.name, 'maxlength="90"')}</div>` + field('short', 'Short name', o.short, 'maxlength="40" placeholder="Same as the name"') + field('abbr', 'Initials, for the phone week view', o.abbr, 'maxlength="5"') + field('code', 'Code', o.code, 'maxlength="20"') + field('cr', 'Credits', o.cr, 'type="number" min="0" max="40" inputmode="numeric"')
    + field('kind', 'Type', o.kind, 'maxlength="40"') + field('who', 'Teacher', o.who, 'maxlength="90"') + field('room', 'Room', room, 'maxlength="30"') + field('lab', 'Lab room', o.lab, 'maxlength="30"') + `<div class="full">${field('labWho', 'Lab teachers', o.labWho, 'maxlength="160"')}</div>`
    + `<fieldset class="full"><legend>Colour</legend>${colors.map((c, i) => `<label><input type="radio" name="color" value="${c}" aria-label="Colour ${i + 1}"${c === o.color ? ' checked' : ''}><i style="--c:${c}"></i></label>`).join('')}</fieldset>`,
    v => { if (!v.name.trim()) return 'Give the course a name.';
      return commit(db => { const nu = {...o, ...v, cr: +v.cr || 0, abbr: v.abbr.trim() || v.name.split(/\s+/).map(w => w[0]).join('').toUpperCase().slice(0, 4)};
        if (v.room.trim() !== room) delete nu.rooms; else nu.room = o.room;
        if (id) db.courses[db.courses.findIndex(x => x.id === id)] = nu; else db.courses.push({...nu, id: 'X' + Date.now().toString(36)}); }, id ? 'Course saved' : 'Course added. Now add its classes'); }, acts);
}
function dateForm(i) {
  const iso = n => new Date(n * 864e5).toISOString().slice(0, 10), e = i === null ? {a: iso(chosen), b: iso(chosen), kind: 'off', text: '', note: '', as: 5} : DB.dates[i], acts = {};
  if (i !== null) acts.Delete = () => commit(db => { db.dates.splice(i, 1); }, `${e.text} deleted`);
  const f = form(i === null ? 'Add date' : 'Edit date', `<div class="full">${field('text', 'What is it?', e.text, 'maxlength="90"')}</div>` + field('a', 'First day', e.a, 'type="date"') + field('b', 'Last day', e.b, 'type="date"') + choose('kind', 'What happens to classes', Object.entries(KINDS), e.kind)
    + choose('as', 'Whose timetable', DAYS.map((n, d) => [d, n]), e.as ?? 5) + `<div class="full">${field('note', 'Note', e.note, 'maxlength="90"')}</div>`,
    v => !v.text.trim() ? 'Say what the date is.' : !v.a ? 'Choose the first day.' : v.b && v.b < v.a ? 'The last day has to be on or after the first.' : commit(db => { const n = {...v, as: +v.as}; i === null ? db.dates.push(n) : db.dates[i] = n; }, i === null ? 'Date added' : 'Date saved'), acts);
  const show = () => f.querySelector('[for=f-as]').hidden = f.kind.value !== 'sat'; f.kind.onchange = show; show();
  f.a.onchange = () => { if (!f.b.value || f.b.value < f.a.value) f.b.value = f.a.value; };
}
function pageForm() {
  const f = form('Page and backup', `<div class="full">${field('title', 'Page title', DB.title, 'maxlength="40"')}</div>` + field('start', 'First day of classes', DB.start, 'type="date"') + field('last', 'Last day of classes', DB.last, 'type="date"')
    + `<div class="full">${field('noteTitle', 'Note heading', DB.noteTitle, 'maxlength="90"')}</div>` + area('note', 'Note', DB.note) + area('about', 'About this page', DB.about)
    + `<div class="full"><h4>Use your changes on another device</h4><p>Changes stay in this browser. Copy a backup here, then open this form on the other device, paste it below and choose Load backup.</p></div>` + area('paste', 'Backup'),
    ({paste, ...v}) => commit(db => Object.assign(db, v), 'Page saved'), {
      'Copy backup': f => { const text = JSON.stringify(DB); f.paste.value = text; f.paste.select(); navigator.clipboard?.writeText(text).then(() => f.querySelector('.err').textContent = 'Copied.', () => {}); return 'The backup is in the box above. Copy it from there.'; },
      'Load backup': f => { let x; try { x = tidy(JSON.parse(f.paste.value)); } catch { return 'Paste a full backup into the Backup box first.'; } return commit(db => Object.assign(db, x), 'Backup loaded'); },
      'Start again': () => commit(db => Object.assign(db, start0()), 'Back to the original timetable'),
    });
  f.paste.placeholder = 'Paste a backup here';
}

// ---- Start ----
const aim = cur => { week = cur ? cur.n - cur.d : null; };
const st0 = sign(); aim(st0.cur); day = st0.cur ? st0.cur.d : 0;
words(); chips(); tiles(); $('board').classList.add('grow'); board(); calendar();
setTimeout(() => $('board').classList.remove('grow'), 1400);
curWas = st0.cur?.id; let dayWas = st0.today;
setInterval(() => { const st = state(), id = st.cur?.id;
  if (id !== curWas) { curWas = id; if (pick === id) pick = null; const w = week; aim(st.cur); if (w !== week) { day = st.cur ? st.cur.d : 0; board(); } }
  if (st.today !== dayWas) { dayWas = st.today; calendar(); }
  if (drag?.on) return;
  sign(pick === null && id !== shown ? $('next') : null); mark(st); }, 1000);
if ('serviceWorker' in navigator && self === top) navigator.serviceWorker.register('sw.js').catch(() => {});
}
