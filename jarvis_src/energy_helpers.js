/* ---------- Jarvis : dessins au trait de l'onglet Énergie (même gabarit 148×82 que les dessins de pièces) ---------- */
const E_ART_SVG = inner => `<svg class="e-art" viewBox="0 0 148 82" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
// panneau solaire incliné sur son support, soleil dont les rayons s'allument quand ça produit
function solarArt(on) {
  return E_ART_SVG(`<path d="M6 79h136" opacity=".5"/>
    <path d="M30 62 52 24h72l-22 38z"/><path d="M70 24 48 62M88 24 66 62M106 24 84 62M41 43h72" opacity=".7"/>
    <path d="M60 62v17m-8 0h16M96 62v17m-6 0h12"/>
    <circle class="e-glow" cx="22" cy="18" r="7"/>${on ? '<path class="e-rays" d="M22 4v4M22 28v4M8 18h4M32 18h4M12 8l3 3M29 25l3 3M32 8l-3 3M12 28l3-3"/>' : ''}`);
}
// pylône à treillis, câbles tendus, petits isolateurs
function pylonArt(on) {
  return E_ART_SVG(`<path d="M6 79h136" opacity=".5"/>
    <path d="M60 79 72 10l12 69M72 10V5"/><path d="M48 26h48M53 42h38" />
    <path d="M64 60l16-18M80 60 64 42M66 42l11-16M77 42 67 26M62 79l18-19M82 79 64 60" opacity=".6"/>
    <path d="M48 26v4M96 26v4M53 42v4M91 42v4"/>
    <path d="M48 30q-22 9-44 5M96 30q22 9 48 5M53 46q-24 9-49 5M91 46q24 9 53 5" opacity=".55"/>
    ${on ? '<path class="e-glow" d="m118 12-6 10h6l-4 9 9-12h-6l4-7z"/>' : ''}`);
}
// balance : le côté le plus lourd descend (gauche = réseau soutiré, droite = injecté)
function balanceArt(imp, exp) {
  const tot = Math.max(imp + exp, 0.001), t = Math.max(-1, Math.min(1, (imp - exp) / tot)) * 9;
  const L = [40, 24 + t], R = [108, 24 - t];
  const pan = ([x, y]) => `M${x} ${y.toFixed(1)}l-12 20m12-20 12 20M${x - 15} ${(y + 20).toFixed(1)}q15 9 30 0z`;
  return E_ART_SVG(`<path d="M6 79h136" opacity=".5"/><path d="M74 79V20m-14 59h28"/><circle cx="74" cy="18" r="2.5"/>
    <path d="M${L[0]} ${L[1].toFixed(1)}L${R[0]} ${R[1].toFixed(1)}"/><path d="${pan(L)} ${pan(R)}" opacity=".75"/>
    <path class="e-imp" d="m${L[0] - 2} ${(L[1] + 6).toFixed(1)}-3 6h4l-2 5 6-7h-4l2-4z"/><circle class="e-exp" cx="${R[0]}" cy="${(R[1] + 11).toFixed(1)}" r="3.2"/>`);
}
// citerne de propane couchée sur ses berceaux : remplie selon le niveau (%), flamme quand le brûleur tourne
function tankArt(level, on) {
  const lv = level == null ? null : Math.max(0, Math.min(100, level)), h = lv == null ? 0 : 30 * lv / 100;
  return E_ART_SVG(`<defs><clipPath id="e-tank-clip"><path d="M34 41h62a15 15 0 0 1 0 30H34a15 15 0 0 1 0-30z"/></clipPath></defs>
    <path d="M6 79h136" opacity=".5"/>
    ${lv != null ? `<rect class="e-level" x="18" y="${(71 - h).toFixed(1)}" width="94" height="${h.toFixed(1)}" clip-path="url(#e-tank-clip)" stroke="none"/><path d="M20 ${(71 - h).toFixed(1)}h90" opacity=".35" clip-path="url(#e-tank-clip)"/>` : ''}
    <path d="M34 41h62a15 15 0 0 1 0 30H34a15 15 0 0 1 0-30z"/>
    <path d="M40 71l-5 8m14-8 5 8M90 71l-5 8m14-8 5 8" opacity=".7"/>
    <path d="M58 41v-6h14v6"/><circle cx="65" cy="27" r="5"/><path d="M65 27l${lv == null ? 0 : (Math.cos(Math.PI * (1 - lv / 100)) * 3.6).toFixed(1)} ${lv == null ? -3.6 : (-Math.sin(Math.PI * (1 - lv / 100)) * 3.6).toFixed(1)}" stroke-width="1.3"/>
    <path d="M111 56h15v-13" opacity=".75"/>
    ${on ? '<path class="e-glow e-flame" d="M126 41c-6-4-4-10-1-15 1 4 5 5 4 10 2-1 3-3 3-5 3 4 1 9-6 10z"/>' : '<path d="M123 41h6" opacity=".6"/>'}`);
}
const kwh = v => v == null || !Number.isFinite(v) ? '—' : `${number.format(Math.round(v * 10) / 10)} kWh`;
const signedKwh = v => v == null || !Number.isFinite(v) ? '—' : `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${number.format(Math.abs(Math.round(v * 10) / 10))} kWh`;
