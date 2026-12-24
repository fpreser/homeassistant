
/* ---------- Jarvis : dashboard Noël (élément custom:jarvis-noel, même matériau que Jarvis) ----------
   Config : title, automation (automation.* des lumières de Noël), schedule (lignes de texte),
   items: [{entity, name, kind: tree|buis|rail_top|rail_bottom, power, energy, effect_select}]. */
// guirlande : ampoules le long d'un chemin de points, couleurs alternées, délai de scintillement décalé
const nlBulbs = (pts, cls = '') => pts.map(([x, y], i) => `<circle class="nl-bulb nl-c${i % 4}${cls}" cx="${x}" cy="${y}" r="3.2" style="animation-delay:${((i * 0.37) % 2.2).toFixed(2)}s"/>`).join('');
const nlLine = (pts) => `<path class="nl-wire" d="M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}"/>`;
function noelArt(kind) {
  const head = `<svg class="nl-art nl-${kind}" viewBox="0 0 200 150" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
  const ground = '<path d="M10 142h180" opacity=".45"/>';
  if (kind === 'tree') {
    const g1 = [[82, 46], [92, 50], [102, 52], [112, 50], [120, 46]], g2 = [[68, 78], [80, 84], [94, 88], [108, 88], [122, 84], [134, 78]], g3 = [[54, 112], [68, 118], [84, 122], [100, 124], [116, 122], [132, 118], [146, 112]];
    return head + ground + `<path d="M100 14 70 52h14L58 86h16l-28 38h108l-28-38h16l-26-34h14z"/><path d="M92 124v18h16v-18"/>
      <path class="nl-star" d="m100 4 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>
      ${nlLine(g1)}${nlLine(g2)}${nlLine(g3)}${nlBulbs([...g1, ...g2, ...g3])}
      <rect x="118" y="128" width="20" height="14" rx="2" opacity=".6"/><path d="M128 128v14M118 135h20" opacity=".6"/><rect x="60" y="131" width="16" height="11" rx="2" opacity=".6"/></svg>`;
  }
  if (kind === 'buis') {
    const pts = [[70, 74], [84, 62], [100, 58], [116, 62], [130, 74], [124, 90], [108, 98], [92, 98], [76, 90], [86, 78], [100, 74], [114, 80]];
    return head + ground + `<path d="M64 84c-8-18 6-34 18-36 4-12 30-16 38-4 14-2 28 12 22 26 10 10 4 30-12 32-6 10-30 12-38 4-18 2-32-8-28-22z"/>
      <path d="M78 116h44l-6 26H84z"/><path d="M76 116h48" stroke-width="2"/>
      ${nlLine(pts.slice(0, 9))}${nlBulbs(pts)}</svg>`;
  }
  // rambarde d'escalier : volée de marches, main courante et balustres ; la guirlande s'enroule sur la main courante
  const steps = 'M14 142h28v-14h22v-14h22v-14h22v-14h22v-14h22v-14h34';
  // marche sous x (nez de marche tous les 22 px à partir de x = 42, 14 px de hauteur)
  const tread = x => x < 42 ? 142 : Math.max(44, 142 - 14 * (Math.floor((x - 42) / 22) + 1));
  const railY = x => 118 - (x - 20) * 68 / 118;
  const rail = kind === 'rail_top'
    ? { line: [[148, 20], [194, 20]], posts: [152, 162, 172, 182, 192].map(x => `M${x} 20V${tread(x)}`).join(' '), base: '' }
    : { line: [[20, 118], [138, 50]], posts: [30, 52, 74, 96, 118].map(x => `M${x} ${railY(x).toFixed(1)}V${tread(x)}`).join(' '), base: '' };
  const [a, b] = rail.line, n = 9, wrap = Array.from({length: n}, (_, i) => { const t = (i + .5) / n; return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t + (i % 2 ? 5 : -5))]; });
  const other = kind === 'rail_top' ? '<path d="M20 118 138 50" opacity=".35"/>' : '<path d="M148 20h46" opacity=".35"/>';
  return head + ground + `<path d="${steps}" opacity=".75"/>${other}<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke-width="2.4"/><path d="${rail.posts}" opacity=".6"/>${rail.base ? `<path d="${rail.base}" opacity=".5"/>` : ''}
    ${nlLine(wrap)}${nlBulbs(wrap)}</svg>`;
}

class JarvisNoel extends HTMLElement {
  setConfig(config) { this.config = config || {}; this.items = listOf(this.config.items); this.sig = ''; if (this._hass) this.render(); }
  getCardSize() { return 8; }
  set hass(h) { this._hass = h; this.render(); }
  theme() {
    let m = 'auto'; try { m = localStorage.getItem('aura-domu:theme') || 'auto'; } catch {}
    return m === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : m;
  }
  st(id) { return id ? this._hass?.states?.[id] : null; }
  num(id) { const s = this.st(id); return s && Number.isFinite(Number(s.state)) ? Number(s.state) : null; }
  mount() {
    if (this.shadowRoot) return;
    this.attachShadow({mode: 'open'}).innerHTML = `<style>${AURA_CSS}${NOEL_CSS}</style><main class="aura nl-page"><header class="nl-head"><div><h1 class="page-title" id="nl-title"></h1><p class="intro" id="nl-intro"></p></div><div class="nl-actions" id="nl-actions"></div></header><div id="nl-body"></div></main>`;
    this.shadowRoot.addEventListener('click', ev => {
      const b = ev.target.closest('button[data-act]'); if (!b || !this._hass) return;
      const ids = b.dataset.act === 'all' ? this.items.map(i => i.entity) : [b.dataset.id];
      const svc = b.dataset.act === 'auto' ? ['automation', b.dataset.on === '1' ? 'turn_off' : 'turn_on'] : ['light', b.dataset.act === 'all' ? b.dataset.svc : 'toggle'];
      this._hass.callService(svc[0], svc[1], {entity_id: b.dataset.act === 'auto' ? this.config.automation : ids}).catch(() => {});
    });
  }
  render() {
    if (!this._hass || !this.config) return;
    this.mount();
    const rows = this.items.map(it => ({it, s: this.st(it.entity)}));
    const sig = this.theme() + JSON.stringify(rows.map(({it, s}) => [s?.state, s?.attributes?.effect, this.st(it.power)?.state, this.st(it.energy)?.state])) + this.st(this.config.automation)?.state;
    if (sig === this.sig) return;
    this.sig = sig;
    const R = this.shadowRoot, on = rows.filter(r => r.s?.state === 'on').length, total = rows.length;
    R.querySelector('main').dataset.theme = this.theme();
    R.querySelector('#nl-title').textContent = this.config.title || 'Noël';
    const watts = rows.reduce((a, {it}) => a + (this.num(it.power) || 0), 0);
    R.querySelector('#nl-intro').textContent = `${on} sur ${total} allumée${on > 1 ? 's' : ''}${watts > 0 ? ` · ${number.format(Math.round(watts * 10) / 10)} W` : ''}`;
    R.querySelector('#nl-actions').innerHTML = `<button class="mini" data-act="all" data-svc="turn_on">${icon('light')}Tout allumer</button><button class="mini" data-act="all" data-svc="turn_off">${icon('power')}Tout éteindre</button>`;
    const tiles = rows.map(({it, s}) => {
      const lit = s?.state === 'on', ok = s && !['unavailable', 'unknown'].includes(s.state);
      const p = this.num(it.power), e = this.num(it.energy), fx = s?.attributes?.effect, sel = this.st(it.effect_select);
      const lines = [
        p != null && ['Puissance', `${number.format(Math.round(p * 10) / 10)} W`],
        e != null && ['Énergie (compteur)', e < 1 ? `${number.format(Math.round(e * 1000))} Wh` : `${e.toFixed(2).replace('.', ',')} kWh`],
        fx && fx !== 'off' && ['Effet', String(fx).replace(/^\d+\s*/, '')],
        sel && !['unavailable', 'unknown'].includes(sel.state) && ['Mode Twinkly', {movie: 'Film', color: 'Couleur', effect: 'Effet', playlist: 'Playlist', demo: 'Démo', rt: 'Temps réel', off: 'Éteint'}[sel.state] || sel.state],
      ].filter(Boolean);
      return `<article class="tile nl-tile${lit ? ' active lit' : ''}"><span class="label">${icon('light')}${escapeHTML(it.name || s?.attributes?.friendly_name || it.entity)}
        <button class="toggle" data-act="toggle" data-id="${escapeHTML(it.entity)}" aria-pressed="${lit}" aria-label="${lit ? 'Éteindre' : 'Allumer'}" ${ok ? '' : 'disabled'}>${icon('power')}</button></span>
        ${noelArt(it.kind || 'tree')}<span class="big-value">${!ok ? 'Indisponible' : lit ? 'Allumée' : 'Éteinte'}</span>
        ${lines.length ? `<div class="device-rows">${lines.map(([k, v]) => `<div><span>${escapeHTML(k)}</span><b>${escapeHTML(v)}</b></div>`).join('')}</div>` : ''}</article>`;
    }).join('');
    const a = this.st(this.config.automation), aOn = a?.state === 'on';
    const sched = listOf((this.config.schedule || []).map(t => ({entity: String(t)}))).map(x => `<li>${escapeHTML(x.entity)}</li>`).join('');
    const prog = a ? `<section class="block"><div class="block-head"><h2>${icon('clock')}Programme automatique</h2><button class="mini${aOn ? ' on' : ''}" data-act="auto" data-on="${aOn ? 1 : 0}">${icon('power')}${aOn ? 'Actif' : 'Désactivé'}</button></div>
      <article class="tile nl-prog">${sched ? `<ul>${sched}</ul>` : ''}<small>${escapeHTML(a.attributes?.friendly_name || this.config.automation)}${a.attributes?.last_triggered ? ` · dernier déclenchement ${new Intl.DateTimeFormat('fr-BE', {weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}).format(new Date(a.attributes.last_triggered))}` : ''}</small></article></section>` : '';
    R.querySelector('#nl-body').innerHTML = `<div class="cards nl-cards">${tiles}</div>${prog}`;
  }
}
if (!customElements.get('jarvis-noel')) {
  customElements.define('jarvis-noel', JarvisNoel);
  window.customCards = window.customCards || [];
  window.customCards.push({type: 'jarvis-noel', name: 'Jarvis · Noël', description: 'Lumières de Noël (sapin, buis, rambardes) dans le style Jarvis.'});
}
