// Rides planner: reference implementation, taken from the ride board mockup
// (https://claude.ai/artifact/Squf3yRDBPopx8jZTkohN1, "Option B" artboard, 2026-10-27).
// Port this to Python for the HA integration and check the port against scenarios.json.
//
// Times are minutes after midnight on the event's day. Drivers: 'mom' (Robin), 'dad' (Sam).
// Any other drop/pick value is a free-form carpool name; '' means unassigned, 'none' means not needed.
// An event's along lists the kids taken along on its drop-off: they leave home in the same car, so the
// driver can go on to their own drop-offs without coming home for them (piggybacking). Changed
// 2026-11-03 from a per-driver, per-day toggle, after Marty explained take-along is per event.
// An event's kids are everyone it's for (Marty, 2026-12-23): one event naming two kids is one event,
// planned once, with both kids dropped off, stayed with and picked up together. It was a copy per kid
// before, joined back up in several places, and a copy missed one of them (the Brewery Lights trip
// said to pick up two kids the parent was staying with).
// A parent's own event (Marty, 2026-11-06) has own set to that driver and no kids; drop and pick are
// that driver, with stay: they drive themselves there and stay. The kids in its along go too and leave
// home in the car. Its parents lists the other driver when they ride along: busy for the whole trip.
// The example data, place names and travel table below stand in for the Google calendars
// and the Routes API.
'use strict';

var K = {
  ava: { name: 'Ava', color: '#12877A', rgb: '18,135,122', ink: '#0B5E55' },
  ben: { name: 'Ben', color: '#2D5FC4', rgb: '45,95,196', ink: '#1E4594' },
  cleo: { name: 'Cleo', color: '#B83E8A', rgb: '184,62,138', ink: '#8A2A66' }
};
var PLACES = { home: 'Home', piano: 'Piano studio', soccer: 'Soccer fields', football: 'Football field', gym: 'Middle school gym', church: 'Church', party: 'Noah’s house', dance: 'Dance studio', nextdoor: 'Next door' };
var SHORT = { home: 'Home', piano: 'Piano', soccer: 'Soccer', football: 'Football', gym: 'Gym', church: 'Church', party: 'Noah’s', dance: 'Dance', nextdoor: 'Next door' };
var DRIVE = { 'home|piano': 10, 'home|soccer': 15, 'home|football': 20, 'home|gym': 8, 'piano|soccer': 12, 'piano|football': 18, 'piano|gym': 10, 'soccer|football': 10, 'soccer|gym': 14, 'football|gym': 16, 'home|church': 12, 'home|party': 9, 'home|dance': 11, 'dance|football': 14, 'dance|soccer': 9 };
// Drivers the planner routes. Anyone else is a free-form name ("Jordan", "the Parkers").
var PEOPLE = { mom: 'Robin', dad: 'Sam' };
var KNOWN_DRIVERS = ['the Lees', 'the Parkers', 'Jordan'];
var DAYS = [
  { label: 'Thursday, October 29', short: 'Thu', tag: 'Today' },
  { label: 'Friday, October 30', short: 'Fri', tag: 'Tomorrow' },
  { label: 'Saturday, October 31', short: 'Sat', tag: '' },
  { label: 'Sunday, November 1', short: 'Sun', tag: '' },
  { label: 'Monday, November 2', short: 'Mon', tag: '' },
  { label: 'Tuesday, November 3', short: 'Tue', tag: '' },
  { label: 'Wednesday, November 4', short: 'Wed', tag: '' }
];
// Each parent's own calendar, by day.
var BUSY_BY_DAY = [
  { dad: [{ start: 780, end: 1000, title: 'Work' }] },
  { dad: [{ start: 540, end: 960, title: 'Work' }] },
  {},
  {},
  { dad: [{ start: 540, end: 1020, title: 'Work' }] },
  { dad: [{ start: 540, end: 1020, title: 'Work' }] },
  { dad: [{ start: 540, end: 1020, title: 'Work' }] }
];
var NOW = 970;
var INITIAL = [
  { id: 'piano', day: 0, kids: ['ava'], title: 'Piano', loc: 'piano', start: 945, end: 990, drop: 'mom', pick: 'mom', stay: true, arriveBy: null },
  { id: 'soccer', day: 0, kids: ['cleo'], title: 'Soccer', loc: 'soccer', start: 1020, end: 1110, drop: 'dad', pick: 'mom', stay: false, arriveBy: null },
  { id: 'football', day: 0, kids: ['ben'], title: 'Football', loc: 'football', start: 1050, end: 1140, drop: 'dad', pick: 'dad', stay: false, arriveBy: 1035 },
  { id: 'volley', day: 0, kids: ['ava'], title: 'Volleyball', loc: 'gym', start: 1095, end: 1200, drop: 'the Lees', pick: '', stay: false, arriveBy: null },
  { id: 'fri-soccer', day: 1, kids: ['cleo'], title: 'Soccer practice', loc: 'soccer', start: 1020, end: 1080, drop: 'mom', pick: 'mom', stay: false, arriveBy: null },
  { id: 'fri-party', day: 1, kids: ['ben'], title: 'Birthday party', loc: 'party', start: 1080, end: 1230, drop: 'dad', pick: 'dad', stay: false, arriveBy: null },
  { id: 'fri-sit', day: 1, kids: ['ava'], title: 'Babysitting', loc: 'nextdoor', start: 1110, end: 1290, drop: 'none', pick: 'none', stay: false, arriveBy: null },
  { id: 'sat-tourney', day: 2, kids: ['ava'], title: 'Volleyball tournament', loc: 'gym', start: 480, end: 900, drop: 'the Parkers', pick: 'dad', stay: false, arriveBy: 465 },
  { id: 'sat-soccer', day: 2, kids: ['cleo'], title: 'Soccer game', loc: 'soccer', start: 540, end: 615, drop: 'dad', pick: 'dad', stay: true, arriveBy: 525 },
  { id: 'sat-football', day: 2, kids: ['ben'], title: 'Football game', loc: 'football', start: 660, end: 780, drop: 'mom', pick: 'mom', stay: true, arriveBy: 640 },
  { id: 'sun-youth', day: 3, kids: ['ava'], title: 'Youth group', loc: 'church', start: 1080, end: 1170, drop: 'mom', pick: '', stay: false, arriveBy: null },
  { id: 'mon-piano', day: 4, kids: ['ava'], title: 'Piano', loc: 'piano', start: 945, end: 990, drop: 'mom', pick: 'mom', stay: true, arriveBy: null },
  { id: 'mon-football', day: 4, kids: ['ben'], title: 'Football', loc: 'football', start: 1050, end: 1140, drop: 'dad', pick: 'dad', stay: false, arriveBy: null },
  { id: 'tue-soccer', day: 5, kids: ['cleo'], title: 'Soccer', loc: 'soccer', start: 1020, end: 1110, drop: 'mom', pick: 'dad', stay: false, arriveBy: null },
  { id: 'tue-volley', day: 5, kids: ['ava'], title: 'Volleyball', loc: 'gym', start: 1095, end: 1200, drop: 'Jordan', pick: 'mom', stay: false, arriveBy: null },
  { id: 'wed-dance', day: 6, kids: ['cleo'], title: 'Dance', loc: 'dance', start: 960, end: 1020, drop: 'mom', pick: 'mom', stay: false, arriveBy: null },
  { id: 'wed-football', day: 6, kids: ['ben'], title: 'Football', loc: 'football', start: 1050, end: 1140, drop: 'dad', pick: 'dad', stay: false, arriveBy: null }
];
var isDriver = function (v) { return v === 'mom' || v === 'dad'; };
// Whether a kid is at an event: their own activity, or a parent's own event they go along to.
var attends = function (e, k) { return kidsOf(e).indexOf(k) >= 0 || (!!e.own && (e.along || []).indexOf(k) >= 0); };
// The kids an event is for: none for a parent's own event.
var kidsOf = function (e) { return e.own ? [] : e.kids; };
// Whose event it is: its kids, or the parent for their own.
var whoOf = function (e) { return e.own ? [e.own] : e.kids; };
// Whether two events are for someone in common.
var shares = function (a, b) { var w = whoOf(b); return whoOf(a).some(function (x) { return w.indexOf(x) >= 0; }); };
// "Ava", "Ava and Ben", "Ava, Ben and Cleo".
var andList = function (names) { return names.length < 2 ? names.join('') : names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1]; };
var kidNames = function (ks) { return andList(ks.map(function (k) { return K[k].name; })); };
var nameOf = function (e) { return e.own ? PEOPLE[e.own] : kidNames(e.kids); };
// A margin for traffic that grows smoothly with the drive from home, for drop-offs and pick-ups alike:
// 3 + 14 ln(1 + drive / 50), rounded down. So 3 for no drive, 5 for 10 minutes, 10 for 35, 14 for an
// hour, 20 for two, and it keeps growing past that for gas stops (Marty, 2026-11-12).
// Minutes as written: whole, rounded half up.
var wholeMin = function (v) { return Math.floor(v + 0.5); };
var arriveEarly = function (loc) { return Math.floor(3 + 14 * Math.log1p(Math.max(travel('home', loc), 0) / 50) + 1e-9); };
// Traffic margin before when they must be there (Arrive by, or else the start). Arrive by doesn't replace it.
// When the kid is done: the Leave by time if it's before the end, so they're picked up then.
// Leave: picked up earlier than the end, or later.
var outAt = function (e) { return e.leaveBy != null && e.leaveBy > e.start ? e.leaveBy : e.end; };
var arriveAt = function (e) { return (e.arriveBy != null ? e.arriveBy : e.start) - arriveEarly(e.loc); };

// Minutes of driving as people read them (Marty, 2026-11-04): under an hour to the quarter minute
// ("18¼ min"), an hour or more in hours and whole minutes ("1 hr 15 min").
function drivingText(v) {
  if (v >= 59.5) {
    var t = Math.floor(v + 0.5), h = Math.floor(t / 60), m = t % 60;
    return m ? h + ' hr ' + m + ' min' : h + ' hr';
  }
  var q = Math.floor(v * 4 + 0.5), whole = Math.floor(q / 4), part = ['', '¼', '½', '¾'][q % 4];
  return (whole || !part ? whole : '') + part + ' min';
}
var LONG_DRIVE = 120;
function span(min) {
  var t = Math.floor(min + 0.5), h = Math.floor(t / 60), m = t % 60;
  return [].concat(h ? [h + ' hr'] : [], m || !h ? [m + ' min'] : []).join(' ');
}

function travel(a, b) {
  if (a === b) return 0;
  var v = DRIVE[a + '|' + b];
  if (v == null) v = DRIVE[b + '|' + a];
  return v == null ? 15 : v;
}
function fmt(m) {
  m = Math.round(m);
  var h = Math.floor(m / 60), mm = m % 60;
  return (((h + 11) % 12) + 1) + ':' + (mm < 10 ? '0' : '') + mm;
}

// One parent's day: string their drop-offs and pick-ups into a route and time it.
// Errands come last: each goes wherever in the route it costs least, done as early as it can be
// or as late as still works, so it's tacked onto a trip that's out already when that fits.
function planDriver(d, events, busy) {
  var tasks = [], errands = [];
  events.forEach(function (e) {
    if (e.takes != null) {
      if (e.own === d && e.drop === d) errands.push({ type: 'stay', e: e, t: e.end - e.takes, late: false });
    } else if (e.stay && e.drop === d && e.pick === d) tasks.push({ type: 'stay', e: e, t: arriveAt(e) });
    else {
      if (e.drop === d) tasks.push({ type: 'drop', e: e, t: arriveAt(e) });
      if (e.pick === d) tasks.push({ type: 'pick', e: e, t: outAt(e) });
    }
  });
  // Wherever a parent is is where their drives start and end (Marty, 2026-11-22): staying at the
  // swim meet, they leave it to drive another kid to fencing and come back. The stay becomes
  // arriving and leaving. A ride for a kid at the event itself is a clash instead.
  tasks.slice().forEach(function (k) {
    if (k.type !== 'stay') return;
    var e = k.e, end = outAt(e);
    // Who's there: the kids it's for, and anyone at the same place then. Kids along go with the parent.
    var there = whoOf(e).slice();
    tasks.forEach(function (x) { if (x.e.loc === e.loc && x.e.start < end && e.start < outAt(x.e)) there = there.concat(whoOf(x.e)); });
    var when = function (o) { return o.type === 'pick' ? outAt(o.e) : (o.e.arriveBy != null ? o.e.arriveBy : o.e.start); };
    var away = function (o) { return whoOf(o.e).some(function (x) { return there.indexOf(x) < 0; }); };
    if (tasks.some(function (o) { return o !== k && e.start < when(o) && when(o) < end && away(o); })) {
      tasks.splice(tasks.indexOf(k), 1, { type: 'drop', e: e, t: k.t, away: true }, { type: 'pick', e: e, t: end, away: true });
    }
  });
  tasks.sort(function (a, b) { return a.t - b.t; });
  // Same place, a few minutes apart: drop the next kid off on arriving for the pick-up, instead
  // of fetching them from home afterwards.
  for (var q = 0; q + 1 < tasks.length; q++) {
    var ta = tasks[q], tb = tasks[q + 1];
    if (ta.type === 'pick' && tb.type !== 'pick' && ta.e.loc === tb.e.loc && !shares(ta.e, tb.e) && tb.t - ta.t <= 15) {
      tasks[q] = tb; tasks[q + 1] = ta; q++;
    }
  }
  // Another place a few minutes away: drop that kid off first when it makes for a better route,
  // which it does when the car would otherwise go home for them after the pick-up and be late.
  var cost = function (p) { return p.issues.length * 1000 + p.issues.reduce(function (a, x) { return a + (x.min || 0); }, 0) * 10 + p.drive; };
  for (var r = 0; r + 1 < tasks.length; r++) {
    var pa = tasks[r], pb = tasks[r + 1];
    if (pa.type === 'pick' && pb.type !== 'pick' && !pb.e.own && pa.e.loc !== pb.e.loc && !shares(pa.e, pb.e) && pb.t - pa.t <= 15) {
      var sw = tasks.slice(0, r).concat([pb, pa], tasks.slice(r + 2));
      if (cost(route(d, sw, busy)) < cost(route(d, tasks, busy)) - 1e-9) { tasks[r] = pb; tasks[r + 1] = pa; r++; }
    }
  }
  errands.sort(function (a, b) { return a.t - b.t || (a.e.id < b.e.id ? -1 : a.e.id > b.e.id ? 1 : 0); });
  errands.forEach(function (k) {
    var best = null;
    for (var i = 0; i <= tasks.length; i++) {
      [false, true].forEach(function (late) {
        var trial = tasks.slice(0, i).concat([Object.assign({}, k, { late: late })], tasks.slice(i));
        var p = route(d, trial, busy);
        var cost = p.issues.length * 1000 + p.issues.reduce(function (a, x) { return a + (x.min || 0); }, 0) * 10 + p.drive;
        // On a tie, the least time away from home, so the stop sits right next to the trip it joins.
        var away = p.segs.reduce(function (a, g) { return a + (g.type === 'home' ? 0 : g.end - g.start); }, 0);
        if (!best || cost < best.cost - 1e-9 || (cost < best.cost + 1e-9 && away < best.away - 1e-9)) best = { cost: cost, away: away, tasks: trial };
      });
    }
    tasks = best.tasks;
  });
  return route(d, tasks, busy);
}

// Time the tasks in this order.
function route(d, tasks, busy) {
  var out = { d: d, segs: [], stops: [], issues: [], soft: [], overlaps: [], drive: 0, leave: null, trips: 0 };
  if (!tasks.length) return out;

  var stops = [{ loc: 'home', kind: 'start', car: [] }];
  var car = [];
  var cur = function () { return stops[stops.length - 1]; };
  // Where each kid dropped off on this route was left, and when their activity there ends.
  var left = {};
  tasks.forEach(function (k, i) {
    var kids = kidsOf(k.e);
    var isKid = function (a) { return kids.indexOf(a) >= 0; };
    var nt = tasks[i + 1];
    if (k.e.takes != null && nt && nt.type !== 'pick' && nt.e.takes == null) {
      // An errand on the way to a drop-off: the kids for it leave home before the errand, instead
      // of the car coming home for them after.
      var rd = nt.e.own ? (nt.e.along || []).slice()
        : nt.e.kids.concat((nt.e.along || []).filter(function (a, x, arr) { return nt.e.kids.indexOf(a) < 0 && arr.indexOf(a) === x; }));
      if (rd.some(function (r) { return car.indexOf(r) < 0; })) {
        if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'fetch', car: [] });
        car = rd;
        cur().car = car.slice();
      }
    }
    if (k.e.own) {
      // A parent's own event: the kids going too leave home with them.
      var rs = (k.e.along || []).slice();
      if (rs.some(function (r) { return car.indexOf(r) < 0; })) {
        if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'fetch', car: [] });
        car = rs.slice();
        cur().car = car.slice();
      }
      if (k.away) {
        // Left partway for another ride: getting there, then leaving.
        if (k.type === 'drop') stops.push({ loc: k.e.loc, kind: 'drop', deadline: k.t, e: k.e, car: car.slice() });
        else stops.push({ loc: k.e.loc, kind: 'pick', ready: outAt(k.e), aim: outAt(k.e) - arriveEarly(k.e.loc), e: k.e, car: car.slice() });
        return;
      }
      if (k.e.takes != null) stops.push({ loc: k.e.loc, kind: 'stay', deadline: k.t, e: k.e, ready: k.e.start, dwell: k.e.takes, late: k.late, car: car.slice() });
      else stops.push({ loc: k.e.loc, kind: 'stay', deadline: k.t, e: k.e, after: outAt(k.e), car: car.slice() });
      return;
    }
    if (k.type !== 'pick') {
      // A rider dropped off earlier on this route isn't at home, so nobody goes home for them.
      // Dropped off here and done by now, they get in; otherwise they stay where they are.
      var hereD = (k.e.along || []).filter(function (a, i, arr) { return left[a] && arr.indexOf(a) === i; });
      var missing = (k.e.along || []).filter(function (a, i, arr) { return !isKid(a) && car.indexOf(a) < 0 && hereD.indexOf(a) < 0 && arr.indexOf(a) === i; });
      // The event's kids who aren't in the car are at home: the car goes home for them.
      var absent = kids.filter(function (x) { return car.indexOf(x) < 0; });
      if (!absent.length && missing.length) {
        // Kids taken along who aren't in the car yet come from home.
        if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'fetch', car: [] });
        car = car.concat(missing);
        cur().car = car.slice();
      } else if (absent.length === kids.length) {
        if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'fetch', car: [] });
        car = kids.slice();
        // The kids taken along on this drop-off leave home in the same car.
        (k.e.along || []).forEach(function (a) { if (car.indexOf(a) < 0 && hereD.indexOf(a) < 0) car.push(a); });
        cur().car = car.slice();
      } else if (absent.length) {
        // Some of them are in the car already: the rest, and the kids taken along, join at home.
        if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'fetch', car: [] });
        car = car.concat(absent, missing);
        cur().car = car.slice();
      }
      hereD.forEach(function (a) { if (car.indexOf(a) < 0 && left[a].loc === k.e.loc && left[a].until <= k.t) { car.push(a); delete left[a]; } });
      car = car.filter(function (x) { return !isKid(x); });
      var s = { loc: k.e.loc, kind: k.type, deadline: k.t, e: k.e };
      if (k.type === 'drop') kids.forEach(function (x) { left[x] = { loc: k.e.loc, until: outAt(k.e) }; });
      if (k.type === 'stay') { s.after = outAt(k.e); kids.forEach(function (x) { if (car.indexOf(x) < 0) car.push(x); }); }
      s.car = car.slice();
      stops.push(s);
    } else {
      var rs2 = (k.e.pickAlong || []).filter(function (a, x, arr) { return !isKid(a) && car.indexOf(a) < 0 && arr.indexOf(a) === x; });
      // A rider dropped off earlier on this route isn't at home, so nobody goes home for them.
      // Dropped off here and done by the pick-up, they get in; otherwise they stay where they are.
      var here = rs2.filter(function (a) { return left[a]; });
      var pm = rs2.filter(function (a) { return here.indexOf(a) < 0; });
      if (pm.length) {
        // Kids riding along on the pick-up leave home in the car.
        if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'fetch', car: [] });
        car = car.concat(pm);
        cur().car = car.slice();
      }
      here.forEach(function (a) { if (left[a].loc === k.e.loc && left[a].until <= outAt(k.e)) { car.push(a); delete left[a]; } });
      kids.forEach(function (x) { if (car.indexOf(x) < 0) car.push(x); delete left[x]; });
      stops.push({ loc: k.e.loc, kind: 'pick', ready: outAt(k.e), aim: outAt(k.e) - arriveEarly(k.e.loc), e: k.e, car: car.slice() });
    }
  });
  if (cur().loc !== 'home') stops.push({ loc: 'home', kind: 'end', car: [] });

  // The margin for traffic comes from the drive actually made to each stop, so a short hop from one
  // stop to the next gets a short margin (Marty, 2026-12-21); a stop straight from home is as before.
  // Another stop at the same place keeps the margin of the drive that got the car there.
  var early = 0;
  stops.forEach(function (s, i) {
    if (i > 0 && (i === 1 || s.loc !== stops[i - 1].loc)) early = Math.floor(3 + 14 * Math.log1p(Math.max(travel(stops[i - 1].loc, s.loc), 0) / 50) + 1e-9);
    if (i === 0 || !s.e) return;
    if ((s.kind === 'drop' || s.kind === 'stay') && s.deadline != null && s.e.takes == null) s.deadline = (s.e.arriveBy != null ? s.e.arriveBy : s.e.start) - early;
    if (s.kind === 'pick' && s.ready != null) s.aim = s.ready - early;
  });

  // Backward pass: the latest arrival and departure at each stop that still make every deadline.
  var n = stops.length;
  var backward = function (due) {
    var LA = due.slice(), LD = stops.map(function () { return Infinity; });
    for (var i = n - 1; i >= 1; i--) {
      LD[i - 1] = Math.min(LD[i - 1], LA[i] - travel(stops[i - 1].loc, stops[i].loc));
      LA[i - 1] = Math.min(LA[i - 1], LD[i - 1] - (stops[i - 1].dwell || 0));
    }
    return LD;
  };
  var LD = backward(stops.map(function (s) { return s.deadline != null ? s.deadline : Infinity; }));
  // Once the car has been back home partway through, leaving times also get each kid picked up as
  // their activity ends, so a stop at home in between doesn't leave anyone waiting.
  var leaveBy = backward(stops.map(function (s, i) {
    var fetched = stops.slice(0, i).some(function (x) { return x.kind === 'fetch'; });
    return s.deadline != null ? s.deadline : s.aim != null && fetched ? s.aim : Infinity;
  }));
  var target = function (j) {
    var v = leaveBy[j], nx = stops[j + 1];
    if (nx && nx.ready != null && !nx.late) v = Math.min(v, (nx.aim != null ? nx.aim : nx.ready) - travel(stops[j].loc, nx.loc));
    return v;
  };

  // Forward pass: leave each place as late as still works.
  var t = target(0);
  if (!isFinite(t)) t = (stops[1].aim != null ? stops[1].aim : stops[1].ready != null ? stops[1].ready : 0) - travel('home', stops[1].loc);
  out.leave = t;
  // Each bit of driving or waiting is tied to the drop-off or pick-up it serves.
  var evAt = function (q, dir) { for (; q >= 0 && q < n; q += dir) if (stops[q].e) return stops[q]; return null; };
  var tag = function (g, st) { if (st) { g.anchor = st; (st.legs = st.legs || []).push(g); } out.segs.push(g); };
  // The events this driver stays at but leaves partway: where they go back to in between.
  var atEvents = tasks.filter(function (k) { return k.away && k.type === 'drop'; }).map(function (k) { return { from: k.t, until: outAt(k.e), e: k.e }; });
  var backs = [];
  var from = 'home', carNow = stops[0].car, droppedHome = [];
  for (var j = 1; j < n; j++) {
    var s2 = stops[j];
    var tr = travel(from, s2.loc);
    var arr = t + tr;
    if (tr > 0) {
      tag({ type: 'drive', from: from, to: s2.loc, start: t, end: arr, kids: carNow, fromHome: from === 'home' },
        s2.e ? s2 : (s2.kind === 'fetch' ? evAt(j + 1, 1) : evAt(j - 1, -1)));
      out.drive += tr;
      if (from === 'home') out.trips++;
    }
    s2.arr = arr;
    if (s2.deadline != null && arr - s2.deadline >= 0.5) out.issues.push({ kind: 'late', d: d, s: s2, e: s2.e, min: arr - s2.deadline });
    if (s2.kind === 'pick' && arr > s2.ready + 5) out.issues.push({ kind: 'waiting', d: d, s: s2, e: s2.e, min: arr - s2.ready });
    if (s2.kind === 'drop' && s2.deadline - arr > 15) out.soft.push({ kind: 'early', d: d, s: s2, e: s2.e, min: s2.e.start - arr });
    var ready = arr;
    if (s2.ready != null) ready = Math.max(ready, s2.ready);
    ready += s2.dwell || 0;
    if (s2.after != null) ready = Math.max(ready, s2.after);
    if (s2.kind !== 'stay' && ready > arr) {
      if (s2.loc === 'home') out.segs.push({ type: 'home', start: arr, end: ready });
      else tag({ type: 'wait', loc: s2.loc, start: arr, end: ready, kids: carNow }, s2.e ? s2 : evAt(j + 1, 1));
    }
    var dep = ready;
    if (j < n - 1) {
      var tg = target(j);
      if (isFinite(tg)) {
        if ((s2.kind === 'stay' || s2.kind === 'pick') && !s2.late && tg - ready >= 0 && tg - ready < 3 && isFinite(LD[j])) out.soft.push({ kind: 'tight', d: d, s: s2, e: s2.e, at: ready });
        dep = Math.max(ready, tg);
      }
    }
    if (s2.kind === 'stay' && ready > arr) tag({ type: 'stay', loc: s2.loc, start: arr, end: ready, e: s2.e, kids: s2.car.filter(function (k) { return !attends(s2.e, k) && droppedHome.indexOf(k) < 0; }) }, s2);
    if (s2.kind === 'fetch') droppedHome = [];
    // Picked up again after an earlier ride ended at home: back in the car.
    else if ((s2.kind === 'pick' || s2.kind === 'stay') && s2.e && !s2.e.own) droppedHome = droppedHome.filter(function (k) { return s2.e.kids.indexOf(k) < 0; });
    carNow = s2.car.filter(function (k) { return droppedHome.indexOf(k) < 0; });
    from = s2.loc;
    var idle = dep - ready;
    var atEv = idle > 0 ? atEvents.filter(function (w) { return w.from <= ready && ready < w.until; })[0] : null;
    if (atEv && j + 1 < n) {
      // Staying at an event: the time between rides is spent there, never at home.
      var ev = atEv.e, nxs = stops[j + 1], thereT = travel(s2.loc, ev.loc), onT = travel(ev.loc, nxs.loc);
      if (s2.loc === ev.loc) {
        tag({ type: 'stay', loc: ev.loc, start: ready, end: dep, e: ev, kids: carNow }, s2);
        t = dep;
        continue;
      }
      if (idle + travel(s2.loc, nxs.loc) - thereT - onT >= 15) {
        tag({ type: 'drive', from: s2.loc, to: ev.loc, start: ready, end: ready + thereT, kids: carNow, fromHome: false }, s2.e ? s2 : evAt(j - 1, -1));
        out.drive += thereT;
        t = dep + travel(s2.loc, nxs.loc) - onT;
        backs.push({ loc: ev.loc, kind: 'back', e: ev, arr: ready + thereT, car: carNow.slice() });
        out.segs.push({ type: 'stay', loc: ev.loc, start: ready + thereT, end: t, e: ev, kids: carNow });
        from = ev.loc;
        continue;
      }
    }
    if (idle > 0) {
      var nx = stops[j + 1];
      var back = travel(s2.loc, 'home'), out2 = nx ? travel('home', nx.loc) : 0, direct = nx ? travel(s2.loc, nx.loc) : 0;
      if (!atEv && s2.loc !== 'home' && nx && idle + direct - back - out2 >= 15) {
        tag({ type: 'drive', from: s2.loc, to: 'home', start: ready, end: ready + back, kids: carNow, fromHome: false }, s2.e ? s2 : evAt(j - 1, -1));
        out.drive += back;
        var leaveHome = dep + direct - out2;
        out.segs.push({ type: 'home', start: ready + back, end: leaveHome });
        // Kids with somewhere to be later leave home again in the car; the rest stay home.
        var needed = neededLater(stops, j + 1);
        droppedHome = droppedHome.concat(carNow.filter(function (k) { return needed.indexOf(k) < 0; }));
        t = leaveHome; from = 'home'; carNow = carNow.filter(function (k) { return needed.indexOf(k) >= 0; });
        continue;
      }
      if (s2.loc === 'home') out.segs.push({ type: 'home', start: ready, end: dep });
      else tag({ type: 'wait', loc: s2.loc, start: ready, end: dep, kids: carNow }, evAt(j + 1, 1));
    }
    t = dep;
  }
  out.stops = backs.length ? stops.concat(backs).sort(function (a, b) { return (a.arr == null ? -Infinity : a.arr) - (b.arr == null ? -Infinity : b.arr); }) : stops;

  // The parent's own calendar: being on the road during a busy block is a conflict.
  (busy[d] || []).forEach(function (b) {
    var first = null;
    out.segs.forEach(function (g) {
      if (g.type === 'home' || g.start >= b.end || g.end <= b.start) return;
      out.overlaps.push({ start: Math.max(g.start, b.start), end: Math.min(g.end, b.end) });
      if (!first) first = g;
    });
    if (first) {
      first.bad = true;
      var nextStop = stops.filter(function (s) { return s.e && s.arr != null && s.arr >= first.end; })[0];
      out.issues.push({ kind: 'busy', d: d, b: b, seg: first, e: nextStop ? nextStop.e : null, min: Math.min(first.end, b.end) - Math.max(first.start, b.start) });
    } else if (out.leave - b.end >= 0 && out.leave - b.end < 3) {
      out.soft.push({ kind: 'tightBusy', d: d, b: b });
    }
  });
  return out;
}

// The kids dropped off, staying or taken along at a stop from `start` on, up to the next time the
// car is at home.
function neededLater(stops, start) {
  var out = [];
  for (var q = start; q < stops.length; q++) {
    var st = stops[q];
    if (st.kind === 'fetch' || st.kind === 'end') break;
    if (st.e && (st.kind === 'drop' || st.kind === 'stay')) {
      if (!st.e.own) st.e.kids.forEach(function (k) { out.push(k); });
      (st.e.along || []).forEach(function (a) { out.push(a); });
    }
    if (st.e && st.kind === 'pick') (st.e.pickAlong || []).forEach(function (a) { out.push(a); });
  }
  return out;
}

// The parents' busy times, plus each trip to the other parent's own event they ride along on: from
// leaving home until back home.
function withRidesAlong(events, busy) {
  var out = {};
  Object.keys(busy).forEach(function (d) { out[d] = busy[d].slice(); });
  // One busy block per parent per event, where its trips overlap. Trips apart stay apart.
  var along = {}, order = [];
  var add = function (p, driver, leave, home, title, id) {
    if (!isDriver(p) || p === driver) return;
    var key = p + '|' + id;
    if (!along[key]) { along[key] = { p: p, blocks: [] }; order.push(key); }
    var group = along[key].blocks;
    var nb = { start: Math.floor(leave), end: Math.ceil(home), title: title };
    for (;;) {
      var hit = -1;
      for (var i = 0; i < group.length; i++) if (group[i].start <= nb.end && nb.start <= group[i].end) { hit = i; break; }
      if (hit < 0) break;
      var b = group.splice(hit, 1)[0];
      nb = { start: Math.min(b.start, nb.start), end: Math.max(b.end, nb.end), title: title };
    }
    group.push(nb);
  };
  events.forEach(function (e) {
    if (e.takes != null) return;
    var there = travel('home', e.loc), back = travel(e.loc, 'home'), arrive = arriveAt(e);
    if (e.own) {
      (e.parents || []).forEach(function (p) { add(p, e.own, arrive - there, outAt(e) + back, e.title, e.id); });
      return;
    }
    // Riding along on a kid's ride: from leaving home until back, staying if the driver does.
    var stays = e.stay && e.drop === e.pick;
    if (e.drop !== '' && e.drop !== 'none') (e.parents || []).forEach(function (p) { add(p, e.drop, arrive - there, (stays ? outAt(e) : arrive) + back, e.title, e.id); });
    if (e.pick !== '' && e.pick !== 'none' && !stays) (e.pickParents || []).forEach(function (p) { add(p, e.pick, outAt(e) - arriveEarly(e.loc) - there, outAt(e) + back, e.title, e.id); });
  });
  order.forEach(function (key) { var g = along[key]; out[g.p] = (out[g.p] || []).concat(g.blocks); });
  Object.keys(out).forEach(function (d) {
    out[d].sort(function (a, b) { return a.start - b.start || a.end - b.end || (a.title < b.title ? -1 : a.title > b.title ? 1 : 0); });
  });
  return out;
}

// Kids taken along while at an activity of their own somewhere else (Marty, 2026-11-17: a friend's
// pick-up took Madeline along in the middle of Hip Hop) are a problem, and the rides are planned
// without them. With a parent's own event from its start until out; in the car at a drop-off as it
// starts and at a pick-up as it's out. Kids at the same event, or the same place, are already there.
function busyAlong(events) {
  var issues = [];
  function busyAt(e, k, lo, hi) {
    for (var i = 0; i < events.length; i++) {
      var a = events[i];
      if (a === e || a.own || a.kids.indexOf(k) < 0 || a.attending === false) continue;
      if (a.loc === e.loc) continue;
      if (a.start < hi && lo < outAt(a)) return a;
    }
    return null;
  }
  var out = events.map(function (e) {
    var along = (e.along || []).slice(), pickAlong = (e.pickAlong || []).slice();
    if (e.attending === false || (!along.length && !pickAlong.length)) return e;
    [['drop', along, e.start, e.own ? outAt(e) : e.start], ['pick', pickAlong, outAt(e), outAt(e)]].forEach(function (sd) {
      var kids = sd[1];
      kids.filter(function (k, i) { return kids.indexOf(k) === i; }).forEach(function (k) {
        var a = kidsOf(e).indexOf(k) < 0 ? busyAt(e, k, sd[2], sd[3]) : null;
        if (!a) return;
        issues.push({ kind: 'alongBusy', e: e, end: sd[0], kid: k, other: a });
        for (var j = kids.length - 1; j >= 0; j--) if (kids[j] === k) kids.splice(j, 1);
      });
    });
    if (along.length === (e.along || []).length && pickAlong.length === (e.pickAlong || []).length) return e;
    return Object.assign({}, e, { along: along, pickAlong: pickAlong });
  });
  return { events: out, issues: issues };
}

function planAll(events, busy) {
  var ba = busyAlong(events);
  events = ba.events;
  busy = withRidesAlong(events, busy);
  var mom = planDriver('mom', events, busy), dad = planDriver('dad', events, busy);
  var hard = ba.issues.concat(mom.issues, dad.issues);
  events.forEach(function (e) {
    if (e.drop === '') hard.push({ kind: 'unassigned', e: e, end: 'drop' });
    if (e.pick === '') hard.push({ kind: 'unassigned', e: e, end: 'pick' });
  });
  var soft = mom.soft.concat(dad.soft);
  var mins = hard.reduce(function (a, x) { return a + (x.min || 0); }, 0);
  return { mom: mom, dad: dad, hard: hard, soft: soft, score: hard.length * 1000 + mins * 10 + mom.drive + dad.drive, busy: busy };
}

function issueKey(x) {
  var parts = [x.kind, x.d || '', x.e ? x.e.id : '', x.end || '', x.b ? x.b.title + '@' + x.b.start : ''];
  if (x.kid != null) parts.push(x.kid);
  return parts.join('|');
}

// How late a 'late' issue really is: after the arrive-by time (or the start), not after the target
// with its margin for traffic. An errand has no margin. Getting there in time with only the margin
// gone is 'No time to spare', a heads-up rather than a problem (Marty, 2026-12-21).
function lateBy(x) {
  if (x.e.takes != null) return x.s.arr - x.s.deadline;
  return x.s.arr - (x.e.arriveBy != null ? x.e.arriveBy : x.e.start);
}
function onlyMargin(x) { return x.kind === 'late' && lateBy(x) < 0.5; }

function issueText(x) {
  var e = x.e, kid = e ? nameOf(e) : '';
  var who = x.d ? PEOPLE[x.d] : '';
  if (x.kind === 'busy') return { title: who + ' is still at ' + x.b.title, body: 'Leaving at ' + fmt(x.seg.start) + (e ? ' for ' + kid + '’s ' + e.title.toLowerCase() : '') + ' overlaps ' + x.b.title + ' until ' + fmt(x.b.end) + '.' };
  if (x.kind === 'late' && onlyMargin(x)) return { title: 'No time to spare', body: who + ' gets to ' + e.title + ' right at ' + fmt(x.s.arr) + ', with no time for traffic.', note: who + ' gets there right at ' + fmt(x.s.arr) };
  if (x.kind === 'late') return { title: kid + ' will be late to ' + e.title, body: who + ' gets there at ' + fmt(x.s.arr) + ', ' + wholeMin(lateBy(x)) + ' min after ' + (e.takes != null ? 'the ' + fmt(x.s.deadline) + ' latest stop time' : e.arriveBy != null ? 'the ' + fmt(e.arriveBy) + ' arrive-by time' : 'it starts at ' + fmt(e.start)) + '.' };
  if (x.kind === 'waiting') return { title: kid + ' will be waiting', body: who + ' reaches ' + e.title + ' at ' + fmt(x.s.arr) + ', ' + wholeMin(x.min) + ' min after ' + (outAt(e) !== e.end ? 'the ' + fmt(outAt(e)) + ' leave time' : 'it ends') + '.' };
  if (x.kind === 'unassigned') return { title: 'No ' + (x.end === 'drop' ? 'drop-off' : 'pick-up') + ' for ' + kid, body: e.title + (x.end === 'drop' ? ' starts at ' + fmt(e.start) : (outAt(e) !== e.end ? ' has to leave at ' + fmt(outAt(e)) : ' ends at ' + fmt(e.end))) + (PLACES[e.loc] === e.title ? '' : ', ' + PLACES[e.loc]) + '.' };
  if (x.kind === 'early') {
    var waits = whoOf(e).length > 1 ? ' wait ' : ' waits ';
    return { title: kid + waits + wholeMin(x.min) + ' min', body: who + ' gets ' + kid + ' to ' + e.title + ' at ' + fmt(x.s.arr) + ', well before the ' + fmt(e.start) + ' start.', note: kid + waits + wholeMin(x.min) + ' min at ' + e.title };
  }
  if (x.kind === 'tight') return { title: 'No time to spare', body: who + ' has to leave ' + e.title + ' right at ' + fmt(x.at) + ' to make the next stop.', note: who + ' leaves ' + e.title + ' right at ' + fmt(x.at) };
  if (x.kind === 'alongBusy') {
    var nm = K[x.kid].name, a = x.other, whose = e.own ? e.title : kid + '’s ' + e.title;
    var what = x.end === 'pick' ? 'ride along on the ' + fmt(outAt(e)) + ' pick-up from ' + whose : 'be taken along to ' + whose + ' at ' + fmt(e.start);
    return { title: nm + ' can’t be in two places', body: nm + ' is at ' + a.title + ' ' + fmt(a.start) + '–' + fmt(outAt(a)) + ', so can’t ' + what + '. The rides are planned without ' + nm + '.' };
  }
  if (x.kind === 'tightBusy') return { title: 'No time to spare', body: who + ' has to leave right when ' + x.b.title + ' ends at ' + fmt(x.b.end) + '.', note: who + ' leaves right as ' + x.b.title + ' ends' };
  return { title: '', body: '' };
}

function applyChange(events, c) {
  var ev = events.map(function (e) {
    if (!c.id || e.id !== c.id) return e;
    if (c.field === 'leave_by') return Object.assign({}, e, { leaveBy: c.value });
    var n = Object.assign({}, e);
    if (c.field) n[c.field] = c.value;
    if (c.arriveBy !== undefined) n.arriveBy = c.arriveBy;
    if (c.stay != null) n.stay = c.stay;
    if (n.drop !== n.pick || (n.drop !== 'mom' && n.drop !== 'dad')) n.stay = false;
    return n;
  });
  return ev;
}

// Fixes worth offering: single changes that clear this problem without adding a worse one.
function suggestionsFor(issue, events, base, busy) {
  var cands = [];
  if (issue.kind === 'unassigned') {
    ['mom', 'dad'].forEach(function (p) {
      cands.push({ label: PEOPLE[p] + (issue.end === 'drop' ? ' drops off' : ' picks up'), change: { id: issue.e.id, field: issue.end, value: p }, who: p });
    });
  } else if (issue.d) {
    var d = issue.d, o = d === 'mom' ? 'dad' : 'mom';
    events.forEach(function (e) {
      if (e.own) return; // A parent's own event is always theirs to drive.
      ['drop', 'pick'].forEach(function (f) {
        if (e[f] === d) cands.push({ label: PEOPLE[o] + ' does ' + nameOf(e) + '’s ' + (f === 'drop' ? 'drop-off' : 'pick-up'), change: { id: e.id, field: f, value: o }, who: o });
      });
    });
    // Take a kid along on an earlier drop-off by the same driver, at most 45 minutes before theirs.
    events.forEach(function (e) {
      if (e.drop !== d || e.own) return;
      events.forEach(function (f) {
        var gap = arriveAt(e) - arriveAt(f);
        if (f === e || f.drop !== d || shares(f, e) || gap < 0 || gap > 45) return;
        if (f.own) return;
        var add = e.kids.filter(function (k) { return (f.along || []).indexOf(k) < 0; });
        if (!add.length) return;
        cands.push({ label: null, change: { id: f.id, field: 'along', value: (f.along || []).concat(add) }, who: d, kids: add });
      });
    });
    // Leave an event early for the same kid's next one that starts before it ends, in time to
    // get there straight from it, with 3 minutes to spare (Marty, 2026-11-13). On the 5 minutes.
    events.forEach(function (f) {
      if (f.own || f.pick !== d && f.drop !== d) return;
      events.forEach(function (g) {
        if (g === f || g.own || !shares(g, f) || g.drop !== d || !(f.start < g.start && g.start < outAt(f))) return;
        var t = Math.floor((arriveAt(g) - travel(f.loc, g.loc) - 3) / 5) * 5;
        if (t <= f.start || t >= outAt(f)) return;
        cands.push({ label: 'Leave ' + f.title + ' at ' + fmt(t), change: { id: f.id, field: 'leave_by', value: t }, who: d });
      });
    });
  }
  var baseSoft = base.soft.map(issueKey);
  var key = issueKey(issue);
  var good = [];
  cands.forEach(function (c) {
    var next = applyChange(events, c.change);
    var p = planAll(next, busy);
    var keys = p.hard.map(issueKey);
    if (keys.indexOf(key) >= 0 || p.hard.length >= base.hard.length) return;
    if (c.label === null) {
      var rides = p[c.who].segs.some(function (g) { return g.type === 'drive' && g.kids.length > 1 && c.kids.some(function (k) { return g.kids.indexOf(k) > 0; }); });
      if (!rides) return;
      c.label = 'Take ' + kidNames(c.kids) + ' along';
    }
    var extra = p.soft.filter(function (x) { return baseSoft.indexOf(issueKey(x)) < 0; });
    var delta = p[c.who].drive - base[c.who].drive;
    // A new trip from home and back says so (Marty, 2026-11-05). The label already names who drives.
    var newTrip = p[c.who].trips > base[c.who].trips;
    c.note = extra.length ? issueText(extra[0]).note : (delta > 0 ? '+' + drivingText(delta) + (newTrip ? ' round trip' : ' of driving') : delta < 0 ? drivingText(-delta) + ' less driving' : 'No new problems');
    c.score = p.score;
    good.push(c);
  });
  good.sort(function (a, b) { return a.score - b.score; });
  return good.slice(0, 2);
}

// Calendar-style packing: overlapping activities in one lane sit side by side.
function pack(items) {
  items.sort(function (a, b) { return a.s - b.s || b.en - a.en; });
  var cluster = [], colsEnd = [], clusterEnd = -Infinity;
  var flush = function () { var c = colsEnd.length; cluster.forEach(function (it) { it.cols = c; }); cluster = []; colsEnd = []; };
  items.forEach(function (it) {
    if (it.s >= clusterEnd) { flush(); clusterEnd = -Infinity; }
    var c = -1;
    for (var i = 0; i < colsEnd.length; i++) if (colsEnd[i] <= it.s) { c = i; break; }
    if (c < 0) { c = colsEnd.length; colsEnd.push(it.en); } else colsEnd[c] = it.en;
    it.col = c; cluster.push(it); clusterEnd = Math.max(clusterEnd, it.en);
  });
  flush();
}

function cloneEvents() { return INITIAL.map(function (e) { return Object.assign({}, e); }); }

// Two ways to read the week. Timeline keeps true spacing within each day.
// Compact has no time scale: everything in order, and a column only skips down to stay in order with the others.
var PPM = 3, PAD = 12, DAYHEAD = 36, GAP = 8;
var KIDS = ['ava', 'ben', 'cleo'];
var COLS = ['ava', 'ben', 'cleo', 'mom', 'dad'];

function dur(m) {
  var h = Math.floor(m / 60), mm = Math.round(m % 60);
  return (h ? h + ' hr' + (mm ? ' ' : '') : '') + (mm ? mm + ' min' : (h ? '' : '0 min'));
}
function whoName(v) { return isDriver(v) ? PEOPLE[v] : v; }

// Piecewise-linear map between absolute time (day * 1440 + minutes) and y, both directions.
function anchorMap(a) {
  var Y = function (t) {
    if (!a.length) return 0;
    if (t <= a[0].t) return a[0].y;
    for (var i = 0; i < a.length - 1; i++) if (t <= a[i + 1].t) return a[i + 1].t === a[i].t ? a[i].y : Math.round(a[i].y + (t - a[i].t) / (a[i + 1].t - a[i].t) * (a[i + 1].y - a[i].y));
    return a[a.length - 1].y;
  };
  var T = function (y) {
    if (!a.length) return 0;
    if (y <= a[0].y) return a[0].t;
    for (var i = 0; i < a.length - 1; i++) if (y <= a[i + 1].y) return a[i + 1].y === a[i].y ? a[i].t : a[i].t + (y - a[i].y) / (a[i + 1].y - a[i].y) * (a[i + 1].t - a[i].t);
    return a[a.length - 1].t;
  };
  return { Y: Y, T: T };
}

// Everything about one day that doesn't depend on the view: who's in which car, clashes, outings, ride lines.
function buildDay(i, evs) {
  var busy = BUSY_BY_DAY[i] || {};
  var plan = planAll(evs, busy);
  // A kid taken along while busy elsewhere isn't planned in the car or shown going.
  evs = busyAlong(evs).events;

  // Back-to-back legs in the same car are one ride, split where a kid stops riding along
  // for someone else's stop and starts heading to their own (or the other way round).
  var rideList = [];
  ['mom', 'dad'].forEach(function (d) {
    plan[d].segs.forEach(function (g) {
      if (g.type === 'home') return;
      (g.kids || []).forEach(function (k) {
        var prev = null;
        rideList.forEach(function (r) { if (r.kid === k && r.d === d && r.en === g.start) prev = r; });
        var own = g.anchor && g.anchor.e ? attends(g.anchor.e, k) : (prev ? prev.own : true);
        if (prev && prev.own === own) { prev.en = g.end; prev.legs.push(g); }
        else rideList.push({ kid: k, d: d, s: g.start, en: g.end, legs: [g], own: own });
      });
    });
  });

  // Kid items: activities plus time in a car. A late arrival is trimmed at the start time: that's lateness, not a clash.
  var kidItems = {};
  KIDS.forEach(function (k) { kidItems[k] = []; });
  // A parent's own event is in the column of each kid going along.
  evs.forEach(function (e) { (e.own ? (e.along || []) : e.kids).forEach(function (k) { kidItems[k].push({ type: 'act', e: e, s: e.start, en: outAt(e) }); }); });
  rideList.forEach(function (r) {
    var s = r.s, en = r.en;
    r.legs.forEach(function (g) {
      var e = g.anchor && g.anchor.e;
      if (!e || !attends(e, r.kid)) return;
      if (r.s < e.start && en > e.start) en = e.start;
      if (r.en > outAt(e) && s < outAt(e)) s = outAt(e);
    });
    if (en > s) kidItems[r.kid].push({ type: 'ride', r: r, s: s, en: en });
  });

  var clashes = [];
  KIDS.forEach(function (kid) {
    var it = kidItems[kid];
    for (var a = 0; a < it.length; a++) for (var b = a + 1; b < it.length; b++) {
      var x = it[a], y = it[b];
      if (x.s < y.en && y.s < x.en && (x.type === 'act' || y.type === 'act')) { x.clash = y.clash = true; clashes.push({ kid: kid, a: x.type === 'act' ? x : y, b: x.type === 'act' ? y : x }); }
    }
  });
  // One warning per clash: a car ride during an activity that already clashes with another adds nothing new.
  clashes = clashes.filter(function (c) {
    return c.b.type === 'act' || !clashes.some(function (o) { return o.b.type === 'act' && (o.a === c.a || o.b === c.a); });
  });

  // A driver's day as outings: leave home, every stop, back home.
  var outings = {}, drv = {};
  ['mom', 'dad'].forEach(function (d) {
    var p = plan[d], list = [], cur = null, tl = [], tcur = null;
    p.segs.forEach(function (g) {
      if (g.type === 'home') { cur = null; tcur = null; return; }
      if (cur && cur.en === g.start) { cur.en = g.end; cur.legs.push(g); }
      else { cur = { s: g.start, en: g.end, legs: [g] }; list.push(cur); }
      // Timeline draws a stay as its own box, so it breaks the trip there.
      if (g.type === 'stay') { tcur = null; tl.push({ type: 'stay', g: g, s: g.start, en: g.end }); return; }
      if (tcur && tcur.en === g.start) { tcur.en = g.end; tcur.legs.push(g); }
      else { tcur = { type: 'trip', s: g.start, en: g.end, legs: [g] }; tl.push(tcur); }
    });
    list.forEach(function (o) {
      var lines = [], kids = [];
      o.legs.forEach(function (g) { (g.kids || []).forEach(function (x) { if (kids.indexOf(x) < 0) kids.push(x); }); });
      p.stops.forEach(function (s, idx) {
        if (idx === 0 || s.arr == null || s.arr < o.s || s.arr > o.en) return;
        var at = fmt(s.arr), place = SHORT[s.loc], k = s.e && !s.e.own ? kidNames(s.e.kids) : '';
        // At an event the driver stays at but leaves partway for another ride: when they go.
        var gone = null, nxs = p.stops[idx + 1];
        if ((s.kind === 'back' || (s.kind === 'drop' && s.e.stay)) && nxs && nxs.loc !== s.loc) {
          var st = p.segs.filter(function (g) { return g.type === 'stay' && g.loc === s.loc && g.start >= s.arr; })
            .sort(function (a, b) { return a.start - b.start; })[0];
          if (st) gone = st.end;
        }
        if (s.kind === 'back') lines.push(at + '  Back at ' + place);
        else if (s.e && s.e.own && s.kind === 'pick') lines.push(fmt(Math.max(s.arr, s.ready || 0)) + '  Leave ' + place);
        else if (s.e && s.e.own) lines.push(fmt(Math.max(s.arr, s.ready || 0)) + '  ' + place + ', ' + s.e.title);
        else if (s.kind === 'drop' && gone != null) lines.push(at + '  ' + place + ', stay with ' + k);
        else if (s.kind === 'drop') lines.push(at + '  ' + place + ', drop off ' + k);
        else if (s.kind === 'stay') lines.push(at + '  ' + place + ', stay with ' + k);
        else if (s.kind === 'pick') lines.push(fmt(Math.max(s.arr, s.ready)) + '  ' + place + ', pick up ' + k);
        else if (s.kind === 'fetch') {
          // Only who gets in here: a kid picked up on the way is in the car already.
          var getting = s.car.filter(function (x) { return p.stops[idx - 1].car.indexOf(x) < 0; });
          lines.push(at + '  Home, get ' + andList((getting.length ? getting : s.car).map(function (x) { return K[x].name; })));
        }
        else if (s.kind === 'end') lines.push(at + '  Home');
        if (s.kind === 'stay' && s.after != null && s.after < o.en) lines.push(fmt(s.after) + '  Leave ' + place);
        if (gone != null) lines.push(fmt(gone) + '  Leave ' + place);
      });
      var last = o.legs[o.legs.length - 1];
      if (last.type === 'drive' && last.to === 'home' && lines[lines.length - 1] !== fmt(o.en) + '  Home') lines.push(fmt(o.en) + '  Home');
      var warn = '';
      (plan.busy[d] || []).forEach(function (b) { if (b.start < o.en && b.end > o.s) warn = 'Still at ' + b.title + ' until ' + fmt(b.end); });
      // A very long drive is most often the wrong place found on the map: say how long it is.
      var far = o.legs.filter(function (g) { return g.type === 'drive' && g.end - g.start >= LONG_DRIVE; })[0];
      if (far) {
        var trip = span(far.end - far.start) + ' drive to ' + SHORT[far.to] + '. Is the address right?';
        warn = warn ? trip + ' ' + warn : trip;
      }
      var first = o.legs[0];
      o.lead = first.type === 'drive' && first.from === 'home' ? 'Leave ' + fmt(o.s) : 'From ' + SHORT[first.from || first.loc] + ' ' + fmt(o.s);
      o.lines = lines; o.kids = kids; o.warn = warn;
      o.target = null;
      o.legs.forEach(function (g) { if (!o.target && g.anchor && g.anchor.e) o.target = g.anchor.e; });
    });
    outings[d] = list;
    drv[d] = tl;
  });

  // What each activity's card says about getting there and home, in each column it's in: each kid's
  // own rides there and back, or the parent's own event in theirs.
  var lines = {};
  evs.forEach(function (e) {
    lines[e.id] = {};
    if (e.own && isDriver(e.own)) { lines[e.id][e.own] = ownLines(e, plan); return; }
    e.kids.forEach(function (kid) { lines[e.id][kid] = cardLines(e, kid); });
  });
  function cardLines(e, kid) {
    var there = null, back = null;
    rideList.forEach(function (r) {
      if (r.kid !== kid || !r.own) return;
      if (!r.legs.some(function (g) { return g.anchor && g.anchor.e && g.anchor.e.id === e.id; })) return;
      if (r.s < e.start) there = r; else back = r;
    });
    var line = function (f, r) {
      var v = e[f];
      if (v === 'none') return null;
      if (v === '') return { text: f === 'drop' ? 'No ride there yet' : 'No ride home yet', ink: '#8A5A00' };
      if (!isDriver(v)) return { text: (f === 'drop' ? 'Goes with ' : 'Home with ') + v, ink: '#3D434B' };
      var extra = '';
      plan.hard.forEach(function (x) {
        if (!x.e || x.e.id !== e.id || x.d !== v) return;
        if (f === 'drop' && x.kind === 'late' && !onlyMargin(x)) extra = ', ' + wholeMin(lateBy(x)) + ' min late';
        if (f === 'pick' && x.kind === 'waiting') extra = ', waits ' + wholeMin(x.min) + ' min';
      });
      var ink = extra ? '#B42318' : '#3D434B';
      if (!r && f === 'pick') {
        // Picked up and driven straight on to another stop: the time comes from the route.
        var at = null;
        plan[v].stops.forEach(function (s) { if (at == null && s.kind === 'pick' && s.e && s.e.id === e.id && s.arr != null) at = Math.max(s.arr, s.ready || 0); });
        if (at != null) return { text: 'Picked up ' + fmt(at) + ' by ' + PEOPLE[v] + extra, ink: ink };
      }
      if (!r) return { text: (f === 'drop' ? 'Drop-off: ' : 'Pick-up: ') + PEOPLE[v] + extra, ink: ink };
      if (f === 'drop') {
        var fromHome = r.legs[0].type === 'drive' && r.legs[0].from === 'home';
        if (e.stay) return { text: PEOPLE[v] + ' stays · leaves ' + fmt(r.s) + extra, ink: ink };
        return { text: (fromHome ? 'Leaves ' + fmt(r.s) + ' with ' : 'With ') + PEOPLE[v] + extra, ink: ink };
      }
      var last = r.legs[r.legs.length - 1];
      return { text: (last.type === 'drive' && last.to === 'home' ? 'Home ' + fmt(r.en) + ' with ' : 'Picked up ' + fmt(r.s) + ' by ') + PEOPLE[v] + extra, ink: ink };
    };
    if (e.drop === 'none' && e.pick === 'none') return { drop: { text: 'No ride needed', ink: '#6B717A' }, pick: null };
    return { drop: line('drop', there), pick: e.stay && isDriver(e.drop) ? (back ? line('pick', back) : null) : line('pick', back) };
  }

  var lo = Infinity, hi = -Infinity;
  evs.forEach(function (e) { lo = Math.min(lo, e.start - 20); hi = Math.max(hi, e.end + 20); });
  ['mom', 'dad'].forEach(function (d) { outings[d].forEach(function (o) { lo = Math.min(lo, o.s); hi = Math.max(hi, o.en); }); });
  var r0 = isFinite(lo) ? Math.floor((lo - 5) / 30) * 30 : 900, r1 = isFinite(hi) ? Math.ceil((hi + 5) / 30) * 30 : 960;
  return { i: i, evs: evs, busy: busy, plan: plan, rideList: rideList, kidItems: kidItems, clashes: clashes, outings: outings, drv: drv, lines: lines, r0: r0, r1: r1 };
}


// A parent's own event: when they leave for it, and when they're home or off again.
function ownLines(e, plan) {
  var p = plan[e.own];
  var late = p.issues.filter(function (x) { return x.kind === 'late' && x.e && x.e.id === e.id && !onlyMargin(x); })[0];
  var extra = late ? ', ' + wholeMin(lateBy(late)) + ' min late' : '';
  var ink = late ? '#B42318' : '#3D434B';
  var stop = p.stops.filter(function (s) { return s.e && s.e.id === e.id; })[0];
  var there = stop ? (stop.legs || []).filter(function (g) { return g.type === 'drive'; })[0] : null;
  var drop = null;
  if (e.takes != null && stop && stop.arr != null) {
    drop = { text: 'Stop at ' + fmt(Math.max(stop.arr, stop.ready || 0)) + extra, ink: ink };
  } else if (there) {
    var start = there.from || 'home';
    drop = { text: (start === 'home' ? 'Leaves' : 'From ' + SHORT[start]) + ' ' + fmt(there.start) + extra, ink: ink };
  }
  var pick = null, at = -1;
  // The last stay there: one left partway is gone back to.
  p.segs.forEach(function (g, i) { if (g.type === 'stay' && g.e && g.e.id === e.id) at = i; });
  if (at >= 0) {
    var after = p.segs.slice(at + 1).filter(function (g) { return g.type === 'drive'; })[0];
    if (after) pick = { text: after.to === 'home' ? 'Home ' + fmt(after.end) : 'Leaves ' + fmt(after.start), ink: '#3D434B' };
  }
  return { drop: drop, pick: pick };
}

module.exports = { K, PLACES, SHORT, DRIVE, PEOPLE, DAYS, BUSY_BY_DAY, NOW, INITIAL, travel, fmt, arriveAt, arriveEarly, isDriver,
  planDriver, planAll, issueKey, issueText, applyChange, suggestionsFor, pack, cloneEvents, buildDay };
