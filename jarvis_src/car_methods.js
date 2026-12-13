  /* ---------- Jarvis : tuile voiture (rooms[].devices type: car) ---------- */
  carTile(d) {
    const r = id => this.row(id), num = id => { const x = r(id); return available(x) && Number.isFinite(Number(x.state)) ? Number(x.state) : null; };
    const txt = id => { const x = r(id); return x && available(x) ? this.stateText(x) : null; };
    const batt = num(d.battery), limit = num(d.charge_limit), power = num(d.charge_power), amps = num(d.charge_current);
    const cs = r(d.charge_state), state = cs && available(cs) ? String(cs.state).toLowerCase() : '';
    const plugRow = r(d.plugged);
    const charging = /charging|en charge|starting/.test(state) || (power != null && power > 0.1);
    const plugged = plugRow ? plugRow.state === 'on' : charging || /complete|stopped|no_power|nopower|starting|charging/.test(state);
    const status = charging ? `En charge${power != null ? ` · ${format(power, r(d.charge_power)?.attrs.unit_of_measurement || 'kW')}` : ''}${amps != null ? ` · ${format(amps, 'A')}` : ''}`
      : /complete/.test(state) ? 'Charge terminée' : plugged ? 'Branchée, en attente' : state === 'disconnected' || !plugged ? 'Débranchée' : txt(d.charge_state);
    const lock = r(d.lock);
    const rows = [
      ['Autonomie', num(d.range) != null ? `${number.format(Math.round(num(d.range)))} km` : txt(d.range)],
      ['Limite de charge', limit != null ? `${Math.round(limit)} %` : null],
      charging && ['Fin de charge dans', txt(d.time_to_full)],
      ['Dernière recharge', txt(d.energy_added)],
      ['Intérieur', txt(d.inside_temp)],
      ['Verrouillage', lock && available(lock) ? (lock.state === 'locked' ? 'Verrouillée' : lock.state === 'unlocked' ? 'Déverrouillée' : this.stateText(lock)) : null],
      ['Kilométrage', num(d.odometer) != null ? `${number.format(Math.round(num(d.odometer)))} km` : txt(d.odometer)],
      ...listOf(d.rows).map(item => [item.name || this.labelFor(r(item.entity)), txt(item.entity)]),
    ].filter(x => x && x[1]);
    const gauge = batt == null ? '' : `<div class="tank-bar car-bar" role="img" aria-label="Batterie ${batt} %"><span class="tank-fill${charging ? ' charging' : ''}${batt <= 20 ? ' low' : ''}" style="width:${batt}%"></span>${limit != null ? `<i style="left:${limit}%"></i>` : ''}</div>
      <div class="net-legend"><span>batterie ${batt} %</span><span>${limit != null ? `limite ${Math.round(limit)} %` : ''}</span></div>`;
    const list = part => `<div class="device-rows">${part.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>`;
    // onglet Voiture (split) : deux colonnes, l'image à droite avec la suite des informations en dessous
    if (d.split) {
      const cut = Math.ceil((rows.length + 1) / 2);
      return `<article class="tile car-tile car-split${charging ? ' active charging' : ''}"><span class="label">${icon('bolt')}${escapeHTML(d.name || 'Voiture')}</span>
        <div class="car-cols"><div><span class="big-value">${batt != null ? `${batt} %` : '—'}</span><span class="car-status">${escapeHTML(status || '—')}</span>${gauge}${list(rows.slice(0, cut))}</div>
        <div>${carArt(charging, plugged, batt, d.color)}${list(rows.slice(cut))}</div></div></article>`;
    }
    return `<article class="tile car-tile${charging ? ' active charging' : ''}"><span class="label">${icon('bolt')}${escapeHTML(d.name || 'Voiture')}</span>${carArt(charging, plugged, batt, d.color)}
      <div class="card-body"><span class="big-value">${batt != null ? `${batt} %` : '—'}</span><span class="car-status">${escapeHTML(status || '—')}</span>${gauge}
      <div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div></div></article>`;
  }
