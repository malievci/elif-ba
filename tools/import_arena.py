"""svg/orijinal_arena_karakterleri.svg içindeki karakterleri js/arena.js'e aktarır.

Her karakter, dosyada <!-- AD --> yorumundan sonra gelen <g transform="translate(x y)"> grubudur.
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
assert len(out) == 10, sorted(out)
js = ("'use strict';\n/* Arena Kahramanları: svg/orijinal_arena_karakterleri.svg dosyasından üretilmiştir.\n"
      "   Elle düzenlemeyin; SVG'yi değiştirip  python tools/import_arena.py  çalıştırın. */\n"
      "const ARENA_ART = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
io.open(os.path.join(ROOT, 'js', 'arena.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(len(out), 'karakter:', ', '.join(out))
