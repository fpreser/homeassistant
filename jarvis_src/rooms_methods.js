  /* ---------- Jarvis : indicateurs des tuiles de pièce (chauffage / confort, volets et Velux) ---------- */
  roomIndicators(room) {
    const cfg = room.cfg || {}, out = [];
    // chauffage : premier thermostat de la pièce qui a une consigne (Evohome en priorité sur les clims éteintes)
    const th = listOf(cfg.climate).map(item => this.row(item.entity)).find(row => available(row) && row.state !== 'off' && row.attrs.temperature != null);
    const t = this.roomTemp(room) ?? (th ? Number(th.attrs.current_temperature) : null);
    if (th && t != null && Number.isFinite(t)) {
      const c = Number(th.attrs.temperature), d = t - c, u = this.tempUnit();
      const heating = th.attrs.hvac_action === 'heating' || (th.attrs.hvac_action == null && d < -0.2);
      const [cls, txt] = heating ? ['heat', `Chauffe → ${format(c, u)}`]
        : d > 1.5 ? ['warm', `Trop chaud · +${format(d)}°`]
        : d < -1 ? ['cold', `Frais · ${format(d)}°`]
        : ['ok', `Confort · ${format(c, u)}`];
      out.push(`<span class="ri ri-${cls}" title="${escapeHTML(`${format(t, u)} pour ${format(c, u)}`)}"><i></i>${escapeHTML(txt)}</span>`);
    }
    // volets et fenêtres de toit de la pièce
    const covers = listOf(cfg.covers).map(item => ({item, row: this.row(item.entity)})).filter(x => available(x.row));
    if (covers.length) {
      const roof = covers.filter(x => coverKind(x.row, x.item) === 'roof'), shut = covers.filter(x => coverKind(x.row, x.item) !== 'roof');
      const moving = covers.some(x => x.row.state === 'opening' || x.row.state === 'closing');
      const rain = this.row(this.openCfg()?.rain)?.state === 'on';
      const roofOpen = roof.filter(x => coverIsOpen(x.row)).length, shutOpen = shut.filter(x => coverIsOpen(x.row)).length;
      if (shut.length) out.push(`<span class="ri ri-cover${shutOpen ? ' open' : ''}${moving ? ' moving' : ''}"><i></i>${shut.length === 1 ? (shutOpen ? 'Volet ouvert' : 'Volet fermé') : `Volets ${shutOpen}/${shut.length}`}</span>`);
      if (roof.length) out.push(`<span class="ri ri-roof${roofOpen ? ' open' : ''}${roofOpen && rain ? ' rain' : ''}"><i></i>${roofOpen ? (rain ? 'Velux ouvert · pluie' : `Velux ouvert${roof.length > 1 ? ` ${roofOpen}/${roof.length}` : ''}`) : 'Velux fermé'}</span>`);
    }
    return out.length ? `<span class="room-ind">${out.join('')}</span>` : '';
  }
