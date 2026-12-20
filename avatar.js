// Armando in 3D: das gerenderte Bild plus aufgesetzte Extras. Wird von app.js genutzt (window.AVATAR).
// Bild: realistischer 3D-Render (Entwurf 2, Dez. 2026), freigestellt und auf 1070 x 1650 zugeschnitten.
// armando-kopf.png ist derselbe Ausschnitt bis zum Hals (1070 x 860).
window.AVATAR = (() => {
  const N = '#14284D';
  // [Name, Vorschaufarbe, (frei), ab Pakt-Tagen] · Bilder: assets/armando-<farbe>.png
  const BODY = {
    teal: ['Teal', '#3FA597', ''],
    navy: ['Navy', '#2D4A80', 'hue-rotate(40deg) saturate(.9) brightness(.75)'],
    koralle: ['Koralle', '#E2735A', 'hue-rotate(185deg) saturate(1.3)'],
    salbei: ['Salbei', '#86A867', 'hue-rotate(-55deg) saturate(.7)'],
    lavendel: ['Lavendel', '#8E7CC8', 'hue-rotate(85deg) saturate(.75)'],
    sonne: ['Sonne', '#E8B04A', 'hue-rotate(-125deg) saturate(1.2) brightness(1.1)', 20],
    rosa: ['Rosa', '#E58AA6', 'hue-rotate(160deg) saturate(.8) brightness(1.08)', 30]
  };
  const KOPF = { keins: 'Nichts', muetze: 'Mütze', cap: 'Cap', kopfhoerer: 'Kopfhörer', schleife: 'Schleife', krone: 'Blätterkranz' };
  const EXTRA = { brille: 'Brille', schal: 'Schal', stern: 'Sticker' };
  const LOCK = { kopf: { krone: 25 } };
  const DEF = { name: 'Armando', body: 'teal', kopf: 'keins', extras: [] };
  const SW = 'stroke="' + N + '" stroke-width="14" stroke-linejoin="round"';

  // Koordinaten: Pixel im Ausschnitt des 3D-Renders (1070 x 1650). Kopf oben ca. y 280, Augen bei (320|540) und (610|540), Hals y 850.
  const HEAD = {
    muetze: `<path d="M95 400C95 150 270 95 470 95S845 150 845 400Z" fill="#EF7B5E" ${SW}/><path d="M190 260q60-70 150-85" stroke="#fff" stroke-width="18" opacity=".35" fill="none" stroke-linecap="round"/><rect x="80" y="360" width="780" height="80" rx="40" fill="#F8C46A" ${SW}/><circle cx="470" cy="92" r="50" fill="#FFFBF1" ${SW}/>`,
    cap: `<path d="M110 380C110 175 280 125 470 125S830 175 830 380Z" fill="#1B6F66" ${SW}/><path d="M660 360c150-15 255 10 320 70-110 25-225 25-320-5Z" fill="#5CC4B5" ${SW}/><circle cx="470" cy="130" r="24" fill="${N}"/><path d="M200 260q50-55 125-70" stroke="#fff" stroke-width="16" opacity=".35" fill="none" stroke-linecap="round"/>`,
    kopfhoerer: `<path d="M70 520V420C70 200 250 170 470 170S870 200 870 420V520" fill="none" stroke="${N}" stroke-width="44" stroke-linecap="round"/><rect x="10" y="420" width="120" height="210" rx="54" fill="#EF7B5E" ${SW}/><rect x="810" y="420" width="120" height="210" rx="54" fill="#EF7B5E" ${SW}/>`,
    schleife: `<g ${SW}><path d="M720 300l-120-75v150z" fill="#F6B7C8"/><path d="M720 300l120-75v150z" fill="#F6B7C8"/><circle cx="720" cy="300" r="34" fill="#EF7B5E"/></g>`,
    krone: `<g stroke="${N}" stroke-width="10">${[[170, 300, -40, '#A6C284'], [300, 255, -18, '#4CC1B2'], [640, 255, 18, '#F8C46A'], [770, 300, 40, '#F59A80']].map(([x, y, r, f]) => `<ellipse cx="${x}" cy="${y}" rx="42" ry="85" transform="rotate(${r} ${x} ${y})" fill="${f}"/>`).join('')}</g>`
  };
  const EXT = {
    brille: `<g fill="rgba(255,255,255,.14)" stroke="${N}" stroke-width="22"><circle cx="320" cy="540" r="112"/><circle cx="610" cy="540" r="112"/></g><path d="M430 530q35-28 70 0M210 525l-60-30M720 525l60-30" stroke="${N}" stroke-width="22" fill="none" stroke-linecap="round"/>`,
    schal: `<g ${SW}><rect x="290" y="795" width="360" height="86" rx="43" fill="#EF7B5E"/><path d="M530 850l34 190h80l-26-190z" fill="#EF7B5E"/></g><path d="M350 805v66M425 805v66M500 805v66M552 990h80" stroke="#F8C46A" stroke-width="22"/>`,
    stern: `<path d="M200 300l22 45 50 7-36 35 8 50-44-23-44 23 8-50-36-35 50-7z" fill="#F8C46A" ${SW}/>`
  };

  function render(avIn, { w = 120, head = false, label } = {}) {
    const av = Object.assign({}, DEF, avIn || {});
    const suf = BODY[av.body] && av.body !== 'teal' ? '-' + av.body : '';
    const ex = (av.extras || []).filter(e => EXT[e] && (!head || e === 'brille'));
    const vb = head ? '0 0 1070 860' : '0 0 1070 1650';
    const h = Math.round(w * (head ? 860 / 1070 : 1650 / 1070));
    const name = String(label || av.name || 'Armando').replace(/[<>&"]/g, '');
    const over = (HEAD[av.kopf] || '') + ex.map(e => EXT[e]).join('');
    return `<span class="av3" role="img" aria-label="${name}" style="width:${w}px;height:${h}px"><img src="assets/${head ? 'armando-kopf' : 'armando'}${suf}.png" alt="">${over ? `<svg viewBox="${vb}" preserveAspectRatio="none" aria-hidden="true">${over}</svg>` : ''}</span>`;
  }
  return { render, BODY, KOPF, EXTRA, LOCK, DEF };
})();
