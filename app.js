{
// ---------- Icons (Linien-Icons, 24er Raster) ----------
const P = {
  book:'<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-5a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h6z"/>',
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  pfad:'<path d="M4 20c4 0 4-6 8-6s4-8 8-8"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="6" r="2"/>',
  heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  wind:'<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  phone:'<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  moon:'<path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  bed:'<path d="M3 18V7M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  gift:'<rect x="3" y="9" width="18" height="12" rx="2"/><path d="M3 13h18M12 9v12M12 9S10 4 7.5 5 9 9 12 9zM12 9s2-5 4.5-4S15 9 12 9z"/>',
  play:'<path d="M7 4l13 8-13 8z"/>',
  pause:'<path d="M8 5v14M16 5v14"/>',
  leaf:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z"/><path d="M5 19l8-8"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>'
};
const ic = (n, s = 22, w = 2.2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const twig = (style) => `<img class="twig" src="assets/blattzweig.svg" alt="" style="${style}">`;

// ---------- Zustand ----------
const S = {
  energie: 6, anspannung: 7, schlaf: 5, wort: '',
  pakt: [true, true, false, false],
  schlicht: false, av: JSON.parse(JSON.stringify(AVATAR.DEF)), avTab: 'body', round: 2, after: 4,
  rolle: 'Sport', alter: '18–21', stil: 'Verspielt',
  abend: ['Gehalten', null], gut: [], cat: 'Alle', mute: false,
  me: { fig: 'locken', name: 'Finja' }, fsjStart: '2026-09-01', fsjEnd: '2027-08-31',
  lessons: 2, lesIdx: 2, lesStep: 0, quiz: -1, lastImp: -1, calDay: '', cnt: { atmung: 3, pause: 4 }
};
const KEY = 'safepact-mind-v1';
const DEF = JSON.parse(JSON.stringify(S));
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
if (!S.av || typeof S.av !== 'object') S.av = JSON.parse(JSON.stringify(AVATAR.DEF));
if (!Array.isArray(S.av.extras)) S.av.extras = [];
if (!AVATAR.BODY[S.av.body]) S.av.body = 'teal';
if (!AVATAR.KOPF[S.av.kopf]) S.av.kopf = 'keins';
S.av.extras = S.av.extras.filter(e => AVATAR.EXTRA[e]);
if (!S.me || typeof S.me !== 'object') S.me = JSON.parse(JSON.stringify(DEF.me));
if (!S.cnt) S.cnt = JSON.parse(JSON.stringify(DEF.cnt));
S.av = JSON.parse(JSON.stringify(AVATAR.DEF)); // Armando hat einen festen Look
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const PAKT = ['Nach dem Training 15 Min. nur für mich', 'Jeden Tag 10 Minuten draußen', 'Camp-Planung endet um 21 Uhr', 'Handy weg ab 23 Uhr'];
const PAKT_IC = ['heart', 'sun', 'moon', 'phone'];
const armando = (w) => `<span class="stand">${AVATAR.render(S.av, { w })}</span>`;
const I3 = new Set(['home', 'pfad', 'wind', 'book', 'user', 'moon', 'bolt', 'sun', 'chat', 'heart', 'bed', 'phone']);
const ic3 = (n, s = 34) => I3.has(n) ? `<img class="i3" src="assets/icons/${n}.png" width="${s}" height="${s}" alt="">` : ic(n, s);
const kopf = (w) => AVATAR.render(S.av, { w, head: true });
const esc = (t) => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const avName = () => 'Armando';
const uname = () => esc(S.me.name || 'du');
// Eigene Avatar-Figuren (3D-Animationsstil)
const FIGS = [['locken', 'Locken'], ['jonas', 'Blond'], ['sam', 'Brille'], ['amira', 'Kopftuch'], ['malik', 'Twists'], ['fuchs', 'Fuchs'], ['panda', 'Panda'], ['katze', 'Katze']];
const fig = (w, id) => `<img class="fig" src="assets/figuren/${FIGS.some(f => f[0] === (id || S.me.fig)) ? (id || S.me.fig) : 'locken'}.png" width="${w}" height="${w}" alt="${id ? '' : 'Dein Avatar'}">`;
// FSJ-Kalender
const dOf = (v) => { const d = new Date(v + 'T00:00:00'); return isNaN(d) ? null : d; };
const day0 = () => new Date(today.getFullYear(), today.getMonth(), today.getDate());
function fsj() {
  const a = dOf(S.fsjStart) || dOf(DEF.fsjStart), b = dOf(S.fsjEnd) || dOf(DEF.fsjEnd);
  const total = Math.max(1, Math.round((b - a) / 864e5) + 1);
  const left = Math.max(0, Math.round((b - day0()) / 864e5));
  const done = Math.min(total, Math.max(0, Math.round((day0() - a) / 864e5)));
  return { total, left, done, pct: Math.round(done / total * 100), end: b };
}
const cal = () => { const f = fsj(), flip = S.calDay !== today.toDateString(); S.calDay = today.toDateString();
  return `<div class="calpage ${flip ? 'flip' : ''}" role="img" aria-label="Noch ${f.left} Tage FSJ von ${f.total}"><div class="cal-rings" aria-hidden="true"><i></i><i></i><i></i></div><div class="cal-head">FSJ-Countdown</div><b class="cal-num">${f.left}</b><span class="cal-sub">Tage noch</span></div>`; };
// Abzeichen
const BADGES = [
  ['anfaenger', 'Achtsamkeits-Anfänger*in', 'Deinen ersten Check-in gemacht.', () => 34 >= 1],
  ['atem', 'Atem-Profi', '5 Atemübungen gemacht.', () => S.cnt.atmung >= 5, () => `${S.cnt.atmung} von 5`],
  ['tagebuch', 'Tagebuch-Held*in', '7 Einträge im Stresstagebuch.', () => S.diary.length >= 7, () => `${S.diary.length} von 7`],
  ['fortgeschritten', 'Fortgeschrittene*r', '14 Tage im FSJ mit der App.', () => fsj().done >= 14, () => `${fsj().done} von 14`],
  ['pause', 'Pausen-Champion', '10 Mini-Pausen eingelegt.', () => S.cnt.pause >= 10, () => `${S.cnt.pause} von 10`],
  ['beast', 'Resilienz-Beast', '30 Tage dabeigeblieben, Pausen zählen mit.', () => fsj().done >= 30, () => `${fsj().done} von 30`],
  ['brain', 'Brain-Master', 'Alle 8 Lektionen im Lernpfad geschafft.', () => S.lessons >= 8, () => `${S.lessons} von 8`]
];
// Lernpfad: Wissens-Lektionen
const LESSONS = [
  ['Was ist Stress eigentlich?', ['Stress ist eine normale Reaktion deines Körpers. Er macht dich bereit für eine Herausforderung: Puls und Atem werden schneller, du bist wacher.', 'Kurzer Stress kann sogar helfen, zum Beispiel vor einem Gruppenangebot. Schwierig wird es, wenn die Anspannung lange anhält und keine Erholung folgt.', 'Entscheidend ist der Wechsel von Anspannung und Entspannung. Kleine Pausen im FSJ-Alltag sind deshalb kein Luxus, sondern wichtig.'],
    ['Wann wird Stress eher zum Problem?', ['Wenn er kurz vor einer Aufgabe auftritt', 'Wenn er lange anhält und Erholung fehlt', 'Wenn der Puls kurz steigt'], 1, 'Genau. Kurzer Stress ist normal, auf Dauer braucht dein Körper Erholung.']],
  ['Deine Stress-Signale erkennen', ['Stress zeigt sich bei allen anders. Im Körper zum Beispiel durch Verspannungen, Kopfschmerzen, Magengrummeln oder schlechten Schlaf.', 'In Gedanken und Gefühlen: Grübeln, Gereiztheit, du bist schneller überfordert, Konzentration fällt schwer.', 'Im Verhalten: Rückzug von Freund*innen, mehr Handy oder Snacks, Pausen fallen weg. Je früher du deine Signale kennst, desto früher kannst du gegensteuern.'],
    ['Welches ist ein typisches Stress-Signal im Verhalten?', ['Du ziehst dich von Freund*innen zurück', 'Du schläfst erholsam', 'Du hast Lust auf Neues'], 0, 'Richtig. Rückzug ist ein häufiges Signal. Gut, wenn du es bei dir bemerkst.']],
  ['Grenzen setzen im Einsatz', ['Im FSJ willst du helfen und einen guten Eindruck machen. Trotzdem darfst du Nein sagen, wenn etwas zu viel wird oder nicht zu deinen Aufgaben gehört.', 'Hilfreich ist eine Ich-Botschaft: „Ich schaffe heute keine Spätschicht mehr, weil ich morgen früh im Seminar bin.“', 'Deine Arbeitszeiten und Aufgaben stehen in deiner Vereinbarung. Bei Unsicherheit helfen dir deine Anleitung, die pädagogische Begleitung deines Trägers oder dein Seminarteam.'],
    ['Was hilft beim Grenzen setzen?', ['Immer Ja sagen', 'Eine klare Ich-Botschaft', 'Einfach nicht mehr hingehen'], 1, 'Genau. Eine Ich-Botschaft ist klar und trotzdem freundlich.']],
  ['Schlaf und Erholung', ['Im Schlaf erholen sich Körper und Kopf. Junge Erwachsene brauchen meist 7 bis 9 Stunden, Jüngere oft etwas mehr.', 'Feste Zeiten helfen, auch am Wochenende. Eine Stunde vor dem Schlafen den Bildschirm runterfahren und den Tag kurz abschließen, zum Beispiel mit dem Abend-Abschluss.', 'Erholung heißt nicht nur Schlaf: Bewegung, Zeit draußen, Musik oder Freund*innen treffen laden deinen Akku auch auf.'],
    ['Wie viel Schlaf brauchen junge Erwachsene ungefähr?', ['4 bis 5 Stunden', '7 bis 9 Stunden', '11 bis 12 Stunden'], 1, 'Richtig. 7 bis 9 Stunden sind ein guter Richtwert.']],
  ['Schwierige Gespräche mit der Anleitung', ['Manches lässt sich nur im Gespräch klären: zu viele Aufgaben, unklare Absprachen, ein Konflikt im Team.', 'Bereite dich vor und schreib dir zwei, drei Punkte auf: Was ist passiert? Wie geht es dir damit? Was wünschst du dir?', 'Bitte um einen ruhigen Termin statt zwischen Tür und Angel. Wenn das Gespräch nicht weiterhilft, ist die pädagogische Begleitung deines Trägers für dich da.'],
    ['Was hilft vor einem schwierigen Gespräch?', ['Zwei, drei Punkte aufschreiben', 'Spontan zwischen Tür und Angel ansprechen', 'Lieber gar nichts sagen'], 0, 'Genau. Mit ein paar Notizen bleibst du auch bei Aufregung klar.']],
  ['Warnzeichen für Überlastung', ['Überlastung entsteht meist schleichend. Ein Warnzeichen ist zum Beispiel, wenn du über Wochen erschöpft bist, auch nach dem Wochenende.', 'Weitere Zeichen: Du fühlst dich innerlich leer, Dinge, die dir sonst Spaß machen, sind dir egal, du schläfst schlecht oder bist oft krank.', 'Diese App stellt keine Diagnose. Wenn du solche Zeichen länger bei dir bemerkst, sprich mit einer Vertrauensperson oder deiner Hausärzt*in. Das ist ein mutiger Schritt.'],
    ['Was ist ein Warnzeichen für Überlastung?', ['Ein anstrengender Tag', 'Erschöpfung über Wochen, auch nach freien Tagen', 'Aufregung vor dem Seminar'], 1, 'Richtig. Wenn Erholung nicht mehr wirkt, ist es Zeit, mit jemandem zu reden.']],
  ['Resilienz: was dich stärkt', ['Resilienz ist deine innere Widerstandskraft. Sie ist nicht einfach angeboren, du kannst sie trainieren.', 'Was stärkt: gute Beziehungen, auf das schauen, was du beeinflussen kannst, kleine Erfolge bemerken und freundlich mit dir selbst sein.', 'Eine einfache Übung: Schreib abends drei Dinge auf, die heute gut waren. Das Stresstagebuch fragt dich danach.'],
    ['Stimmt das: Resilienz kann man trainieren?', ['Ja', 'Nein, man hat sie oder nicht'], 0, 'Genau. Jede kleine Übung zählt.']],
  ['Hilfe holen ist stark', ['Niemand muss alles alleine schaffen. Sich Hilfe zu holen ist ein Zeichen von Stärke.', 'Ansprechpersonen im FSJ: deine Anleitung, die pädagogische Begleitung deines Trägers, dein Seminarteam. Außerhalb: Freund*innen, Familie, deine Hausärzt*in.', 'Wenn es dir sehr schlecht geht: krisenchat (unter 25, rund um die Uhr), TelefonSeelsorge 0800 111 0 111, im Notfall 112. Alle Nummern findest du immer unter Hilfe.'],
    ['Wo findest du in der App die Hilfe-Nummern?', ['Nur im Profil', 'Über den Hilfe-Knopf auf jedem Screen', 'Gar nicht'], 1, 'Richtig. Der Hilfe-Knopf ist immer oben rechts.']]
];
// Datum: immer das echte heutige Datum
const today = new Date();
const fmt = (d, o) => d.toLocaleDateString('de-DE', o);
const DATE = fmt(today, { weekday: 'long', day: 'numeric', month: 'long' });
const WEEKDAY = fmt(today, { weekday: 'long' });
const TOMORROW = fmt(new Date(today.getTime() + 864e5), { weekday: 'long', day: 'numeric', month: 'long' });

// ---------- Bausteine ----------
const helpBtn = () => `<button class="help" data-help>${ic('heart', 15, 2.6)} Hilfe</button>`;
const back = (to) => `<button class="icon-btn" data-go="${to}" aria-label="Zurück">${ic('back', 24)}</button>`;
const TABS = [['start', 'home', 'Heute'], ['pfad', 'pfad', 'Lernpfad'], ['uebungen', 'wind', 'Übungen'], ['tagebuch', 'book', 'Tagebuch'], ['profil', 'user', 'Profil']];
const tabbar = (cur) => `<nav class="tabbar" aria-label="Hauptmenü">${TABS.map(([id, i, l]) => `<button data-go="${id === 'pfad' && S.schlicht ? 'schlicht' : id}" aria-current="${cur === id}">${ic3(i, 34)}<span>${l}</span></button>`).join('')}</nav>`;
const slider = (k, label, icon, lo, hi, hot) => `
  <div class="card slider">
    <div class="row between"><span class="row" style="gap:8px;font-weight:800">${ic3(icon, 28)} ${label}</span><span class="val ${hot && S[k] >= 7 ? 'hot' : ''}" id="v-${k}">${S[k]} / 10</span></div>
    <input type="range" min="0" max="10" value="${S[k]}" style="--p:${S[k] * 10}%" data-slide="${k}" data-hot="${hot ? 1 : ''}" aria-label="${label}">
    <div class="ends"><span>${lo}</span><span>${hi}</span></div>
  </div>`;
const seg = (key, opts, cls = '') => `<div class="seg ${cls}">${opts.map(o => `<button data-seg="${key}" data-val="${o}" aria-pressed="${S[key] === o}">${o}</button>`).join('')}</div>`;

// ---------- Screens ----------
const SCREENS = {
  start: { n: 'NEU', t: 'Heute: Barometer und Check-in', r: () => {
    const z = zone(), nod = S.justDone; S.justDone = false; save();
    return `
    <div class="scr tabbed home">
      <section class="sky" id="sky" data-zone="${z.key}" aria-label="Dein Stressbarometer">
        <div class="top"><span class="date">${DATE}</span>${helpBtn()}</div>
        <div class="sky-row"><span class="sky-av ${nod ? 'nod' : ''}">${armando(104)}</span><p class="bubble l screen">${S.done ? `Danke, ${uname()}! ${z.sub}` : `Hi ${uname()}! Wie geht es dir heute? Schieb die Regler, dann zeige ich dir dein Barometer.`}</p></div>
        <div class="screen baro"><div id="g">${gauge(z.pos, 260, 1)}</div>
        <div class="sky-read"><b id="g-l">${z.label2}</b><p class="small" id="g-s">${S.done ? 'Aus deinem Check-in von heute.' : 'Wird mit deinem Check-in von heute berechnet.'}</p><button class="link" data-go="barometer">Verlauf ansehen</button></div></div>
      </section>
      <section class="card primary">
        <div class="row between"><h2 class="h3">Check-in mit ${avName()}</h2><span class="chip ${S.done ? 'ok' : ''}">${S.done ? '✓ erledigt' : '30 Sek.'}</span></div>
        <div class="stack" style="margin-top:8px;gap:4px">
          ${[['energie', 'Energie', 'bolt', 'leer', 'voll'], ['anspannung', 'Anspannung', 'heart', 'entspannt', 'angespannt', 1], ['schlaf', 'Schlaf', 'bed', 'unruhig', 'erholsam']].map(([k, l, i, lo, hi, hot]) => `
          <div class="slider"><div class="row between"><span class="row small" style="gap:6px;font-weight:700">${ic3(i, 28)} ${l}</span><span class="val ${hot && S[k] >= 7 ? 'hot' : ''}" id="v-${k}">${S[k]} / 10</span></div>
          <input type="range" min="0" max="10" value="${S[k]}" style="--p:${S[k] * 10}%" data-slide="${k}" data-hot="${hot ? 1 : ''}" aria-label="${l}"><div class="ends"><span>${lo}</span><span>${hi}</span></div></div>`).join('')}
        </div>
        <button class="btn" style="margin-top:12px" data-go="danke">${S.done ? 'Check-in aktualisieren' : 'Check-in speichern'}</button>
      </section>
      <section class="card quote" aria-label="Dein Spruch">
        <span class="art sun">${ic3('sun', 40)}</span>
        <p>„${impulsText()}“</p>
      </section>
      ${tabbar('start')}
    </div>`; } },

  impuls: { n: 'NEU', t: 'Tagesimpuls (beim Öffnen)', r: () => `
    <div class="scr imp-scr">
      <div class="top"><span class="small" style="font-weight:700">${DATE}</span>${helpBtn()}</div>
      <div class="grow"></div>
      <div class="center">${ic3('sun', 110)}</div>
      <div class="screen imp-screen"><span class="small">Dein Spruch für heute</span><p id="imp-t">„${impulsText()}“</p></div>
      <div class="grow"></div>
      <button class="btn" data-go="start">Weiter zu Heute</button>
      <button class="btn text" data-impsave>${S.saved.includes(impulsText()) ? '✓ Gemerkt' : 'Spruch merken'}</button>
    </div>` },

  splash: { n: '01', t: 'Splash', light: false, r: () => {
    const side = (x, list) => list.map(([n, top, w, r, d, del]) => `<img class="leaf sway" src="assets/blaetter/${n}.png" alt="" style="${x}:-${Math.round(w * .28)}px;top:${top}px;width:${w}px;--r:${r}deg;--d:${d}s;animation-delay:-${del}s;${x === 'right' ? 'scale:-1 1;' : ''}">`).join('');
    const fall = [['teal', 12, 26, 11, 0], ['koralle', 70, 22, 13, 3.5], ['gelb', 38, 24, 12, 7], ['mint', 84, 20, 14, 9.5], ['rosa', 24, 18, 15, 5.5]]
      .map(([n, x, w, d, del]) => `<img class="leaf fall" src="assets/blaetter/${n}.png" alt="" style="left:${x}%;width:${w}px;--d:${d}s;animation-delay:${del}s">`).join('');
    return `
    <div class="scr splash center">
      <div class="leaves" aria-hidden="true">
        ${side('left', [['zweig', 70, 110, 18, 5.2, 0], ['salbei', 196, 62, 32, 4.4, 1.2], ['koralle', 452, 60, 52, 4.9, 2.1], ['gelb', 556, 46, 40, 5.6, .6]])}
        ${side('right', [['teal', 120, 84, 26, 4.7, .8], ['orange', 260, 66, 44, 5.3, 1.9], ['mint', 470, 80, 30, 4.2, .3], ['rosa', 572, 46, 50, 5.8, 1.4]])}
        ${fall}
      </div>
      <div class="medal"><img src="assets/logo.jpg" alt="SafePact Mind Logo" width="176" height="176"></div>
      <h1>SafePact Mind</h1>
      <p class="splash-sub">Dein Pakt mit dir selbst.<br>Gut durchs FSJ.</p>
      <div class="grow"></div>
      <div class="stack splash-cta">
        <button class="btn" data-go="${S.onboarded ? 'start' : 'intro'}">${S.onboarded ? 'Weiter zu Heute' : "Los geht's"}</button>
        <p class="small muted" style="margin:4px 0 0">${ic('lock', 14)} Kein Konto nötig. Alles bleibt auf deinem Handy,<br>geschützt mit deinem Code oder Face ID.</p>
        <p class="small muted" style="margin:0">Prävention und Selbstfürsorge. Keine Diagnose, keine Therapie.</p>
      </div>
    </div>`; } },

  intro: { n: '02', t: 'Onboarding: Willkommen', r: () => `
    <div class="scr">
      <div class="top"><span style="display:flex;gap:6px">${[1, 0, 0, 0, 0].map(a => `<i style="width:${a ? 22 : 8}px;height:8px;border-radius:9px;background:${a ? 'var(--teal-d)' : '#D8D2C4'}"></i>`).join('')}</span><button class="btn text sm" data-go="start">Überspringen</button></div>
      <div class="center" style="margin:26px 0 10px"><img class="logo-img" src="assets/logo.jpg" alt="" width="190" height="190"></div>
      <h2 class="center" style="font-size:30px">30 Sekunden für dich.</h2>
      <p class="center muted" style="margin:10px 6px 0">SafePact Mind hilft dir, im FSJ früh zu merken, wenn es zu viel wird. Die App ist kein Coaching und keine Therapie, sondern eine Begleitung, die dich an deine Grenzen erinnert. Beim täglichen Check-in hilft dir Armando.</p>
      <div class="grow"></div>
      <button class="btn teal" data-go="ueber-dich" style="margin-top:16px">Weiter</button>
    </div>` },

  'ueber-dich': { n: '20', t: 'Über dich', r: () => `
    <div class="scr">
      <div class="top">${back('intro')}${helpBtn()}</div>
      <h2 style="font-size:28px">Erzähl kurz von dir</h2>
      <p class="muted" style="margin:6px 0 14px">Damit Armando zu deinem FSJ-Alltag passt. Alles bleibt auf deinem Handy.</p>
      <p class="small" style="font-weight:800;margin:0 0 8px">Wo machst du dein FSJ?</p>
      <div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:16px">${['Sport', 'Kita & Schule', 'Pflege & Klinik', 'Kultur', 'Was anderes'].map(o => `<button class="chip" data-seg="rolle" data-val="${o}" aria-pressed="${S.rolle === o}" style="${S.rolle === o ? 'background:var(--teal-d);color:#fff;border-color:var(--teal-d)' : ''}">${o}</button>`).join('')}</div>
      <p class="small" style="font-weight:800;margin:0 0 8px">Wie alt bist du?</p>
      ${seg('alter', ['16–17', '18–21', '22–27'])}
      <p class="small muted" style="margin:6px 0 16px">Ab 16 ohne Eltern-Konto. Kostenlos.</p>
      <p class="small" style="font-weight:800;margin:0 0 8px">Wie soll die App aussehen?</p>
      <div class="stack">
        ${[['Verspielt', 'Pfad, Kiste, Armando feiert mit'], ['Schlicht', 'Nur Liste und Zahlen, ohne Konfetti']].map(([v, d]) => `
        <button class="card row ${S.stil === v ? 'sel' : ''}" data-seg="stil" data-val="${v}" style="text-align:left"><span class="grow"><b>${v}</b><br><span class="small muted">${d}</span></span><span class="check">${S.stil === v ? ic('check', 16, 3) : ''}</span></button>`).join('')}
      </div>
      <p class="small muted center" style="margin:8px 0 14px">Kannst du jederzeit im Profil ändern.</p>
      <div class="grow"></div>
      <button class="btn teal" data-go="privat">Weiter</button>
    </div>` },

  privat: { n: '21', t: 'Wer sieht was', r: () => `
    <div class="scr">
      <div class="top">${back('ueber-dich')}${helpBtn()}</div>
      <div class="row" style="gap:12px;margin-bottom:14px">${ic3('heart', 56)}<h2 style="font-size:26px">Versprochen: Das hier bleibt zwischen uns.</h2></div>
      <p style="font-weight:800;margin:0 0 10px">Wer sieht deine Einträge?</p>
      <div class="stack">
        ${[['user', 'Du', 'Alles, jederzeit löschbar', 1], ['shield', 'Einsatzstelle & Träger', 'Kein Zugang, keine Berichte', 0], ['heart', 'Eltern', 'Kein Eltern-Konto nötig', 0], ['leaf', 'Armando', 'Rechnet nur auf deinem Handy', 1]].map(([i, w, d, y]) => `
        <div class="card row"><span class="hl" style="all:unset"><span style="width:38px;height:38px;border-radius:50%;background:#EFF9F6;color:var(--teal-d);display:grid;place-items:center">${ic(i, 20)}</span></span><span class="grow"><b>${w}</b><br><span class="small muted">${d}</span></span><span class="chip" style="${y ? 'background:#DDF2EE;color:var(--teal-d);border-color:#BFE5DE' : 'background:#F1EEE7;color:#6c7484'}">${y ? 'Ja' : 'Nein'}</span></div>`).join('')}
      </div>
      <p class="small muted center" style="margin:14px 8px">Kein Konto nötig. Schütze die App mit einem Code oder Face ID. Keine Werbung. Nichts geht an Dritte. Mit einem Tipp alles löschen.</p>
      <div class="grow"></div>
      <button class="btn teal" data-go="pakt">Verstanden, weiter</button>
    </div>` },

  pakt: { n: '03', t: 'Pakt schließen', r: () => {
    const n = S.pakt.filter(Boolean).length;
    return `
    <div class="scr">
      <div class="top">${back('privat')}<span></span></div>
      <h2 style="font-size:28px">Schließ deinen Pakt</h2>
      <p class="muted" style="margin:6px 0 14px">Wähle 1 bis 3 Vereinbarungen mit dir selbst. Armando erinnert dich sanft daran, ohne zu tadeln.</p>
      <div class="stack">
        ${PAKT.map((p, i) => `<button class="card row ${S.pakt[i] ? 'sel' : ''}" data-pakt="${i}" style="text-align:left;padding:14px">${ic(PAKT_IC[i], 20)}<span class="grow" style="font-weight:700">${p}</span><span class="check">${S.pakt[i] ? ic('check', 16, 3) : ''}</span></button>`).join('')}
        <button class="card row" data-toast="Eigene Vereinbarungen kommen in der nächsten Version." style="border-style:dashed;color:var(--teal-d);font-weight:800;justify-content:center">${ic('plus', 18)} Eigene Vereinbarung schreiben</button>
      </div>
      <div class="row" style="margin:14px 0 6px"><div class="note-ok">${n ? 'Gute Wahl. Klein anfangen zählt.' : 'Such dir mindestens eine aus.'}</div></div>
      <div class="grow"></div>
      <button class="btn" data-go="erinnerungen" ${n ? '' : 'disabled style="opacity:.5"'}>Pakt schließen (${n} von 3)</button>
    </div>`; } },

  erinnerungen: { n: '13', t: 'Onboarding: Erinnerungen', r: () => `
    <div class="scr">
      <div class="top">${back('pakt')}<span></span></div>
      <h2 style="font-size:27px">Wann darf Armando sich melden?</h2>
      <p class="muted" style="margin:6px 0 14px">Zwei kurze Momente am Tag reichen. Du kannst die Zeiten jederzeit ändern.</p>
      <div class="stack">
        ${[['sun', 'Morgens: Check-in', '30 Sekunden, wie geht\'s dir?', '08:00'], ['wind', 'Mittags: Mini-Pause', 'Eine Übung, nur bei Gelb oder Rot', '12:30'], ['moon', 'Abends: Tagesabschluss', 'Pakt gehalten? Was war gut?', '20:00']].map(([i, t, d, z]) => `
        <div class="card row">${ic(i, 22)}<span class="grow"><b>${t}</b><br><span class="small muted">${d}</span></span><span class="chip">${z}</span></div>`).join('')}
      </div>
      <div class="card row small" style="margin-top:14px;background:#EFF9F6;border-color:#BFE5DE">${ic('lock', 20)}<span>Benachrichtigungen zeigen nie, wie es dir geht. Auf dem Sperrbildschirm steht nur „Armando hat 30 Sekunden für dich“.</span></div>
      <div class="grow"></div>
      <div class="stack" style="margin-top:14px">
        <button class="btn teal" data-go="start" data-onb>Erinnerungen einschalten</button>
        <button class="btn text" data-go="start" data-onb>Später entscheiden</button>
      </div>
    </div>` },

  pfad: { n: '05', t: 'Lernpfad: Wissen (2. Tab)', r: () => {
    const X = [50, 28, 50, 72, 50, 28, 50, 72];
    return `
    <div class="scr tabbed">
      <div class="top"><span class="chip">${ic3('book', 20)} ${Math.min(S.lessons, 8)} von 8 Lektionen</span>${helpBtn()}</div>
      <div class="unit"><div><small>Dein Wissenspfad</small><h2>Verstehen, was dich stärkt</h2></div></div>
      <p class="small muted" style="margin:10px 2px 0">Kurze Lektionen, je etwa 2 Minuten, mit einer Quizfrage am Ende.</p>
      <div class="path" style="height:${LESSONS.length * 96 + 20}px">
        ${LESSONS.map((l, i) => { const st = i < S.lessons ? 'done' : i === S.lessons ? 'now' : 'lock';
          return `${st === 'now' ? `<span class="tag" style="left:${X[i]}%;top:${i * 96 - 4}px">Als Nächstes</span>` : ''}<button class="node ${st}" style="left:${X[i]}%;top:${i * 96 + 18}px" ${st === 'lock' ? `data-toast="Erst die Lektion davor abschließen."` : `data-les="${i}"`} aria-label="Lektion ${i + 1}: ${l[0]}${st === 'done' ? ', geschafft' : st === 'lock' ? ', noch gesperrt' : ''}">${st === 'done' ? ic('check', 30, 3.2) : st === 'now' ? `<b class="node-n">${i + 1}</b>` : ic('lock', 24)}</button><span class="node-t ${X[i] > 50 ? 'l' : ''}" style="left:${X[i]}%;top:${i * 96 + 38}px">${l[0]}</span>`; }).join('')}
      </div>
      ${tabbar('pfad')}
    </div>`; } },

  lektion: { n: 'NEU', t: 'Lernpfad: Lektion', r: () => {
    const i = Math.min(Math.max(S.lesIdx, 0), LESSONS.length - 1), L = LESSONS[i], n = L[1].length, st = S.lesStep, q = L[2];
    const dots = Array.from({ length: n + 1 }, (_, k) => `<i class="${k <= st ? 'on' : ''}"></i>`).join('');
    const body = st < n ? `<div class="card primary lesson-card"><p>${L[1][st]}</p></div>
      <div class="grow"></div><button class="btn" data-lesnext>${st === n - 1 ? 'Zur Quizfrage' : 'Weiter'}</button>`
      : `<div class="card primary lesson-card"><b class="h3">${q[0]}</b>
        <div class="stack" style="margin-top:12px">${q[1].map((o, k) => `<button class="quiz ${S.quiz === k ? (k === q[2] ? 'ok' : 'no') : ''}" data-quiz="${k}" aria-pressed="${S.quiz === k}">${o}</button>`).join('')}</div>
        ${S.quiz === q[2] ? `<p class="small" style="margin:12px 0 0;font-weight:700;color:var(--teal-d)">${q[3]}</p>` : S.quiz >= 0 ? '<p class="small" style="margin:12px 0 0">Nicht ganz. Versuch es noch einmal.</p>' : ''}</div>
      <div class="grow"></div>${S.quiz === q[2] ? '<button class="btn" data-lesdone>Lektion abschließen</button>' : ''}`;
    return `
    <div class="scr">
      <div class="top">${back('pfad')}<span class="small muted" style="font-weight:700">Lektion ${i + 1} von ${LESSONS.length}</span>${helpBtn()}</div>
      <h2 style="font-size:28px;margin:4px 0 10px">${L[0]}</h2>
      <div class="lesdots" aria-hidden="true">${dots}</div>
      ${body}
    </div>`; } },

  schlicht: { n: '22', t: 'Lernpfad: Schlicht-Modus (Liste)', r: () => `
    <div class="scr tabbed">
      <div class="top"><span class="small muted" style="font-weight:700">${DATE}</span>${helpBtn()}</div>
      <h2 style="font-size:30px">Hallo ${uname()}</h2>
      <p class="muted" style="margin:4px 0 14px">Dein Wissen als einfache Liste, ohne Pfad.</p>
      <div class="list">${LESSONS.map((l, i) => `
        <button class="item" ${i <= S.lessons ? `data-les="${i}"` : 'data-toast="Erst die Lektion davor abschließen."'}><span class="art">${i < S.lessons ? ic('check', 22, 3) : i === S.lessons ? `<b>${i + 1}</b>` : ic('lock', 20)}</span><span class="grow"><b>${l[0]}</b><br><span class="small muted">${i < S.lessons ? 'Geschafft' : i === S.lessons ? 'Als Nächstes, etwa 2 Minuten' : 'Noch gesperrt'}</span></span>›</button>`).join('')}
      </div>
      ${tabbar('pfad')}
    </div>` },

  checkin: { n: '06', t: 'Täglicher Check-in', r: () => `
    <div class="scr tabbed">
      <div class="top">${back('start')}<span class="small muted" style="font-weight:800">${DATE}</span>${helpBtn()}</div>
      <div class="row" style="margin-bottom:12px">${kopf(70)}<div class="bubble l">Hi! Wie geht es dir heute?</div></div>
      <div class="stack">
        ${slider('energie', 'Energie', 'bolt', 'leer', 'voll')}
        ${slider('anspannung', 'Anspannung', 'heart', 'entspannt', 'angespannt', true)}
        ${slider('schlaf', 'Schlaf', 'bed', 'unruhig', 'erholsam')}
      </div>
      <label class="small" style="font-weight:800;margin:14px 0 6px;display:block" for="wort">Ein Wort zu heute? (optional)</label>
      <input type="text" id="wort" placeholder="z. B. „Turngruppe chaotisch, aber lustig“" value="${S.wort.replace(/"/g, '&quot;')}">
      <button class="btn" data-go="danke" style="margin-top:16px">Check-in speichern</button>
      ${tabbar('start')}
    </div>` },

  danke: { n: '15', t: 'Check-in geschafft: Impuls', r: () => {
    S.done = true; S.justDone = true; const z = zone();
    { const k = new Date().toDateString(); S.diary = S.diary.filter(e => !(e.src === 'checkin' && new Date(e.t).toDateString() === k)); addEntry({ lvl: S.anspannung, src: 'checkin', note: S.wort }); }
    return `
    <div class="scr">
      <div class="center" style="margin-top:10px">${armando(130)}</div>
      <h2 class="center" style="font-size:30px;margin-top:8px">Danke, dass du da warst.</h2>
      <p class="center muted" style="margin:8px 6px 12px">${z.text}</p>
      <div class="center"><span class="chip" style="background:${z.bg};border-color:${z.bd}">${z.label}</span></div>
      <div class="card" style="margin-top:14px">
        <span class="small muted" style="font-weight:800">Dein Impuls für heute</span>
        <div class="row" style="margin-top:6px"><span style="width:46px;height:46px;border-radius:14px;background:#DDF2EE;color:var(--teal-d);display:grid;place-items:center">${ic('wind', 24)}</span><span><b>Box-Atmung vor der Turngruppe</b><br><span class="small muted">2 Min, passt zu ${z.short}</span></span></div>
      </div>
      <div class="card" style="margin-top:10px"><b class="small">Heute: 1 von 3 erledigt</b><div class="small muted">Check-in ✓, Impuls und Abend-Abschluss offen</div>
        <div style="display:flex;gap:6px;margin-top:8px">${[1, 0, 0].map(a => `<i style="flex:1;height:8px;border-radius:9px;background:${a ? 'var(--teal-d)' : '#E7E2D6'}"></i>`).join('')}</div></div>
      <div class="grow"></div>
      <div class="stack" style="margin-top:14px"><button class="btn" data-go="atmung">Impuls jetzt starten</button><button class="btn text" data-go="start">Später</button></div>
    </div>`; } },

  barometer: { n: '07', t: 'Belastungs-Barometer', r: () => {
    const z = zone();
    const vals = [7, 6, 7, 8, 6, 5, 6, 5, 4, 5, 6, 4, 5, S.energie];
    return `
    <div class="scr tabbed">
      <div class="top">${back('start')}${helpBtn()}</div><div style="margin-bottom:10px"><div><h2 style="font-size:28px">Dein Barometer</h2><span class="small muted">Aus deinen Check-ins der letzten 14 Tage</span></div></div>
      <div class="card center">
        ${gauge(z.pos)}
        <b style="font-size:18px">${z.label2}</b>
        <p class="small muted" style="margin:4px 0 0">${z.sub}</p>
      </div>
      <div class="card row" style="margin-top:12px;background:#EFF9F6;border-color:#BFE5DE">${kopf(52)}<span class="grow small"><b>Klingt nach anstrengenden Tagen.</b> Magst du zwei Minuten durchatmen?<br><button style="color:var(--teal-d);font-weight:800;min-height:44px" data-go="atmung">Box-Atmung starten</button></span></div>
      <div class="card" style="margin-top:12px"><b>Energie im Verlauf</b>
        <div class="bars" style="margin-top:10px">${vals.map(v => `<i class="${v < 5 ? 'y' : ''}" style="height:${v * 10}%"></i>`).join('')}</div>
        <div class="ends" style="margin-top:4px"><span>vor 14 Tagen</span><span>heute</span></div></div>
      <div class="card row" style="margin-top:12px">${ic('leaf', 22)}<span><b>Pakt gehalten: 9 von 12 Tagen</b><br><span class="small muted">Armandos Antenne ist gewachsen</span></span></div>
      ${tabbar('start')}
    </div>`; } },

  uebungen: { n: '08', t: 'Übungen', r: () => {
    const EX = [['Atmen', '4-7-8 Atmung', '3 Min, zum Einschlafen', '#DDF2EE', 'moon'], ['Atmen', 'Box-Atmung', '2 Min, in der Pause', '#DDF2EE', 'wind'], ['Bewegung', 'Muskeln lockern', '5 Min, Kurz-PMR', '#FDE6DF', 'bolt', 1], ['Entspannen', 'Mini-Pause', '1 Min, zwischen zwei Gruppen', '#FEF3DC', 'sun'], ['Gedanken', 'Gedanken parken', '3 Min, vor dem Schlafen', '#E6ECF7', 'chat'], ['Entspannen', 'Body-Scan', '6 Min, nach dem Dienst', '#FEF3DC', 'heart', 1]];
    const list = EX.filter(e => S.cat === 'Alle' || e[0] === S.cat);
    return `
    <div class="scr tabbed">
      <div class="top"><h2 style="font-size:28px">Übungen</h2>${helpBtn()}</div>
      <label class="row card" style="padding:0 12px;border-radius:14px">${ic('search', 18)}<input type="search" placeholder="Übung suchen, z. B. Atmen" aria-label="Übung suchen" style="border:0;padding:0" id="exsearch"></label>
      <div class="card" style="margin-top:12px;background:var(--teal-d);color:#fff;border:0;position:relative;overflow:hidden">
        <span class="small" style="font-weight:800;opacity:.85">Empfohlen für Zone Gelb</span>
        <h3 style="font-size:24px;margin-top:4px">Box-Atmung</h3>
        <span class="small" style="opacity:.85">2 Min, beruhigt dich</span><br>
        <button class="btn sm" style="margin-top:10px;background:#fff;color:var(--teal-d);box-shadow:none" data-go="atmung">${ic('play', 14)} Jetzt starten</button>
        <span style="position:absolute;right:6px;bottom:6px" aria-hidden="true">${ic3('wind', 84)}</span>
      </div>
      <div class="tabs" style="margin:14px 0 10px">${['Alle', 'Atmen', 'Entspannen', 'Gedanken', 'Bewegung'].map(c => `<button data-cat="${c}" aria-pressed="${S.cat === c}">${c}</button>`).join('')}</div>
      <div class="list" id="exlist">${list.map(e => `
        <button class="item" data-name="${e[1].toLowerCase()}" ${e[1] === 'Box-Atmung' ? 'data-go="atmung"' : `data-toast="${e[5] ? 'Plus-Übung: kommt später' : 'Diese Übung ist im Prototyp noch nicht ausgebaut.'}"`}>
          <span class="art">${ic3(e[4], 40)}</span>
          <span class="grow"><b>${e[1]}</b>${e[5] ? '<span class="plus">Plus</span>' : ''}<br><span class="small muted">${e[2]}</span></span>›
        </button>`).join('')}</div>
      ${tabbar('uebungen')}
    </div>`; } },

  atmung: { n: '09', t: 'Übung: Box-Atmung', r: () => `
    <div class="scr" style="background:#F2FAF8">
      <div class="top">${back('uebungen')}${helpBtn()}</div>
      <h2 class="center" style="font-size:30px">Box-Atmung</h2>
      <p class="center muted" style="margin:4px 0 0" id="rnd">Runde ${S.round} von 6</p>
      <div class="boxwrap">
        <div class="box"></div>
        <div class="boxin" id="boxin"><div><span id="ph" style="font-weight:800;color:var(--teal-d)">Einatmen</span><br><b id="cnt">4</b></div></div>
        <span class="dot" id="dot" style="left:0;top:100%"></span>
        <span class="side-l" style="left:50%;top:-22px;transform:translateX(-50%)">4 Sek. ein</span>
        <span class="side-l" style="right:-22px;top:50%;transform:translateY(-50%);writing-mode:vertical-rl">4 Sek. halten</span><span class="side-l" style="left:-22px;top:50%;transform:translateY(-50%) rotate(180deg);writing-mode:vertical-rl">4 Sek. halten</span>
        <span class="side-l" style="left:50%;bottom:-24px;transform:translateX(-50%)">4 Sek. aus</span>
      </div>
      <p class="center muted" style="margin:0">Atme mit. Ganz in deinem Tempo.</p>
      <div class="card row" style="margin-top:12px">${ic('bell', 20)}<span class="grow" style="font-weight:700">Mit Stimme anleiten</span><button class="tog" role="switch" aria-checked="${!S.mute}" data-tog="mute" aria-label="Mit Stimme anleiten"></button></div>
      <div class="grow"></div>
      <div class="row" style="margin-top:14px"><button class="icon-btn" id="pp" style="background:#FDE6DF;color:var(--red);flex:none" aria-label="Pause">${ic('pause', 22, 3)}</button><button class="btn" data-go="wirkung">Übung beenden</button></div>
      <button class="btn text small" data-toast="Quellen werden noch ergänzt." style="min-height:36px">${ic('info', 16)} Warum es wirkt</button>
    </div>` },

  wirkung: { n: '16', t: 'Nach der Übung: Wirkung', r: () => `
    <div class="scr">
      <h2 class="center" style="font-size:30px;margin-top:20px">Wie fühlst du dich jetzt?</h2>
      <p class="center muted" style="margin:6px 0 16px">Vorher hast du deine Anspannung mit ${S.anspannung} bewertet.</p>
      <div class="faces">${[9, 7, 5, 4, 2].map((v, i) => `<button data-after="${v}" aria-pressed="${S.after === v}" aria-label="Anspannung ${v}">${face(i)}</button>`).join('')}</div>
      <div class="ends" style="margin-top:6px"><span>angespannt</span><span>ruhig</span></div>
      <div class="card" style="margin-top:16px"><b>Deine Wirkung</b>
        <div class="row" style="justify-content:space-around;margin:10px 0"><div class="center"><span class="small muted">Vorher</span><br><b class="serif" style="font-size:40px;color:var(--red)">${S.anspannung}</b></div>${ic('arrow', 28)}<div class="center"><span class="small muted">Nachher</span><br><b class="serif" style="font-size:40px;color:var(--teal-d)">${S.after}</b></div></div>
        <p class="small" style="margin:0">${S.anspannung - S.after > 0 ? `<b>${S.anspannung - S.after} Punkte entspannter.</b> Box-Atmung wirkt bei dir gut. Ich schlag sie dir öfter vor.` : 'Heute hat es nicht viel verändert. Das ist okay, morgen probieren wir etwas anderes.'}</p></div>
      <p class="center" style="margin:14px 0 0;font-weight:700">Das hast du dir selbst geschenkt.</p>
      <div class="grow"></div>
      <button class="btn teal" style="margin-top:14px" data-go="start">Zurück zum Tag</button>
    </div>` },

  abend: { n: '17', t: 'Abend-Abschluss', r: () => `
    <div class="scr" style="background:linear-gradient(#F3EFE6,#FFFBF1 40%)">
      <div class="top">${back(S.schlicht ? 'schlicht' : 'pfad')}${helpBtn()}</div>
      <span class="small muted" style="font-weight:800">${WEEKDAY}, 20:00</span>
      <h2 style="font-size:26px;margin:4px 0 14px">Schön, dass du den Tag mit mir abschließt.</h2>
      <b>Dein Pakt heute</b>
      <div class="stack" style="margin-top:8px">${[0, 1].map(i => `<div class="card"><b class="small">${['15 Min. nur für mich', '10 Minuten draußen'][i]}</b><div class="seg no" style="margin-top:8px">${['Gehalten', 'Teilweise', 'Heute nicht'].map(o => `<button class="${o === 'Heute nicht' ? 'n' : ''}" data-abend="${i}" data-val="${o}" aria-pressed="${S.abend[i] === o}">${o}</button>`).join('')}</div></div>`).join('')}</div>
      <p class="small muted" style="margin:8px 0 12px">„Heute nicht“ ist auch eine ehrliche Antwort. Dein Pakt bleibt, deine Blätter auch.</p>
      <label class="small" style="font-weight:800;display:block;margin-bottom:6px" for="gut">Was war heute gut? (optional)</label>
      <input type="text" id="gut" placeholder="„Kaffee mit Jana in der Pause“">
      <div class="row" style="margin-top:8px">${['Pause gemacht', 'Nein gesagt'].map(t => `<button class="chip" data-gut="${t}" style="${S.gut.includes(t) ? 'background:var(--teal-d);color:#fff;border-color:var(--teal-d)' : ''}">${S.gut.includes(t) ? '✓' : '+'} ${t}</button>`).join('')}</div>
      <div class="grow"></div>
      <button class="btn" style="margin-top:16px" data-go="start" data-toast="Tag abgeschlossen. Armando bekommt ein neues Blatt.">Tag abschließen und Blatt sammeln</button>
      <p class="center small muted" style="margin:8px 0 0">Gute Nacht kommt um 22 Uhr nur, wenn du willst.</p>
    </div>` },

  profil: { n: '11', t: 'Profil', r: () => `
    <div class="scr tabbed">
      <div class="top"><span></span>${helpBtn()}</div>
      <div class="row" style="gap:14px"><button class="me-av" data-go="armando" aria-label="Avatar wählen">${fig(78)}<span class="me-edit" aria-hidden="true">${ic('plus', 14, 3)}</span></button><div><h2 style="font-size:28px">${uname()}</h2><span class="small muted">Im FSJ seit ${fmt(dOf(S.fsjStart) || dOf(DEF.fsjStart), { month: 'long', year: 'numeric' })}</span></div></div>
      <div class="fsjbox">
        ${cal()}
        <div class="grow">
          <b>Dein FSJ</b>
          <p class="small muted" style="margin:2px 0 8px">${fsj().done} von ${fsj().total} Tagen geschafft, Ende am ${fmt(fsj().end, { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
          <div class="barbg" role="progressbar" aria-label="FSJ-Fortschritt" aria-valuenow="${fsj().pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${fsj().pct}%;background:linear-gradient(90deg,var(--teal),var(--sun))"></i></div>
          <div class="row" style="gap:6px;margin-top:10px"><span class="chip">${ic('heart', 13)} 34 Check-ins</span><span class="chip">${BADGES.filter(b => b[3]()).length} Abzeichen</span></div>
        </div>
      </div>
      <div class="row between" style="margin:18px 0 8px"><b>Meine Abzeichen</b><span class="small muted">${BADGES.filter(b => b[3]()).length} von ${BADGES.length}</span></div>
      <div class="badges">${BADGES.map(([id, n, d, ok, pr]) => { const has = ok(); return `<button class="badge ${has ? 'on' : ''}" data-toast="${n}: ${d}${has ? ' Geschafft!' : pr ? ' Stand: ' + pr() + '.' : ''}" aria-label="${n}, ${has ? 'erreicht' : 'noch offen'}"><img src="assets/abzeichen/${id}.png" alt="" width="64" height="64"><span>${n}</span>${has ? '' : `<small>${pr ? pr() : 'offen'}</small>`}</button>`; }).join('')}</div>
      <b>Mein Pakt</b>
      <div class="list" style="margin:4px 0 14px">
        <div class="item">${ic('heart', 20)}<span class="grow small" style="font-weight:700">15 Min. nur für mich</span><span class="chip" style="background:#DDF2EE;border:0;color:var(--teal-d)">heute ✓</span></div>
        <div class="item">${ic('sun', 20)}<span class="grow small" style="font-weight:700">Jeden Tag 10 Minuten draußen</span><span class="chip">offen</span></div>
      </div>
      <b>Einstellungen</b>
      <div class="list settings" style="margin-top:4px">
        <div class="row">${ic('leaf', 20)}<span class="grow"><b class="small">FSJ-Zeitraum</b><br><span class="dates"><input type="date" id="fsjstart" value="${esc(S.fsjStart)}" aria-label="FSJ-Beginn"> bis <input type="date" id="fsjend" value="${esc(S.fsjEnd)}" aria-label="FSJ-Ende"></span></span></div>
        <button class="row" style="text-align:left" data-go="erinnerungen">${ic('bell', 20)}<span class="grow"><b class="small">Erinnerungen</b><br><span class="small muted">8:00 &amp; 20:00</span></span>›</button>
        <div class="row">${ic('leaf', 20)}<span class="grow"><b class="small">Schlicht-Modus</b><br><span class="small muted">ohne Pfad, Kiste und Konfetti</span></span><button class="tog" role="switch" aria-checked="${S.schlicht}" data-tog="schlicht" aria-label="Schlicht-Modus"></button></div>
        <div class="row">${ic('moon', 20)}<span class="grow"><b class="small">Dunkelmodus</b></span><button class="tog" role="switch" aria-checked="false" data-toast="Dunkelmodus kommt in einer späteren Version." aria-label="Dunkelmodus"></button></div>
        <div class="row">${ic('lock', 20)}<span class="grow"><b class="small">App-Sperre</b><br><span class="small muted">mit Code oder Face ID</span></span><button class="tog" role="switch" aria-checked="true" data-flip aria-label="App-Sperre"></button></div>
        <button class="row" style="text-align:left" data-go="privat">${ic('shield', 20)}<span class="grow"><b class="small">Wer sieht was?</b> <span class="small muted">Nur du.</span></span>›</button>
      </div>
      <div class="card row small" style="margin-top:12px;background:#EFF9F6;border-color:#BFE5DE">${ic('lock', 20)}<span>Kein Konto. Deine Einträge sind nur auf diesem Gerät gespeichert und mit deiner App-Sperre geschützt.</span></div>
      <button class="btn text" style="color:var(--red)" data-reset>Alle meine Daten löschen</button>
      ${tabbar('profil')}
    </div>` },

  armando: { n: '10', t: 'Avatar wählen', r: () => `
    <div class="scr">
      <div class="top">${back('profil')}<b class="serif" style="font-size:20px">Dein Avatar</b>${helpBtn()}</div>
      <div class="center" style="margin:4px 0 6px"><span class="me-big">${fig(150)}</span></div>
      <label class="row card" style="padding:4px 12px;border-radius:16px;margin:8px 0 12px"><span class="small" style="font-weight:700;flex:none">Dein Name</span><input type="text" id="mename" maxlength="16" value="${uname()}" aria-label="Dein Name" style="border:0;min-height:40px;padding:0 4px;box-shadow:none;background:none"></label>
      <b class="small" style="margin:0 0 8px">Such dir eine Figur aus</b>
      <div class="figs">${FIGS.map(([id, l]) => `<button class="opt" data-fig="${id}" aria-pressed="${S.me.fig === id}" aria-label="${l}">${fig(64, id)}<span>${l}</span></button>`).join('')}</div>
      <p class="center small muted" style="margin:12px 8px">Dein Avatar und dein Name bleiben nur auf diesem Gerät.</p>
      <div class="grow"></div>
      <button class="btn" data-go="profil" data-toast="Gespeichert, nur auf diesem Gerät">Speichern</button>
    </div>` },

  tagebuch: { n: 'NEU', t: 'Stresstagebuch', r: () => {
    const st = areaStats(), max = st[0] ? st[0][1] : 1, list = S.diary.slice().sort((a, b) => b.t - a.t);
    const last7 = S.diary.filter(e => Date.now() - e.t < 7 * 864e5), avg = last7.length ? (last7.reduce((s, e) => s + e.lvl, 0) / last7.length).toFixed(1).replace('.', ',') : '–';
    return `
    <div class="scr tabbed">
      <div class="top"><h2 style="font-size:28px">Stresstagebuch</h2>${helpBtn()}</div>
      <div class="card"><div class="row between"><b>Dein Stress in den letzten 14 Tagen</b><span class="chip">Ø 7 Tage: ${avg}</span></div>
        <div style="margin-top:8px">${diaryChart()}</div><div class="ends"><span>vor 14 Tagen</span><span>heute</span></div></div>
      <div class="card" style="margin-top:12px"><b>Was dich am meisten belastet</b>
        <div class="stack" style="margin-top:10px;gap:8px">${st.length ? st.map(([k, v, pct], i) => `
          <div><div class="row between small"><span style="font-weight:${i ? 700 : 800}">${AREA[k][1]}</span><span class="muted">${v}-mal, in ${pct} % der Einträge</span></div>
          <div class="barbg"><i style="width:${Math.round(v / max * 100)}%;background:${i === 0 ? 'var(--coral)' : i === 1 ? 'var(--sun)' : 'var(--teal)'}"></i></div></div>`).join('') : '<span class="small muted">Noch keine Bereiche. Erzähl Armando im Chat, was dich beschäftigt.</span>'}</div>
        ${st[0] ? `<p class="small" style="margin:10px 0 0"><b>${AREA[st[0][0]][1]}</b> taucht am häufigsten auf. Passende Methode: ${METHODS[AREA[st[0][0]][2]][0]}.</p>` : ''}</div>
      <button class="btn teal" style="margin-top:12px" data-chatopen>${ic('chat', 18)} Mit ${avName()} reden</button>
      ${S.saved.length ? `<div class="card" style="margin-top:12px"><b>Gemerkte Impulse</b>${S.saved.map(t => `<p class="serif" style="margin:8px 0 0;font-size:17px">„${esc(t)}“</p>`).join('')}</div>` : ''}
      <h2 class="h3" style="margin:20px 0 4px">Einträge</h2>
      <div class="list">${list.map(e => `
        <div class="item entry"><div class="row between small"><span class="muted" style="font-weight:700">${fmt(new Date(e.t), { weekday: 'short', day: 'numeric', month: 'short' })}, ${e.src === 'checkin' ? 'Check-in' : 'Chat'}${e.sample ? ' <span class="plus">Beispiel</span>' : ''}</span><span class="val" style="background:${lvlColor(e.lvl)};color:var(--navy)">${e.lvl}/10</span></div>
          ${e.areas && e.areas.length ? `<div class="small" style="margin-top:4px;font-weight:700">${e.areas.map(a => AREA[a] ? AREA[a][1] : '').join(', ')}</div>` : ''}
          ${e.note ? `<p class="small" style="margin:4px 0 0">„${esc(e.note)}“</p>` : ''}${e.good ? `<p class="small muted" style="margin:4px 0 0">Gut getan: ${esc(e.good)}</p>` : ''}
          ${e.method && METHODS[e.method] ? `<p class="small" style="margin:4px 0 0;color:var(--teal-d);font-weight:700">Methode: ${METHODS[e.method][0]}</p>` : ''}</div>`).join('')}</div>
      ${S.diary.some(e => e.sample) ? `<button class="btn text small" data-dsample>Beispiel-Einträge löschen</button>` : ''}
      ${tabbar('tagebuch')}
    </div>`; } },

  sperrbildschirm: { n: '14', t: 'Benachrichtigung: Sperrbildschirm', light: true, r: () => `
    <div class="scr lock center">
      <p style="margin:30px 0 0;font-weight:700">${TOMORROW}</p>
      <b class="serif" style="font-size:84px;line-height:1">8:00</b>
      <div class="grow" style="max-height:90px"></div>
      <button class="notif" data-go="checkin" style="text-align:left">
        <img src="assets/logo.jpg" alt="" style="width:40px;height:40px;border-radius:10px;object-fit:cover">
        <span class="grow"><span class="row between small"><b>SafePact Mind</b><span class="muted">jetzt</span></span>Armando hat 30 Sekunden für dich.</span>
      </button>
      <p class="small" style="opacity:.75;margin-top:12px">${ic('lock', 14)} Keine Gesundheitsdaten auf dem Sperrbildschirm</p>
      <div class="grow"></div>
      <p class="small" style="opacity:.7">Tippe auf die Mitteilung</p>
    </div>` },

  zurueck: { n: '18', t: 'Willkommen zurück: nach Pause', r: () => `
    <div class="scr">
      <div class="center" style="margin-top:10px">${fig(150)}</div>
      <h2 class="center" style="font-size:30px;margin-top:10px">Schön, dass du da bist.</h2>
      <p class="center muted" style="margin:8px 4px 14px">Du warst 6 Tage nicht hier. Das ist völlig okay. Nichts ist verloren, deine Einträge sind alle noch da.</p>
      <div class="row" style="justify-content:center;gap:8px"><span class="chip">${ic('leaf', 14)} Noch ${fsj().left} FSJ-Tage</span><span class="chip">${ic('heart', 14)} 34 Check-ins</span></div>
      <b style="margin:18px 0 8px">Womit möchtest du starten?</b>
      <div class="stack">
        <button class="card row" data-go="checkin" style="text-align:left">${ic('heart', 20)}<b class="grow">Kurz einchecken, 30 Sek.</b>›</button>
        <button class="card row" data-go="pakt" style="text-align:left">${ic('leaf', 20)}<b class="grow">Meinen Pakt leichter machen</b>›</button>
        <button class="card row" data-go="start" style="text-align:left">${ic('eye', 20)}<b class="grow">Einfach nur umschauen</b>›</button>
      </div>
    </div>` },

  'rote-zone': { n: '19', t: 'Home: Rote Zone (ruhiger Modus)', r: () => `
    <div class="scr tabbed red-zone">
      <div class="top"><span></span>${helpBtn()}</div>
      <h2 style="font-size:26px">Die letzten Tage waren viel.</h2>
      <p class="muted" style="margin:8px 0 14px">Dein Barometer steht seit 5 Tagen auf Rot. Heute geht es nicht um Fortschritt, nur um Entlastung.</p>
      <div class="card" style="background:#FDE6DF;border-color:#F7C2B3"><b>Mit einem Menschen sprechen</b><p class="small" style="margin:4px 0 10px">krisenchat oder Telefonseelsorge, kostenlos und rund um die Uhr.</p><button class="btn sm coral" data-help>Hilfe-Nummern ansehen</button></div>
      <b style="margin:16px 0 8px">Kleine Entlastung für heute</b>
      <div class="stack">
        <button class="card row" style="text-align:left" data-go="atmung">${ic('moon', 20)}<span class="grow"><b>4-7-8 Atmung</b><br><span class="small muted">3 Min, beruhigt vor dem Schlafen</span></span>›</button>
        <button class="card row" style="text-align:left" data-toast="Vorlage für ein Gespräch: kommt in der nächsten Version.">${ic('chat', 20)}<span class="grow"><b>Gespräch vorbereiten</b><br><span class="small muted">Mit Anleitung oder Seminarteam.</span></span>›</button>
        <div class="card row">${ic('pause', 20)}<span class="grow"><b>Pakt heute pausieren</b><br><span class="small muted">Keine Erinnerungen bis morgen</span></span><button class="tog" role="switch" aria-checked="false" data-flip aria-label="Pakt pausieren"></button></div>
      </div>
      ${tabbar('start')}
    </div>` }
};
const ORDER = ['impuls', 'splash', 'intro', 'ueber-dich', 'privat', 'pakt', 'erinnerungen', 'start', 'tagebuch', 'pfad', 'lektion', 'checkin', 'danke', 'atmung', 'wirkung', 'barometer', 'uebungen', 'armando', 'profil', 'abend', 'sperrbildschirm', 'zurueck', 'rote-zone', 'schlicht'];

// ---------- Hilfe (Screen 12) ----------
const HELP = `
  <div class="sheet-bg" id="sheet"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="h-t">
    <div class="row" style="gap:12px"><span style="width:44px;height:44px;border-radius:50%;background:#FDE6DF;color:var(--red);display:grid;place-items:center;flex:none">${ic('heart', 22)}</span><div><h2 id="h-t" style="font-size:24px">Du bist nicht allein</h2><span class="small muted">Hilfe ist kostenlos und rund um die Uhr da.</span></div></div>
    <p class="small" style="margin:12px 0">Wenn es gerade zu viel ist, sprich oder schreib mit einem Menschen. Anonym, und niemand aus deiner Einsatzstelle erfährt davon.</p>
    <div class="stack">
      <div class="hl"><span class="ic">${ic3('chat', 30)}</span><span><span class="small muted">krisenchat, unter 25, rund um die Uhr</span><b>WhatsApp oder SMS</b></span><a href="https://krisenchat.de" target="_blank" rel="noopener">Schreiben</a></div>
      <div class="hl"><span class="ic">${ic3('phone', 30)}</span><span><span class="small muted">Telefonseelsorge</span><b>0800 111 0 111</b></span><a href="tel:08001110111">Anrufen</a></div>
      <div class="hl"><span class="ic">${ic3('phone', 30)}</span><span><span class="small muted">Nummer gegen Kummer, Mo–Sa 14–20 Uhr</span><b>116 111</b></span><a href="tel:116111">Anrufen</a></div>
      <div class="hl"><span class="ic">${ic3('phone', 30)}</span><span><span class="small muted">Ärztlicher Bereitschaftsdienst</span><b>116 117</b></span><a href="tel:116117">Anrufen</a></div>
      <div class="hl sos"><span class="ic">${ic3('phone', 30)}</span><span><span class="small">Notruf bei Lebensgefahr</span><b>112</b></span><a href="tel:112">Anrufen</a></div>
    </div>
    <p class="small center" style="margin:12px 0"><a href="https://www.therapie.de/psychotherapie/" target="_blank" rel="noopener" style="color:var(--teal-d);font-weight:800">${ic('search', 14)} Psychotherapeut*innen in deiner Nähe finden</a></p>
    <button class="btn ghost" data-close>Schließen</button>
  </div></div>`;

// ---------- Hilfsfunktionen ----------
function zone() {
  const load = (S.anspannung + (10 - S.energie) + (10 - S.schlaf)) / 3;
  if (load >= 6.5) return { key: 'rot', short: 'Zone Rot', label: 'Zone Rot: heute zählt Entlastung', label2: 'Rot: Reserven sind knapp', sub: 'Heute nur das Nötigste. Hilfe ist jederzeit da.', text: 'Das klingt nach einem schweren Tag. Du musst heute nichts leisten.', bg: '#FDE6DF', bd: '#F7C2B3', pos: .88 };
  if (load >= 4) return { key: 'gelb', short: 'Zone Gelb', label: 'Zone Gelb: 3. Tag in Folge', label2: 'Gelb: Reserven sinken', sub: 'Kein Grund zur Sorge, aber ein guter Moment für mehr Pausen.', text: 'Heute klingt nach einem vollen Tag. Das ist okay. Lass uns gut auf deine Reserven achten.', bg: '#FEF3DC', bd: '#F3DCA6', pos: .55 };
  return { key: 'gruen', short: 'Zone Grün', label: 'Zone Grün: gut aufgestellt', label2: 'Grün: Reserven sind gut', sub: 'Schön! Behalte deine kleinen Pausen bei.', text: 'Klingt nach einem guten Tag. Genieß ihn.', bg: '#DDF2EE', bd: '#BFE5DE', pos: .2 };
}
function gauge(p, w = 240, dark = 0) {
  const nd = dark ? '#E8FFFB' : '#14284D';
  const a = Math.PI * (1 - p), cx = 120, cy = 112, r = 86;
  const arc = (f, t, c) => { const x1 = cx + r * Math.cos(Math.PI * (1 - f)), y1 = cy - r * Math.sin(Math.PI * (1 - f)), x2 = cx + r * Math.cos(Math.PI * (1 - t)), y2 = cy - r * Math.sin(Math.PI * (1 - t)); return `<path d="M${x1} ${y1} A${r} ${r} 0 0 1 ${x2} ${y2}" stroke="${c}" stroke-width="22" fill="none"/>`; };
  return `<svg class="gauge" width="${w}" height="${Math.round(w * 132 / 240)}" viewBox="0 0 240 132" role="img" aria-label="Barometer, Zeiger auf ${p < .34 ? 'Grün' : p < .67 ? 'Gelb' : 'Rot'}">${arc(0, .34, '#5CC4B5')}${arc(.34, .67, '#F8C46A')}${arc(.67, 1, '#EF7B5E')}
    <line x1="${cx}" y1="${cy}" x2="${cx + 70 * Math.cos(a)}" y2="${cy - 70 * Math.sin(a)}" stroke="${nd}" stroke-width="6" stroke-linecap="round"${dark ? ' style="filter:drop-shadow(0 0 4px #7DF3E6)"' : ''}/><circle cx="${cx}" cy="${cy}" r="10" fill="${nd}"/></svg>`;
}
function face(i) {
  const m = ['M8 17c2-2 6-2 8 0', 'M8 16.5c2-1 6-1 8 0', 'M8 16h8', 'M8 15c2 1.5 6 1.5 8 0', 'M8 14.5c2 2.5 6 2.5 8 0'][i];
  return `<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#14284D" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10" fill="${['#F8A58E', '#F9C9A0', '#F8E3A8', '#C8EAD9', '#A8E0D5'][i]}" stroke="none"/><circle cx="9" cy="10" r="1.2" fill="#14284D"/><circle cx="15" cy="10" r="1.2" fill="#14284D"/><path d="${m}"/></svg>`;
}

// ---------- Router ----------
const app = document.getElementById('app');
const jump = document.getElementById('jump');
let timer = null, cur = null, focusNext = false;

jump.innerHTML = ORDER.map(id => `<button data-jump="${id}"><small>${SCREENS[id].n}</small>${SCREENS[id].t}</button>`).join('') +
  `<button data-jump="hilfe"><small>12</small>Hilfe-Bereich</button><button data-jump="chat"><small>NEU</small>Chat mit Armando</button>`;

function show(id, help) {
  if (!SCREENS[id]) id = 'splash';
  if (id === 'start' && !impSeen && !help) { impSeen = true; id = 'impuls'; }
  if (id === 'impuls') impSeen = true;
  clearInterval(timer);
  cur = id;
  const s = SCREENS[id];
  app.innerHTML = `<div class="status ${s.light ? 'light' : ''}"><span>9:41</span><i></i></div>` + s.r();
  if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  jump.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', b.dataset.jump === id));
  save();
  if (focusNext) { const sc = app.querySelector('.scr'); sc.setAttribute('tabindex', '-1'); sc.focus({ preventScroll: true }); }
  focusNext = true;
  const tbar = app.querySelector('.scr .tabbar'); if (tbar) app.appendChild(tbar); // Tab-Leiste fest am unteren Rand, scrollt nicht mit
  const tabbed = !!tbar;
  if (tabbed && id !== 'pfad' && id !== 'schlicht') app.insertAdjacentHTML('beforeend', fab());
  if (C.open && tabbed) chatRender(); else C.open = false;
  if (id === 'atmung') breathe();
  if (help) openHelp();
}
const go = (id) => show(id);
function openHelp() { if (!document.getElementById('sheet')) app.insertAdjacentHTML('beforeend', HELP); document.querySelector('#sheet [data-close]').focus(); }
function toast(t) { app.querySelectorAll('.toast').forEach(e => e.remove()); app.insertAdjacentHTML('beforeend', `<div class="toast" role="status">${t}</div>`); setTimeout(() => app.querySelector('.toast')?.remove(), 2200); }

function breathe() {
  const PH = ['Einatmen', 'Halten', 'Ausatmen', 'Halten'];
  const corners = [[0, 100], [0, 0], [100, 0], [100, 100], [0, 100]];
  let ph = 0, t = 4, paused = false;
  const el = id => document.getElementById(id);
  const paint = () => {
    const [x1, y1] = corners[ph], [x2, y2] = corners[ph + 1], f = (4 - t) / 4;
    el('dot').style.left = (x1 + (x2 - x1) * f) + '%'; el('dot').style.top = (y1 + (y2 - y1) * f) + '%';
    el('ph').textContent = PH[ph]; el('cnt').textContent = t;
    el('boxin').style.transform = `scale(${ph === 0 ? 1 + (4 - t) * .02 : ph === 2 ? 1.08 - (4 - t) * .02 : ph === 1 ? 1.08 : 1})`;
  };
  paint();
  el('pp').onclick = () => { paused = !paused; el('pp').innerHTML = ic(paused ? 'play' : 'pause', 22, 3); el('pp').setAttribute('aria-label', paused ? 'Weiter' : 'Pause'); };
  timer = setInterval(() => {
    if (paused) return;
    t--;
    if (t === 0) { t = 4; ph = (ph + 1) % 4; if (ph === 0) { S.round = S.round >= 6 ? 1 : S.round + 1; el('rnd').textContent = `Runde ${S.round} von 6`; } }
    paint();
  }, 1000);
}

// ---------- Tagesimpuls (G) ----------
const IMPULSE = [
  'In der Ruhe liegt die Kraft.',
  'Du musst heute nicht alles schaffen. Ein kleiner Schritt reicht.',
  'Pausen sind kein Luxus. Sie gehören zur Arbeit dazu.',
  'Nein sagen ist auch eine Antwort, und oft eine kluge.',
  'Du darfst um Hilfe bitten. Das ist Stärke, keine Schwäche.',
  'Atme einmal tief ein. Der Moment gehört dir.',
  'Gut ist oft gut genug.',
  'Du lernst gerade sehr viel, auch an schweren Tagen.',
  'Ein schlechter Tag ist kein schlechtes Jahr.',
  'Freundlich zu anderen ist schön. Freundlich zu dir auch.',
  'Was du heute nicht schaffst, wartet auch bis morgen.',
  'Deine Gefühle sind Hinweise, keine Fehler.',
  'Eine Runde um den Block kann den Kopf sortieren.',
  'Du bist mehr als deine To-do-Liste.',
  'Lachen mit den Kindern zählt auch als Pause.',
  'Grenzen setzen schützt die Freude an deiner Arbeit.',
  'Heute reicht es, da zu sein.',
  'Fehler sind Teil des Lernens, gerade im FSJ.',
  'Trink ein Glas Wasser. Dein Kopf wird es dir danken.',
  'Du musst nicht alles allein tragen.',
  'Kleine Freuden zählen doppelt.',
  'Schlaf ist kein verlorene Zeit, sondern Erholung für morgen.',
  'Sprich mit dir so, wie mit einer guten Freundin.',
  'Was hat dich gestern zum Lächeln gebracht?',
  'Langsam ist auch eine Geschwindigkeit.',
  'Du bist nicht zu viel und nicht zu wenig.',
  'Ein ehrliches „Mir geht es heute nicht so gut“ ist mutig.',
  'Feierabend heißt auch: Kopf aus, Handy weg.',
  'Jeder Tag im FSJ macht dich ein Stück erfahrener.',
  'Schau heute einmal bewusst in den Himmel.'
];
const DAYKEY = today.toDateString();
let impSeen = false;
let impIdx = Math.floor(Math.random() * IMPULSE.length);
if (impIdx === S.lastImp) impIdx = (impIdx + 1 + Math.floor(Math.random() * (IMPULSE.length - 1))) % IMPULSE.length;
S.lastImp = impIdx;
const impulsText = () => IMPULSE[impIdx];

// ---------- Stresstagebuch (F) ----------
const AREAS = [['einsatz', 'Einsatzstelle', 'gespraech'], ['seminar', 'Seminar', 'pause'], ['team', 'Anleitung & Team', 'ich'], ['familie', 'Freunde & Familie', 'grenze'], ['schlaf', 'Schlaf', 'n478'], ['geld', 'Geld', 'sortieren'], ['zukunft', 'Zukunft', 'parken']];
const AREA = Object.fromEntries(AREAS.map(a => [a[0], a]));
const METHODS = {
  box: ['Box-Atmung', '2 Min, beruhigt schnell', 'atmung'],
  n478: ['4-7-8 Atmung', '3 Min, hilft beim Einschlafen', 'atmung'],
  gespraech: ['Gespräch vorbereiten', 'Schreib drei Punkte auf, die du mit deiner Anleitung klären willst.'],
  pause: ['Mini-Pause', 'Zwischen zwei Einheiten: aufstehen, Fenster auf, dreimal tief atmen.'],
  ich: ['Ich-Botschaft üben', '„Ich merke, dass … Ich wünsche mir …“ statt Vorwürfen.'],
  grenze: ['Freundlich Nein sagen', '„Heute schaffe ich das nicht, morgen gern.“'],
  sortieren: ['Sorgen sortieren', 'Zwei Spalten: Was kann ich ändern, was nicht? Fünf Minuten reichen.'],
  parken: ['Gedanken parken', 'Schreib die Sorge auf und leg den Zettel für heute weg.']
};
if (!Array.isArray(S.saved)) S.saved = [];
if (!Array.isArray(S.diary)) {
  const D = (n, h) => { const d = new Date(); d.setDate(d.getDate() - n); d.setHours(h, 15, 0, 0); return d.getTime(); };
  S.diary = [
    [13, 18, 4, ['seminar'], 'Erste Seminarwoche, viele neue Leute.', 'pause'], [11, 20, 6, ['einsatz', 'schlaf'], 'Frühdienst und schlecht geschlafen.', 'n478'],
    [9, 19, 7, ['einsatz', 'team'], 'Ärger mit der Anleitung wegen der Dienstpläne.', 'ich'], [8, 21, 5, ['familie'], 'Telefonat mit Mama, ging besser als gedacht.', 'grenze'],
    [6, 17, 8, ['einsatz', 'zukunft'], 'Turngruppe chaotisch, und ich weiß nicht, was nach dem FSJ kommt.', 'box'], [4, 20, 6, ['geld', 'zukunft'], 'Taschengeld knapp diesen Monat.', 'sortieren'],
    [3, 18, 5, ['einsatz'], 'Kinder waren super heute.', 'pause'], [1, 21, 4, ['schlaf'], 'Früher ins Bett, hilft.', 'n478']
  ].map(([n, h, lvl, areas, note, method]) => ({ t: D(n, h), lvl, areas, note, good: '', method, src: 'chat', sample: true }));
}
const lvlColor = (l) => l >= 7 ? '#EF7B5E' : l >= 4 ? '#F8C46A' : '#5CC4B5';
function diaryChart() {
  const W = 320, H = 150, days = 14, now = new Date(); now.setHours(23, 59, 0, 0);
  const pts = S.diary.filter(e => now - e.t < days * 864e5).sort((a, b) => a.t - b.t)
    .map(e => [Math.round(12 + (1 - (now - e.t) / (days * 864e5)) * (W - 24)), Math.round(H - 14 - e.lvl / 10 * (H - 28)), e.lvl]);
  const y = (v) => H - 14 - v / 10 * (H - 28);
  const path = pts.map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1]).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Stresslevel der letzten 14 Tage">
    <rect x="0" y="${y(10)}" width="${W}" height="${y(7) - y(10)}" fill="#FDE6DF"/><rect x="0" y="${y(7)}" width="${W}" height="${y(4) - y(7)}" fill="#FEF3DC"/><rect x="0" y="${y(4)}" width="${W}" height="${y(0) - y(4)}" fill="#E6F5F1"/>
    <text x="4" y="${y(8.6)}" font-size="10" fill="#B4553F" font-weight="700">hoch</text><text x="4" y="${y(5.6)}" font-size="10" fill="#9a6a12" font-weight="700">mittel</text><text x="4" y="${y(1.6)}" font-size="10" fill="#1B6F66" font-weight="700">niedrig</text>
    ${pts.length > 1 ? `<path d="${path}" fill="none" stroke="#14284D" stroke-width="2.5" stroke-linejoin="round"/>` : ''}
    ${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${lvlColor(p[2])}" stroke="#14284D" stroke-width="2"/>`).join('')}</svg>`;
}
function areaStats() {
  const c = {}; let n = 0;
  S.diary.forEach(e => (e.areas || []).forEach(a => { c[a] = (c[a] || 0) + 1; n++; }));
  return Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, v]) => [k, v, Math.round(v / Math.max(1, S.diary.length) * 100)]);
}
function addEntry(e) { S.diary.push(Object.assign({ t: Date.now(), areas: [], note: '', good: '', method: '' }, e)); save(); }

// ---------- Chat mit Armando (E) ----------
const C = { open: false, step: 'lvl', lvl: 0, areas: [], note: '', good: '', msgs: [] };
const CRISIS = /(nicht mehr leben|will sterben|sterben will|umbringen|suizid|selbstmord|ritzen|mich verletzen|mir was antun|keinen sinn mehr|aufhören zu leben)/i;
const bot = (h) => C.msgs.push({ a: 1, h });
const me = (h) => C.msgs.push({ a: 0, h: esc(h) });
function chatReset() { Object.assign(C, { step: 'lvl', lvl: 0, areas: [], note: '', good: '', msgs: [] }); bot(`Hi ${uname()}! Schön, dass du da bist. Wie gestresst fühlst du dich gerade? 1 heißt ganz entspannt, 10 heißt total am Limit.`); }
chatReset();
function suggest() {
  const ids = []; if (C.lvl >= 7) ids.push('box');
  C.areas.forEach(a => { const m = AREA[a][2]; if (!ids.includes(m)) ids.push(m); });
  if (!ids.length) ids.push('pause');
  return ids.slice(0, 2);
}
function chatInput() {
  if (C.step === 'lvl') return `<div class="lvlgrid">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button data-clvl="${n}" style="background:${lvlColor(n)}">${n}</button>`).join('')}</div>`;
  if (C.step === 'areas') return `<div class="row" style="flex-wrap:wrap;gap:6px">${AREAS.map(([k, l]) => `<button class="chip" data-carea="${k}" aria-pressed="${C.areas.includes(k)}" style="${C.areas.includes(k) ? 'background:var(--teal-d);color:#fff;border-color:var(--teal-d)' : ''}">${l}</button>`).join('')}</div>
    <button class="btn teal sm" style="margin-top:8px;width:100%" data-cnext>${C.areas.length ? 'Weiter' : 'Nichts Bestimmtes'}</button>`;
  if (C.step === 'note' || C.step === 'good') return `<form class="row" id="cform"><input type="text" id="chatin" placeholder="${C.step === 'note' ? 'Schreib, was los ist …' : 'z. B. „Mittagessen mit Jana“'}" aria-label="Deine Antwort" autocomplete="off"><button class="icon-btn" type="submit" aria-label="Senden" style="background:var(--teal-d);color:#fff;flex:none">${ic('arrow', 20)}</button></form>
    <button class="btn text sm" style="width:100%;min-height:40px" data-cskip>${C.step === 'note' ? 'Lieber nicht' : 'Überspringen'}</button>`;
  return `<div class="row"><button class="btn ghost sm" style="flex:1" data-chatnew>Neues Gespräch</button><button class="btn teal sm" style="flex:1" data-go="tagebuch">Zum Tagebuch</button></div>`;
}
function chatRender() {
  let el = document.getElementById('chat');
  if (!C.open) { el?.remove(); return; }
  const html = `<div class="chat-h">${kopf(40)}<div class="grow"><b>${avName()}</b><br><span class="small muted">Begleiter, keine Therapie</span></div><button class="icon-btn" data-chatclose aria-label="Chat schließen">${ic('plus', 24).replace('<path', '<path transform="rotate(45 12 12)"')}</button></div>
    <div class="chat-m" id="chatm" aria-live="polite">${C.msgs.map(m => `<div class="msg ${m.a ? 'a' : 'u'}">${m.h}</div>`).join('')}</div>
    <div class="chat-i">${chatInput()}</div>`;
  if (!el) { app.insertAdjacentHTML('beforeend', `<div id="chat" role="dialog" aria-label="Chat mit ${avName()}">${html}</div>`); el = document.getElementById('chat'); }
  else el.innerHTML = html;
  const m = document.getElementById('chatm'); m.scrollTop = m.scrollHeight;
  (document.getElementById('chatin') || el.querySelector('.chat-i button'))?.focus({ preventScroll: true });
  document.getElementById('fab')?.toggleAttribute('hidden', true);
}
function chatText(v) {
  v = v.trim(); if (!v) return;
  me(v);
  if (CRISIS.test(v)) { C.step = 'done'; bot(`Das klingt, als ginge es dir gerade sehr schlecht. Bitte sprich jetzt mit einem Menschen: kostenlos, anonym, rund um die Uhr.<br><button class="btn sm" style="margin-top:8px" data-help>Hilfe-Nummern zeigen</button><br><span class="small">Bei Lebensgefahr: 112.</span><br>Ich bin weiter hier, wenn du magst.`); addEntry({ lvl: C.lvl || 10, areas: C.areas.slice(), note: '', method: '', src: 'chat' }); chatRender(); return; }
  if (C.step === 'note') { C.note = v; askGood(); } else if (C.step === 'good') { C.good = v; finish(); }
  chatRender();
}
function askGood() { bot('Danke, dass du das mit mir teilst. Und was hat dir heute trotzdem gutgetan, auch wenn es nur etwas Kleines war?'); C.step = 'good'; }
function finish() {
  const ms = suggest();
  bot(`${C.good ? 'Schön, das zu hören. Halt das fest. ' : ''}Das könnte dir jetzt helfen:` + ms.map(k => { const [t, d, r] = METHODS[k]; return `<div class="mcard"><b>${t}</b><br><span class="small">${d}</span>${r ? `<br><button class="btn sm" style="margin-top:6px" data-go="${r}">Jetzt starten</button>` : ''}</div>`; }).join(''));
  if (C.lvl >= 9) bot(`Wenn es sich gerade zu viel anfühlt: Du musst das nicht allein tragen. <button class="chip" style="margin-top:6px" data-help>Hilfe-Nummern</button>`);
  addEntry({ lvl: C.lvl, areas: C.areas.slice(), note: C.note, good: C.good, method: ms[0], src: 'chat' });
  bot('Ich habe unser Gespräch in deinem Stresstagebuch gespeichert. Nur auf deinem Handy.');
  C.step = 'done';
}
const fab = () => `<button id="fab" data-chatopen aria-label="Mit ${avName()} reden">${kopf(44)}<span class="fab-dot" aria-hidden="true"></span></button>`;

// ---------- Events ----------
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) { if (e.target.id === 'sheet') e.target.remove(); return; }
  const d = b.dataset;
  if (d.jump) { if (d.jump === 'hilfe') show('start', true); else if (d.jump === 'chat') { impSeen = true; show('start'); C.open = true; chatRender(); } else { if (d.jump === 'start') impSeen = true; show(d.jump); } return; }
  if (d.impsave !== undefined) { const t = impulsText(); if (!S.saved.includes(t)) S.saved.push(t); b.textContent = '✓ Gemerkt'; save(); toast('Im Tagebuch gemerkt'); return; }
  if (d.chatopen !== undefined) { C.open = true; chatRender(); return; }
  if (d.chatclose !== undefined) { C.open = false; chatRender(); const f = document.getElementById('fab'); if (f) { f.hidden = false; f.focus(); } return; }
  if (d.chatnew !== undefined) { chatReset(); chatRender(); return; }
  if (d.clvl) { C.lvl = +d.clvl; me(d.clvl + ' von 10'); bot((C.lvl >= 7 ? 'Das ist viel. Danke, dass du es mir sagst.' : C.lvl >= 4 ? 'Ein mittleres Level. Gut, dass du hinschaust.' : 'Klingt ziemlich entspannt. Schön!') + ' Was beschäftigt dich gerade am meisten? Du kannst mehrere wählen.'); C.step = 'areas'; chatRender(); return; }
  if (d.carea) { C.areas = C.areas.includes(d.carea) ? C.areas.filter(a => a !== d.carea) : [...C.areas, d.carea]; chatRender(); return; }
  if (d.cnext !== undefined) { me(C.areas.length ? C.areas.map(a => AREA[a][1]).join(', ') : 'Nichts Bestimmtes'); bot('Magst du kurz erzählen, was los ist? Ein, zwei Sätze reichen.'); C.step = 'note'; chatRender(); return; }
  if (d.cskip !== undefined) { if (C.step === 'note') askGood(); else finish(); chatRender(); return; }
  if (d.dsample !== undefined) { S.diary = S.diary.filter(e => !e.sample); save(); show(cur); toast('Beispiel-Einträge gelöscht'); return; }
  if (d.reset !== undefined) { try { localStorage.removeItem(KEY); } catch (e) {} Object.assign(S, JSON.parse(JSON.stringify(DEF))); S.done = false; show('splash'); toast('Alle Daten gelöscht'); return; }
  if (d.close !== undefined) { document.getElementById('sheet')?.remove(); return; }
  if (d.help !== undefined) { openHelp(); return; }
  if (d.pakt) { const i = +d.pakt; if (!S.pakt[i] && S.pakt.filter(Boolean).length >= 3) { toast('Höchstens 3 Vereinbarungen'); return; } S.pakt[i] = !S.pakt[i]; show(cur); return; }
  if (d.seg) { S[d.seg] = d.val; if (d.seg === 'stil') S.schlicht = d.val === 'Schlicht'; show(cur); return; }
  if (d.cat) { S.cat = d.cat; show(cur); return; }
  if (d.after) { S.after = +d.after; show(cur); return; }
  if (d.abend) { S.abend[+d.abend] = d.val; show(cur); return; }
  if (d.gut) { S.gut = S.gut.includes(d.gut) ? S.gut.filter(x => x !== d.gut) : [...S.gut, d.gut]; show(cur); return; }
  if (d.fig) { S.me.fig = d.fig; show(cur); return; }
  if (d.les !== undefined) { S.lesIdx = +d.les; S.lesStep = 0; S.quiz = -1; go('lektion'); return; }
  if (d.lesnext !== undefined) { S.lesStep++; show(cur); return; }
  if (d.quiz !== undefined) { S.quiz = +d.quiz; show(cur); return; }
  if (d.lesdone !== undefined) { if (S.lesIdx === S.lessons) S.lessons = Math.min(8, S.lessons + 1); go('pfad'); toast(S.lessons >= 8 ? 'Alle Lektionen geschafft: Brain-Master!' : 'Lektion geschafft. Die nächste ist frei.'); return; }
  if (d.tog) { S[d.tog] = !S[d.tog]; save(); if (d.tog === 'schlicht') S.stil = S.schlicht ? 'Schlicht' : 'Verspielt'; b.setAttribute('aria-checked', d.tog === 'mute' ? !S.mute : S[d.tog]); if (d.tog === 'schlicht') toast(S.schlicht ? 'Schlicht-Modus an: Lernpfad zeigt jetzt die Liste' : 'Verspielt-Modus an: Lernpfad zeigt den Pfad'); return; }
  if (d.flip !== undefined) { b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'); return; }
  if (d.onb !== undefined) S.onboarded = true;
  if (d.go) { C.open = false; if (cur === 'checkin') S.wort = document.getElementById('wort')?.value || ''; go(d.go); if (d.toast) toast(d.toast); return; }
  if (d.toast) toast(d.toast);
});
document.addEventListener('input', e => {
  const k = e.target.dataset.slide;
  if (e.target.type === 'range') e.target.style.setProperty('--p', e.target.value * 10 + '%');
  if (k) { S[k] = +e.target.value; const v = document.getElementById('v-' + k); v.textContent = `${S[k]} / 10`; v.classList.toggle('hot', !!e.target.dataset.hot && S[k] >= 7); save(); if (cur === 'start') { const z = zone(); document.getElementById('g').innerHTML = gauge(z.pos, 260, 1); document.getElementById('g-l').textContent = z.label2; document.getElementById('sky').dataset.zone = z.key; } }
  if (e.target.id === 'mename') { S.me.name = e.target.value.trim().slice(0, 16) || 'du'; save(); }
  if (e.target.id === 'fsjstart' || e.target.id === 'fsjend') { if (dOf(e.target.value)) { S[e.target.id === 'fsjstart' ? 'fsjStart' : 'fsjEnd'] = e.target.value; save(); } }
  if (e.target.id === 'exsearch') { const q = e.target.value.toLowerCase(); document.querySelectorAll('#exlist [data-name]').forEach(c => c.style.display = c.dataset.name.includes(q) ? '' : 'none'); }
});
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'cform') chatText(document.getElementById('chatin').value); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (document.getElementById('sheet')) document.getElementById('sheet').remove(); else if (C.open) { C.open = false; chatRender(); const f = document.getElementById('fab'); if (f) f.hidden = false; } });
window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (h !== cur) show(h); });

show(location.hash.slice(1) || 'splash');
}
