  /* ---------- Jarvis : tuiles Production / Consommation réseau / Bilan net (onglet Énergie) ---------- */
  eNum(id) { const row = this.row(id); return available(row) && Number.isFinite(Number(row.state)) ? Number(row.state) : null; }
  eTile(cls, glyph, label, art, value, lines, active, extra = '') {
    const rows = lines.filter(Boolean);
    return `<article class="tile e-tile ${cls}${active ? ' active' : ''}"><span class="label">${icon(glyph)}${escapeHTML(label)}</span>${art}
      <div class="card-body"><span class="big-value">${escapeHTML(value)}</span>${extra}${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</div></article>`;
  }
  // tuile Gaz d'origine, avec la citerne en fond (energy_page.gas_tank / gas_active)
  gasTile(e, glyph, label, value, lines) {
    const on = this.row(e.gas_active)?.state === 'on', g = e.gas, pct = this.eNum(e.gas_tank);
    if (!g) return this.eTile('e-gas', glyph, T(label), tankArt(pct, on), value, lines.filter(Boolean).map(([k, v]) => [T(k), v]), on);
    // propane : 1 m³ ViCare (équivalent gaz naturel) ≈ l_per_m3 litres ; prix en €/L TVAC
    const info = this.row(g.tank_info)?.attrs || {};
    const cap = Number(info.volume_citerne) || Number(g.capacity_l) || null, lpm = Number(g.l_per_m3) || 1.6, eur = Number(g.eur_per_l) || null;
    const heat = this.eNum(e.gas_today_kwh), dhw = this.eNum(g.dhw_today), today = heat != null || dhw != null ? (heat || 0) + (dhw || 0) : null;
    const week = this.eNum(g.heating_7d) != null || this.eNum(g.dhw_7d) != null ? (this.eNum(g.heating_7d) || 0) + (this.eNum(g.dhw_7d) || 0) : null;
    const lday = week != null ? week * lpm / 7 : null, liters = pct != null && cap ? pct / 100 * cap : null;
    const m3 = v => `${number.format(Math.round(v * 10) / 10)} m³`, L = v => `${number.format(Math.round(v))} L`, money = v => `${number.format(Math.round(v * 100) / 100)} €`;
    const until = p => {
      if (pct == null || !cap || !lday || pct <= p) return null;
      const days = (pct - p) / 100 * cap / lday, when = new Date(Date.now() + days * 864e5);
      return `≈ ${Math.round(days)} j · vers le ${new Intl.DateTimeFormat(loc(), {day: 'numeric', month: 'short'}).format(when)}`;
    };
    const re = Number(g.reorder_pct ?? 12), auto = Number(g.auto_delivery_pct ?? 20);
    const dates = [info.date_lecture && `relevé ${info.date_lecture}`, info.date_derniere_livraison && `livré ${info.date_derniere_livraison}`].filter(Boolean).join(' · ');
    const rows = [
      heat != null && dhw != null && ['Chauffage · eau chaude', `${m3(heat)} · ${m3(dhw)}`],
      today != null && ['En propane aujourd\'hui', `≈ ${number.format(Math.round(today * lpm * 10) / 10)} L${eur ? ` · ≈ ${money(today * lpm * eur)}` : ''}`],
      pct != null && ['Citerne', `${pct} %${liters != null ? ` · ≈ ${L(liters)}${cap ? ` sur ${L(cap)}` : ''}` : ''}`],
      lday != null && ['Moyenne sur 7 jours', `≈ ${number.format(Math.round(lday * 10) / 10)} L/jour${eur ? ` · ${money(lday * eur)}/jour` : ''}`],
      until(auto) && [`Jusqu'à ${auto} % (livraison auto)`, until(auto)],
      until(re) && [`Jusqu'à ${re} % (remise > 2 000 L)`, until(re)],
      dates && ['Citerne Antargaz', dates],
    ];
    const gauge = pct == null ? '' : `<div class="tank-bar" role="img" aria-label="Citerne ${pct} %"><span class="tank-fill${pct <= re ? ' low' : pct <= auto ? ' mid' : ''}" style="width:${Math.max(0, Math.min(100, pct))}%"></span><i style="left:${re}%"></i><i style="left:${auto}%"></i></div>
      <div class="net-legend"><span>repères : ${re} % remise · ${auto} % livraison auto</span><span>${pct} %</span></div>`;
    return this.eTile('e-gas', glyph, T(label), tankArt(pct, on), today != null ? m3(today) : value, rows, on, gauge);
  }
  jarvisEnergyTiles(e) {
    const solar = this.eNum(e.solar_today), solarW = this.eNum(e.solar_power), imp = this.eNum(e.el_today), exp = this.eNum(e.export_today);
    const gridW = this.eNum(e.grid_power), net = this.eNum(e.net_period), since = this.row(e.net_period_date);
    const house = imp != null && solar != null && exp != null ? imp + solar - exp : null;
    const self = solar != null && exp != null ? Math.max(0, solar - exp) : null;
    const tiles = [];
    if (e.solar_today) {
      const on = solarW != null && solarW > 50;
      tiles.push(this.eTile('e-solar', 'sun', 'Production aujourd\'hui', solarArt(on), kwh(solar), [
        solarW != null && ['En ce moment', on ? format(solarW, 'W') : 'à l\'arrêt'],
        self != null && ['Autoconsommée', `${kwh(self)}${solar ? ` · ${Math.round(self / solar * 100)} %` : ''}`],
        exp != null && ['Injectée', kwh(exp)],
      ], on));
    }
    if (e.el_today) {
      const drawing = gridW != null && gridW > 30;
      tiles.push(this.eTile('e-grid', 'power', 'Consommation réseau', pylonArt(drawing), kwh(imp), [
        gridW != null && ['En ce moment', drawing ? `soutire ${format(gridW, 'W')}` : gridW < -30 ? `injecte ${format(-gridW, 'W')}` : '≈ 0 W'],
        house != null && ['Consommation de la maison', kwh(house)],
        house != null && imp != null && house > 0 && ['Part venant du réseau', `${Math.round(Math.min(imp, house) / house * 100)} %`],
      ], drawing));
    }
    if (e.el_today && e.export_today) {
      const n = imp != null && exp != null ? imp - exp : null, tot = (imp || 0) + (exp || 0);
      const pi = tot ? Math.round((imp || 0) / tot * 100) : 50;
      const bar = `<div class="net-bar" role="img" aria-label="Soutiré ${kwh(imp)}, injecté ${kwh(exp)}"><span class="net-imp" style="width:${pi}%"></span><span class="net-exp" style="width:${100 - pi}%"></span></div>
        <div class="net-legend"><span>réseau ${kwh(imp)}</span><span>injecté ${kwh(exp)}</span></div>`;
      const sinceTxt = since && available(since) ? `Depuis le relevé du ${new Intl.DateTimeFormat(loc(), {day: 'numeric', month: 'short', year: 'numeric'}).format(new Date(since.state))}` : 'Depuis le relevé';
      tiles.push(this.eTile('e-net', 'spark', 'Bilan net du jour', balanceArt(imp || 0, exp || 0), signedKwh(n), [
        net != null && [sinceTxt, signedKwh(net)],
      ], n != null && n < 0,
      `<small class="note">${n == null ? '' : n < -0.05 ? 'Vous rendez plus au réseau que vous ne lui prenez.' : n > 0.05 ? 'Vous prenez plus au réseau que vous ne lui rendez.' : 'Équilibre entre soutirage et injection.'}</small>${bar}`));
    }
    return tiles;
  }
