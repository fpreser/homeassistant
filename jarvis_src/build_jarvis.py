"""Construit jarvis.js (adaptation française d'Aura domu, MIT) à partir de src/aura-domu.js.

Usage : python -I build_jarvis.py SRC_JS OUT_JS
Chaque remplacement est vérifié (le texte d'origine doit apparaître exactement le nombre de fois attendu).
"""
import json, re, sys, os
sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from fr_list import FR, BY_PL

src_path, out_path = sys.argv[1], sys.argv[2]
s = open(src_path, encoding="utf-8").read()

# ---- dictionnaire FR, clé = texte polonais (comme EN) ----
pairs = json.load(open(os.path.join(HERE, "pairs.json"), encoding="utf-8"))
uniq = list(dict.fromkeys(v for k, v in pairs))
BY_PL_ALL = {
    "Jasny": "Clair", "W domu": "À la maison", "Grzeje": "Chauffe", "grzeje": "chauffe",
    "Otwarte": "Ouvert", "Wstrzymane": "En pause", "Czuwa": "En veille", "Pomieszczenia": "Pièces",
    "Stan domu": "État de la maison", "włączona": "allumée", "Dzwonek do drzwi": "Sonnette",
    "pokój": "pièce", "pokoje": "pièces", "pokoi": "pièces",
}
BY_PL_ALL.update(BY_PL)


def unjs(x):  # décode les échappements d'une chaîne JS entre apostrophes
    return re.sub(r"\\(.)", lambda m: {"n": "\n", "t": "\t"}.get(m.group(1), m.group(1)), x)


fr = {}
for k, v in pairs:
    fr[unjs(k)] = BY_PL_ALL.get(unjs(k), FR[uniq.index(v)])
fr_js = "const FR = " + json.dumps(fr, ensure_ascii=False, indent=0).replace("\n", "") + ";\n"


def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit(f"ÉCHEC : {n} occurrence(s) au lieu de {count} pour : {old[:90]!r}")
    s = s.replace(old, new)


HEADER = ("// Jarvis — tableau de bord Home Assistant, adaptation française d'« Aura domu » v0.12.1\n"
          "// Original : https://github.com/krystianokris/aura-domu · licence MIT · (c) 2026 krystianokris (voir LICENSE à côté de ce fichier)\n"
          "// Modifications (2026-11-28) : interface en français (dictionnaire FR, formats fr-BE), élément « jarvis-dashboard »,\n"
          "// heating_page.modes: false (masque Confort/Eco/Boost), demande de chaleur déduite T < consigne quand hvac_action manque (Evohome),\n"
          "// heating_page.pump (circulateur réel), onglet Volets et fenêtres (openings_page) et bloc rooms[].covers.\n")
s = HEADER + s

# ---- langue ----
rep("const T = (text, vars) => {\n  let out = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN,text) ? EN[text] : text;",
    fr_js + "const T = (text, vars) => {\n  const has = (d,k) => Object.prototype.hasOwnProperty.call(d,k);\n"
    "  let out = LANG === 'fr' && has(FR,text) ? FR[text] : LANG !== 'pl' && has(EN,text) ? EN[text] : text;")
rep("const loc = () => LANG === 'en' ? 'en-GB' : 'pl-PL';",
    "const loc = () => LANG === 'en' ? 'en-GB' : LANG === 'fr' ? 'fr-BE' : 'pl-PL';")
rep("const plN = (n,a,b,c) => LANG === 'en' ? `${n} ${T(n === 1 ? a : c)}`",
    "const plN = (n,a,b,c) => LANG !== 'pl' ? `${n} ${T((LANG === 'fr' ? n <= 1 : n === 1) ? a : c)}`")
rep("${LANG === 'en' ? 'and' : 'i'}", "${LANG === 'en' ? 'and' : LANG === 'fr' ? 'et' : 'i'}")
rep("const country = c => LANG === 'en' ? c :", "const country = c => LANG !== 'pl' ? c :")
rep(": LANG === 'en' ? `Put them out on ${eve} evening.` :",
    ": LANG === 'fr' ? `Sortez-les ${eve} soir.` : LANG === 'en' ? `Put them out on ${eve} evening.` :")
rep("windDirsEn = ['N','NE','E','SE','S','SW','W','NW'];",
    "windDirsEn = ['N','NE','E','SE','S','SW','W','NW'], windDirsFr = ['N','NE','E','SE','S','SO','O','NO'];")
rep("(LANG === 'en' ? windDirsEn : windDirs)", "(LANG === 'en' ? windDirsEn : LANG === 'fr' ? windDirsFr : windDirs)")
rep("return v === 'pl' || v === 'en' ? v : 'auto';", "return v === 'pl' || v === 'en' || v === 'fr' ? v : 'auto';")
rep("const lang = /^pl/.test(String(src).toLowerCase()) ? 'pl' : 'en';",
    "const lang = /^pl/.test(String(src).toLowerCase()) ? 'pl' : /^fr/.test(String(src).toLowerCase()) ? 'fr' : 'en';")
rep("${lang('pl','Polski')}${lang('en','English')}", "${lang('fr','Français')}${lang('en','English')}${lang('pl','Polski')}")

# ---- nom Jarvis ----
rep('<span id="brand">Aura domu</span>', '<span id="brand">Jarvis</span>')
rep("this.config?.title || 'Aura domu'", "this.config?.title || 'Jarvis'")
rep("const yaml = `type: custom:aura-domu\\n", "const yaml = `type: custom:jarvis-dashboard\\n")
rep("console.info('%c AURA-DOMU %c v0.12.1 '", "console.info('%c JARVIS %c v0.12.1-fr.1 (Aura domu) '")
rep("if (!customElements.get('aura-domu')) {\n  customElements.define('aura-domu',AuraDomu);",
    "if (!customElements.get('jarvis-dashboard')) {\n  customElements.define('jarvis-dashboard',AuraDomu);")
rep("window.customCards.push({type:'aura-domu',name:'Aura domu',",
    "window.customCards.push({type:'jarvis-dashboard',name:'Jarvis',")

# ---- chauffage ----
rep("const wants = Boolean(row) && row.state !== 'off' && (main ? a.hvac_action === 'heating' : a.hvac_action === 'heating' || valve > 0);",
    "const noAction = a.hvac_action == null && valve == null;\n"
    "    const wants = Boolean(row) && row.state !== 'off' && (noAction ? Number(a.current_temperature) < Number(a.temperature) - 0.2 : main ? a.hvac_action === 'heating' : a.hvac_action === 'heating' || valve > 0);")
rep("${row(T('Pompa obiegowa'),T(on ? 'pracuje' : 'stop'))}",
    "${row(T('Pompa obiegowa'),T((p.pump && this.row(p.pump) ? this.row(p.pump).state === 'on' : on) ? 'pracuje' : 'stop'))}")
rep("  async heatMode(k) {\n", "  async heatMode(k) {\n    if (this.heatCfg().modes === false) return;\n")
rep("<div class=\"card-body\"><div class=\"modes\">${modes}</div><p class=\"note-line\">${escapeHTML(note)}</p></div></article>",
    "<div class=\"card-body\">${p.modes === false ? `<span class=\"big-value\">${escapeHTML(p.modes_text || T('Planning'))}</span><p class=\"note-line\">${escapeHTML(p.modes_note || '')}</p>` : `<div class=\"modes\">${modes}</div><p class=\"note-line\">${escapeHTML(note)}</p>`}</div></article>")

# ---- états : texte traduit par HA quand la carte ne connaît pas l'état (ex. énumérations Home Connect) ----
rep("    return stateLabels[row.state] ? stl(row.state) : row.state || T('Brak stanu');",
    "    if (!stateLabels[row.state] && LANG === 'fr' && this._hass?.formatEntityState && this._hass.states?.[row.id]) { try { return this._hass.formatEntityState(this._hass.states[row.id]); } catch {} }\n"
    "    return stateLabels[row.state] ? stl(row.state) : row.state || T('Brak stanu');")

# ---- onglet Volets et fenêtres (openings_page) + bloc dans chaque pièce (rooms[].covers) ----
read = lambda name: open(os.path.join(HERE, name), encoding="utf-8").read()
rep("const pages = {home:'', rooms:'pokoje', climate:'klimat', heating:'ogrzewanie',",
    "const pages = {home:'', rooms:'pokoje', climate:'klimat', heating:'ogrzewanie', openings:'ouvertures',")
rep("const tabNames = {rooms:'Pokoje',climate:'Klimat',heating:'Ogrzewanie',",
    "const tabNames = {rooms:'Pokoje',climate:'Klimat',heating:'Ogrzewanie',openings:'Ouvertures',")
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("openings_helpers.js") + s[tab_line_end:]
rep("<button data-go=\"heating\" hidden>${T('Ogrzewanie')}</button>",
    "<button data-go=\"heating\" hidden>${T('Ogrzewanie')}</button><button data-go=\"openings\" hidden>Ouvertures</button>")
rep("<div id=\"heating-body\"></div></section>",
    "<div id=\"heating-body\"></div></section>\n      <section id=\"openings\" class=\"inner\" hidden><h1 class=\"page-title\">Volets et fenêtres</h1><p class=\"intro\" id=\"openings-intro\"></p><div id=\"openings-body\"></div></section>")
rep("for (const section of ['home','rooms','room','climate','heating','weather',",
    "for (const section of ['home','rooms','room','climate','heating','openings','weather',")
rep("    if (page === 'heating') { if (this.heatCfg()) this.renderHeating(); else this.navigate('climate'); }\n",
    "    if (page === 'heating') { if (this.heatCfg()) this.renderHeating(); else this.navigate('climate'); }\n"
    "    if (page === 'openings') { if (this.openCfg()) this.renderOpenings(); else this.navigate('home'); }\n")
rep("      case 'heating': return Boolean(this.heatCfg());\n",
    "      case 'heating': return Boolean(this.heatCfg());\n      case 'openings': return Boolean(this.openCfg());\n")
rep("{rooms:'rooms',climate:'thermo',heating:'fire',", "{rooms:'rooms',climate:'thermo',heating:'fire',openings:'door',")
rep("    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);\n",
    "    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);\n"
    "    if (act === 'cover') void this.call(id,'cover',button.dataset.cmd,{entity_id:id},'Urządzenie nie przyjęło polecenia.');\n"
    "    if (act === 'cover-group') void this.coverGroup(button.dataset.cgroup,button.dataset.cmd);\n")
rep("this.root.addEventListener('change', ev => { if (ev.target.matches('.dim')) void this.dim(ev.target.dataset.id,Number(ev.target.value)); });",
    "this.root.addEventListener('change', ev => { if (ev.target.matches('.dim')) void this.dim(ev.target.dataset.id,Number(ev.target.value));"
    " if (ev.target.matches('.pos')) { this.dragging = false; void this.call(ev.target.dataset.id,'cover','set_cover_position',{entity_id:ev.target.dataset.id,position:Number(ev.target.value)},'Urządzenie nie przyjęło polecenia.'); } });")
rep("if (ev.target.matches?.('.dim')) this.dragging = true;", "if (ev.target.matches?.('.dim, .pos')) this.dragging = true;")
rep("if (focus?.matches?.('.dim') && container.contains(focus) && this.dragging) return;",
    "if (focus?.matches?.('.dim, .pos') && container.contains(focus) && this.dragging) return;")
rep("  renderHeating() {\n", read("openings_methods.js") + "\n  renderHeating() {\n")
rep("      body += this.block('Klimat','thermo',this.climateCards(listOf(cfg.climate)));\n",
    "      body += this.block('Klimat','thermo',this.climateCards(listOf(cfg.climate)));\n"
    "      body += this.block('Volets et fenêtres','door',this.coverCards(listOf(cfg.covers)));\n")
css = read("openings.css").replace("`", "\\`").replace("${", "\\${")
rep(".dim{flex:1 0 100%;margin:0 14px 12px;accent-color:var(--hot);height:22px}\n",
    ".dim{flex:1 0 100%;margin:0 14px 12px;accent-color:var(--hot);height:22px}\n" + css)
# ---- onglet Énergie : Production / Consommation réseau / Bilan net, dessinés ----
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("energy_helpers.js") + s[tab_line_end:]
rep("  renderHeating() {\n", read("energy_methods.js") + "\n  renderHeating() {\n")
rep("      r('el_today') && tile('power','Prąd dziś',val('el_today'),",
    "      ...((e.solar_today || e.export_today) ? this.jarvisEnergyTiles(e) : []),\n"
    "      r('el_today') && !(e.solar_today || e.export_today) && tile('power','Prąd dziś',val('el_today'),")
rep("      r('gas_today_kwh') && tile('thermo','Gaz dziś',val('gas_today_kwh'),[",
    "      r('gas_today_kwh') && (e.gas_tank || e.gas_active ? (...a) => this.gasTile(e,...a) : tile)('thermo','Gaz dziś',val('gas_today_kwh'),[")
# ---- pièces : dessins WC / garage / chambre / bureau / escalier, noms français, indicateurs ----
rep("const signalScenes = `", read("rooms_helpers.js") + "const signalScenes = `")
rep("  const styles = [[/salon|living|lounge|family/,'sofa'],[/kuch|kitchen|dining|jadal/,'kitchen'],[/sypial|bed|dziec|kid|child/,'bed'],[/lazien|bath|toilet|(^| )wc( |$)/,'bath'],[/pral|laundry|utility/,'wash'],[/hall|korytar|przedpok/,'door'],[/ogrod|garden|outside/,'tree'],[/garaz|garage/,'home']];",
    "  const styles = [[/(^| )wc( |$)|toilet|toilette/,'wc'],[/salle de bain|salle de douche|bain|douche|lazien|bath/,'bath'],[/garage|garaz/,'garage'],"
    "[/chambre|sypial|bed|dziec|kid|child/,'bed2'],[/bureau|office|gabinet/,'desk'],[/escalier|stairs|schody/,'stairs'],[/buanderie|pral|laundry|utility/,'wash'],"
    "[/jardin|terrasse|ogrod|garden|outside/,'tree'],[/cuisine|salle a manger|kuch|kitchen|dining|jadal/,'kitchen'],[/salon|polyvalent|living|lounge|family/,'sofa'],"
    "[/hall|entree|korytar|przedpok/,'door']];")
rep("  roomTiles(rooms) {\n", read("rooms_methods.js") + "\n  roomTiles(rooms) {\n")
rep("${note ? `<span class=\"note\">${escapeHTML(note)}</span>` : ''}</span>${drawing(glyph,true)}",
    "${note ? `<span class=\"note\">${escapeHTML(note)}</span>` : ''}${this.roomIndicators(room)}</span>${drawing(glyph,true)}")
css_r = read("rooms.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_r + ".pos{width:100%;")
# ---- chauffage : circulateur découplé du brûleur, tuile ballon d'eau chaude sous la chaudière ----
rep("    const boiler = this.heatOn(), flow = boiler && (main || wants), v = valve != null ? `${valve}% ` : '';",
    "    const boiler = this.heatOn(), pump = this.heatPumpOn(), flow = pump && (main || wants), v = valve != null ? `${valve}% ` : '';")
rep("      : wants && boiler ? T('zawór {v}otwarty – grzeje',{v}) : wants ? T('zawór {v}otwarty – czeka na kocioł',{v}) : T('zawór zamknięty');\n    return {row,main,wants,flow,note};",
    "      : wants && boiler ? T('zawór {v}otwarty – grzeje',{v}) : wants && pump ? `vanne ${v}ouverte – eau en circulation (brûleur en pause)` : wants ? T('zawór {v}otwarty – czeka na kocioł',{v}) : T('zawór zamknięty');\n    return {row,main,wants,flow,note,hot:boiler};")
rep("${x.flow ? ' flow active' : ''}", "${x.flow ? ' flow active' : ''}${x.flow && !x.hot ? ' cool' : ''}")
rep("<article class=\"tile boiler${on ? ' heating active' : ''}\">", "<article class=\"tile boiler${on ? ' heating active' : ''}${this.heatPumpOn() ? ' pumping' : ''}\">")
rep("<div class=\"heat-grid\">${boiler}<div class=\"heat-rooms\">", "<div class=\"heat-grid\"><div class=\"heat-left\">${boiler}${this.dhwTile()}</div><div class=\"heat-rooms\">")
rep("  renderHeating() {\n", read("heating_methods.js") + "\n  renderHeating() {\n")
# source = système Evohome (sans consigne) : mode du système + moyenne maison dans la tuile chaudière
rep("${row(srcN,`${src ? format(sa.current_temperature,'°') : '—'} → ${src && sa.temperature != null ? format(sa.temperature,'°') : '—'}`)}",
    "${row(srcN,src && sa.temperature == null ? [this.evoMode(sa) || this.stateText(src),sa.current_temperature != null ? `moy. ${format(sa.current_temperature,'°')}` : ''].filter(Boolean).join(' · ') : `${src ? format(sa.current_temperature,'°') : '—'} → ${src && sa.temperature != null ? format(sa.temperature,'°') : '—'}`)}")
rep("${row(T('Żądanie ciepła'),T(on ? 'TAK – grzeje' : 'Nie – czuwa'))}",
    "${row(T('Żądanie ciepła'),(()=>{ const n = states.filter(x=>x.wants).length; return n ? `Oui – ${n} ${n > 1 ? 'pièces' : 'pièce'}${on ? ', brûleur en marche' : ', brûleur en pause'}` : on ? 'Non – brûleur en marche (eau chaude ?)' : 'Non – en veille'; })())}")
rep("const mode = !src ? '—' : T(src.state === 'off' ? 'Wyłączone' : sa.preset_mode === 'eco' ? 'Eco' : 'Ogrzewanie');",
    "const mode = !src ? '—' : this.evoMode(sa) || T(src.state === 'off' ? 'Wyłączone' : sa.preset_mode === 'eco' ? 'Eco' : 'Ogrzewanie');")
css_h = read("heating.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_h + ".pos{width:100%;")
# ---- voiture : tuile type « car » (profil Model Y) dans les appareils de pièce ----
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("car_helpers.js") + s[tab_line_end:]
rep("  deviceCard(device) {\n", "  deviceCard(device) {\n    if (device.type === 'car') return this.carTile(device);\n")
rep("  renderHeating() {\n", read("car_methods.js") + "\n  renderHeating() {\n")
css_c = read("car.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_c + ".pos{width:100%;")
css_e = read("energy.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_e + ".pos{width:100%;")
# ---- onglet Voiture (car_page) ----
rep("heating:'ogrzewanie', openings:'ouvertures',", "heating:'ogrzewanie', openings:'ouvertures', car:'voiture',")
rep("Ogrzewanie',openings:'Ouvertures',", "Ogrzewanie',openings:'Ouvertures',car:'Voitures',")
rep("<button data-go=\"openings\" hidden>Ouvertures</button>", "<button data-go=\"openings\" hidden>Ouvertures</button><button data-go=\"car\" hidden>Voitures</button>")
rep("<div id=\"openings-body\"></div></section>", "<div id=\"openings-body\"></div></section>\n      <section id=\"car\" class=\"inner\" hidden><h1 class=\"page-title\">Voitures</h1><p class=\"intro\" id=\"car-intro\"></p><div id=\"car-body\"></div></section>")
rep("'heating','openings',", "'heating','openings','car',")
rep("    if (page === 'openings') { if (this.openCfg()) this.renderOpenings(); else this.navigate('home'); }\n",
    "    if (page === 'openings') { if (this.openCfg()) this.renderOpenings(); else this.navigate('home'); }\n"
    "    if (page === 'car') { if (this.voitureCfg()) this.renderCar(); else this.navigate('home'); }\n")
rep("      case 'openings': return Boolean(this.openCfg());\n",
    "      case 'openings': return Boolean(this.openCfg());\n      case 'car': return Boolean(this.voitureCfg());\n")
rep("openings:'door',", "openings:'door',car:'bolt',")
rep("    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);\n",
    "    if (act === 'heat-mode') void this.heatMode(button.dataset.mode);\n    if (act === 'car-act') void this.carAction(Number(button.dataset.i));\n    if (act === 'car-tab') { this.carTab = button.dataset.tab; this.queue(); }\n    if (act === 'car-gla-refresh') void this.call('gla:refresh','pyscript','gla_stats_update',{},'Home Assistant nie przyjął polecenia.');\n")
rep("  renderHeating() {\n", read("car_page.js") + "\n  renderHeating() {\n")
# ---- onglet Réseau (network_page) ----
rep("openings:'ouvertures', car:'voiture',", "openings:'ouvertures', car:'voiture', network:'reseau',")
rep("openings:'Ouvertures',car:'Voitures',", "openings:'Ouvertures',car:'Voitures',network:'Réseau',")
rep("<button data-go=\"car\" hidden>Voitures</button>", "<button data-go=\"car\" hidden>Voitures</button><button data-go=\"network\" hidden>Réseau</button>")
rep("<div id=\"car-body\"></div></section>", "<div id=\"car-body\"></div></section>\n      <section id=\"network\" class=\"inner\" hidden><h1 class=\"page-title\">Réseau</h1><p class=\"intro\" id=\"network-intro\"></p><div id=\"network-body\"></div></section>")
rep("'heating','openings','car',", "'heating','openings','car','network',")
rep("    if (page === 'car') { if (this.voitureCfg()) this.renderCar(); else this.navigate('home'); }\n",
    "    if (page === 'car') { if (this.voitureCfg()) this.renderCar(); else this.navigate('home'); }\n"
    "    if (page === 'network') { if (this.netCfg()) this.renderNetwork(); else this.navigate('home'); }\n")
rep("      case 'car': return Boolean(this.voitureCfg());\n", "      case 'car': return Boolean(this.voitureCfg());\n      case 'network': return Boolean(this.netCfg());\n")
rep("car:'bolt',", "car:'bolt',network:'wifi',")
rep("    if (act === 'car-act') void this.carAction(Number(button.dataset.i));\n",
    "    if (act === 'car-act') void this.carAction(Number(button.dataset.i));\n"
    "    if (act === 'net-act') void this.netRestart(button.dataset.key);\n"
    "    if (act === 'net-filter') { this.netFilter = button.dataset.key; this.queue(); }\n"
    "    if (act === 'net-node') { this.netNode = this.netNode === button.dataset.key ? null : button.dataset.key; this.queue(); }\n")
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("net_helpers.js") + s[tab_line_end:]
rep("  renderHeating() {\n", read("net_page.js") + "\n  renderHeating() {\n")
css_n = read("net.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_n + ".pos{width:100%;")
# ---- onglet Plus (more_page) : vues par blocs ----
rep("car:'voiture', network:'reseau',", "car:'voiture', network:'reseau', more:'plus',")
rep("car:'Voitures',network:'Réseau',", "car:'Voitures',network:'Réseau',more:'Plus',")
rep("<button data-go=\"network\" hidden>Réseau</button>", "<button data-go=\"network\" hidden>Réseau</button><button data-go=\"more\" hidden>Plus</button>")
rep("<div id=\"network-body\"></div></section>", "<div id=\"network-body\"></div></section>\n      <section id=\"more\" class=\"inner\" hidden><h1 class=\"page-title\">Plus</h1><p class=\"intro\" id=\"more-intro\"></p><div id=\"more-body\"></div></section>")
rep("'heating','openings','car','network',", "'heating','openings','car','network','more',")
rep("    if (page === 'network') { if (this.netCfg()) this.renderNetwork(); else this.navigate('home'); }\n",
    "    if (page === 'network') { if (this.netCfg()) this.renderNetwork(); else this.navigate('home'); }\n"
    "    if (page === 'more') { if (this.moreCfg()) this.renderMore(); else this.navigate('home'); }\n")
rep("      case 'network': return Boolean(this.netCfg());\n", "      case 'network': return Boolean(this.netCfg());\n      case 'more': return Boolean(this.moreCfg());\n")
rep("network:'wifi',", "network:'wifi',more:'rooms',")
rep("    if (act === 'net-act') void this.netRestart(button.dataset.key);\n",
    "    if (act === 'net-act') void this.netRestart(button.dataset.key);\n"
    "    if (act === 'gx') void this.gxClick(button);\n"
    "    if (act === 'car-more') { this.moreView = button.dataset.view; this.navigate('more'); }\n")
rep("this.root.addEventListener('change', ev => { if (ev.target.matches('.dim'))",
    "this.root.addEventListener('change', ev => { if (ev.target.matches('.gx-in')) void this.gxChange(ev.target); if (ev.target.matches('.dim'))")
rep("  renderHeating() {\n", read("gx_page.js") + "\n  renderHeating() {\n")
css_g = read("gx.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_g + ".pos{width:100%;")
# ---- Climatisation Panasonic : tuile type « ac » + onglet « Clim » (2026-12-19) ----
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("ac_helpers.js") + s[tab_line_end:]
rep("    if (device.type === 'car') return this.carTile(device);\n",
    "    if (device.type === 'car') return this.carTile(device);\n    if (device.type === 'ac') return this.acTile(device);\n")
rep("car:'voiture', network:'reseau', more:'plus',", "ac:'clim', car:'voiture', network:'reseau', more:'plus',")
rep("car:'Voitures',network:'Réseau',more:'Plus',", "ac:'Clim',car:'Voitures',network:'Réseau',more:'Plus',")
rep("<button data-go=\"car\" hidden>Voitures</button>", "<button data-go=\"ac\" hidden>Clim</button><button data-go=\"car\" hidden>Voitures</button>")
rep("<section id=\"car\" class=\"inner\" hidden>", "<section id=\"ac\" class=\"inner\" hidden><h1 class=\"page-title\">Climatisation</h1><p class=\"intro\" id=\"ac-intro\"></p><div id=\"ac-body\"></div></section>\n      <section id=\"car\" class=\"inner\" hidden>")
rep("'heating','openings','car','network','more',", "'heating','openings','ac','car','network','more',")
rep("    if (page === 'car') { if (this.voitureCfg()) this.renderCar(); else this.navigate('home'); }\n",
    "    if (page === 'ac') { if (this.acCfg()) this.renderAc(); else this.navigate('home'); }\n"
    "    if (page === 'car') { if (this.voitureCfg()) this.renderCar(); else this.navigate('home'); }\n")
rep("      case 'car': return Boolean(this.voitureCfg());\n", "      case 'ac': return Boolean(this.acCfg());\n      case 'car': return Boolean(this.voitureCfg());\n")
rep("car:'bolt',", "ac:'thermo',car:'bolt',")
rep("  renderHeating() {\n", read("ac_methods.js") + "\n  renderHeating() {\n")
css_ac = read("ac.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_ac + ".pos{width:100%;")
# ---- Raccourci « Chambre parentale » dans le menu + automatisations de pièce (2026-12-19) ----
rep("ac:'Clim',car:'Voitures',", "suite:'Chambre parentale',ac:'Clim',car:'Voitures',")
rep("<button data-go=\"ac\" hidden>Clim</button>", "<button data-go=\"suite\" hidden>Chambre parentale</button><button data-go=\"ac\" hidden>Clim</button>")
rep("      case 'ac': return Boolean(this.acCfg());\n", "      case 'ac': return Boolean(this.acCfg());\n      case 'suite': return Boolean(this.config?.shortcut?.room);\n")
rep("    if (go) this.navigate(go);\n", "    if (go) go === 'suite' ? this.navigate('room', this.config?.shortcut?.room) : this.navigate(go);\n")
rep("    const tab = page === 'room' ? 'rooms' : page;\n    this.shadowRoot.querySelectorAll('.nav [data-go]')",
    "    const tab = page === 'room' ? (this.config?.shortcut?.room && this.ui.area === this.config.shortcut.room ? 'suite' : 'rooms') : page;\n    this.shadowRoot.querySelectorAll('.nav [data-go]')")
rep("      body += this.block('Urządzenia','device',devices ? `<div class=\"cards\">${devices}</div>` : '');\n",
    "      body += this.block('Urządzenia','device',devices ? `<div class=\"cards\">${devices}</div>` : '');\n      body += this.roomActions(room);\n")
rep("    if (act === 'gx') void this.gxClick(button);\n", "    if (act === 'gx') void this.gxClick(button);\n    if (act === 'room-act') void this.roomAct(button);\n")
rep("  renderHeating() {\n", read("room_actions.js") + "\n  renderHeating() {\n")
# ---- Électroménager : tuile type « appliance » (Miele, Bosch, prises de courant), 2026-12-19 ----
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("ap_helpers.js") + s[tab_line_end:]
rep("    if (device.type === 'car') return this.carTile(device);\n",
    "    if (device.type === 'car') return this.carTile(device);\n    if (device.type === 'appliance') return this.apTile(device);\n")
rep("  renderHeating() {\n", read("ap_methods.js") + "\n  renderHeating() {\n")
css_ap = read("ap.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_ap + ".pos{width:100%;")
# ---- PC : tuile type « pc » (écran + tour, allumé d'après la puissance de la prise), 2026-12-19 ----
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("pc_helpers.js") + s[tab_line_end:]
rep("    if (device.type === 'car') return this.carTile(device);\n",
    "    if (device.type === 'car') return this.carTile(device);\n    if (device.type === 'pc') return this.pcTile(device);\n")
rep("  renderHeating() {\n", read("pc_methods.js") + "\n  renderHeating() {\n")
css_pc = read("pc.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_pc + ".pos{width:100%;")
rep("console.info('%c JARVIS %c v0.12.1-fr.1 (Aura domu) '", "console.info('%c JARVIS %c v0.12.1-fr.41 (Aura domu) '")

# ---- barre d'onglets : ne recentrer l'onglet actif que s'il change ou si la largeur change (2026-12-19) ----
# Avant, revealTab() tournait à chaque rafraîchissement HA et ramenait la barre de force sur l'onglet actif
# pendant que l'utilisateur la faisait défiler (iPhone : « ça revient »).
rep("    if (!cur || nav.scrollWidth <= nav.clientWidth) return;\n",
    "    if (!cur || nav.scrollWidth <= nav.clientWidth) return;\n"
    "    const revealKey = cur.dataset.go + '|' + nav.clientWidth;\n"
    "    if (this._revealKey === revealKey) return;\n"
    "    this._revealKey = revealKey;\n")

# ---- dashboard Noël : élément custom:jarvis-noel ajouté en fin de module (2026-12-21) ----
s = s + "\nconst NOEL_CSS = `" + read("noel.css").replace("`", "\\`").replace("${", "\\${") + "`;\n" + read("noel.js")

# ---- barre d'onglets glissable : souris (glisser), molette, doigt ; flèches ‹ › sur ordinateur (2026-12-21) ----
import re as _re
_i = s.index('<nav class="nav"')
s = s[:_i] + '<button class="nav-arrow left" data-dir="-1" aria-label="Onglets précédents" hidden>‹</button>' + s[_i:]
_j = s.index('</nav>', _i)
s = s[:_j + 6] + '<button class="nav-arrow right" data-dir="1" aria-label="Onglets suivants" hidden>›</button>' + s[_j + 6:]
rep("    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});\n",
    "    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});\n    this.navSwipe();\n")
rep("  revealTab() {\n", read("nav_swipe.js") + "\n  revealTab() {\n    this.navArrows();\n")
css_nav = read("nav_swipe.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_nav + ".pos{width:100%;")

# ---- pièce Garage : les 2 voitures comme dans l'onglet Voitures (rooms[].devices type: car + split, type: gla) (2026-12-21) ----
rep("    if (device.type === 'car') return this.carTile(device);\n",
    "    if (device.type === 'car') return this.carTile(device);\n    if (device.type === 'gla') return this.glaHero(device);\n")

# ---- onglet Chauffage : appoints électriques et climatisations (heating_page.extra = appareils de pièce) (2026-12-21) ----
rep("</div><div class=\"heat-rooms\">${roomTiles}</div></div>${foot}`)",
    "</div><div class=\"heat-rooms\">${roomTiles}</div></div>${foot}${(()=>{ const ex = this.heatCfg()?.extra || []; if (!ex.length) return ''; return this.block(this.heatCfg().extra_title || 'Appoints électriques et climatisations','bolt',`<div class=\"cards heat-extra\">${ex.map(d => this.deviceCard(d)).join('')}</div>`); })()}`)")

# ---- salon : téléviseur Sony Bravia 8 et ampli Onkyo TX-RZ710 dessinés (rooms[].devices type: tv / avr) (2026-12-21) ----
tab_line_end = s.index("\n", s.index("const tabNames = {")) + 1
s = s[:tab_line_end] + read("av_helpers.js") + s[tab_line_end:]
rep("    if (device.type === 'car') return this.carTile(device);\n    if (device.type === 'gla') return this.glaHero(device);\n",
    "    if (device.type === 'car') return this.carTile(device);\n    if (device.type === 'gla') return this.glaHero(device);\n    if (device.type === 'tv') return this.tvTile(device);\n    if (device.type === 'avr') return this.avrTile(device);\n")
rep("  renderHeating() {\n", read("av_methods.js") + "\n  renderHeating() {\n")
css_av = read("av.css").replace("`", "\\`").replace("${", "\\${")
rep(".pos{width:100%;", css_av + ".pos{width:100%;")

# ---- listes déroulantes : ne pas redessiner un bloc tant qu'une liste (select) y est ouverte (2026-12-24) ----
# Avant, chaque variation d'une valeur affichée (puissance de la prise TV, volume de l'ampli…) remplaçait tout le bloc
# et refermait la liste native en cours de sélection. Garde-fou de 60 s ; mise à jour immédiate à la fermeture.
rep("    if (focus?.matches?.('.dim, .pos') && container.contains(focus) && this.dragging) return;\n",
    "    if (focus?.matches?.('.dim, .pos') && container.contains(focus) && this.dragging) return;\n"
    "    if (focus?.tagName === 'SELECT' && container.contains(focus) && Date.now() - (this.selOpenAt || 0) < 60000) return;\n")
rep("    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});\n",
    "    this.root.addEventListener('pointermove',ev => this.lightTile(ev),{passive:true});\n"
    "    this.root.addEventListener('focusin',ev => { if (ev.target?.tagName === 'SELECT') this.selOpenAt = Date.now(); });\n"
    "    this.root.addEventListener('focusout',ev => { if (ev.target?.tagName === 'SELECT') { this.selOpenAt = 0; this.queue(); } });\n")

from depol import depol

s = depol(s, fr)
open(out_path, "w", encoding="utf-8", newline="\n").write(s)
print("OK", out_path, len(s), "caractères,", len(fr), "traductions FR")
