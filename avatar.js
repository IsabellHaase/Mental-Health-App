// Armando in 3D: das gerenderte Bild plus aufgesetzte Extras. Wird von app.js genutzt (window.AVATAR).
// Koordinaten der Extras sind Pixel im Bild armando.png (Originalausschnitt 1170 x 1805).
// armando-kopf.png ist derselbe Ausschnitt, nur unten früher abgeschnitten (965 x 935).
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

  const HEAD = {
    muetze: `<path d="M70 445C70 250 260 205 480 205S890 250 890 445Z" fill="#EF7B5E" ${SW}/><path d="M170 300q60-60 140-70" stroke="#fff" stroke-width="18" opacity=".35" fill="none" stroke-linecap="round"/><rect x="55" y="405" width="850" height="80" rx="40" fill="#F8C46A" ${SW}/><circle cx="480" cy="200" r="52" fill="#FFFBF1" ${SW}/>`,
    cap: `<path d="M85 440C85 260 270 220 480 220S875 260 875 440Z" fill="#1B6F66" ${SW}/><path d="M690 420c150-15 260 10 330 70-110 25-230 25-330-5Z" fill="#5CC4B5" ${SW}/><circle cx="480" cy="225" r="24" fill="${N}"/><path d="M190 320q50-50 120-65" stroke="#fff" stroke-width="16" opacity=".35" fill="none" stroke-linecap="round"/>`,
    kopfhoerer: `<path d="M75 640V520C75 290 250 250 480 250S885 290 885 520V640" fill="none" stroke="${N}" stroke-width="44" stroke-linecap="round"/><rect x="15" y="520" width="110" height="200" rx="50" fill="#EF7B5E" ${SW}/><rect x="835" y="520" width="110" height="200" rx="50" fill="#EF7B5E" ${SW}/>`,
    schleife: `<g ${SW}><path d="M700 390l-120-75v150z" fill="#F6B7C8"/><path d="M700 390l120-75v150z" fill="#F6B7C8"/><circle cx="700" cy="390" r="34" fill="#EF7B5E"/></g>`,
    krone: `<g stroke="${N}" stroke-width="10">${[[200, 360, -40, '#A6C284'], [320, 320, -18, '#4CC1B2'], [640, 320, 18, '#F8C46A'], [760, 360, 40, '#F59A80'], [480, 305, 0, '#EF7B5E']].map(([x, y, r, f]) => `<ellipse cx="${x}" cy="${y}" rx="42" ry="85" transform="rotate(${r} ${x} ${y})" fill="${f}"/>`).join('')}</g>`
  };
  const EXT = {
    brille: `<g fill="rgba(255,255,255,.18)" stroke="${N}" stroke-width="22"><circle cx="340" cy="615" r="118"/><circle cx="620" cy="615" r="118"/></g><path d="M455 605q25-25 50 0M222 600l-80-35M738 600l80-35" stroke="${N}" stroke-width="22" fill="none" stroke-linecap="round"/>`,
    schal: `<g ${SW}><rect x="250" y="930" width="460" height="100" rx="50" fill="#EF7B5E"/><path d="M560 990l40 230h90l-30-230z" fill="#EF7B5E"/></g><path d="M320 940v80M400 940v80M480 940v80M575 1150h90" stroke="#F8C46A" stroke-width="24"/>`,
    stern: `<path d="M690 1110l26 53 58 8-42 41 10 58-52-27-52 27 10-58-42-41 58-8z" fill="#F8C46A" ${SW}/>`
  };

  function render(avIn, { w = 120, head = false, label } = {}) {
    const av = Object.assign({}, DEF, avIn || {});
    const suf = BODY[av.body] && av.body !== 'teal' ? '-' + av.body : '';
    const ex = (av.extras || []).filter(e => EXT[e] && (!head || e === 'brille'));
    const vb = head ? '0 0 965 935' : '0 0 1170 1805';
    const h = Math.round(w * (head ? 935 / 965 : 1805 / 1170));
    const name = String(label || av.name || 'Armando').replace(/[<>&"]/g, '');
    const over = (HEAD[av.kopf] || '') + ex.map(e => EXT[e]).join('');
    return `<span class="av3" role="img" aria-label="${name}" style="width:${w}px;height:${h}px"><img src="assets/${head ? 'armando-kopf' : 'armando'}${suf}.png" alt="">${over ? `<svg viewBox="${vb}" preserveAspectRatio="none" aria-hidden="true">${over}</svg>` : ''}</span>`;
  }
  return { render, BODY, KOPF, EXTRA, LOCK, DEF };
})();
