  /* ---------- Jarvis : tuile climatisation (rooms[].devices type: ac, onglet « Clim ») ----------
     entity : climate Panasonic ; rows : [{entity,name}] infos en plus ;
     tab_name : titre dans l'onglet Clim (la pièce) ; timer : input_datetime (durée d'une sieste) ; nap / nap_end : scripts début / fin de sieste. */
  acTile(d) {
    const id = d.entity, s = this.gxState(id), a = s?.attributes || {};
    const name = escapeHTML(d.name || 'Climatisation');
    if (!s || s.state === 'unavailable') return `<article class="tile ac-tile"><span class="label">${icon('thermo')}${name}</span>${acArt('off', null, 'Auto', false)}<span class="big-value">${s ? 'Indisponible' : 'Absente'}</span></article>`;
    const on = s.state !== 'off', mode = s.state, pend = this.targets.get(id)?.value;
    const target = pend ?? a.temperature, cur = a.current_temperature;
    const act = a.hvac_action, working = on && !['off', 'idle'].includes(act);
    const status = !on ? 'Éteinte' : `${acFr.modes[mode] || mode}${act && act !== 'off' ? ` · ${{cooling: 'refroidit', heating: 'chauffe', drying: 'déshumidifie', fan: 'ventile', idle: 'en attente'}[act] || act}` : ''}`;
    const e = escapeHTML(id), pending = k => this.pending.has(`gx:${k}:${id}`) ? 'disabled' : '';
    const sel = (cmd, label, list, cur2, map) => !list?.length ? '' : `<label class="ac-sel"><span>${label}</span><select class="gx-in" data-cmd="${cmd}" data-e="${e}">${list.map(o => `<option value="${escapeHTML(o)}"${o === cur2 ? ' selected' : ''}>${escapeHTML(map[o] || o)}</option>`).join('')}</select></label>`;
    const modeBtns = (a.hvac_modes || []).filter(m => m !== 'off').map(m =>
      `<button class="mini ac-mode${mode === m ? ' sel' : ''}" data-act="gx" data-cmd="hvacset" data-e="${e}" data-v="${escapeHTML(m)}" aria-pressed="${mode === m}" ${pending('hvacset')}>${escapeHTML(acFr.modes[m] || m)}</button>`).join('');
    const rows = listOf(d.rows).map(it => {
      const r = this.gxState(it.entity);
      return r && r.state !== 'unavailable' && r.state !== 'unknown' ? [it.name || r.attributes.friendly_name || it.entity, this.gxText(it.entity, it.digits)] : null;
    }).filter(Boolean);
    const nap = d.nap ? `<div class="ac-nap"><span>Sieste</span>${d.timer ? `<input class="gx-in" type="time" data-cmd="datetime" data-e="${escapeHTML(d.timer)}" value="${escapeHTML(String(this.gxState(d.timer)?.state || '02:00:00').slice(0, 5))}" aria-label="Durée de la sieste">` : ''}${this.gxBtn('run', d.nap, 'Démarrer')}${d.nap_end ? this.gxBtn('run', d.nap_end, 'Fin') : ''}</div>` : '';
    return `<article class="tile ac-tile${working ? ' active' : ''}"><span class="label">${icon('thermo')}${name}</span>
      ${acArt(mode, target, a.swing_mode, on)}
      <span class="big-value">${cur != null ? format(cur, '°') : '—'}</span><span class="car-status">${escapeHTML(status)}${on && target != null ? ` · cible ${format(target, '°')}` : ''}</span>
      <div class="ac-ctl">
        <button class="mini" data-act="gx" data-cmd="toggle" data-e="${e}" aria-pressed="${on}" ${pending('toggle')}>${icon('power')}${on ? 'Allumée' : 'Éteinte'}</button>
        <span class="ac-temp">${this.gxBtn('t-', id, '−')}<b class="gx-v">${target != null ? format(target, '°') : '—'}</b>${this.gxBtn('t+', id, '+')}</span>
      </div>
      <div class="ac-modes">${modeBtns}</div>
      <div class="ac-sels">${sel('fan', 'Ventilation', a.fan_modes, a.fan_mode, acFr.fan)}${sel('swing', 'Direction', a.swing_modes, a.swing_mode, acFr.swing)}${sel('preset', 'Mode', a.preset_modes, a.preset_mode, acFr.preset)}</div>
      ${nap}
      ${d.note ? `<small>${escapeHTML(d.note)}</small>` : ''}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }

  /* ---------- Jarvis : onglet Clim (ac_page.units = liste de devices type ac) ---------- */
  acCfg() { return this.config?.ac_page || null; }
  renderAc() {
    const body = this.root.querySelector('#ac-body'), intro = this.root.querySelector('#ac-intro'), cfg = this.acCfg();
    if (!body || !cfg) return;
    const units = listOf(cfg.units);
    const on = units.filter(u => { const s = this.gxState(u.entity); return s && s.state !== 'off' && s.state !== 'unavailable'; }).length;
    intro.textContent = `${units.length} climatisation${units.length > 1 ? 's' : ''} Panasonic · ${on ? `${on} en marche` : 'toutes éteintes'}`;
    this.setHTML('#ac-body', `<div class="cards ac-grid">${units.map(u => this.acTile({...u, name: u.tab_name || u.name})).join('')}</div>`);
  }

