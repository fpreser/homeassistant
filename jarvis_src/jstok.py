"""Découpage minimal de JavaScript : code, commentaires, chaînes, gabarits, expressions régulières.

tokens(src) rend une liste [type, texte] dont la concaténation redonne exactement src.
Types : code, line (//), block (/* */), str ('...' ou "..."), tpl (texte d'un gabarit), re.
"""
import re

_KEYWORDS = {"return", "typeof", "case", "in", "of", "delete", "void", "throw", "new", "instanceof", "else", "do", "yield", "await"}


def _regex_possible(prev):
    p = prev.rstrip()
    if not p:
        return True
    if p[-1] in "(,=:[!&|?{};+-*%<>^~":
        return True
    m = re.search(r"([A-Za-z_$][\w$]*)$", p)
    return bool(m and m.group(1) in _KEYWORDS)


def tokens(src):
    out, buf = [], []
    last = ""          # dernier code significatif, pour distinguer division et expression régulière
    stack = []         # profondeur d'accolades de chaque ${ } ouvert dans un gabarit
    i, n = 0, len(src)

    def push(kind, text):
        out.append([kind, text])

    def flush():
        if buf:
            push("code", "".join(buf))
            buf.clear()

    def template(j):
        """Lit le texte d'un gabarit à partir de j ; s'arrête après ` ou ${."""
        k = j
        while k < n:
            if src[k] == "\\":
                k += 2
                continue
            if src[k] == "`":
                return k, "end"
            if src.startswith("${", k):
                return k, "expr"
            k += 1
        raise ValueError(f"gabarit non fermé à {j}")

    def read_template(j):
        k, how = template(j)
        push("tpl", src[j:k])
        if how == "end":
            buf.append("`")
            return k + 1, "`"
        buf.append("${")
        stack.append(0)
        return k + 2, "{"

    while i < n:
        c = src[i]
        if src.startswith("//", i):
            flush()
            k = src.find("\n", i)
            k = n if k < 0 else k
            push("line", src[i:k])
            i = k
        elif src.startswith("/*", i):
            flush()
            k = src.index("*/", i + 2) + 2
            push("block", src[i:k])
            i = k
        elif c in "'\"":
            flush()
            k = i + 1
            while src[k] != c:
                k += 2 if src[k] == "\\" else 1
            push("str", src[i:k + 1])
            i, last = k + 1, "x"
        elif c == "`":
            buf.append("`")
            flush()
            i, last = read_template(i + 1)
        elif c == "/" and _regex_possible(last):
            flush()
            k, cls = i + 1, False
            while cls or src[k] != "/":
                if src[k] == "\\":
                    k += 1
                elif src[k] == "[":
                    cls = True
                elif src[k] == "]":
                    cls = False
                elif src[k] == "\n":
                    raise ValueError(f"expression régulière non fermée à {i}")
                k += 1
            k += 1
            while k < n and src[k].isalpha():
                k += 1
            push("re", src[i:k])
            i, last = k, "x"
        elif c == "}" and stack and stack[-1] == 0:
            stack.pop()
            buf.append("}")
            flush()
            i, last = read_template(i + 1)
        else:
            if stack and c == "{":
                stack[-1] += 1
            elif stack and c == "}":
                stack[-1] -= 1
            buf.append(c)
            if not c.isspace():
                last = (last + c)[-12:]
            elif last and not last.endswith(" "):
                last += " "
            i += 1
    flush()
    return out
