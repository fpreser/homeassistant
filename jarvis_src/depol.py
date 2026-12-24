"""Dernière étape de build_jarvis.py : retire tout le polonais du fichier livré.

La carte d'origine écrit ses textes en polonais et les traduit à l'exécution. Ici les textes sont
traduits à la construction : le français devient le texte source, l'anglais est indexé par le
français, les commentaires d'origine sont retirés. Le script échoue s'il reste du polonais.
"""
import json
import re
import subprocess

from jstok import tokens

PL_CHARS = re.compile(r"[ąćęłńśźżĄĆĘŁŃŚŹŻ]")

# textes sans traduction dans la carte d'origine
EXTRA = {
    "Przełączniki": "Interrupteurs", "Termostaty i klima": "Thermostats et clim",
    "Czujniki dwustanowe": "Capteurs binaires", "Odkurzacze": "Aspirateurs", "Przyciski": "Boutons",
    "Zdarzenia": "Événements", "Przełączniki pomocnicze": "Interrupteurs virtuels",
    "Pola liczbowe": "Champs numériques", "Listy wyboru": "Listes de choix",
    "Nawilżacze": "Humidificateurs", "Podgrzewacze wody": "Chauffe-eau", "Kalendarze": "Calendriers",
}

# mots polonais à retirer des expressions de reconnaissance des noms d'entités
PL_ALTERNATIVES = (
    "lazien garaz sypial dziec gabinet schody pral ogrod kuch jadal korytar przedpok rano poran wiecz "
    "noc wyj poza swiatl oswietl sufit kinkiet zarowk zyrandol wskaznik kontrolk wentyl oczysz powietrz "
    "podlog lampka lampa bateria dysz stolu drukark komor lodow zamraz piekarn woda kociol zewn "
    "zakonczony gotowa gotowy dzwonek pralka suszarka faza stan zakonczono koniec"
).split()

BINS = (
    "const BIN_KIND = [[/black|noir/i,'noir','#26272b'],[/brown|brun|marron/i,'brun','#9a5a28'],[/green|vert/i,'vert','#2f8a45'],"
    "[/blue|bleu/i,'bleu','#2f6fd0'],[/yellow|jaune/i,'jaune','#e0b21b'],[/gr[ae]y|gris/i,'gris','#8a8a8a'],"
    "[/purple|violet/i,'violet','#7a4fb0'],[/red|rouge/i,'rouge','#c0392b']];\n"
    "const BIN_BY_NAME = [[/recycl/i,'recyclage','#2f8a45'],[/garden|green waste|jardin/i,'déchets verts','#9a5a28'],"
    "[/food|bio|kitchen|organique/i,'déchets organiques','#6d7d2a'],[/metal|plasti|pmc/i,'PMC','#e0b21b'],"
    "[/glass|verre/i,'verre','#2a8a86'],[/paper|card|papier|carton/i,'papier','#2f6fd0'],"
    "[/general|refuse|rubbish|residual|landfill|household|menag/i,'ordures ménagères','#26272b']];\n"
    "const BIN_PRESETS = [];\n"
)

WMO = (
    "const wmo = k => { k = +k; return k === 0 ? 'dégagé' : k <= 2 ? 'peu nuageux' : k === 3 ? 'nuageux' : "
    "k === 45 || k === 48 ? 'brouillard' : k >= 51 && k <= 57 ? 'bruine' : k >= 61 && k <= 67 ? 'pluie' : "
    "k >= 71 && k <= 77 ? 'neige' : k >= 80 && k <= 82 ? 'averses' : k >= 95 ? 'orage' : ''; };"
)

HEADER = (
    "// Jarvis — tableau de bord Home Assistant (interface en français, anglais en option)\n"
    "// Adaptation d'« Aura domu » v0.12.1 : https://github.com/krystianokris/aura-domu · licence MIT · (c) 2026 krystianokris\n"
    "// Fichier généré par jarvis_src/build_jarvis.py : ne pas modifier à la main.\n"
)


def _unjs(x):
    return re.sub(r"\\(.)", lambda m: {"n": "\n", "t": "\t"}.get(m.group(1), m.group(1)), x, flags=re.S)


def _quote(value, q):
    value = value.replace("\\", "\\\\").replace("\n", "\\n")
    return q + value.replace(q, "\\" + q) + q


def _one(s, pattern, new, count=1):
    s, n = re.subn(pattern, lambda m: new, s)
    if n != count:
        raise SystemExit(f"ÉCHEC depol : {n} occurrence(s) au lieu de {count} pour {pattern[:80]!r}")
    return s


def _english(s):
    """Dictionnaire EN d'origine (clé polonaise → anglais), lu avec node."""
    start = s.index("const EN = {")
    block = s[start:s.index("\n};", start) + 3]
    code = block + "\nprocess.stdout.write(JSON.stringify(EN));"
    out = subprocess.run(["node", "-"], input=code.encode("utf-8"), capture_output=True, check=True).stdout
    return json.loads(out.decode("utf-8"))


def depol(s, fr):
    fr = {**fr, **EXTRA}
    en = _english(s)

    # ---- dictionnaires et moteur de traduction ----
    en_fr = {}
    for key, value in en.items():
        en_fr.setdefault(fr.get(key, key), value)
    start = s.index("const EN = {")
    end = s.index("const loc = () =>")
    s = (s[:start]
         + "const EN = " + json.dumps(en_fr, ensure_ascii=False) + ";\n"
         + "const T = (text, vars) => {\n"
         "  let out = LANG === 'en' && Object.prototype.hasOwnProperty.call(EN,text) ? EN[text] : text;\n"
         "  if (vars) out = String(out).replace(/\\{(\\w+)\\}/g,(m,k)=>k in vars ? String(vars[k]) : m);\n"
         "  return out;\n};\n"
         + s[end:])
    en_region = (s.index("const EN = {"), s.index("const T = (text, vars)"))

    # ---- code propre au polonais ----
    s = _one(s, r"let LANG = 'pl';", "let LANG = 'fr';")
    s = _one(s, r"const loc = \(\) => [^\n]*;", "const loc = () => LANG === 'en' ? 'en-GB' : 'fr-BE';")
    s = _one(s, r"new Intl\.NumberFormat\('pl-PL',", "new Intl.NumberFormat('fr-BE',")
    s = _one(s, r"new Intl\.Collator\('pl',", "new Intl.Collator('fr',")
    s = _one(s, r"const plN = \(n,a,b,c\) => [^\n]*;",
             "const plN = (n,a,b,c) => `${n} ${T((LANG === 'fr' ? n <= 1 : n === 1) ? a : c)}`;")
    s = _one(s, r"const F1_COUNTRY = \{[^\n]*\};", "const F1_COUNTRY = {};")
    s = _one(s, r"const country = c => [^\n]*;", "const country = c => c;")
    s = _one(s, r"const BIN_KIND = .*?\nconst BIN_PRESETS = [^\n]*\n", BINS) if False else s
    s, n = re.subn(r"const BIN_KIND = [^\n]*\nconst BIN_BY_NAME = [^\n]*\nconst BIN_PRESETS = [^\n]*\n", lambda m: BINS, s)
    if n != 1:
        raise SystemExit("ÉCHEC depol : tableaux des poubelles introuvables")
    s = _one(s, r"const W_ACC = \{[^\n]*\};\n", "")
    s = _one(s, r"LANG === 'fr' \? `Sortez-les \$\{eve\} soir\.` : LANG === 'en' \? `Put them out on \$\{eve\} evening\.` : `[^`]*`;",
             "LANG === 'en' ? `Put them out on ${eve} evening.` : `Sortez-les ${eve} soir.`;")
    s = _one(s, r"const wmo = k => \{[^\n]*?\};", WMO)
    s = _one(s, r"v === 'pl' \|\| v === 'en' \|\| v === 'fr'", "v === 'en' || v === 'fr'")
    s = _one(s, r"/\^pl/\.test\(String\(src\)\.toLowerCase\(\)\) \? 'pl' : ", "")
    s = _one(s, r"setLang\(this\.lang \|\| 'pl'\);", "setLang(this.lang || 'fr');")
    s = _one(s, r"\$\{lang\('pl','Polski'\)\}", "")
    s = _one(s, r"\.replace\(/ł/g,'l'\)", "")
    s = _one(s, r"\(Aura domu\) '", "'")
    s = _one(s, r"const pages = \{[^\n]*\};",
             "const pages = {home:'', rooms:'pieces', climate:'climat', heating:'chauffage', openings:'ouvertures', car:'voiture', "
             "network:'reseau', more:'plus', weather:'meteo', energy:'energie', security:'securite', bins:'poubelles', f1:'f1', settings:'reglages'};")
    s = s.replace("#pokoje/", "#pieces/").replace("'pokoje/'", "'pieces/'")

    # ---- textes, expressions régulières, commentaires ----
    words = "(?:" + "|".join(PL_ALTERNATIVES) + ")"
    out, stack, before = [], [], ""
    pos = 0
    for kind, text in tokens(s):
        in_en = s.find("const EN = {") <= pos < s.find("const T = (text, vars)")
        pos += len(text)
        if kind in ("line", "block"):
            out.append("" if kind == "line" else " ")
            continue
        if kind == "code":
            for i, c in enumerate(text):
                if c == "(":
                    name = re.search(r"(\w+)$", before + text[:i])
                    stack.append(bool(name and name.group(1) in ("T", "plN")) or bool(stack and stack[-1]))
                elif c == ")" and stack:
                    stack.pop()
            before = (before + text)[-20:]
        elif kind == "re":
            text = re.sub(r"\|" + words + r"(?=[|)/])", "", text)
            text = re.sub(r"(?<=[/(])" + words + r"\|", "", text)
            before = ""
        else:
            raw = text[1:-1] if kind == "str" else text
            value = _unjs(raw)
            ambiguous = value.isascii() and (re.fullmatch(r"[a-z.]+", value) or len(value) <= 2)
            if not in_en and value in fr and fr[value] != value and (not ambiguous or (stack and stack[-1])):
                new = fr[value]
                if kind == "str":
                    text = _quote(new, text[0])
                else:
                    text = new.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
            if "/*" in text and "{" in text:
                text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
            before = ""
        out.append(text)
    s = "".join(out)
    s = re.sub(r"\n[ \t]*(?=\n)", "", s)

    left = [line.strip()[:120] for line in s.split("\n") if PL_CHARS.search(line)]
    if left:
        raise SystemExit("ÉCHEC depol : polonais restant :\n" + "\n".join(left[:20]))
    return HEADER + s.lstrip("\n")
