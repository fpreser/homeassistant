  /* ---------- Jarvis : tuiles Téléviseur (type: tv) et Ampli AV (type: avr) ----------
     tv  : media (braviatv : volume, sources), power (remote ou media_player), app (androidtv : application), watts (prise), energy ;
           rows [{entity,name,fmt}] ; apps : {id: nom}
     avr : entity (onkyo), zone2 (optionnel), rows ; commandes : marche/arrêt, volume −/+ (pas de curseur : fiable quelle que soit l'échelle), sourdine, source, mode d'écoute */
  avBtn(act, cmd, id, label, aria, extra = '') {
    return `<button class="mini av-b" data-act="${act}" data-cmd="${cmd}" data-id="${escapeHTML(id)}" data-e="${escapeHTML(id)}" aria-label="${escapeHTML(aria || label)}" ${extra}>${label}</button>`;
  }
  avSel(cmd, label, id, list, cur) {
    return !list?.length ? '' : `<label class="ac-sel"><span>${label}</span><select class="gx-in" data-cmd="${cmd}" data-e="${escapeHTML(id)}">${cur && !list.includes(cur) ? `<option selected>${escapeHTML(cur)}</option>` : ''}${list.map(o => `<option value="${escapeHTML(o)}"${o === cur ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select></label>`;
  }
  tvTile(d) {
    const st = id => this.gxState(id), ok = s => s && !['unavailable', 'unknown'].includes(s.state);
    const m = st(d.media), p = d.power ? st(d.power) : m, app = st(d.app), w = st(d.watts), a = m?.attributes || {};
    const dom = (d.power || d.media || '').split('.')[0];
    const on = ok(p) && p.state !== 'off' && p.state !== 'standby';
    const known = {'com.sony.dtv.airplayapp': 'AirPlay', 'com.google.android.youtube.tv': 'YouTube', 'com.netflix.ninja': 'Netflix', 'com.disney.disneyplus': 'Disney+', 'com.amazon.amazonvideo.livingroom': 'Prime Video', 'com.plexapp.android': 'Plex', 'com.google.android.tvlauncher': 'Accueil', 'com.sony.dtv.com.sony.dtv.vendor.tvlauncher': 'Accueil', ...(d.apps || {})};
    const appId = app?.attributes?.app_id || app?.attributes?.app_name || a.app_id || '';
    const appName = known[appId] || (appId ? String(appId).split('.').pop().replace(/_/g, ' ') : '');
    const source = a.source || (a.media_title && a.media_title !== 'Smart TV' ? a.media_title : '') || appName || (on ? 'Smart TV' : '');
    const watts = ok(w) && Number.isFinite(Number(w.state)) ? Number(w.state) : null;
    const vol = Number.isFinite(Number(a.volume_level)) ? Math.round(a.volume_level * 100) : null;
    const rows = [
      appName && ['Application', appName],
      vol != null && ['Volume du téléviseur', `${vol} %${a.is_volume_muted ? ' · coupé' : ''}`],
      watts != null && ['Consommation', `${number.format(Math.round(watts))} W`],
      ...listOf(d.rows).map(it => { const s = st(it.entity); return ok(s) ? [it.name || s.attributes.friendly_name, this.gxText(it.entity, it.digits)] : null; }),
    ].filter(Boolean);
    const e = escapeHTML(d.media || ''), pw = escapeHTML(d.power || d.media || '');
    const power = d.power && dom === 'remote'
      ? `<button class="mini" data-act="gx" data-cmd="rpower" data-e="${pw}" aria-pressed="${on}">${icon('power')}${on ? 'Allumé' : 'Éteint'}</button>`
      : `<button class="mini" data-act="gx" data-cmd="toggle" data-e="${pw}" aria-pressed="${on}">${icon('power')}${on ? 'Allumé' : 'Éteint'}</button>`;
    const ctl = ok(m) ? `<div class="ac-ctl av-ctl">${power}${this.avBtn('media', 'volume_down', d.media, '−', 'Volume −')}${this.avBtn('media', 'volume_up', d.media, '+', 'Volume +')}<button class="mini" data-act="gx" data-cmd="mmute" data-e="${e}" aria-pressed="${Boolean(a.is_volume_muted)}">${icon('bell')}${a.is_volume_muted ? 'Son coupé' : 'Sourdine'}</button></div>
      <div class="ac-sels">${this.avSel('source', 'Entrée', d.media, a.source_list, a.source)}</div>` : '';
    return `<article class="tile av-tile${on ? ' on active' : ''}"><span class="label">${icon('film')}${escapeHTML(d.name || 'Téléviseur')}<em class="ap-pill${on ? ' on' : ''}">${on ? 'ON' : 'OFF'}</em></span>
      ${tvArt(on, source, on && vol != null ? `volume ${vol} %` : '')}<span class="big-value">${on ? 'Allumé' : ok(p) ? 'Éteint' : 'Indisponible'}</span>${on && source ? `<span class="car-status">${escapeHTML(source)}</span>` : ''}${ctl}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
  avrTile(d) {
    const st = id => this.gxState(id), ok = s => s && !['unavailable', 'unknown'].includes(s.state);
    const m = st(d.entity), a = m?.attributes || {}, on = ok(m) && m.state !== 'off', z2 = d.zone2 ? st(d.zone2) : null;
    const vol = Number.isFinite(Number(a.volume_level)) ? Number(a.volume_level) : null, saturated = vol != null && vol >= 0.999;
    const info = a.audio_information || {}, vid = a.video_information || {};
    const signal = [info.input_signal_format, info.input_channels && info.input_channels !== 'Unknown' ? info.input_channels : ''].filter(Boolean).join(' · ');
    const rows = [
      on && a.source && ['Entrée', a.source],
      on && a.sound_mode && ['Mode d\'écoute', a.sound_mode],
      on && signal && ['Signal reçu', signal],
      on && info.output_channels && ['Sortie', info.output_channels],
      on && vid.video_input_port && vid.video_input_port !== 'UNKNOWN' && ['Entrée vidéo', vid.video_input_port],
      on && vol != null && ['Volume', saturated ? 'échelle à régler (affiché 100 %)' : `${Math.round(vol * 100)} %${a.is_volume_muted ? ' · coupé' : ''}`],
      z2 && ok(z2) && ['Zone 2', z2.state === 'off' ? 'Éteinte' : (z2.attributes.source || 'Allumée')],
      ...listOf(d.rows).map(it => { const s = st(it.entity); return ok(s) ? [it.name || s.attributes.friendly_name, this.gxText(it.entity, it.digits)] : null; }),
    ].filter(Boolean);
    const e = escapeHTML(d.entity);
    const ctl = ok(m) ? `<div class="ac-ctl av-ctl"><button class="mini" data-act="media" data-cmd="${on ? 'turn_off' : 'turn_on'}" data-id="${e}" aria-pressed="${on}">${icon('power')}${on ? 'Allumé' : 'Éteint'}</button>
      ${on ? `${this.avBtn('media', 'volume_down', d.entity, '−', 'Volume −')}${this.avBtn('media', 'volume_up', d.entity, '+', 'Volume +')}<button class="mini" data-act="gx" data-cmd="mmute" data-e="${e}" aria-pressed="${Boolean(a.is_volume_muted)}">${icon('bell')}${a.is_volume_muted ? 'Son coupé' : 'Sourdine'}</button>` : ''}</div>
      ${on ? `<div class="ac-sels">${this.avSel('source', 'Entrée', d.entity, a.source_list, a.source)}${this.avSel('soundmode', 'Mode d\'écoute', d.entity, a.sound_mode_list, a.sound_mode)}</div>` : ''}` : '';
    return `<article class="tile av-tile${on ? ' on active' : ''}"><span class="label">${icon('film')}${escapeHTML(d.name || 'Ampli AV')}<em class="ap-pill${on ? ' on' : ''}">${on ? 'ON' : 'OFF'}</em></span>
      ${avrArt(on, a.source, a.sound_mode, saturated ? null : vol, a.is_volume_muted)}<span class="big-value">${!m ? 'Absent' : !ok(m) ? 'Indisponible' : on ? (a.source || 'Allumé') : 'Éteint'}</span>${on && a.sound_mode ? `<span class="car-status">${escapeHTML(a.sound_mode)}</span>` : ''}${ctl}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }
