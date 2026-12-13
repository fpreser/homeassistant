import re, json, sys
s = open(sys.argv[1], encoding="utf-8").read()
a = s.index("const EN = {"); b = s.index("\n};", a)
body = s[a + len("const EN = {"):b]
pairs = re.findall(r"'((?:[^'\\]|\\.)*)'\s*:\s*'((?:[^'\\]|\\.)*)'", body)
print(len(pairs))
json.dump(pairs, open(sys.argv[2] + "/pairs.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
uniq = list(dict.fromkeys(v for k, v in pairs))
print("uniques EN", len(uniq))
open(sys.argv[2] + "/en_list.txt", "w", encoding="utf-8").write("\n".join(f"{i}\t{v}" for i, v in enumerate(uniq)))
