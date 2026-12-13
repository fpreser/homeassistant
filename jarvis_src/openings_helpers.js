/* ---------- Jarvis : volets et fenêtres (ajout 2026-11-28, même style que les autres onglets) ---------- */
// position 0-100 (100 = ouvert) ; sans position : déduite de l'état
const coverPos = row => {
  if (!row) return null;
  const p = Number(row.attrs.current_position);
  if (Number.isFinite(p)) return Math.max(0, Math.min(100, p));
  return row.state === 'open' ? 100 : row.state === 'closed' ? 0 : null;
};
const coverIsOpen = row => Boolean(row) && (row.state === 'opening' || row.state === 'closing' || (coverPos(row) ?? 0) > 0);
const coverKind = (row, item = {}) => item.kind || (row?.attrs.device_class === 'window' ? 'roof' : row?.attrs.device_class === 'garage' ? 'garage' : 'shutter');
const coverFeat = (row, bit) => Boolean(row) && (Number(row.attrs.supported_features) & bit) === bit;
// dessin au trait : le volet descend selon la position, le Velux s'entrouvre, la porte de garage monte
function coverArt(kind, pos, moving) {
  const p = pos == null ? 100 : pos, closed = (100 - p) / 100;
  if (kind === 'roof') {
    const dx = (p * 0.10).toFixed(1), dy = (p * 0.20).toFixed(1);
    return `<svg class="cover-art" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 70 50 18 94 70" opacity=".35"/><path d="M28 78 38 30h44l-10 48z" opacity=".55"/>
      <path class="cover-sash" d="M38 30h44l${(-10 + Number(dx)).toFixed(1)} ${(48 - Number(dy)).toFixed(1)}H${(28 + Number(dx)).toFixed(1)}z" style="fill:color-mix(in srgb,currentColor ${p > 0 ? 14 : 6}%,transparent)"/>
      ${p > 0 ? `<path d="M${(55 + Number(dx)).toFixed(1)} ${(82 - Number(dy)).toFixed(1)}q6 6 14 0" opacity=".6"/>` : ''}${moving ? '<circle class="cover-led" cx="88" cy="16" r="2.6"/>' : ''}</svg>`;
  }
  if (kind === 'garage') {
    const h = 58 * closed, lines = [];
    for (let y = 34; y < 34 + h - 3; y += 9) lines.push(`M18 ${y.toFixed(1)}h64`);
    return `<svg class="cover-art" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 36 50 10l42 26M14 92V34m72 58V34M8 92h84" opacity=".45"/><rect x="18" y="34" width="64" height="${Math.max(h, 1.5).toFixed(1)}" rx="1.5" style="fill:color-mix(in srgb,currentColor 12%,transparent)"/><path d="${lines.join(' ')}" opacity=".55"/>${moving ? '<circle class="cover-led" cx="86" cy="18" r="2.6"/>' : ''}</svg>`;
  }
  const top = 17, height = 71, h = height * closed, slats = [];
  for (let y = top + 5; y < top + h - 1; y += 5.5) slats.push(`M21 ${y.toFixed(1)}h58`);
  return `<svg class="cover-art" viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
    <rect x="21" y="${top}" width="58" height="${height}" rx="2" opacity=".5"/><path d="M50 ${top}v${height}M21 ${top + height / 2}h58" opacity=".28"/>
    <rect x="15" y="8" width="70" height="9" rx="2.5"/>
    ${h > 0.5 ? `<rect x="21" y="${top}" width="58" height="${h.toFixed(1)}" style="fill:color-mix(in srgb,currentColor 13%,transparent)" stroke="none"/><path d="${slats.join(' ')}" opacity=".6"/><path d="M19 ${(top + h).toFixed(1)}h62" stroke-width="2"/>` : ''}
    <path d="M12 92h76" opacity=".4"/>${moving ? '<circle class="cover-led" cx="88" cy="12" r="2.6"/>' : ''}</svg>`;
}
