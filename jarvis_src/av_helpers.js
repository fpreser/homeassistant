/* ---------- Jarvis : Sony Bravia 8 (OLED) et ampli Onkyo TX-RZ710, dessinés de face (sans logo) ---------- */
// Bravia 8 : dalle OLED à cadre très fin, deux pieds-équerres aux extrémités ; l'écran s'éclaire quand le téléviseur est allumé
function tvArt(on, label, sub) {
  const id = `tv${++carArtSeq}`;
  const txt = (s, y, size, op) => s ? `<text x="150" y="${y}" text-anchor="middle" font-size="${size}" font-weight="500" fill="currentColor" opacity="${op}" stroke="none">${escapeHTML(String(s).slice(0, 26))}</text>` : '';
  return `<svg class="av-art av-tv${on ? ' on' : ''}" viewBox="0 0 300 190" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <defs><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--hot)" stop-opacity=".30"/><stop offset=".55" stop-color="var(--aqua)" stop-opacity=".16"/><stop offset="1" stop-color="var(--hot)" stop-opacity=".22"/></linearGradient>
      <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".14"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
    <path d="M10 176h280" opacity=".4"/>
    <rect x="14" y="14" width="272" height="153" rx="4"/>
    <rect class="av-screen" x="19" y="19" width="262" height="143" rx="2" ${on ? `fill="url(#${id}s)"` : ''}/>
    ${on ? `<path d="M19 19h120L95 162H19z" fill="url(#${id}g)" stroke="none"/>` : '<path d="M30 30 112 150M60 24 150 150" opacity=".14"/>'}
    <path d="M52 167l-9 9h22l-4-9M248 167l9 9h-22l4-9" opacity=".8"/>
    <circle class="av-led" cx="150" cy="165" r="1.8"/>
    ${on ? txt(label, 86, 17, 1) + txt(sub, 108, 11, .7) : ''}
  </svg>`;
}
// TX-RZ710 : afficheur (source, mode d'écoute, volume), bouton de sélection à gauche, grand bouton de volume à droite, touches et prises
function avrArt(on, source, mode, volume, muted) {
  const t = (s, x, y, size, anchor, op = 1) => s ? `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="500" fill="currentColor" opacity="${op}" stroke="none">${escapeHTML(String(s).slice(0, 22))}</text>` : '';
  const ticks = Array.from({length: 17}, (_, i) => { const a = (-135 + i * 16.9) * Math.PI / 180; return `<path d="M${(246 + 33 * Math.sin(a)).toFixed(1)} ${(66 - 33 * Math.cos(a)).toFixed(1)}L${(246 + 38 * Math.sin(a)).toFixed(1)} ${(66 - 38 * Math.cos(a)).toFixed(1)}" opacity=".5"/>`; }).join('');
  const vol = volume == null ? null : Math.max(0, Math.min(1, volume)), ang = (-135 + (vol ?? 0.5) * 270) * Math.PI / 180;
  return `<svg class="av-art av-avr${on ? ' on' : ''}" viewBox="0 0 300 130" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 124h284" opacity=".4"/>
    <rect x="8" y="14" width="284" height="106" rx="7"/><path d="M8 22h284M8 112h284" opacity=".25"/>
    <circle cx="26" cy="40" r="8"/><path d="M26 34v7" stroke-width="1.8"/><circle class="av-led" cx="26" cy="58" r="2.2"/>
    <circle cx="58" cy="76" r="17"/><circle cx="58" cy="76" r="11" opacity=".5"/><path d="M58 63v8" stroke-width="2"/>
    <rect class="av-display" x="86" y="30" width="112" height="46" rx="4"/>
    ${on ? t(source || '—', 142, 52, 15, 'middle') + t(mode || '', 142, 68, 8.5, 'middle', .75) + (vol != null ? t(muted ? 'MUTE' : `VOL ${Math.round(vol * 100)}`, 192, 40, 7.5, 'end', .8) : '') : ''}
    <path d="M92 90h100M92 100h100" opacity=".25"/>
    ${[96, 112, 128, 144, 160, 176].map(x => `<rect x="${x - 6}" y="84" width="12" height="7" rx="2" opacity=".6"/>`).join('')}
    <g opacity=".7"><circle cx="212" cy="98" r="3"/><rect x="26" y="96" width="22" height="9" rx="2"/><rect x="52" y="96" width="14" height="9" rx="2"/></g>
    ${ticks}<circle cx="246" cy="66" r="25"/><circle class="av-knob" cx="246" cy="66" r="19"/>
    <path d="M${(246 + 6 * Math.sin(ang)).toFixed(1)} ${(66 - 6 * Math.cos(ang)).toFixed(1)}L${(246 + 17 * Math.sin(ang)).toFixed(1)} ${(66 - 17 * Math.cos(ang)).toFixed(1)}" stroke-width="2.4"/>
    <path d="M30 118v6M270 118v6" opacity=".6"/>
  </svg>`;
}
