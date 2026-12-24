  /* ---------- Jarvis : onglet Voiture (car_page) — bilans de sensor.tesla_statistiques (pyscript/tesla_stats.py) ---------- */
  voitureCfg() { return this.config?.car_page || null; }
  cvNum(v, digits = 0) { return v == null || !Number.isFinite(Number(v)) ? '—' : number.format(Math.round(Number(v) * 10 ** digits) / 10 ** digits); }
  cvSum(rows, key) { return rows.reduce((t, r) => t + (Number(r[key]) || 0), 0); }
  cvWhKm(rows) {
    const good = rows.filter(r => r.km >= 5 && r.drive > 0), km = this.cvSum(good, 'km');
    return km ? this.cvSum(good, 'drive') / km * 1000 : null;
  }
  cvDay(d) { return new Intl.DateTimeFormat(loc(), {weekday: 'short', day: 'numeric', month: 'short'}).format(new Date(`${d}T12:00:00`)); }
  cvPeriod(title, rows) {
    const used = this.cvSum(rows, 'drive') + this.cvSum(rows, 'pre') + this.cvSum(rows, 'park'), wh = this.cvWhKm(rows);
    const lines = [
      ['Consommé', `${this.cvNum(used, 1)} kWh`],
      ['dont préchauffage', `${this.cvNum(this.cvSum(rows, 'pre'), 1)} kWh`],
      ['Conduite', wh == null ? '—' : `${this.cvNum(wh)} Wh/km`],
      ['Rechargé', `${this.cvNum(this.cvSum(rows, 'chg'), 1)} kWh`],
      ['Temps de recharge', this.cvDuration(this.cvSum(rows, 'chg_min'))],
    ];
    return `<article class="tile cv-kpi"><span class="label">${icon('bolt')}${escapeHTML(title)}</span><div class="card-body"><span class="big-value">${this.cvNum(this.cvSum(rows, 'km'))} km</span>
      <div class="device-rows">${lines.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div></div></article>`;
  }
  cvDuration(min) { const m = Math.round(min || 0); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`; }
  // histogramme empilé : series = [[clé, classe, libellé]]
  cvBars(title, rows, series, unit, digits = 1, note = '', lab = null) {
    const W = 600, H = 170, L = 34, B = 20, T0 = 8;
    const totals = rows.map(r => series.reduce((t, [k]) => t + (Number(r[k]) || 0), 0));
    const max = Math.max(...totals, 0) || 1, mag = 10 ** Math.floor(Math.log10(max)), top = Math.ceil(max / mag * 2) / 2 * mag;
    const step = (W - L) / Math.max(rows.length, 1), y = v => T0 + (H - T0 - B) * (1 - v / top);
    const bars = rows.map((r, i) => {
      let base = 0;
      const parts = series.map(([k, cls]) => {
        const v = Number(r[k]) || 0, x = L + i * step + 1, rect = v > 0 ? `<rect class="${cls}" x="${x.toFixed(1)}" y="${y(base + v).toFixed(1)}" width="${Math.max(step - 2, 1).toFixed(1)}" height="${(y(base) - y(base + v)).toFixed(1)}" rx="1.5"/>` : '';
        base += v;
        return rect;
      }).join('');
      const tip = `${lab ? lab(r, true) : this.cvDay(r.d)} : ${series.map(([k, , label]) => `${label} ${this.cvNum(r[k], digits)} ${unit}`).join(' · ')}`;
      return `<g><title>${escapeHTML(tip)}</title><rect x="${(L + i * step).toFixed(1)}" y="${T0}" width="${step.toFixed(1)}" height="${H - T0 - B}" fill="transparent"/>${parts}</g>`;
    }).join('');
    const grid = [0, .5, 1].map(f => `<line class="cv-grid" x1="${L}" x2="${W}" y1="${y(top * f)}" y2="${y(top * f)}"/><text x="${L - 4}" y="${y(top * f) + 3}" text-anchor="end">${this.cvNum(top * f, top < 5 ? 1 : 0)}</text>`).join('');
    const every = Math.ceil(rows.length / 8);
    const axis = rows.map((r, i) => i % every ? '' : `<text x="${(L + i * step + step / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${lab ? escapeHTML(lab(r)) : `${Number(r.d.slice(8))}/${Number(r.d.slice(5, 7))}`}</text>`).join('');
    const legend = series.length > 1 ? `<div class="cv-legend">${series.map(([, cls, label]) => `<span><i class="${cls}"></i>${escapeHTML(label)}</span>`).join('')}</div>` : '';
    return `<article class="tile cv-chart"><span class="label">${escapeHTML(title)}</span><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHTML(title)}">${grid}${bars}${axis}</svg>${legend}${note ? `<small>${escapeHTML(note)}</small>` : ''}</article>`;
  }
  // nuage consommation de conduite / température extérieure, avec droite de tendance
  cvScatter(rows) {
    const pts = rows.filter(r => r.km >= 20 && r.drive > 0 && r.t != null).map(r => ({x: r.t, y: r.drive / r.km * 1000, d: r.d, km: r.km}));
    if (pts.length < 3) return '';
    const W = 600, H = 200, L = 34, B = 22, T0 = 8;
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.floor(Math.min(...xs) - 1), x1 = Math.ceil(Math.max(...xs) + 1), y0 = Math.floor(Math.min(...ys) / 20) * 20, y1 = Math.ceil(Math.max(...ys) / 20) * 20 || y0 + 20;
    const X = v => L + (W - L - 8) * (v - x0) / (x1 - x0), Y = v => T0 + (H - T0 - B) * (1 - (v - y0) / (y1 - y0 || 1));
    const n = pts.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n;
    const sxx = pts.reduce((t, p) => t + (p.x - mx) ** 2, 0), slope = sxx ? pts.reduce((t, p) => t + (p.x - mx) * (p.y - my), 0) / sxx : 0;
    const grid = [0, .5, 1].map(f => { const v = y0 + (y1 - y0) * f; return `<line class="cv-grid" x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 4}" y="${Y(v) + 3}" text-anchor="end">${this.cvNum(v)}</text>`; }).join('');
    const axis = Array.from({length: 6}, (_, i) => x0 + (x1 - x0) * i / 5).map(v => `<text x="${X(v)}" y="${H - 6}" text-anchor="middle">${this.cvNum(v)}°</text>`).join('');
    const dots = pts.map(p => `<circle class="cv-dot" cx="${X(p.x).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="4"><title>${escapeHTML(`${this.cvDay(p.d)} : ${this.cvNum(p.x, 1)} °C · ${this.cvNum(p.y)} Wh/km · ${this.cvNum(p.km)} km`)}</title></circle>`).join('');
    const line = `<line class="cv-trend" x1="${X(x0)}" y1="${Y(my + slope * (x0 - mx))}" x2="${X(x1)}" y2="${Y(my + slope * (x1 - mx))}"/>`;
    const text = Math.abs(slope) < .5 ? 'Pas encore d\'effet net de la température.' : `Tendance : ${slope < 0 ? '+' : '−'}${this.cvNum(Math.abs(slope), 1)} Wh/km par degré en moins.`;
    return `<article class="tile cv-chart"><span class="label">Consommation de conduite selon la température</span><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Wh/km selon la température">${grid}${axis}${line}${dots}</svg><small>${text} Un point par jour d'au moins 20 km (${n} jours).</small></article>`;
  }
  // bilan annuel : années calculées + années antérieures saisies à la main (car_page.history)
  cvYears(years, months, history) {
    const known = new Set(years.map(y => String(y.y)));
    const manual = (history || []).filter(h => h && !known.has(String(h.year))).map(h => ({y: String(h.year), km: h.km, chg: h.kwh, note: h.note || 'saisi à la main'}));
    const all = [...manual, ...years].sort((a, b) => String(b.y).localeCompare(String(a.y))).slice(0, 5);
    const since = d => `depuis le ${new Intl.DateTimeFormat(loc(), {day: 'numeric', month: 'short'}).format(new Date(`${d}T12:00:00`))}`;
    const table = this.cvTable('Par année', ['Année', 'km', 'km par jour', 'Consommé kWh', 'Wh/km', 'Recharge kWh', 'Période'],
      all.map(y => [y.y, this.cvNum(y.km), y.n ? this.cvNum(y.km / y.n) : '—', this.cvNum(y.used), this.cvNum(y.whkm), this.cvNum(y.chg), y.note || (String(y.from).endsWith('-01-01') ? `${y.n} jours` : since(y.from))]));
    const rows = months.slice(-36).map(m => ({d: `${m.m}-15`, km: m.km, chg: m.chg}));
    const month = (r, long) => new Intl.DateTimeFormat(loc(), long ? {month: 'long', year: 'numeric'} : {month: 'short', year: '2-digit'}).format(new Date(`${r.d}T12:00:00`));
    return table + `<div class="cv-grid2">${this.cvBars('Kilomètres par mois', rows, [['km', 'cv-a', 'distance']], 'km', 0, '', month)}${this.cvBars('Recharge par mois (kWh)', rows, [['chg', 'cv-d', 'recharge']], 'kWh', 0, '', month)}</div>`;
  }
  cvTable(title, head, rows) {
    return `<article class="tile cv-chart cv-wide"><span class="label">${escapeHTML(title)}</span><div class="cv-scroll"><table><thead><tr>${head.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${escapeHTML(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></article>`;
  }
  // boutons d'action (car_page.actions) : start/stop = « domaine.service » ; confirm: second appui sous 6 s
  cvActions(list) {
    const html = (list || []).map((a, i) => {
      const row = a.entity ? this.row(a.entity) : null;
      if (a.entity && !row) return '';
      const active = Boolean(a.stop) && row && !['off', 'locked', 'closed', 'unknown', 'unavailable'].includes(row.state);
      const armed = this.carArm === i, busy = this.pending.has(`car:${i}`);
      const label = armed ? 'Confirmer' : active ? a.stop_name || a.name : a.name;
      return `<button class="mini cv-act${armed ? ' arm' : ''}${active ? ' on' : ''}" data-act="car-act" data-i="${i}" aria-pressed="${Boolean(active)}" ${busy || (row && row.state === 'unavailable') ? 'disabled' : ''}>${icon(a.icon || 'bolt')}${escapeHTML(label)}</button>`;
    }).join('');
    return html ? `<div class="cv-actions">${html}</div>` : '';
  }
  async carAction(i) {
    const a = (this.voitureCfg()?.actions || [])[i];
    if (!a) return;
    const row = a.entity ? this.row(a.entity) : null;
    const active = Boolean(a.stop) && row && !['off', 'locked', 'closed', 'unknown', 'unavailable'].includes(row.state);
    const ask = active ? a.confirm_stop : a.confirm;
    if (ask && this.carArm !== i) {
      this.carArm = i;
      clearTimeout(this.carArmTimer);
      this.carArmTimer = setTimeout(() => { this.carArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.carArm = null;
    clearTimeout(this.carArmTimer);
    const [domain, service] = String(active ? a.stop : a.start).split('.');
    const ok = await this.call(`car:${i}`, domain, service, a.entity ? {entity_id: a.entity} : {}, 'Home Assistant a refusé la commande.');
    if (ok) this.toast(`Commande envoyée : ${active ? a.stop_name || a.name : a.name}`);
  }
  // sélecteur Tesla / Mercedes (car_page.gla)
  cvTabs(cfg, current) {
    if (!cfg.gla) return '';
    const tab = (key, label) => `<button class="mini cv-act${current === key ? ' on' : ''}" data-act="car-tab" data-tab="${key}" aria-pressed="${current === key}">${escapeHTML(label)}</button>`;
    return `<div class="cv-actions cv-tabs">${tab('tesla', 'Tesla Model Y')}${tab('gla', cfg.gla.tab || 'Mercedes GLA')}</div>`;
  }
  cvRows(rows) { return `<div class="device-rows">${rows.filter(r => r && r[1] != null && r[1] !== '—').map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>`; }
  cvFuel(title, rows) {
    const km = this.cvSum(rows, 'km'), litres = this.cvSum(rows, 'l');
    return `<article class="tile cv-kpi"><span class="label">${icon('fire')}${escapeHTML(title)}</span><div class="card-body"><span class="big-value">${this.cvNum(km)} km</span>${this.cvRows([
      ['Carburant consommé', `≈ ${this.cvNum(Math.max(0, litres), 1)} L`],
      ['Moyenne', km >= 300 && litres > 0 ? `${this.cvNum(litres / km * 100, 1)} L/100 km` : 'trop peu de km'],
      ['Pleins', `${this.cvSum(rows, 'fills')} · ${this.cvNum(this.cvSum(rows, 'fill'))} L`],
    ])}</div></article>`;
  }
  // grande tuile Mercedes GLA (onglet Voitures et pièce Garage : rooms[].devices type: gla)
  glaHero(g) {
    const stats = this.row(g.stats)?.attrs || {};
    const val = (id, digits = 0, unit = '') => { const x = this.row(id); return x && available(x) && Number.isFinite(Number(x.state)) ? `${this.cvNum(x.state, digits)}${unit ? ` ${unit}` : ''}` : null; };
    const fuel = this.row(g.fuel), pct = fuel && available(fuel) ? Number(fuel.state) : null, tank = Number(g.tank_l) || 50;
    const bar = v => val(v) == null ? null : `${this.cvNum(Number(this.row(v).state) / 100, 2)} bar`;
    const tyres = g.tyres || [];
    const closed = this.row(g.windows), brake = this.row(g.park_brake);
    const left = [
      ['Carburant', pct == null ? null : `≈ ${this.cvNum(pct * tank / 100)} L sur ${tank} L`],
      ['Autonomie estimée', pct != null && stats.months?.length && stats.months[stats.months.length - 1].l100 ? `≈ ${this.cvNum(pct * tank / stats.months[stats.months.length - 1].l100)} km` : null],
      ['Kilométrage', val(g.odometer, 0, 'km')],
      ['Ordinateur de bord (depuis remise à zéro)', val(g.conso_reset, 1, 'L/100')],
      ['Dernier trajet', val(g.distance_start, 1, 'km')],
      ['Consommation du dernier trajet', val(g.conso_start, 1, 'L/100')],
    ];
    const right = [
      ['Pneus avant (G · D)', tyres.length === 4 && bar(tyres[0]) ? `${bar(tyres[0])} · ${bar(tyres[1])}` : null],
      ['Pneus arrière (G · D)', tyres.length === 4 && bar(tyres[2]) ? `${bar(tyres[2])} · ${bar(tyres[3])}` : null],
      ['Éco-score accélération', val(g.eco_acceleration, 0, '%')],
      ['Éco-score constance', val(g.eco_constant, 0, '%')],
      ['Éco-score roue libre', val(g.eco_free_wheel, 0, '%')],
      ['Vitres', closed && available(closed) ? (closed.state === 'on' ? 'Fermées' : 'Ouvertes') : null],
      ['Frein de parking', brake && available(brake) ? (brake.state === 'on' ? 'Serré' : 'Desserré') : null],
    ];
    const gauge = pct == null ? '' : `<div class="tank-bar car-bar" role="img" aria-label="Réservoir ${pct} %"><span class="tank-fill${pct <= 15 ? ' low' : ''}" style="width:${pct}%"></span></div><div class="net-legend"><span>réservoir</span><span>${pct} %</span></div>`;
    return `<article class="tile car-tile car-split"><span class="label">${icon('fire')}${escapeHTML(g.name || 'Mercedes GLA')}</span>
      <div class="car-cols"><div><span class="big-value">${pct == null ? '—' : `${pct} %`}</span>${gauge}${this.cvRows(left)}</div><div>${glaArt(g.color)}${this.cvRows(right)}</div></div></article>`;
  }
  renderGla(cfg, body, intro) {
    const g = cfg.gla, stats = this.row(g.stats)?.attrs || {}, days = stats.days || [], months = stats.months || [];
    const hero = `<div class="cards cv-hero">${this.glaHero(g)}</div>`;
    const actions = `<div class="cv-actions"><button class="mini cv-act" data-act="car-gla-refresh">${icon('bolt')}Actualiser les stats</button></div>`;
    if (!days.length) { intro.textContent = 'Statistiques pas encore calculées.'; body.innerHTML = this.cvTabs(cfg, 'gla') + hero + actions; return; }
    intro.textContent = `Diesel · mis à jour à ${String(stats.maj || '').slice(11, 16) || '—'}`;
    const chart = days.slice(-30);
    const month = (r, long) => new Intl.DateTimeFormat(loc(), long ? {month: 'long', year: 'numeric'} : {month: 'short', year: '2-digit'}).format(new Date(`${r.d}T12:00:00`));
    const mrows = months.map(m => ({d: `${m.m}-15`, km: m.km, l: m.l, l100: m.l100 || 0}));
    const tips = (stats.tips || []).length ? `<article class="tile cv-chart cv-wide"><span class="label">${icon('bolt')}Conseils</span><ul>${stats.tips.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul></article>` : '';
    const monthName = m => month({d: `${m}-15`}, true);
    body.innerHTML = this.cvTabs(cfg, 'gla') + hero + actions
      + `<div class="cards cv-periods">${this.cvFuel(`Aujourd'hui`, days.slice(-1))}${this.cvFuel('7 derniers jours', days.slice(-7))}${this.cvFuel('30 derniers jours', days.slice(-30))}</div>`
      + `<div class="cv-grid2">${this.cvBars('Kilomètres par jour', chart, [['km', 'cv-a', 'distance']], 'km', 0)}${this.cvBars('Kilomètres par mois', mrows, [['km', 'cv-a', 'distance']], 'km', 0, '', month)}`
      + `${this.cvBars('Carburant par mois (L)', mrows, [['l', 'cv-b', 'diesel']], 'L', 0, 'Estimé d\'après le niveau du réservoir.', month)}${this.cvBars('Consommation par mois (L/100 km)', mrows, [['l100', 'cv-d', 'moyenne']], 'L/100', 1, '', month)}</div>`
      + tips
      + this.cvTable('Par année', ['Année', 'km', 'Carburant L', 'L/100 km', 'Pleins', 'Depuis'], (stats.years || []).slice().reverse().map(y => [y.y, this.cvNum(y.km), this.cvNum(y.l), this.cvNum(y.l100, 1), this.cvNum(y.fills), this.cvDay(y.from)]))
      + this.cvTable('Par mois', ['Mois', 'km', 'Carburant L', 'L/100 km', 'Pleins', 'Litres ajoutés'], months.slice().reverse().map(m => [monthName(m.m), this.cvNum(m.km), this.cvNum(m.l), this.cvNum(m.l100, 1), this.cvNum(m.fills), this.cvNum(m.fill)]))
      + ((stats.fills || []).length ? this.cvTable('Derniers pleins détectés', ['Jour', 'Litres ≈'], stats.fills.slice().reverse().map(f => [this.cvDay(f.d), this.cvNum(f.l)])) : '');
  }
  renderCar() {
    const cfg = this.voitureCfg() || {}, body = this.root.querySelector('#car-body'), intro = this.root.querySelector('#car-intro');
    if (!body) return;
    if (cfg.gla && this.carTab === 'gla') return this.renderGla(cfg, body, intro);
    const stats = this.row(cfg.stats)?.attrs || {}, days = stats.days || [], months = stats.months || [];
    const hero = this.cvTabs(cfg, 'tesla') + (cfg.car ? `<div class="cards cv-hero">${this.carTile({...cfg.car, split: true})}</div>` : '') + this.cvActions(cfg.actions) + (cfg.more_view && this.moreCfg() ? `<div class="cv-actions"><button class="mini cv-act" data-act="car-more" data-view="${escapeHTML(cfg.more_view)}">${icon('bolt')}Tous les réglages Tesla</button></div>` : '');
    if (!days.length) {
      intro.textContent = 'Statistiques pas encore calculées.';
      body.innerHTML = hero;
      return;
    }
    const last = days[days.length - 1], maj = String(stats.maj || '').slice(11, 16);
    intro.textContent = `${days.length} jours affichés · mis à jour à ${maj || '—'}`;
    const chartDays = days.slice(-30);
    const tips = (stats.tips || []).length ? `<article class="tile cv-chart cv-wide"><span class="label">${icon('bolt')}Conseils</span><ul>${stats.tips.map(t => `<li>${escapeHTML(t)}</li>`).join('')}</ul></article>` : '';
    body.innerHTML = hero
      + `<div class="cards cv-periods">${this.cvPeriod(`Aujourd'hui`, [last])}${this.cvPeriod('7 derniers jours', days.slice(-7))}${this.cvPeriod('30 derniers jours', days.slice(-30))}</div>`
      + `<div class="cv-grid2">`
      + this.cvBars('Kilomètres par jour', chartDays, [['km', 'cv-a', 'distance']], 'km', 0)
      + this.cvBars('Consommation par jour (kWh)', chartDays, [['drive', 'cv-a', 'conduite'], ['pre', 'cv-b', 'préchauffage'], ['park', 'cv-c', 'à l\'arrêt']], 'kWh')
      + this.cvBars('Préchauffage du matin (kWh)', chartDays, [['pre', 'cv-b', 'préchauffage']], 'kWh', 2, 'Du démarrage de la climatisation (4 h – 11 h) au départ. Mesuré depuis le 22/11/2026.')
      + this.cvBars('Recharge par jour (kWh)', chartDays.map(r => ({...r, net: Math.max(0, r.chg - r.solar)})), [['solar', 'cv-d', 'solaire'], ['net', 'cv-a', 'réseau']], 'kWh')
      + this.cvBars('Temps de recharge par jour (h)', chartDays.map(r => ({...r, h: (r.chg_min || 0) / 60})), [['h', 'cv-d', 'durée']], 'h')
      + this.cvScatter(days)
      + `</div>`
      + tips
      + this.cvTable('Détail des 14 derniers jours', ['Jour', 'km', 'Conduite kWh', 'Préchauffage kWh', 'Arrêt kWh', 'Recharge kWh', 'Durée', '°C'],
        days.slice(-14).reverse().map(r => [this.cvDay(r.d), this.cvNum(r.km), this.cvNum(r.drive, 1), this.cvNum(r.pre, 1), this.cvNum(r.park, 1), this.cvNum(r.chg, 1), r.chg_min ? this.cvDuration(r.chg_min) : '—', this.cvNum(r.t, 1)]))
      + this.cvYears(stats.years || [], months, cfg.history)
      + this.cvTable('Par mois', ['Mois', 'Jours', 'km', 'Wh/km', 'Préchauffage kWh', 'Arrêt kWh', 'Recharge kWh', 'dont solaire', '°C'],
        months.slice().reverse().map(m => [new Intl.DateTimeFormat(loc(), {month: 'long', year: 'numeric'}).format(new Date(`${m.m}-15T12:00:00`)), this.cvNum(m.n), this.cvNum(m.km), this.cvNum(m.whkm), this.cvNum(m.pre, 1), this.cvNum(m.park, 1), this.cvNum(m.chg), this.cvNum(m.solar), this.cvNum(m.t, 1)]));
  }
