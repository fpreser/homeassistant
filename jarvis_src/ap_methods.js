  /* ---------- Jarvis : tuile électroménager (rooms[].devices type: appliance) ----------
     kind : hob | dishwasher | steam_oven | microwave | toaster | kettle | towel | heater | coffee | washer | dryer | iron
     État natif (Miele, Bosch) : status ; ou prise de courant : power + threshold (W) + hold (secondes de maintien).
     program, phase : textes ; remaining : minutes OU horodatage ; elapsed : minutes écoulées ; progress : % ; watts : puissance affichée ;
     modes : [{above: W, label, run (déf. true), blow}] paliers de puissance → régime affiché (le plus haut franchi) ;
     plates : 4 capteurs de plaques ; rows : [{entity, name, fmt: last|rpm|gc, digits}] infos en plus. */
  apTile(d) {
    const kind = d.kind || 'toaster', st = id => this.gxState(id), ok = s => s && s.state !== 'unavailable' && s.state !== 'unknown';
    const num = id => { const s = st(id); return ok(s) && Number.isFinite(Number(s.state)) ? Number(s.state) : null; };
    let on = false, run = false, blow = false, label = '—';
    this.apHold ||= {};
    if (d.status) {
      const s = st(d.status), key = ok(s) ? apSeg(s.state).toLowerCase() : 'unavailable';
      label = apStatus[key] || apHuman(s?.state) || '—';
      on = !['off', 'inactive', 'unavailable', 'unknown'].includes(key);
      const ps = d.power_state ? st(d.power_state) : null;
      if (ps && /off$/i.test(String(ps.state))) { on = false; label = 'Éteint'; }
      run = on && ['in_use', 'run', 'heat_cool', 'heat'].includes(key);
    } else {
      const w = num(d.power), thr = Number(d.threshold) || 5, hold = (Number(d.hold) || 0) * 1000, k = `${kind}:${d.power}`;
      this.apMode ||= {};
      if (w == null) label = 'Indisponible';
      else {
        if (w > thr) { this.apHold[k] = Date.now(); this.apMode[k] = apModeOf(d.modes, w); }
        on = w > thr || Date.now() - (this.apHold[k] || 0) < hold;
        const m = w > thr ? this.apMode[k] : on ? this.apMode[k] : apModeOf(d.modes, w);
        run = on && (m ? m.run !== false : true); blow = on && Boolean(m?.blow);
        label = m?.label || (on ? 'En marche' : 'Éteint');
      }
    }
    const plates = (d.plates || []).map(p => { const m = /(\d+)$/.exec(String(st(p)?.state || '')); return m ? Number(m[1]) : 0; });
    if (kind === 'hob') { const n = plates.filter(x => x > 0).length; if (d.status && on === false && n) on = true; if (n) { label = `${n} plaque${n > 1 ? 's' : ''} allumée${n > 1 ? 's' : ''}`; run = true; } }
    const hm = m => m < 60 ? `${Math.max(1, Math.round(m))} min` : `${Math.floor(m / 60)} h ${String(Math.round(m % 60)).padStart(2, '0')}`;
    const rs = d.remaining ? st(d.remaining) : null;
    let remain = null;
    if (ok(rs)) { const t = Date.parse(rs.state); remain = Number.isFinite(t) && !/^\d+(\.\d+)?$/.test(rs.state) ? Math.max(0, (t - Date.now()) / 6e4) : Number(rs.state); if (!Number.isFinite(remain)) remain = null; }
    const elapsed = d.elapsed ? num(d.elapsed) : null;
    let progress = d.progress ? num(d.progress) : null;
    if (progress == null && elapsed != null && remain != null && elapsed + remain > 0) progress = Math.round(elapsed / (elapsed + remain) * 100);
    const txt = id => { const s = id && st(id); return ok(s) ? s.state : ''; };
    const prog = d.program ? apHuman(txt(d.program)) : '', ph = d.phase ? (apPhase[apSeg(txt(d.phase)).toLowerCase()] ?? apHuman(txt(d.phase))) : '';
    const watts = num(d.watts || d.power);
    const wm = d.status && d.modes && watts != null && watts > (Number(d.threshold) || 5) ? apModeOf(d.modes, watts)?.label : '';
    const sub = [wm || '', on && run ? prog : '', on && run ? ph : '', on && run && remain != null ? `reste ${hm(remain)}` : '', watts != null && watts > 1 ? `${number.format(Math.round(watts))} W` : ''].filter(Boolean).join(' · ');
    const fmt = (it, s) => {
      const v = String(s.state);
      if (it.fmt === 'rpm') { const m = /RPM(\d+)/i.exec(v); return m ? `${m[1]} tr/min` : apHuman(v); }
      if (it.fmt === 'gc') { const m = /GC(\d+)/i.exec(v); return m ? `${m[1]} °C` : apHuman(v); }
      if (it.fmt === 'last') return apHuman(v);
      if (it.fmt === 'onoff') return v === 'on' ? 'Allumée' : v === 'off' ? 'Coupée' : apHuman(v);
      return this.gxText(it.entity, it.digits);
    };
    const rows = listOf(d.rows).map(it => { const s = st(it.entity); if (!ok(s)) return null; if (it.attr) { const v = s.attributes?.[it.attr]; return v == null ? null : [it.name || it.attr, `${typeof v === 'number' ? number.format(v) : apHuman(v)}${it.unit || ''}`]; } return [it.name || s.attributes.friendly_name || it.entity, fmt(it, s)]; }).filter(Boolean);
    if (kind === 'hob') plates.forEach((p, i) => { if (p > 0) rows.unshift([`Plaque ${i + 1}`, `niveau ${p}`]); });
    // commandes d'un climate (radiateur d'appoint…) : marche/arrêt, consigne −/+, oscillation
    let ctl = '';
    if (d.control) {
      const cid = d.control, cs = st(d.control), ca = cs?.attributes || {}, e = escapeHTML(cid);
      const known = ok(cs), con = known && cs.state !== 'off', reachable = cs && cs.state !== 'unavailable';
      const busy = k => this.pending.has(`gx:${k}:${cid}`) ? 'disabled' : '';
      // état « unknown » (l'appareil renvoie un mode que HA ne comprend pas) : deux boutons explicites au lieu d'un bouton qui devine
      const power = known
        ? `<button class="mini" data-act="gx" data-cmd="toggle" data-e="${e}" aria-pressed="${con}" ${busy('toggle')}>${icon('power')}${con ? 'Allumé' : 'Éteint'}</button>`
        : `<button class="mini" data-act="gx" data-cmd="pwron" data-e="${e}" ${busy('pwron')}>${icon('power')}Allumer</button><button class="mini" data-act="gx" data-cmd="pwroff" data-e="${e}" ${busy('pwroff')}>${icon('power')}Éteindre</button>`;
      ctl = reachable ? `<div class="ac-ctl ap-ctl">${power}
        <span class="ac-temp">${this.gxBtn('t-', cid, '−')}<b class="gx-v">${ca.temperature != null ? format(ca.temperature, '°') : '—'}</b>${this.gxBtn('t+', cid, '+')}</span>
        ${(ca.swing_modes || []).length > 1 ? `<button class="mini" data-act="gx" data-cmd="swingtoggle" data-e="${e}" aria-pressed="${ca.swing_mode !== 'off'}" ${busy('swingtoggle')}>${icon('fan')}Oscillation ${ca.swing_mode === 'off' ? 'off' : 'on'}</button>` : ''}</div>${known ? '' : '<small class="ap-warn">État renvoyé par l\'appareil non reconnu par Home Assistant : utilisez Allumer / Éteindre.</small>'}` : '';
      if (d.status === d.control && cs && cs.state === 'unknown') { label = 'État inconnu'; on = false; run = false; }
    }
    const bar = progress != null && run ? `<div class="tank-bar ap-bar" role="img" aria-label="Avancement ${Math.round(progress)} %"><span class="tank-fill" style="width:${Math.min(100, Math.max(0, progress))}%"></span></div><div class="net-legend"><span>avancement ${Math.round(progress)} %</span><span>${remain != null ? `reste ${hm(remain)}` : ''}</span></div>` : '';
    return `<article class="tile ap-tile${on ? ' on' : ''}${run ? ' active' : ''}"><span class="label">${icon('device')}${escapeHTML(d.name || apKinds[kind] || 'Appareil')}<em class="ap-pill${on ? ' on' : ''}">${on ? 'ON' : 'OFF'}</em></span>
      ${apArt(kind, on, run, plates, blow)}<span class="big-value">${escapeHTML(label)}</span>${sub ? `<span class="car-status">${escapeHTML(sub)}</span>` : ''}${bar}${ctl}
      ${rows.length ? `<div class="device-rows">${rows.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
  }

