  /* ---------- Jarvis : circulateur découplé du brûleur + tuile ballon d'eau chaude ---------- */
  // mode du système Evohome (climate.home → status.system_mode_status.mode), affiché avec la chaudière
  evoMode(a = {}) {
    const m = a.status?.system_mode_status?.mode;
    if (!m) return '';
    const label = {Auto: 'Auto · plannings', AutoWithEco: 'Eco', Away: 'Absent', DayOff: 'Jour de congé', HeatingOff: 'Chauffage arrêté', Custom: 'Personnalisé', AutoWithReset: 'Auto (réinitialisé)'}[m] || m;
    return a.status.system_mode_status.is_permanent === false ? `${label} (temporaire)` : label;
  }
  heatPumpOn() { const r = this.row(this.heatCfg()?.pump); return r ? r.state === 'on' : this.heatOn(); }
  dhwTile() {
    const d = this.heatCfg()?.dhw;
    if (!d) return '';
    const n = id => { const r = this.row(id); return available(r) && Number.isFinite(Number(r.state)) ? Number(r.state) : null; };
    const t = n(d.temperature), target = n(d.target), supply = n(d.supply), unit = this.tempUnit();
    const burner = this.heatOn(), charging = burner && supply != null && supply >= (d.charge_threshold ?? 60);
    // part de « réserve chaude » : 30 °C = vide, consigne + 5 = plein
    const full = t == null ? null : Math.max(0, Math.min(1, (t - 30) / (((target ?? 50) + 5) - 30)));
    const status = t == null ? '—' : charging ? 'En charge' : target != null && t >= target - 2 ? 'Chaud' : t >= 40 ? 'Tiède' : 'Froid';
    const h = full == null ? 0 : 118 * full;
    const art = `<svg class="dhw-art" viewBox="0 0 200 190" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <defs><clipPath id="dhw-clip"><path d="M64 34q0-16 36-16t36 16v118q0 16-36 16t-36-16z"/></clipPath>
        <linearGradient id="dhw-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="dhw-hot"/><stop offset="1" class="dhw-cold"/></linearGradient></defs>
      ${h > 0 ? `<rect class="dhw-water" x="60" y="${(168 - h).toFixed(1)}" width="80" height="${h.toFixed(1)}" fill="url(#dhw-grad)" clip-path="url(#dhw-clip)" stroke="none"/>` : ''}
      <path d="M64 34q0-16 36-16t36 16v118q0 16-36 16t-36-16z"/><path d="M64 34q0 10 36 10t36-10" opacity=".45"/>
      <path class="dhw-coil" d="M76 150q24-7 48 0M76 140q24-7 48 0M76 130q24-7 48 0M76 120q24-7 48 0"/>
      <path class="dhw-in" d="M64 150H28v-30"/><path class="dhw-loop" d="M76 120H40v-40h-12"/>
      <path class="dhw-out" d="M136 30h36v-14"/><path d="M136 150h22" opacity=".6"/><circle cx="162" cy="150" r="4" opacity=".6"/>
      <path d="M82 168v14M118 168v14M66 182h68" opacity=".7"/>
      <path d="M150 60v70" opacity=".35"/><circle cx="150" cy="138" r="5" opacity=".5"/><path class="dhw-mercury" d="M150 132V${(130 - 66 * (full ?? 0)).toFixed(1)}" stroke-width="3"/>
    </svg>`;
    const row = (k, v) => v ? `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>` : '';
    const mode = this.row(d.mode), gas = this.row(d.gas_today);
    return `<article class="tile dhw${charging ? ' charging active' : ''}"><span class="label">${icon('water')}${escapeHTML(d.name || 'Ballon d\'eau chaude')}</span><div class="card-body">
      ${art}<span class="big-value">${t == null ? '—' : escapeHTML(format(t, unit))}</span><span class="dhw-status">${escapeHTML(status)}</span>
      <div class="device-rows">${row('Consigne', target != null ? format(target, unit) : '')}${row('Réserve chaude', full != null ? `${Math.round(full * 100)} %` : '')}${row('Mode', mode && available(mode) ? this.stateText(mode) : '')}${row('Gaz eau chaude aujourd\'hui', gas && available(gas) ? this.stateText(gas) : '')}${row('Volume', d.volume || '')}</div></div></article>`;
  }
