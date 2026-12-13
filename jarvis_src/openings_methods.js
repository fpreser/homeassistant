  /* ---------- Jarvis : onglet Volets et fenêtres ---------- */
  openCfg() { return this.config?.openings_page || null; }
  openGroups() {
    return (this.openCfg()?.groups || []).map((g, i) => ({...g, index: i, items: listOf(g.covers)}));
  }
  coverText(row, item = {}) {
    if (!available(row)) return T('Niedostępne');
    const fem = coverKind(row, item) === 'roof', pos = coverPos(row);
    if (row.state === 'opening') return 'Ouverture…';
    if (row.state === 'closing') return 'Fermeture…';
    if (!coverIsOpen(row)) return fem ? 'Fermée' : 'Fermé';
    if (pos != null && pos < 100) return `${fem ? 'Ouverte' : 'Ouvert'} à ${pos} %`;
    return fem ? 'Ouverte' : 'Ouvert';
  }
  coverTile(item) {
    const row = this.row(item.entity);
    if (!row) return this.entityTile(null, item);
    const id = escapeHTML(row.id), name = escapeHTML(item.name || this.labelFor(row));
    const kind = coverKind(row, item), pos = coverPos(row), moving = row.state === 'opening' || row.state === 'closing';
    const ok = available(row), busy = this.pending.has(row.id);
    const btn = (cmd, glyph, label, need) => need ? `<button class="round" data-act="cover" data-cmd="${cmd}" data-id="${id}" aria-label="${label} · ${name}" ${!ok || busy ? 'disabled' : ''}>${glyph}</button>` : '';
    const rain = kind === 'roof' && coverIsOpen(row) && this.row(this.openCfg()?.rain)?.state === 'on';
    return `<article class="tile cover-tile${coverIsOpen(row) ? ' active' : ''}${moving ? ' moving' : ''}" data-warn="${rain || !ok}">
      <span class="label">${icon(kind === 'garage' ? 'home' : 'door')}${name}</span>${coverArt(kind, pos, moving)}
      <div class="card-body"><span class="big-value cover-state">${escapeHTML(this.coverText(row, item))}</span>${rain ? '<small class="warn">Pluie annoncée : à fermer</small>' : item.note ? `<small>${escapeHTML(item.note)}</small>` : ''}
        ${coverFeat(row, 4) && ok ? `<input class="pos" type="range" min="0" max="100" step="5" value="${pos ?? 0}" data-id="${id}" aria-label="Position · ${name}">` : ''}
        <div class="device-actions cover-btns">${btn('open_cover', '▲', 'Ouvrir', coverFeat(row, 1))}${btn('stop_cover', '■', 'Arrêter', coverFeat(row, 8))}${btn('close_cover', '▼', 'Fermer', coverFeat(row, 2))}</div></div></article>`;
  }
  coverCards(items) { const html = items.map(item => this.coverTile(item)).join(''); return html ? `<div class="cards covers">${html}</div>` : ''; }
  // ordres groupés : seulement au second appui (6 s), comme les modes de chauffage
  coverGroupIds(group) {
    const groups = this.openGroups();
    const list = group === 'all' ? groups.filter(g => g.in_all !== false).flatMap(g => g.items) : (groups[Number(group)]?.items || []);
    return list.map(item => item.entity).filter(id => available(this.row(id)));
  }
  async coverGroup(group, cmd) {
    const key = `${group}:${cmd}`;
    if (this.coverArm !== key) {
      this.coverArm = key;
      clearTimeout(this.coverArmTimer);
      this.coverArmTimer = setTimeout(() => { this.coverArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.coverArm = null;
    clearTimeout(this.coverArmTimer);
    const ids = this.coverGroupIds(group);
    if (!ids.length) return;
    const ok = await this.call(`covers:${key}`, 'cover', cmd === 'open' ? 'open_cover' : 'close_cover', {entity_id: ids}, 'Home Assistant nie przyjął polecenia.');
    if (ok) this.toast(`${cmd === 'open' ? 'Ouverture' : 'Fermeture'} de ${ids.length} ${ids.length > 1 ? 'éléments' : 'élément'}`);
  }
  coverGroupButtons(group, label = '') {
    const b = (cmd, glyph, text) => {
      const key = `${group}:${cmd}`, armed = this.coverArm === key;
      return `<button class="mini${armed ? ' arm' : ''}" data-act="cover-group" data-cgroup="${group}" data-cmd="${cmd}" aria-pressed="${armed}" ${this.pending.has(`covers:${key}`) ? 'disabled' : ''}>${icon(glyph)}${armed ? 'Confirmer' : text}${label ? ` ${escapeHTML(label)}` : ''}</button>`;
    };
    return `<span class="cover-group-btns">${b('open', 'sunrise', 'Ouvrir')}${b('close', 'moon', 'Fermer')}</span>`;
  }
  renderOpenings() {
    const cfg = this.openCfg() || {}, groups = this.openGroups();
    const all = groups.flatMap(g => g.items.map(item => ({item, row: this.row(item.entity), group: g})));
    const roof = all.filter(x => x.row && coverKind(x.row, x.item) === 'roof');
    const shutters = all.filter(x => x.row && coverKind(x.row, x.item) === 'shutter');
    const openRoof = roof.filter(x => coverIsOpen(x.row)), openShut = shutters.filter(x => coverIsOpen(x.row));
    const moving = all.filter(x => x.row && (x.row.state === 'opening' || x.row.state === 'closing'));
    const offline = all.filter(x => !available(x.row));
    const rainRow = this.row(cfg.rain), rain = rainRow?.state === 'on';
    const sensors = listOf(cfg.windows).map(item => ({item, row: this.row(item.entity)}));
    const openSensors = sensors.filter(x => x.row?.state === 'on');
    const names = list => list.map(x => x.item.name || this.labelFor(x.row)).join(', ');
    const bad = rain && (openRoof.length > 0 || openSensors.length > 0);
    const title = bad ? `Pluie annoncée : fermez ${names([...openRoof, ...openSensors])}`
      : openRoof.length || openSensors.length ? `Ouvertes : ${names([...openRoof, ...openSensors])}`
      : !openShut.length && shutters.length ? 'Tous les volets sont fermés'
      : openShut.length === shutters.length ? 'Tous les volets sont ouverts' : `${openShut.length} volets sur ${shutters.length} ouverts`;
    const sun = this.row('sun.sun');
    const sunTxt = sun ? (sun.state === 'above_horizon' && sun.attrs.next_setting ? `coucher du soleil à ${this.time(new Date(sun.attrs.next_setting))}` : sun.attrs.next_rising ? `lever du soleil à ${this.time(new Date(sun.attrs.next_rising))}` : '') : '';
    const sub = [
      shutters.length && `volets ${openShut.length}/${shutters.length} ouverts`,
      roof.length && `fenêtres de toit ${openRoof.length}/${roof.length} ouvertes`,
      rainRow && (rain ? 'pluie annoncée dans les 2 h' : 'pas de pluie annoncée'),
      offline.length && `${offline.length} sans réponse`,
      sunTxt,
    ].filter(Boolean).join(' · ');
    this.$('#openings-intro').textContent = moving.length ? `En mouvement : ${names(moving)}` : `${all.length} ouvertures pilotées${sensors.length ? ` · ${sensors.length} capteurs` : ''}`;
    let body = `<div class="status-banner" data-bad="${bad}">${icon(bad ? 'rain' : 'door')}<div><b>${escapeHTML(title)}</b><span>${escapeHTML(sub.charAt(0).toUpperCase() + sub.slice(1))}</span></div></div>`;
    const armed = this.coverArm ? `Touchez « Confirmer » dans les 6 s pour ${this.coverArm.endsWith(':open') ? 'ouvrir' : 'fermer'} ${this.coverArm.startsWith('all:') ? 'tous les volets (fenêtres de toit exclues)' : `« ${groups[Number(this.coverArm.split(':')[0])]?.name || ''} »`}.` : 'Les commandes groupées demandent une confirmation (second appui).';
    body += this.block('Toute la maison', 'home', `<div class="modes">${this.coverGroupButtons('all', 'tous les volets')}</div><p class="note-line">${escapeHTML(armed)}</p>`);
    for (const g of groups) {
      if (!g.items.length) continue;
      body += this.block(g.name, g.glyph || 'door', this.coverCards(g.items), g.commands === false ? '' : this.coverGroupButtons(String(g.index)));
    }
    if (sensors.length) body += this.block('Capteurs d\'ouverture', 'sensor', this.grid(sensors, ({item, row}) => this.entityTile(row, {...item, type: 'window'})));
    this.setHTML('#openings-body', body);
  }
