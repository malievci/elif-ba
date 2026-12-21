"""Elif – ses dosyalarını üretir (Piper TTS, açık kaynak, çevrimdışı).

Kullanım:
  pip install piper-tts
  node tools/speech-texts.js
  python tools/make_audio.py <ses_klasörü>
    <ses_klasörü> içinde şu modeller olmalı (https://huggingface.co/rhasspy/piper-voices):
      ar_JO-clartts-medium.onnx(.json)  – Klasik Arapça, erkek ses, CC BY 4.0 (ClArTTS)
      tr_TR-dfki-medium.onnx(.json)     – Türkçe, erkek ses, CC BY-NC-SA 4.0 (DFKI)
  ffmpeg PATH'te olmalı.

Çıktı: audio/v/*.mp3 ve audio/manifest.json  ({ "metin": "v/dosya.mp3" })

Arapça metin espeak'e bırakılmaz: tek başına yazılan harekeli harfleri (بَ) harf adı
gibi okuduğu için, harekeli yazım burada kurallarla doğrudan fonemlere çevrilir.
"""
import hashlib, json, os, subprocess, sys, tempfile, wave, warnings
import numpy as np
warnings.filterwarnings('ignore')
from piper import PiperVoice, SynthesisConfig

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICES = sys.argv[1] if len(sys.argv) > 1 else 'voices'
OUT = os.path.join(ROOT, 'audio', 'v')

# espeak-ng'nin (ClArTTS eğitiminde kullanılan) ünsüz gösterimleri
CONS = {
    'ء': 'ʔ', 'أ': 'ʔ', 'إ': 'ʔ', 'ؤ': 'ʔ', 'ئ': 'ʔ', 'آ': 'ʔ',
    'ب': 'b', 'ت': 't', 'ث': 'θ', 'ج': 'dʒ', 'ح': 'ħ', 'خ': 'χ', 'د': 'd', 'ذ': 'ð',
    'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'ʃ', 'ص': 's̪', 'ض': 'dˤ', 'ط': 't̪', 'ظ': 'ð',
    'ع': 'ʕ', 'غ': 'ɣ', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n',
    'ه': 'h', 'و': 'w', 'ي': 'j', 'ة': 't',
}
EMPH = set('صضطظ')
FATHA, KASRA, DAMMA, SUKUN, SHADDA = '\u064E', '\u0650', '\u064F', '\u0652', '\u0651'
AN, IN, UN, DAGGER = '\u064B', '\u064D', '\u064C', '\u0670'
VOW = {FATHA: 'a', KASRA: 'i', DAMMA: 'u', AN: 'an', IN: 'in', UN: 'un'}
SUN = set('تثدذرزسشصضطظلن')


def word_ph(w, first):
    bare = ''.join(c for c in w if c not in VOW and c not in (SUKUN, SHADDA, DAGGER))
    if bare == 'الله':  # Allah lafzı
        vow = VOW.get(w[-1], '')
        return ('ʔa' if first else '') + 'llˈaːh' + vow
    out, i, n = [], 0, len(w)
    # Harf-i tarif (ال)
    if w.startswith('ال'):
        out.append('ʔa' if first else '')
        nxt = w[2] if len(w) > 2 else ''
        i = 2
        if w[2:3] in (SUKUN,):  # الْ (kameri)
            out.append('l'); i = 3
        elif nxt in SUN:       # şemsi: ل okunmaz, sonraki harf şeddeli gelir
            pass
        else:
            out.append('l')
    while i < n:
        c = w[i]; i += 1
        if c in ('ا', 'ى'):
            continue  # uzatma aşağıda ele alınır; tek başına elif okunmaz
        if c == DAGGER:
            out.append('aː'); continue
        if c not in CONS:
            continue
        ph = CONS[c]
        if c == 'ة' and not (i < n and w[i] in VOW):
            continue  # vakıfta yuvarlak te okunmaz
        marks = ''
        while i < n and w[i] in VOW or (i < n and w[i] in (SUKUN, SHADDA, DAGGER)):
            marks += w[i]; i += 1
        if SHADDA in marks:
            ph = ph + ph
        v = next((VOW[m] for m in marks if m in VOW), '')
        if DAGGER in marks:
            v = 'aː'
        # Uzatma (med) harfleri
        if v == 'a' and i < n and w[i] in ('ا', 'ى') and (i + 1 >= n or w[i + 1] not in VOW):
            v = 'aː'; i += 1
        elif v == 'i' and i < n and w[i] == 'ي' and (i + 1 >= n or w[i + 1] not in VOW and w[i + 1] != SHADDA):
            v = 'iː'; i += 1
        elif v == 'u' and i < n and w[i] == 'و' and (i + 1 >= n or w[i + 1] not in VOW and w[i + 1] != SHADDA):
            v = 'uː'; i += 1
        elif v == 'an' and i < n and w[i] == 'ا':
            i += 1
        if c in EMPH and v:
            v = v[0] + '.n' if v in ('an', 'in', 'un') else v + '.'
        out.append(ph + v)
    s = ''.join(out)
    # Vurgu (espeak gibi): ilk sesli harften hemen önce
    for k, ch in enumerate(s):
        if ch in 'aiu':
            s = s[:k] + 'ˈ' + s[k:]
            break
    return s


def ar_ph(text):
    ws = text.split()
    return ' '.join(word_ph(w, k == 0) for k, w in enumerate(ws))


def fname(prefix, text):
    return prefix + hashlib.md5(text.encode('utf-8')).hexdigest()[:10] + '.mp3'


def render(voice, text, length, noise=0.5):
    """Piper çıktısı (float32, 22050 Hz)."""
    cfg = SynthesisConfig(length_scale=length, noise_scale=noise, noise_w_scale=0.4)
    return np.concatenate([c.audio_float_array for c in voice.synthesize(text, syn_config=cfg)])


def trim(a, sr=22050):
    fr = int(sr * 0.005)
    en = np.array([np.sqrt(np.mean(a[i:i + fr] ** 2)) for i in range(0, max(1, len(a) - fr), fr)])
    on = np.where(en > max(1e-4, en.max() * 0.02))[0]
    if not len(on):
        return a
    return a[max(0, on[0] * fr - int(0.03 * sr)): min(len(a), (on[-1] + 1) * fr + int(0.06 * sr))]


def write_mp3(a, path, sr=22050):
    a = trim(a, sr)
    # Ses seviyesi: konuşulan kısmın ortalama gücüne göre eşitlenir (kısa heceler de net duyulsun),
    # tepe değeri -0.5 dB'yi geçmez.
    fr = int(sr * 0.02)
    en = np.array([np.sqrt(np.mean(a[i:i + fr] ** 2)) for i in range(0, max(1, len(a) - fr), fr)])
    act = en[en > en.max() * 0.25] if len(en) else np.array([1.0])
    rms = float(np.sqrt(np.mean(act ** 2))) if len(act) else 1.0
    a = a * min(0.2 / max(rms, 1e-6), 0.94 / max(1e-6, np.abs(a).max()))
    pre, post = np.zeros(int(0.05 * sr), np.float32), np.zeros(int(0.12 * sr), np.float32)
    a = np.concatenate([pre, a.astype(np.float32), post])
    with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as tf:
        tmp = tf.name
    with wave.open(tmp, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp, '-af', 'afade=t=in:d=0.01', '-ac', '1',
                    '-b:a', '48k', path], check=True)
    os.remove(tmp)


# ---- Kısa öğeler için fonem tanıyıcı (seçim fix_weak.py içinde) ----
# Piper, çok kısa girdilerde (tek hece, tek harf adı) baştaki ünsüzü zayıf ve ünlüyü kısa üretiyor;
# bu yüzden kısa öğelerin adayları üretilip telaffuz iyiliğine göre seçilir (fix_weak.make_short).
class Judge:
    def __init__(self):
        import torch
        from transformers import AutoProcessor, AutoModelForCTC
        mid = 'facebook/wav2vec2-xlsr-53-espeak-cv-ft'
        self.torch = torch
        self.proc = AutoProcessor.from_pretrained(mid)
        self.model = AutoModelForCTC.from_pretrained(mid).eval()
        self.vocab = {i: t for t, i in self.proc.tokenizer.get_vocab().items()}

    def frames(self, a22):
        import scipy.signal as ss
        x = ss.resample_poly(a22, 16000, 22050).astype(np.float32)
        inp = self.proc(x, sampling_rate=16000, return_tensors='pt')
        with self.torch.no_grad():
            ids = self.model(**inp).logits[0].argmax(-1).tolist()
        return [self.vocab[i] for i in ids]

    def text(self, a22):
        pad = np.zeros(4000, np.float32)
        out, prev = [], None
        for t in self.frames(np.concatenate([pad, a22, pad])):
            if t != prev and t not in ('<pad>', '<s>', '</s>'):
                out.append(t)
            prev = t
        return ''.join(out).replace(' ', '')


def norm(p):
    p = p.replace('s̪', 's').replace('t̪', 't').replace('dˤ', 'd').replace('dʒ', 'ʒ').replace('tʃ', 'ʃ')
    return ''.join(c for c in p if c not in 'ˈˌː. ,')


def main():
    data = json.load(open(os.path.join(ROOT, 'tools', 'speech-texts.json'), encoding='utf-8'))
    os.makedirs(OUT, exist_ok=True)
    arv = PiperVoice.load(os.path.join(VOICES, 'ar_JO-clartts-medium.onnx'))
    trv = PiperVoice.load(os.path.join(VOICES, 'tr_TR-dfki-medium.onnx'))
    manifest, phon = {}, {}
    jobs = []
    for key, name in data['names'].items():          # harf adları: Türkçe okunuş
        jobs.append((trv, key, name + '.', 'n', 1.1))
    for t in data['ar']:
        ph = ar_ph(t)
        phon[t] = ph
        n = len(t.split())
        length = 1.25 if len(norm(ph)) <= 5 else (1.15 if n == 1 else 1.08)
        jobs.append((arv, t, '[[ ' + ph + ' ]]', 'a', length))
    for t in data['tr']:
        clean = ''.join(ch for ch in t if ch.isalnum() or ch in ' .,!?’\'"-:;()“”%')
        jobs.append((trv, t, clean.strip(), 't', 1.0))
    keep, report = set(), []
    gop = None
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    for k, (v, key, text, pre, length) in enumerate(jobs):
        f = fname(pre, key + '|' + text + '|' + str(length) + '|v4')
        keep.add(f)
        path = os.path.join(OUT, f)
        if not os.path.exists(path):
            short = pre == 'n' or (pre == 'a' and ' ' not in key and len(norm(phon.get(key, ''))) <= 5)
            if short:
                import fix_weak as fw
                gop = gop or fw.Gop(Judge())
                (m, w, got, a), seq, _ = fw.make_short(gop, arv, trv, key, data['names'], phon)
                report.append(f'{key}\t{seq}\t{m:.2f}\t{w}\t{got}\t{len(trim(a)) / 22050:.2f}')
            else:
                a = render(v, text, length)
            write_mp3(a, path)
        manifest[key] = 'v/' + f
        if k % 25 == 0:
            print(k, '/', len(jobs), flush=True)
    if report:
        open(os.path.join(ROOT, 'tools', 'short-report.tsv'), 'w', encoding='utf-8').write(
            'metin\thedef\tpay\ten_yakın_rakip\ttanınan\tsüre\n' + '\n'.join(report))
    for f in os.listdir(OUT):  # artık kullanılmayan dosyalar
        if f not in keep:
            os.remove(os.path.join(OUT, f))
    json.dump(manifest, open(os.path.join(ROOT, 'audio', 'manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    json.dump(phon, open(os.path.join(ROOT, 'tools', 'phonemes.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print('tamam:', len(manifest), 'ses')


if __name__ == '__main__':
    if len(sys.argv) > 2 and sys.argv[2] == '--show':
        for t in json.load(open(os.path.join(ROOT, 'tools', 'speech-texts.json'), encoding='utf-8'))['ar']:
            print(t, '->', ar_ph(t))
        sys.exit(0)
    main()
