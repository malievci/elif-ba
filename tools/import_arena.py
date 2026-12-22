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
js = ("'use strict';\n/* Arena Kahramanları: svg/ dizinindeki çizimlerden üretilmiştir.\n"
      "   Elle düzenlemeyin; SVG'yi değiştirip  python tools/import_arena.py  çalıştırın. */\n"
      "const ARENA_ART = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
io.open(os.path.join(ROOT, 'js', 'arena.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(len(out), 'karakter:', ', '.join(out))
