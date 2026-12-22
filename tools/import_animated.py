"""svg/brawl/*.svg (parçaları adlandırılmış, tek karakterli SVG'ler) → js/arena-anim.js

Beklenen yapı (Gemini ile üretilen dosyalar):
  <g id="karakter-kok" transform="translate(160, 0)">  kök (öteleme atılır, karakter x=0'a ortalanır)
    <g id="bacaklar|govde|sol-kol|sag-kol|silah|bas|gozler" data-pivot="x,y"> parçalar
Dosyalardaki SMIL animasyonları (<animate…>, <animateTransform…>) atılır; hareketi uygulamanın kendi
canlandırma sistemi verir (css/style.css içindeki .ha-* kuralları). Parça eşlemesi:
  bas → ha-head, gozler → ha-eye, kollar → ha-arm (sağda, x>0) / ha-arm2 (solda); dönme noktası data-pivot.
<style> içindeki sınıflar doğrudan özniteliğe çevrilir; id'ler atılır (aynı sayfada birden çok kez çizilebilsin).
Kullanım:  python tools/import_animated.py
"""
import glob, io, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ANIM = re.compile(r'<animate(Transform)?\b[^>]*?(/>|>.*?</animate(Transform)?>)', re.S)


def convert(src):
    css = {}
    for m in re.finditer(r'\.([\w-]+)\s*\{([^}]*)\}', re.search(r'<style>(.*?)</style>', src, re.S).group(1) if '<style>' in src else ''):
        css[m.group(1)] = [tuple(x.strip() for x in d.split(':', 1)) for d in m.group(2).split(';') if ':' in d]
    body = re.search(r'<g id="karakter-kok"[^>]*>(.*)</g>\s*</svg>', src, re.S).group(1)
    body = re.sub(r'<!--.*?-->', '', body, flags=re.S)
    body = ANIM.sub('', body)

    def tag(m):
        t = m.group(0)
        c = re.search(r'\sclass="([^"]*)"', t)
        if c:
            own = set(re.findall(r'\s([a-z-]+)="', t))
            add = ' '.join(f'{k}="{v}"' for cl in c.group(1).split() for k, v in css.get(cl, []) if k not in own)
            t = t.replace(c.group(0), (' ' + add) if add else '')
        g = re.match(r'<g id="([\w-]+)"(?: data-pivot="(-?[\d.]+),(-?[\d.]+)")?', t)
        if g:
            name, px, py = g.group(1), g.group(2), g.group(3)
            cls = {'bas': 'ha-head', 'gozler': 'ha-eye'}.get(name)
            if name in ('sol-kol', 'sag-kol') and px is not None:
                cls = 'ha-arm' if float(px) > 0 else 'ha-arm2'
            t = re.sub(r'\s(id|data-pivot)="[^"]*"', '', t)
            if cls and px is not None:
                t = t.replace('<g', f'<g class="{cls}" style="transform-origin:{px}px {py}px"', 1)
        return t
    body = re.sub(r'<[a-z]+\b[^>]*>', tag, body)
    body = re.sub(r'\s*\n\s*', '', body).strip()
    assert 'class="z' not in body and '<animate' not in body and ' id=' not in body
    for t in re.findall(r'<[a-z]+\s[^>]*>', body):
        names = re.findall(r'\s([a-z-]+)=', t)
        assert len(names) == len(set(names)), t
    return body


out = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'svg', 'brawl', '*.svg'))):
    out[os.path.splitext(os.path.basename(f))[0]] = convert(io.open(f, encoding='utf-8').read())
js = ("'use strict';\n/* Canlandırılabilir kahramanlar: svg/brawl/*.svg dosyalarından üretilmiştir.\n"
      "   Elle düzenlemeyin; SVG'leri değiştirip  python tools/import_animated.py  çalıştırın. */\n"
      "const ANIM_ART = " + json.dumps(out, ensure_ascii=False, indent=1) + ";\n")
io.open(os.path.join(ROOT, 'js', 'arena-anim.js'), 'w', encoding='utf-8', newline='\n').write(js)
print(len(out), 'karakter:', ', '.join(out))
