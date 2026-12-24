/* ---------- Jarvis : climatisation Panasonic (rooms[].devices type: ac + onglet Clim) ---------- */
const acFr = {
  modes: {off: 'Arrêt', cool: 'Froid', heat: 'Chaud', heat_cool: 'Auto', dry: 'Déshum.', fan_only: 'Ventil.', auto: 'Auto'},
  fan: {Auto: 'Auto', Low: 'Faible', LowMid: 'Faible+', Mid: 'Moyen', HighMid: 'Fort−', High: 'Fort'},
  swing: {Auto: 'Auto', Up: 'Haut', UpMid: 'Haut-milieu', Mid: 'Milieu', DownMid: 'Bas-milieu', Down: 'Bas', Swing: 'Balayage'},
  preset: {none: 'Normal', quiet: 'Silencieux', powerful: 'Puissant', eco: 'Éco', boost: 'Boost'},
};
const acFlap = {Up: 4, UpMid: 6, Mid: 9, DownMid: 12, Down: 15, Auto: 9, Swing: 9};
/* Split mural Panasonic vu de face : le volet, le souffle et l'afficheur suivent l'état de la clim. */
function acArt(mode, target, swing, on) {
  const cls = !on ? 'off' : mode === 'cool' ? 'cool' : mode === 'heat' ? 'heat' : 'neutral';
  const fl = acFlap[swing] || 9, sw = swing === 'Swing' || swing === 'Auto';
  const lines = [38, 62, 86, 110, 134, 158].map((x, i) =>
    `<path class="ac-air" d="M${x} ${96 + fl} v${24 + (i % 2) * 10}" style="animation-delay:${(i * 0.18).toFixed(2)}s"/>`).join('');
  const disp = on && Number.isFinite(Number(target)) ? `${Number(target).toFixed(1).replace('.', ',')}` : '--';
  return `<svg class="ac-art ${cls}${sw && on ? ' sweep' : ''}" viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="10" y="14" width="180" height="70" rx="16"/>
  <path d="M26 30h148" opacity=".35"/><path d="M26 38h148" opacity=".2"/>
  <rect x="24" y="52" width="152" height="22" rx="8" opacity=".55"/>
  <rect class="ac-flap" x="26" y="82" width="148" height="${fl}" rx="3"/>
  <rect x="136" y="20" width="44" height="18" rx="5" opacity=".7"/>
  <text class="ac-disp" x="158" y="33.5" text-anchor="middle" stroke="none" font-size="11" font-weight="600" fill="currentColor">${disp}</text>
  <circle class="ac-led" cx="30" cy="25" r="2.6" stroke="none"/>
  <g class="ac-flow">${lines}</g>
</svg>`;
}
