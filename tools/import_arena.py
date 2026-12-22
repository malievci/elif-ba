"""svg/ dizinindeki karakter çizimlerini js/arena.js'e aktarır.

- orijinal_arena_karakterleri.svg: her karakter <!-- AD --> yorumundan sonra gelen <g transform="translate(x y)"> grubudur.
- gemini-svg.svg: her karakter, isim kartı (class="name-tag3") içeren bir translate grubudur;
  altındaki platform elipsleri ve isim kartı atılır, yalnızca karakter alınır.
Grup, kendi merkezine taşınır; "ink" sınıfı doğrudan çizgi özniteliklerine çevrilir
(böylece sayfadaki başka SVG'lerle çakışmaz ve ejderha binicisi gibi tek başına çizimlerde de çalışır).
Kullanım:  python tools/import_arena.py
"""
import io, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = io.open(os.path.join(ROOT, 'svg', 'orijinal_arena_karakterleri.svg'), encoding='utf-8').read()
INK = 'stroke="#17213c" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"'
out = {}
for m in re.finditer(r'<!--\s*([A-Z]+)\s*-->\s*<g transform="translate\([-\d.]+ [-\d.]+\)">(.*?)\n</g>', src, re.S):
    name, body = m.group(1).lower(), m.group(2)
    body = body.replace('class="ink"', INK)
    body = re.sub(r'\s*\n\s*', '', body)
    out[name] = body

# gemini-svg.svg
g = io.open(os.path.join(ROOT, 'svg', 'gemini-svg.svg'), encoding='utf-8').read()
CLS = {f'class="bs-{w}"': f'stroke="#111" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"' for w in (3, 5, 7)}
for m in re.finditer(r'\n  <g transform="translate\([-\d.]+, [-\d.]+\)">(.*?)\n  </g>', g, re.S):
    body = m.group(1)
    nm = re.search(r'class="name-tag3"[^>]*>([^<]+)<', body)
    if not nm:
        continue
    name = nm.group(1).strip().lower()
    body = re.sub(r'<g transform="translate\(0, 385\)">.*?</g>', '', body, flags=re.S)   # isim kartı
    body = re.sub(r'<ellipse cx="0" cy="3[34]5"[^>]*/>|<ellipse cx="0" cy="340"[^>]*/>', '', body)  # platform
    def fix(tag):
        # Sınıfı özniteliğe çevir; öğede zaten olan öznitelikler (ör. kendi stroke rengi) korunur
        t = tag.group(0)
        for k, v in CLS.items():
            if k in t:
                own = set(re.findall(r'\s([a-z-]+)=', t.replace(k, '')))
                keep = ' '.join(a for a in re.findall(r'[a-z-]+="[^"]*"', v) if a.split('=')[0] not in own)
                t = t.replace(k, keep)
        return t
    body = re.sub(r'<[a-z]+\s[^>]*>', fix, body)
    assert 'class=' not in body and 'url(#' not in body, name
    for tag in re.findall(r'<[a-z]+\s[^>]*>', body):
        names = re.findall(r'\s([a-z-]+)=', tag)
        assert len(names) == len(set(names)), (name, tag)
    out[name] = re.sub(r'\s*\n\s*', '', body).strip()
assert len(out) == 14, sorted(out)
# ---------- Canlandırma için parça grupları ----------
# Her karakterin çizimi üst düzey öğelere bölünür (iç içe <g> tek öğe sayılır) ve öğe sıra numaralarıyla işaretlenir.
# head: baş (boyundan döner), eyes: göz kırpma, arm: silah/el (tutma noktasından döner), ant: anten/çiçek gibi süs.
# Bir grup, son öğesinin yerinde çizilir; göz grubu baş grubunun içinde kalabilir.
PARTS = {
    'zephyra': {'head': ([0, 1, 2, 8], (0, -15)), 'eyes': ([8], (0, -68)), 'arm': ([7], (60, -12))},
    'boltex': {'ant': ([0, 1], (0, -92)), 'eyes': ([4, 5], (0, -36))},
    'vexa': {'eyes': ([2], (0, -62)), 'arm': ([6], (52, -8))},
    'rico': {'head': ([0, 1, 2, 8], (0, -15)), 'arm': ([6, 7], (85, -10))},
    'spiko': {'eyes': ([1, 2], (0, -15)), 'ant': ([5], (0, -100))},
    'korvex': {'eyes': ([2], (-18, -38))},
    'fixie': {'head': ([0, 1, 2, 3], (0, -8)), 'arm': ([7], (80, 0))},
    'turbo': {'head': ([0, 1, 2, 3], (0, -25)), 'eyes': ([2, 3], (0, -78))},
    'nox': {'head': ([0, 1, 2, 6], (0, -15)), 'eyes': ([2], (0, -72)), 'arm': ([5], (100, 12))},
    'meowi': {'head': ([0, 1, 2, 3], (0, -20)), 'eyes': ([2, 3], (0, -60)), 'arm': ([7, 8], (80, 30))},
    'magma': {'head': ([5, 6, 7, 8, 9], (0, 148)), 'eyes': ([7, 8], (0, 112)), 'arm': ([10, 11], (-65, 200))},
    'frost': {'head': ([3, 4, 5, 6, 7, 8, 9, 10, 11], (0, 145)), 'eyes': ([9, 10], (0, 112)), 'arm': ([12, 13], (55, 195))},
    'cyber': {'head': ([0, 1, 2, 3, 4, 5, 6], (0, 128)), 'eyes': ([4, 5, 6], (0, 90)), 'arm': ([10], (36, 175))},
    'echo': {'eyes': ([4, 5, 6, 7], (0, 128)), 'arm': ([9], (68, 157))},
}
CLASS = {'head': 'ha-head', 'eyes': 'ha-eye', 'arm': 'ha-arm', 'ant': 'ha-ant'}
TOK = re.compile(r'<g\b[^>]*>|</g>|<[a-z]+\b[^>]*/>|<[a-z]+\b[^>]*>.*?</[a-z]+>', re.S)

def top_level(body):
    out, cur, depth = [], '', 0
    for m in TOK.finditer(body):
        t = m.group(0); cur += t
        if t.startswith('<g'): depth += 1; continue
        if t == '</g>': depth -= 1
        if depth == 0: out.append(cur); cur = ''
    assert ''.join(out) == body.replace('\n', ''), 'bölme kayıpsız olmalı'
    return out

def group(cls, origin, inner):
    return f'<g class="{cls}" style="transform-origin:{origin[0]}px {origin[1]}px">{inner}</g>'

def animate(name, body):
    els, parts = top_level(body), PARTS.get(name, {})
    for k, (idx, _) in parts.items():
        assert max(idx) < len(els), (name, k)
    head = set(parts['head'][0]) if 'head' in parts else set()
    eyes = parts.get('eyes')
    def emit(indices, inside_head):
        s = ''
        for i in indices:
            if eyes and i in eyes[0] and (i in head) == inside_head:
                if i == max(eyes[0]):
                    s += group('ha-eye', eyes[1], ''.join(els[j] for j in eyes[0]))
                continue
            s += els[i]
        return s
    out = ''
    for i, e in enumerate(els):
        owner = next((k for k, (idx, _) in parts.items() if k != 'eyes' and i in idx), None)
        if owner == 'head':
            if i == max(parts['head'][0]):
                out += group('ha-head', parts['head'][1], emit(sorted(parts['head'][0]), True))
        elif owner:
            if i == max(parts[owner][0]):
                out += group(CLASS[owner], parts[owner][1], ''.join(els[j] for j in parts[owner][0]))
        elif eyes and i in eyes[0]:
            if i == max(eyes[0]):
                out += group('ha-eye', eyes[1], ''.join(els[j] for j in eyes[0]))
        else:
            out += e
    return out

assert set(PARTS) <= set(out), set(PARTS) - set(out)
out = {k: animate(k, v) for k, v in out.items()}

js = ("'use strict';\n/* Arena Kahramanları: svg/ dizinindeki çizimlerden üretilmiştir.\n"
      "   Elle düzenlemeyin; SVG'yi değiştirip  python tools/import_arena.py  çalıştırın. */\n"
      "const ARENA_ART = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
io.open(os.path.join(ROOT, 'js', 'arena.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(len(out), 'karakter:', ', '.join(out))
