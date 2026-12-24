  /* ---------- Jarvis : onglet Réseau (network_page) — sensor.reseau_netgear (pyscript/netgear_reseau.py) ---------- */
  netCfg() { return this.config?.network_page || null; }
  netName(d) {
    const names = this.netCfg()?.names || {};
    if (names[d.m] || names[d.n]) return names[d.m] || names[d.n];
    const hit = Object.keys(names).find(k => k.endsWith('*') && String(d.n).startsWith(k.slice(0, -1)));
    return hit ? names[hit] : d.n;
  }
  netGlyph(name) {
    const n = fold(name);
    const rules = [
      [/iphone|ipad|pixel|galaxy|android|watch|telephone|^s2\d/, 'phone'],
      [/tv|bravia|shield|ampli|amazon|fire/, 'tv'],
      [/google|nest|echo|speaker/, 'speaker'],
      [/miele|bosch|lave|frigo|four|humidif/, 'appliance'],
      [/laptop|desktop|^pc| pc|dell|portable/, 'computer'],
      [/diskstation|nas|home assistant|fibaro|ups|serveur/, 'server'],
      [/imprimante|printer/, 'printer'],
      [/camera|sonnette/, 'bell'],
      [/chaudiere|thermostat|clim|radiateur/, 'fire'],
      [/onduleur|compteur|sma/, 'bolt'],
      [/alarme/, 'shield'],
      [/repeteur|extender|box/, 'wifi'],
    ];
    return (rules.find(([re]) => re.test(n)) || [null, 'chip'])[1];
  }
  netLink(d) {
    const l = String(d.l || '').toLowerCase();
    if (l.startsWith('wired')) return {key: 'wired', label: 'Câble'};
    if (l.startsWith('2.4')) return {key: 'g2', label: l.includes('iot') ? '2,4 GHz IoT' : '2,4 GHz'};
    if (l.startsWith('5')) return {key: 'g5', label: '5 GHz'};
    if (l.startsWith('6')) return {key: 'g6', label: '6 GHz'};
    return {key: 'other', label: d.l || '—'};
  }
  netSignal(d) {
    if (this.netLink(d).key === 'wired' || d.s == null) return '';
    const bars = d.s >= 70 ? 4 : d.s >= 50 ? 3 : d.s >= 35 ? 2 : 1;
    return `<span class="net-sig${bars <= 1 ? ' weak' : ''}" role="img" aria-label="Signal ${d.s} %" title="Signal ${d.s} %">${[1, 2, 3, 4].map(i => `<i${i <= bars ? ' class="on"' : ''}></i>`).join('')}</span>`;
  }
  netDevice(d) {
    const link = this.netLink(d), name = this.netName(d);
    const sub = [d.p, d.ip, link.key !== 'wired' && d.r ? `${d.r} Mb/s` : null].filter(Boolean).join(' · ');
    return `<li class="net-dev${d.x ? ' blocked' : ''}">${icon(this.netGlyph(name))}<span class="net-name"><b>${escapeHTML(name)}</b><small>${escapeHTML(sub)}</small>${d.m ? `<small class="net-mac">${escapeHTML(String(d.m).toUpperCase())}</small>` : ''}</span>
      <span class="net-side"><em class="net-band ${link.key}">${escapeHTML(d.x ? 'Bloqué' : link.label)}</em>${this.netSignal(d)}</span></li>`;
  }
  // liaison d'un satellite vers le routeur : câble, Wi-Fi ou inconnue
  netBackhaul(row, key) {
    const s = (row?.attrs?.satellites || []).find(x => x.k === key), t = String(s?.bh || '').toLowerCase();
    if (!t) return {kind: 'unknown', label: 'Liaison inconnue'};
    if (t.startsWith('wired') || t.startsWith('ethernet')) return {kind: 'wired', label: 'Câble'};
    return {kind: 'wifi', label: /^[256]/.test(t) ? `Wi-Fi ${s.bh}` : 'Wi-Fi'};
  }
  netButton(key, label, glyph, extra = '') {
    const armed = this.netArm === key, busy = this.pending.has(`net:${key}`);
    return `<button class="mini cv-act${armed ? ' arm' : ''}" data-act="net-act" data-key="${escapeHTML(key)}" ${busy ? 'disabled' : ''} ${extra}>${icon(glyph)}${escapeHTML(armed ? 'Confirmer' : label)}</button>`;
  }
  async netRestart(key) {
    const cfg = this.netCfg() || {};
    const target = key === 'all' ? cfg.restart_all : (cfg.nodes || []).find(n => n.key === key)?.restart;
    if (!target) return;
    if (this.netArm !== key) {
      this.netArm = key;
      clearTimeout(this.netArmTimer);
      this.netArmTimer = setTimeout(() => { this.netArm = null; this.queue(); }, 6000);
      return this.queue();
    }
    this.netArm = null;
    clearTimeout(this.netArmTimer);
    const [domain, service] = String(cfg.restart_service || 'script.restart_wifi').split('.');
    // le script dure plusieurs minutes : on ne l'attend pas
    this.call(`net:${key}`, domain, service, {satellite: target}, 'Home Assistant a refusé la commande.');
    this.toast('Redémarrage lancé : la coupure dure 1 à 3 minutes.');
    this.queue();
  }
  renderNetwork() {
    const cfg = this.netCfg() || {}, body = this.root.querySelector('#network-body'), intro = this.root.querySelector('#network-intro');
    if (!body) return;
    const row = this.row(cfg.stats), all = row?.attrs?.devices || [];
    if (!all.length) { intro.textContent = 'Liste des appareils pas encore disponible.'; body.innerHTML = ''; return; }
    const nodes = cfg.nodes || [], on = all.filter(d => d.a), off = all.filter(d => !d.a);
    const filter = this.netFilter || 'all', node = this.netNode || null;
    const match = d => filter === 'all' || this.netLink(d).key === filter;
    const count = k => on.filter(d => this.netLink(d).key === k).length;
    const online = n => { const x = n.entity ? this.row(n.entity) : row; return Boolean(x) && available(x) && x.state !== 'off'; };
    intro.textContent = `${on.length} appareils connectés · ${count('wired')} par câble · ${on.length - count('wired')} en Wi-Fi`;

    const nodeCard = n => {
      const mine = on.filter(d => d.b === n.key), up = online(n), wired = mine.filter(d => this.netLink(d).key === 'wired').length;
      const weak = mine.filter(d => d.s != null && d.s < 35 && this.netLink(d).key !== 'wired').length;
      return `<div class="net-node${n.router ? ' router' : ''}${node === n.key ? ' sel' : ''}">
        <button class="net-pick" data-act="net-node" data-key="${escapeHTML(n.key)}" aria-pressed="${node === n.key}" title="Afficher seulement ${escapeHTML(n.name)}">${orbiArt(up, n.router)}</button>
        <b class="net-title">${escapeHTML(n.name)}</b>
        <span class="net-state${up ? '' : ' down'}">${up ? 'En ligne' : 'Hors ligne'}${n.room ? ` · ${escapeHTML(n.room)}` : ''}</span>
        ${n.router || !up ? '' : `<span class="net-bh ${this.netBackhaul(row, n.key).kind}">${escapeHTML(this.netBackhaul(row, n.key).label)}</span>`}
        <span class="big-value">${mine.length}</span>
        <small>${wired ? `${wired} câble · ` : ''}${mine.length - wired} Wi-Fi${weak ? ` · ${weak} signal faible` : ''}</small>
        ${n.restart ? this.netButton(n.key, 'Redémarrer', 'power') : ''}
      </div>`;
    };
    // satellites de part et d'autre du routeur
    const router = nodes.find(n => n.router), sats = nodes.filter(n => !n.router);
    const order = router ? [sats[0], router, ...sats.slice(1)].filter(Boolean) : nodes;
    // trait plein = satellite câblé, pointillé = Wi-Fi
    const link = (a, b) => {
      const sat = a.router ? b : a, up = online(a) && online(b), bh = this.netBackhaul(row, sat.key);
      const text = up ? bh.label : 'Coupée';
      return `<span class="net-link ${up ? `on ${bh.kind}` : 'off'}" role="img" aria-label="Liaison ${escapeHTML(sat.name)} : ${escapeHTML(text)}"><small aria-hidden="true">${escapeHTML(text)}</small></span>`;
    };
    const topo = `<article class="tile cv-chart net-topo"><span class="label">${icon('wifi')}Réseau Orbi</span>
      <div class="net-map">${order.map((n, i) => `${i ? link(order[i - 1], n) : ''}${nodeCard(n)}`).join('')}</div></article>`;

    const phone = cfg.phone ? this.row(cfg.phone) : null, fw = cfg.firmware ? this.row(cfg.firmware) : null;
    const info = [
      phone && available(phone) ? `<span class="net-chip">${icon('phone')}${escapeHTML(cfg.phone_name || 'iPhone')} : ${escapeHTML(phone.state)}</span>` : '',
      fw ? `<span class="net-chip">${icon('chip')}Micrologiciel ${escapeHTML(fw.attrs.installed_version || '—')}${fw.state === 'on' ? ' · mise à jour disponible' : ''}</span>` : '',
      ...(cfg.chips || []).map(c => { const x = this.row(c.entity); return x && available(x) ? `<span class="net-chip">${icon(c.icon || 'phone')}${escapeHTML(c.name)} : ${escapeHTML(this.gxText(c.entity))}</span>` : ''; }),
    ].join('');
    const actions = `<div class="cv-actions">${cfg.restart_all ? this.netButton('all', 'Redémarrer tout le réseau', 'power') : ''}${info}</div>`;

    const chip = (key, label, n) => `<button class="mini cv-act${filter === key ? ' on' : ''}" data-act="net-filter" data-key="${key}" aria-pressed="${filter === key}">${escapeHTML(label)} <b>${n}</b></button>`;
    const filters = `<div class="cv-actions">${chip('all', 'Tous', on.length)}${chip('wired', 'Câble', count('wired'))}${chip('g2', '2,4 GHz', count('g2'))}${chip('g5', '5 GHz', count('g5'))}${chip('g6', '6 GHz', count('g6'))}</div>`;

    const shown = nodes.filter(n => !node || n.key === node);
    const lists = shown.map(n => {
      const mine = on.filter(d => d.b === n.key && match(d)).sort((a, b) => this.netName(a).localeCompare(this.netName(b), 'fr'));
      return `<article class="tile cv-chart net-list"><span class="label">${escapeHTML(n.name)} · ${mine.length}</span>
        ${mine.length ? `<ul>${mine.map(d => this.netDevice(d)).join('')}</ul>` : '<small>Aucun appareil pour ce filtre.</small>'}</article>`;
    }).join('');
    const lost = on.filter(d => !nodes.some(n => n.key === d.b) && match(d));
    const others = lost.length && !node ? `<article class="tile cv-chart net-list"><span class="label">Borne non identifiée · ${lost.length}</span><ul>${lost.map(d => this.netDevice(d)).join('')}</ul></article>` : '';

    const gone = off.slice().sort((a, b) => this.netName(a).localeCompare(this.netName(b), 'fr'));
    const old = Number(row.attrs.absents_anciens) || 0;
    const away = gone.length ? `<article class="tile cv-chart net-list net-away"><span class="label">Absents depuis moins de 7 jours · ${gone.length}</span><ul>${gone.map(d => `<li class="net-dev">${icon(this.netGlyph(this.netName(d)))}<span class="net-name"><b>${escapeHTML(this.netName(d))}</b><small>${escapeHTML([d.p, d.v ? `vu ${d.v}` : null].filter(Boolean).join(' · ') || '—')}</small>${d.m ? `<small class="net-mac">${escapeHTML(String(d.m).toUpperCase())}</small>` : ''}</span></li>`).join('')}</ul></article>` : '';
    // adresses par réseau exposé (network_page.nodes[].macs), dans l'ordre du schéma
    const macRows = [['ip', 'Adresse IP'], ['base', 'Base / câble'], ['g2', 'Wi-Fi 2,4 GHz'], ['g5', 'Wi-Fi 5 GHz'], ['g6', 'Wi-Fi 6 GHz'], ['other', 'Autre (capteur iPhone)']]
      .filter(([k]) => order.some(n => n.macs?.[k]));
    const macOrder = router ? [router, ...sats] : order;   // adresses : routeur, puis satellites (la carte du réseau garde le routeur au centre)
    const macs = macRows.length ? `<div class="net-macs">${macOrder.map(n => `<article class="tile cv-chart net-macbox"><span class="label">${icon('wifi')}${escapeHTML(n.name)}</span>
      <div class="device-rows">${macRows.filter(([k]) => n.macs?.[k]).map(([k, label]) => `<div><span>${escapeHTML(label)}</span><b class="net-mac">${escapeHTML(n.macs[k])}</b></div>`).join('')}</div></article>`).join('')}</div>` : '';
    body.innerHTML = topo + actions + filters + `<div class="net-lists${node ? ' one' : ''}">${lists}${others}</div>` + away
      + (old ? `<p class="note-line">${old} anciens appareils, absents depuis plus de 7 jours, ne sont pas listés.</p>` : '') + macs;
  }
