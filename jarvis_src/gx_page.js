  /* ---------- Jarvis : onglet Plus (more_page) — vues construites à partir de blocs configurables ---------- */
  moreCfg() { return this.config?.more_page || null; }
  gxState(id) { return this._hass?.states?.[id]; }
  gxItem(x) { return typeof x === 'string' ? {e: x} : x; }
  gxName(it) {
    const s = this.gxState(it.e);
    return it.n || s?.attributes?.friendly_name || it.e;
  }
  gxText(id, digits) {
    const s = this.gxState(id);
    if (!s) return 'absent';
    if (s.state === 'unavailable') return 'indisponible';
    if (s.state === 'unknown') return '—';
    if (digits != null && Number.isFinite(Number(s.state))) return `${this.cvNum(s.state, digits)}${s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : ''}`;
    try { if (this._hass.formatEntityState) return this._hass.formatEntityState(s); } catch {}
    return `${s.state}${s.attributes.unit_of_measurement ? ` ${s.attributes.unit_of_measurement}` : ''}`;
  }
  gxBtn(cmd, id, label, extra = '') {
    const key = `gx:${cmd}:${id}`, armed = this.gxArm === key;
    return `<button class="mini gx-b${armed ? ' arm' : ''}" data-act="gx" data-cmd="${cmd}" data-e="${escapeHTML(id)}" ${this.pending.has(key) ? 'disabled' : ''} ${extra}>${armed ? 'Confirmer' : label}</button>`;
  }
  // commande adaptée au domaine de l'entité
  gxControl(it) {
    const id = it.e, s = this.gxState(id);
    if (!s) return `<b class="gx-v">absent</b>`;
    const dom = id.split('.')[0], a = s.attributes, off = s.state === 'unavailable', value = `<b class="gx-v">${escapeHTML(this.gxText(id, it.d))}</b>`;
    if (off) return value;
    const confirm = it.confirm ? 'data-confirm="1"' : '';
    if (['switch', 'input_boolean', 'light', 'fan', 'automation', 'humidifier'].includes(dom)) {
      const on = s.state === 'on';
      let html = this.gxBtn('toggle', id, on ? 'Allumé' : 'Éteint', `aria-pressed="${on}" ${confirm}`);
      if (dom === 'humidifier') html = `${a.available_modes ? this.gxSelect(id, 'hmode', a.available_modes, a.mode) : ''}${this.gxBtn('hum-', id, '−')}<b class="gx-v">${this.cvNum(a.humidity)} %</b>${this.gxBtn('hum+', id, '+')}${html}`;
      return html;
    }
    if (dom === 'button' || dom === 'input_button') return this.gxBtn('press', id, 'Activer', confirm);
    if (dom === 'script' || dom === 'scene') return this.gxBtn('run', id, 'Lancer', confirm);
    if (dom === 'select' || dom === 'input_select') return this.gxSelect(id, 'select', a.options || [], s.state);
    if (dom === 'number' || dom === 'input_number') return `${this.gxBtn('num-', id, '−')}<b class="gx-v">${escapeHTML(this.gxText(id))}</b>${this.gxBtn('num+', id, '+')}`;
    if (dom === 'input_datetime' && !(a.has_date && a.has_time)) {
      const type = a.has_time ? 'time' : 'date', v = a.has_time ? String(s.state).slice(0, 5) : s.state;
      return `<input class="gx-in" type="${type}" data-cmd="datetime" data-e="${escapeHTML(id)}" value="${escapeHTML(v)}">`;
    }
    if (dom === 'cover') return `${value}${this.gxBtn('open', id, '▲', 'aria-label="Ouvrir"')}${this.gxBtn('stop', id, '■', 'aria-label="Arrêter"')}${this.gxBtn('close', id, '▼', 'aria-label="Fermer"')}`;
    if (dom === 'lock') return `${value}${this.gxBtn('lock', id, s.state === 'locked' ? 'Déverrouiller' : 'Verrouiller', s.state === 'locked' ? 'data-confirm="1"' : '')}`;
    if (dom === 'lawn_mower') return `${value}${this.gxBtn('mow', id, 'Tondre', 'data-confirm="1"')}${this.gxBtn('mowpause', id, 'Pause')}${this.gxBtn('dock', id, 'Base')}`;
    if (dom === 'media_player') return `${value}${this.gxBtn('playpause', id, '⏯')}`;
    if (dom === 'climate') {
      return `<b class="gx-v">${a.current_temperature != null ? `${this.cvNum(a.current_temperature, 1)}° → ` : ''}</b>${this.gxBtn('t-', id, '−')}<b class="gx-v">${a.temperature != null ? `${this.cvNum(a.temperature, 1)}°` : '—'}</b>${this.gxBtn('t+', id, '+')}${this.gxSelect(id, 'hvac', a.hvac_modes || [], s.state)}`;
    }
    return value;
  }
  gxSelect(id, cmd, options, current) {
    return `<select class="gx-in" data-cmd="${cmd}" data-e="${escapeHTML(id)}">${(options || []).map(o => `<option value="${escapeHTML(o)}"${o === current ? ' selected' : ''}>${escapeHTML(o)}</option>`).join('')}</select>`;
  }
  gxRow(x) {
    const it = this.gxItem(x);
    return `<li class="gx-row"><button class="gx-name" data-act="gx" data-cmd="info" data-e="${escapeHTML(it.e)}">${escapeHTML(this.gxName(it))}</button><span class="gx-ctl">${this.gxControl(it)}</span></li>`;
  }
  gxCard(b, inner, wide = b.wide) {
    return `<article class="tile cv-chart gx-card${wide ? ' gx-wide' : ''}">${b.title ? `<span class="label">${escapeHTML(b.title)}</span>` : ''}${inner}</article>`;
  }
  gxBlock(b, bi) {
    const items = (b.items || []).map(x => this.gxItem(x));
    switch (b.type || 'rows') {
      case 'rows': return this.gxCard(b, `<ul class="gx-list">${items.map(x => this.gxRow(x)).join('')}</ul>`);
      case 'actions': return this.gxCard(b, `<div class="cv-actions gx-actions">${items.map((a, i) => {
        const key = `gx:act:${bi}:${i}`, armed = this.gxArm === key;
        return `<button class="mini cv-act${armed ? ' arm' : ''}" data-act="gx" data-cmd="act" data-b="${bi}" data-i="${i}" ${this.pending.has(key) ? 'disabled' : ''}>${icon(a.icon || 'bolt')}${escapeHTML(armed ? 'Confirmer' : a.name)}</button>`;
      }).join('')}</div>${b.note ? `<small>${escapeHTML(b.note)}</small>` : ''}`);
      case 'gauges': return this.gxCard(b, `<div class="gx-gauges">${items.map(g => {
        const s = this.gxState(g.e), v = s ? Number(s.state) : NaN, min = Number(g.min) || 0, max = Number(g.max) || 100;
        const pct = Number.isFinite(v) ? Math.min(100, Math.max(0, (v - min) / (max - min) * 100)) : 0;
        const cls = !Number.isFinite(v) ? '' : (g.bad_below != null && v < g.bad_below) || (g.bad_above != null && v > g.bad_above) ? ' bad' : (g.warn_below != null && v < g.warn_below) || (g.warn_above != null && v > g.warn_above) ? ' warn' : '';
        const from = min < 0 ? Math.min(100, Math.max(0, -min / (max - min) * 100)) : 0;
        const left = min < 0 ? Math.min(from, pct) : 0, width = min < 0 ? Math.abs(pct - from) : pct;
        return `<button class="gx-gauge${cls}" data-act="gx" data-cmd="info" data-e="${escapeHTML(g.e)}"><span><em>${escapeHTML(this.gxName(g))}</em><b>${escapeHTML(this.gxText(g.e, g.d ?? 0))}</b></span><i><s style="left:${left}%;width:${width}%"></s></i></button>`;
      }).join('')}</div>`);
      case 'persons': return this.gxCard(b, `<div class="gx-persons">${items.map(p => {
        const s = this.gxState(p.e), pic = s?.attributes?.entity_picture;
        return `<button class="gx-person${s?.state === 'home' ? ' home' : ''}" data-act="gx" data-cmd="info" data-e="${escapeHTML(p.e)}">${pic ? `<img src="${escapeHTML(pic)}" alt="">` : `<span class="gx-initial">${escapeHTML(this.gxName(p).slice(0, 1))}</span>`}<b>${escapeHTML(this.gxName(p))}</b><small>${escapeHTML(!s ? 'absent' : s.state === 'home' ? 'À la maison' : s.state === 'not_home' ? 'En dehors' : s.state)}</small></button>`;
      }).join('')}</div>`, true);
      case 'climsum': {
        let cold = 0, good = 0, hot = 0;
        for (const it of items) {
          const a = this.gxState(it.e)?.attributes || {}, t = Number(a.current_temperature), c = Number(a.temperature);
          if (!Number.isFinite(t) || !Number.isFinite(c)) continue;
          if (Math.round(t) < c) cold++; else if (Math.round(t) > c) hot++; else good++;
        }
        return this.gxCard(b, `<div class="gx-sum"><span class="cold"><b>${cold}</b>froid</span><span class="ok"><b>${good}</b>ok</span><span class="hot"><b>${hot}</b>chaud</span></div>`);
      }
      case 'picture': {
        const s = b.entity ? this.gxState(b.entity) : null;
        const src = s ? s.attributes.entity_picture && `${s.attributes.entity_picture}&t=${Math.floor(Date.now() / 10000)}` : b.url;
        if (!src) return this.gxCard(b, '<small>Image indisponible.</small>');
        const img = `<img class="gx-pic" src="${escapeHTML(src)}" alt="${escapeHTML(b.title || '')}" loading="lazy">`;
        return this.gxCard(b, b.entity ? `<button class="gx-picbtn" data-act="gx" data-cmd="info" data-e="${escapeHTML(b.entity)}">${img}</button>` : img);
      }
      case 'bins': {
        const a = this.gxState(b.entity)?.attributes || {};
        const day = v => { const d = new Date(v); return Number.isNaN(d.getTime()) ? String(v) : new Intl.DateTimeFormat(loc(), {weekday: 'long', day: 'numeric', month: 'long'}).format(d); };
        const keys = [['ordures', 'Ordures ménagères'], ['organiques', 'Déchets organiques'], ['pmc', 'PMC'], ['papier', 'Papier']];
        const list = keys.map(([k, n]) => `<li class="gx-row"><span class="gx-name">${n}</span><span class="gx-ctl"><b class="gx-v">${a[k] ? escapeHTML(day(a[k])) : 'non planifiée'}</b></span></li>`).join('');
        return this.gxCard(b, `<ul class="gx-list">${list}</ul><small>${a.timestamp ? `Relevé du site : ${escapeHTML(String(a.timestamp).slice(0, 16))}` : 'Aucun relevé.'}</small>`);
      }
      case 'schedules': return items.map(z => this.gxSchedule(z)).join('');
      case 'media': return this.gxMedia(b, bi);
      case 'tts': {
        const players = b.players || [];
        return this.gxCard(b, `<div class="gx-tts">${`<select class="gx-in" data-cmd="ttsplayer" data-e="tts">${players.map(p => `<option value="${escapeHTML(p)}"${p === this.gxTtsPlayer ? ' selected' : ''}>${escapeHTML(this.gxName({e: p}))}</option>`).join('')}</select>`}<input class="gx-in gx-say" type="text" placeholder="Texte à annoncer" data-cmd="ttstext" data-e="tts" value="${escapeHTML(this.gxTtsText || '')}">${this.gxBtn('say', b.engine || 'tts.google_translate_fr_com', 'Dire')}</div>`);
      }
      case 'chart': return this.gxChart(b);
      case 'attrs': {
        const a = this.gxState(b.entity)?.attributes || {};
        return this.gxCard(b, `<ul class="gx-list">${(b.keys || []).map(([k, n, u]) => `<li class="gx-row"><span class="gx-name">${escapeHTML(n)}</span><span class="gx-ctl"><b class="gx-v">${a[k] == null || a[k] === '' ? '—' : escapeHTML(`${a[k]}${u ? ` ${u}` : ''}`)}</b></span></li>`).join('')}</ul>`);
      }
      default: return '';
    }
  }
  gxSchedule(z) {
    const c = this.gxState(z.climate), st = c?.attributes?.status, sp = st?.setpoints, mode = st?.setpoint_status?.setpoint_mode;
    const hm = v => String(v || '').slice(11, 16);
    const modes = {FollowSchedule: 'Planning', TemporaryOverride: 'Dérogation temporaire', PermanentOverride: 'Dérogation permanente'};
    const sched = this.gxState(z.sched)?.attributes?.schedule || {};
    const days = [['monday', 'Lun'], ['tuesday', 'Mar'], ['wednesday', 'Mer'], ['thursday', 'Jeu'], ['friday', 'Ven'], ['saturday', 'Sam'], ['sunday', 'Dim']];
    const today = days[(new Date().getDay() + 6) % 7][0], open = this.gxOpen?.[z.climate];
    const line = ([k, n]) => `<div class="gx-day${k === today ? ' today' : ''}"><em>${n}</em><span>${(sched[k] || []).map(p => `<i>${escapeHTML(p.time)} <b>${this.cvNum(p.temp, 1)}°</b></i>`).join('') || '—'}</span></div>`;
    const head = `<ul class="gx-list">${this.gxRow({e: z.climate, n: z.name})}</ul>`;
    const note = st ? `<small class="${mode === 'FollowSchedule' ? '' : 'gx-over'}">${escapeHTML(modes[mode] || mode || '—')}${sp?.next_sp_from ? ` · puis ${this.cvNum(sp.next_sp_temp, 1)}° à ${escapeHTML(hm(sp.next_sp_from))}` : ''}</small>` : '';
    return this.gxCard({title: z.name}, `${head}${note}<div class="gx-week">${(open ? days : days.filter(d => d[0] === today)).map(line).join('')}</div>
      <div class="cv-actions gx-actions">${this.gxBtn('boost', z.climate, 'Boost')}${this.gxBtn('reset', z.climate, 'Planning')}<button class="mini gx-b" data-act="gx" data-cmd="week" data-e="${escapeHTML(z.climate)}">${open ? 'Jour' : 'Semaine'}</button></div>`);
  }
  gxMedia(b, bi) {
    const players = b.players || [];
    return players.map(id => {
      const s = this.gxState(id);
      if (!s) return '';
      const a = s.attributes, off = ['off', 'unavailable', 'standby'].includes(s.state);
      const art = a.entity_picture ? `<img class="gx-art" src="${escapeHTML(a.entity_picture)}" alt="">` : '';
      const playing = [a.media_title, a.media_artist, a.app_name].filter(Boolean).slice(0, 2).join(' · ');
      const vol = a.volume_level != null ? `<div class="gx-ctl">${this.gxBtn('mute', id, a.is_volume_muted ? '🔇' : '🔈')}${this.gxBtn('vol-', id, '−')}<b class="gx-v">${Math.round(a.volume_level * 100)} %</b>${this.gxBtn('vol+', id, '+')}</div>` : '';
      const source = a.source_list?.length ? this.gxSelect(id, 'source', a.source_list, a.source) : '';
      const mode = a.sound_mode_list?.length ? this.gxSelect(id, 'soundmode', a.sound_mode_list, a.sound_mode) : '';
      const radios = (b.radios || []).map((r, i) => `<button class="mini gx-b" data-act="gx" data-cmd="radio" data-e="${escapeHTML(id)}" data-b="${bi}" data-i="${i}">${escapeHTML(r.name)}</button>`).join('');
      return this.gxCard({title: this.gxName({e: id, n: b.names?.[id]})}, `<div class="gx-now">${art}<div><b>${escapeHTML(playing || this.gxText(id))}</b><small>${escapeHTML(this.gxText(id))}</small></div></div>
        <div class="gx-ctl">${this.gxBtn('prev', id, '⏮')}${this.gxBtn('playpause', id, '⏯')}${this.gxBtn('next', id, '⏭')}${this.gxBtn('mstop', id, '■')}${this.gxBtn('power', id, off ? 'Allumer' : 'Éteindre')}</div>
        ${vol}${source || mode ? `<div class="gx-ctl">${source}${mode}</div>` : ''}${radios ? `<div class="gx-ctl">${radios}</div>` : ''}`);
    }).join('');
  }
  gxStats(b) {
    this.gxCache ||= new Map();
    const key = JSON.stringify(b), hit = this.gxCache.get(key);
    if (hit && (hit.busy || Date.now() - hit.at < 300000)) return hit.data;
    if (!this._hass?.callWS) return null;
    const entry = {busy: true, at: Date.now(), data: hit?.data || null};
    this.gxCache.set(key, entry);
    const start = new Date(); start.setHours(0, 0, 0, 0);
    if (b.days > 1) start.setDate(start.getDate() - (b.days - 1));
    if (b.hours) start.setTime(Date.now() - b.hours * 3600e3);
    const ids = [...new Set((b.series || []).flatMap(s => s.e))];
    this._hass.callWS({type: 'recorder/statistics_during_period', start_time: start.toISOString(), statistic_ids: ids, period: b.period || 'hour', types: ['change', 'mean']})
      .then(res => { entry.data = res || {}; }, () => { entry.data = entry.data || {}; })
      .finally(() => { entry.busy = false; entry.at = Date.now(); this.queue(); });
    return entry.data;
  }
  gxChart(b) {
    const data = this.gxStats(b);
    if (!data) return this.gxCard(b, '<small>Chargement…</small>', true);
    const field = b.mean ? 'mean' : 'change', buckets = new Map();
    (b.series || []).forEach((s, i) => {
      for (const id of s.e) for (const p of data[id] || []) {
        const t = typeof p.start === 'number' ? p.start : Date.parse(p.start);
        const row = buckets.get(t) || buckets.set(t, {t}).get(t);
        if (p[field] != null) row[`s${i}`] = (row[`s${i}`] || 0) + Number(p[field]);
      }
    });
    const rows = [...buckets.values()].sort((x, y) => x.t - y.t);
    if (!rows.length) return this.gxCard(b, '<small>Pas encore de données.</small>', true);
    const label = (r, long) => new Intl.DateTimeFormat(loc(), b.period === 'day' ? (long ? {weekday: 'long', day: 'numeric', month: 'long'} : {day: 'numeric', month: 'numeric'}) : {hour: '2-digit', minute: '2-digit'}).format(new Date(r.t));
    const unit = b.unit || '', digits = b.digits ?? 1;
    const totals = (b.series || []).map((s, i) => rows.reduce((t, r) => t + (r[`s${i}`] || 0), 0));
    if (b.mean) {
      const W = 600, H = 180, L = 34, B = 20, T0 = 8;
      const all = rows.flatMap(r => (b.series || []).map((s, i) => r[`s${i}`]).filter(v => v != null));
      const lo = Math.floor(Math.min(...all)), hi = Math.ceil(Math.max(...all)) || lo + 1;
      const X = i => L + (W - L - 6) * (rows.length < 2 ? 0 : i / (rows.length - 1)), Y = v => T0 + (H - T0 - B) * (1 - (v - lo) / (hi - lo || 1));
      const grid = [0, .5, 1].map(f => { const v = lo + (hi - lo) * f; return `<line class="cv-grid" x1="${L}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}"/><text x="${L - 4}" y="${Y(v) + 3}" text-anchor="end">${this.cvNum(v, 1)}</text>`; }).join('');
      const lines = (b.series || []).map((s, i) => `<polyline class="gx-line gx-s${i % 8}" points="${rows.map((r, n) => r[`s${i}`] == null ? '' : `${X(n).toFixed(1)},${Y(r[`s${i}`]).toFixed(1)}`).join(' ')}"/>`).join('');
      const every = Math.ceil(rows.length / 8);
      const axis = rows.map((r, i) => i % every ? '' : `<text x="${X(i)}" y="${H - 6}" text-anchor="middle">${escapeHTML(label(r))}</text>`).join('');
      const last = i => { for (let n = rows.length - 1; n >= 0; n--) if (rows[n][`s${i}`] != null) return rows[n][`s${i}`]; return null; };
      const legend = `<div class="cv-legend">${(b.series || []).map((s, i) => `<span><i class="gx-s${i % 8}"></i>${escapeHTML(s.name)} ${this.cvNum(last(i), 1)}</span>`).join('')}</div>`;
      return this.gxCard(b, `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHTML(b.title || '')}">${grid}${lines}${axis}</svg>${legend}`, b.wide ?? false);
    }
    let extra = '';
    if (b.selfuse) {
      // séries attendues : soutirage, injection, production
      const [imp, exp, prod] = totals;
      extra = ` · Maison ${this.cvNum(Math.max(0, prod + imp - exp), digits)} ${unit}${prod > 0.05 ? ` · autoconsommation ${this.cvNum(Math.max(0, Math.min(100, (prod - exp) / prod * 100)))} %` : ''}`;
    }
    const sum = `<small>${(b.series || []).map((s, i) => `${s.name} ${this.cvNum(totals[i], digits)} ${unit}`).join(' · ')}${extra}</small>`;
    if (b.totals) {
      const list = (b.series || []).map((s, i) => ({n: s.name, v: totals[i]})).filter(x => x.v > 0.005).sort((x, y) => y.v - x.v);
      const max = list[0]?.v || 1;
      return this.gxCard(b, `<div class="gx-gauges">${list.map(x => `<div class="gx-gauge"><span><em>${escapeHTML(x.n)}</em><b>${this.cvNum(x.v, 2)} ${unit}</b></span><i><s style="width:${x.v / max * 100}%"></s></i></div>`).join('') || '<small>Aucune consommation.</small>'}</div>`);
    }
    const series = (b.series || []).map((s, i) => [`s${i}`, `cv-${'abdc'[i % 4]}`, s.name]);
    const card = this.cvBars(b.title || '', rows, series, unit, digits, '', label).replace('tile cv-chart', `tile cv-chart${b.wide ? ' gx-wide' : ''}`);
    return card.replace('</article>', `${sum}</article>`);
  }
  async gxClick(button) {
    const {cmd, e: id, b, i} = button.dataset;
    if (cmd === 'info') { this.dispatchEvent(new CustomEvent('hass-more-info', {detail: {entityId: id}, bubbles: true, composed: true})); return; }
    if (cmd === 'view') { this.moreView = id; return this.queue(); }
    if (cmd === 'week') { this.gxOpen ||= {}; this.gxOpen[id] = !this.gxOpen[id]; return this.queue(); }
    const view = this.gxView(), block = b != null ? view?.blocks?.[Number(b)] : null;
    const act = cmd === 'act' ? this.gxItem(block.items[Number(i)]) : null;
    const key = cmd === 'act' ? `gx:act:${b}:${i}` : `gx:${cmd}:${id}`;
    if ((act?.confirm || button.dataset.confirm) && this.gxArm !== key) {
      this.gxArm = key;
      clearTimeout(this.gxArmTimer);
      this.gxArmTimer = setTimeout(() => { this.gxArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.gxArm = null;
    const run = (domain, service, data) => this.call(key, domain, service, data, 'Home Assistant a refusé la commande.');
    if (act) {
      const [domain, service] = act.service.split('.');
      if (await run(domain, service, act.data || {})) this.toast(`Commande envoyée : ${act.name}`);
      return;
    }
    const s = this.gxState(id), a = s?.attributes || {}, dom = id.split('.')[0], target = {entity_id: id};
    const step = (cur, delta, min, max) => Math.round(Math.min(max, Math.max(min, Number(cur) + delta)) * 100) / 100;
    // climate : allumé = tout état sauf off (heat, heat_cool, cool…), sinon « on »
    if (cmd === 'toggle') return run(dom, (dom === 'climate' ? !['off', 'unavailable', 'unknown'].includes(s.state) : s.state === 'on') ? 'turn_off' : 'turn_on', target);
    if (cmd === 'mmute') return run('media_player', 'volume_mute', {...target, is_volume_muted: !a.is_volume_muted});
    if (cmd === 'rpower') return run('remote', ['off', 'unavailable', 'unknown'].includes(s.state) ? 'turn_on' : 'turn_off', target);
    if (cmd === 'pwron') return run(dom, 'turn_on', target);
    if (cmd === 'pwroff') return run(dom, 'turn_off', target);
    if (cmd === 'swingtoggle') { const l = a.swing_modes || ['off', 'on'], n = l[(l.indexOf(a.swing_mode) + 1) % l.length]; return run('climate', 'set_swing_mode', {...target, swing_mode: n}); }
    if (cmd === 'press') return run(dom, 'press', target);
    if (cmd === 'run') return run(dom, 'turn_on', target);
    if (cmd === 'open') return run('cover', 'open_cover', target);
    if (cmd === 'close') return run('cover', 'close_cover', target);
    if (cmd === 'stop') return run('cover', 'stop_cover', target);
    if (cmd === 'lock') return run('lock', s.state === 'locked' ? 'unlock' : 'lock', target);
    if (cmd === 'mow') return run('lawn_mower', 'start_mowing', target);
    if (cmd === 'mowpause') return run('lawn_mower', 'pause', target);
    if (cmd === 'dock') return run('lawn_mower', 'dock', target);
    if (cmd === 'num-' || cmd === 'num+') return run(dom, 'set_value', {...target, value: step(s.state, (cmd === 'num+' ? 1 : -1) * (Number(a.step) || 1), a.min ?? -1e9, a.max ?? 1e9)});
    if (cmd === 't-' || cmd === 't+') return run('climate', 'set_temperature', {...target, temperature: step(a.temperature, (cmd === 't+' ? 1 : -1) * (Number(a.target_temp_step) || 0.5), a.min_temp ?? 5, a.max_temp ?? 30)});
    if (cmd === 'hvacset') return run('climate', 'set_hvac_mode', {...target, hvac_mode: button.dataset.v});
    if (cmd === 'hum-' || cmd === 'hum+') return run('humidifier', 'set_humidity', {...target, humidity: step(a.humidity, cmd === 'hum+' ? 5 : -5, a.min_humidity ?? 0, a.max_humidity ?? 100)});
    if (cmd === 'playpause') return run('media_player', 'media_play_pause', target);
    if (cmd === 'prev') return run('media_player', 'media_previous_track', target);
    if (cmd === 'next') return run('media_player', 'media_next_track', target);
    if (cmd === 'mstop') return run('media_player', 'media_stop', target);
    if (cmd === 'power') return run('media_player', ['off', 'standby'].includes(s.state) ? 'turn_on' : 'turn_off', target);
    if (cmd === 'mute') return run('media_player', 'volume_mute', {...target, is_volume_muted: !a.is_volume_muted});
    if (cmd === 'vol-' || cmd === 'vol+') return run('media_player', 'volume_set', {...target, volume_level: step(a.volume_level, cmd === 'vol+' ? 0.05 : -0.05, 0, 1)});
    if (cmd === 'radio') { const r = block.radios[Number(i)]; return run('media_player', 'play_media', {...target, media_content_id: r.id, media_content_type: 'music'}); }
    if (cmd === 'boost') return run('script', 'evohome_apply_boost', target);
    if (cmd === 'reset') return run('script', 'evohome_reset_zone', target);
    if (cmd === 'say') {
      const tts = (view.blocks || []).find(x => x.type === 'tts');
      const player = this.gxTtsPlayer || tts?.players?.[0], message = (this.gxTtsText || '').trim();
      if (!message || !player) return this.toast('Écris d\'abord le texte à annoncer.');
      return run('tts', 'speak', {entity_id: id, media_player_entity_id: player, message});
    }
  }
  gxChange(el) {
    const {cmd, e: id} = el.dataset, v = el.value, key = `gx:${cmd}:${id}`;
    if (cmd === 'ttsplayer') { this.gxTtsPlayer = v; return; }
    if (cmd === 'ttstext') { this.gxTtsText = v; return; }
    const run = (domain, service, data) => this.call(key, domain, service, {entity_id: id, ...data}, 'Home Assistant a refusé la commande.');
    el.blur();
    if (cmd === 'select') return run(id.split('.')[0], 'select_option', {option: v});
    if (cmd === 'hvac') return run('climate', 'set_hvac_mode', {hvac_mode: v});
    if (cmd === 'fan') return run('climate', 'set_fan_mode', {fan_mode: v});
    if (cmd === 'swing') return run('climate', 'set_swing_mode', {swing_mode: v});
    if (cmd === 'preset') return run('climate', 'set_preset_mode', {preset_mode: v});
    if (cmd === 'hmode') return run('humidifier', 'set_mode', {mode: v});
    if (cmd === 'source') return run('media_player', 'select_source', {source: v});
    if (cmd === 'soundmode') return run('media_player', 'select_sound_mode', {sound_mode: v});
    if (cmd === 'datetime') return run('input_datetime', 'set_datetime', el.type === 'time' ? {time: v} : {date: v});
  }
  gxView() {
    const views = this.moreCfg()?.views || [];
    return views.find(v => v.id === this.moreView) || views[0];
  }
  renderMore() {
    const body = this.root.querySelector('#more-body'), intro = this.root.querySelector('#more-intro');
    if (!body) return;
    const views = this.moreCfg()?.views || [], view = this.gxView();
    if (!view) { body.innerHTML = ''; return; }
    // ne pas reconstruire la page pendant une saisie (liste ouverte, champ texte)
    const focus = this.shadowRoot.activeElement;
    if (focus?.matches?.('select, input') && body.contains(focus) && body.dataset.view === view.id) return;
    const tabs = `<div class="cv-actions gx-tabs">${views.map(v => `<button class="mini cv-act${v.id === view.id ? ' on' : ''}" data-act="gx" data-cmd="view" data-e="${escapeHTML(v.id)}" aria-pressed="${v.id === view.id}">${escapeHTML(v.name)}</button>`).join('')}</div>`;
    const html = tabs + `<div class="gx-grid">${(view.blocks || []).map((b, i) => this.gxBlock(b, i)).join('')}</div>`;
    intro.textContent = view.intro || view.name;
    if (html !== this.gxHtml || body.dataset.view !== view.id) { this.gxHtml = html; body.innerHTML = html; body.dataset.view = view.id; }
  }
