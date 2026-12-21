"""Elif – kısa kayıtları (harf adları, tek heceler) net ve uzun okunuşla üretir, telaffuz iyiliği (GOP) ile seçer.

Kullanım:  python tools/fix_weak.py <ses_klasörü> [pay_eşiği]
  Eşik verilmezse tools/short-report.tsv içindeki bütün kısa öğeler, verilirse yalnızca payı eşiğin
  altında kalanlar yeniden üretilir. make_audio.py de kısa öğeler için bu dosyadaki make_short'u kullanır.

Harf adları vurgulu ve uzun ünlüyle okunur (Te -> tˈeː, "Teee"); kısa heceler yavaş okunur.

Ölçüm: fonem tanıyıcının (wav2vec2 xlsr espeak) "en iyi tahmini" kısa hecelerde yanıltıcıdır.
Bunun yerine her adayda hedef fonem dizisinin CTC olasılığı, aynı dizinin bir fonemi
değiştirilmiş/silinmiş bütün rakip dizilerinin olasılığıyla karşılaştırılır:
  pay = min(rakip NLL) - hedef NLL      (> 0: kayıt hedefe, bütün rakiplerden daha yakın)
Aday üretimi: tekli okuma, tekrarlı okumalar ve ön heceli okumalar; tekrarlar CTC zorunlu
hizalama (Viterbi) ile bulunup kesilir.
"""
import os, sys, json, subprocess
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import make_audio as ma

ROOT = ma.ROOT
CONSONANTS = ['b', 't', 'θ', 'dʒ', 'ħ', 'χ', 'd', 'ð', 'r', 'z', 's', 'ʃ', 'dˤ', 'ʕ', 'ɣ', 'f', 'q', 'k',
              'l', 'm', 'n', 'h', 'w', 'j', 'ʔ', 'ɡ', 'x', 'v', 'p']
VOWELS = ['a', 'i', 'u', 'aː', 'iː', 'uː', 'e', 'o', 'ɯ', 'ɛ', 'ɪ', 'ʊ']
SAME = [{'χ', 'x'}, {'ɣ', 'ɡ'}, {'w', 'v'}]          # aynı sayılan sesler
# Uzunluk farkı hata değil; Türkiye usulünde üstün "e/a", esre "i/ı", ötre "u" okunur
SAME_V = [{'a', 'aː', 'e', 'ɛ'}, {'i', 'iː', 'ɯ', 'ɪ'}, {'u', 'uː', 'o', 'ʊ'}]


class Gop:
    def __init__(self, judge):
        self.j, self.torch = judge, judge.torch
        self.vocab = judge.proc.tokenizer.get_vocab()
        self.blank = self.vocab['<pad>']

    def toks(self, ph):
        s = ph.replace('s̪', 's').replace('t̪', 't')
        for ch in 'ˈˌ. ,':
            s = s.replace(ch, '')
        out, i = [], 0
        while i < len(s):
            for L in (3, 2, 1):
                if s[i:i + L] in self.vocab:
                    out.append(s[i:i + L]); i += L; break
            else:
                i += 1  # sözlükte olmayan işaret
        return out

    def logp(self, a22, pad=0.25):
        import scipy.signal as ss
        z = np.zeros(int(22050 * pad), np.float32)
        x = ss.resample_poly(np.concatenate([z, a22, z]), 16000, 22050).astype(np.float32)
        inp = self.j.proc(x, sampling_rate=16000, return_tensors='pt')
        with self.torch.no_grad():
            lg = self.j.model(**inp).logits[0]
        return self.torch.log_softmax(lg, -1)

    def nll_many(self, lp, seqs):
        F = self.torch.nn.functional
        T = lp.shape[0]
        ids = [[self.vocab[t] for t in s] for s in seqs]
        tgt = self.torch.tensor([i for s in ids for i in s], dtype=self.torch.long)
        lens = self.torch.tensor([len(s) for s in ids])
        lpb = lp.unsqueeze(1).expand(T, len(ids), lp.shape[1])
        return F.ctc_loss(lpb, tgt, self.torch.full((len(ids),), T, dtype=self.torch.long), lens,
                          blank=self.blank, reduction='none', zero_infinity=True).numpy()

    def alts(self, seq, name_mode=False):
        out = []
        for k, t in enumerate(seq):
            if t in CONSONANTS:
                if k == 0 and t == 'ʔ':
                    continue          # başta hemze: sesli harfle başlamak da doğru
                grp = next((g for g in SAME if t in g), {t})
                out += [seq[:k] + [c] + seq[k + 1:] for c in CONSONANTS if c not in grp]
                out.append(seq[:k] + seq[k + 1:])   # ünsüz silinmiş
            elif t in VOWELS:
                grp = next((g for g in SAME_V if t in g), {t})
                out += [seq[:k] + [v] + seq[k + 1:] for v in VOWELS if v not in grp]
        return [a for a in out if a and all(x in self.vocab for x in a)]

    def margin(self, a22, seq):
        lp = self.logp(a22)
        al = self.alts(seq)
        if not seq or not al:
            return 0.0, '?'
        n = self.nll_many(lp, [seq] + al)
        worst = int(np.argmin(n[1:]))
        return float(n[1:].min() - n[0]), ''.join(al[worst])

    def align(self, lp, seq):
        """CTC Viterbi zorunlu hizalama: her fonemin (ilk, son) karesi."""
        lp = lp.numpy()
        ids = [self.vocab[t] for t in seq]
        ext = [self.blank]
        for i in ids:
            ext += [i, self.blank]
        T, S = lp.shape[0], len(ext)
        dp = np.full((T, S), -1e30); bp = np.zeros((T, S), np.int32)
        dp[0, 0] = lp[0, ext[0]]
        if S > 1: dp[0, 1] = lp[0, ext[1]]
        for t in range(1, T):
            for s in range(S):
                best, arg = dp[t - 1, s], s
                if s >= 1 and dp[t - 1, s - 1] > best: best, arg = dp[t - 1, s - 1], s - 1
                if s >= 2 and ext[s] != self.blank and ext[s] != ext[s - 2] and dp[t - 1, s - 2] > best:
                    best, arg = dp[t - 1, s - 2], s - 2
                dp[t, s] = best + lp[t, ext[s]]; bp[t, s] = arg
        s = S - 1 if dp[T - 1, S - 1] >= dp[T - 1, S - 2] else S - 2
        path = [0] * T
        for t in range(T - 1, -1, -1):
            path[t] = s; s = bp[t, s]
        spans = {}
        for t, s in enumerate(path):
            if s % 2 == 1:
                k = (s - 1) // 2
                a, b = spans.get(k, (t, t)); spans[k] = (min(a, t), max(b, t))
        return [spans.get(k) for k in range(len(ids))]


def cut_reps(gop, a, unit_seq, lead_seq, k, pad=0.25):
    """lead + unit×k okumasından her tekrarı ayrı aday olarak keser."""
    lp = gop.logp(a, pad)
    seq = lead_seq + unit_seq * k
    sp = gop.align(lp, seq)
    if any(x is None for x in sp):
        return []
    # CTC her sesi 1-2 karelik bir "iğne" ile işaretler; ünlünün asıl süresi iğnenin ötesine uzanır.
    # Bu yüzden tekrarlar, iki iğne arasındaki EN SESSİZ noktadan ayrılır (ünlü kırpılmaz).
    fr = 22050 * 0.02                     # tanıyıcı karesi = 20 ms
    off = int(22050 * pad)
    hop = 110                             # 5 ms enerji penceresi
    en = np.array([np.sqrt(np.mean(a[i:i + hop * 2] ** 2)) for i in range(0, max(1, len(a) - hop * 2), hop)])
    smp = lambda f: int(f * fr) - off
    def quiet(lo, hi):                    # [lo, hi) örnek aralığındaki en sessiz nokta
        lo, hi = max(0, lo // hop), max(lo // hop + 1, min(len(en), hi // hop))
        return (lo + int(np.argmin(en[lo:hi]))) * hop
    out, n0, m = [], len(lead_seq), len(unit_seq)
    for r in range(k):
        first, last = n0 + r * m, n0 + r * m + m - 1
        s = 0 if first == 0 else quiet(smp(sp[first - 1][1] + 1), smp(sp[first][0]))
        e = len(a) if r + 1 == k else quiet(smp(sp[last][1] + 1), smp(sp[last + 1][0]))
        s, e = max(0, s), min(len(a), e)
        if e - s > 22050 * 0.12:
            seg = a[s:e].copy()
            fade = min(220, len(seg) // 4)
            seg[:fade] *= np.linspace(0, 1, fade); seg[-fade:] *= np.linspace(1, 0, fade)
            out.append(seg)
    return out


LONG = {'ɛ': 'eː', 'e': 'eː', 'æ': 'æː', 'ɪ': 'iː', 'i': 'iː', 'a': 'aː', 'ɯ': 'ɯː', 'u': 'uː', 'ʊ': 'uː', 'o': 'oː', 'œ': 'œː', 'y': 'yː'}


def name_long(voice, name):
    """Harf adı: vurgulu ve vurgulu ünlüsü uzatılmış (Te -> tˈeː, "Teee")."""
    ph = ''.join(''.join(w) for w in voice.phonemize(name + '.')).replace('.', '').strip()
    if 'ˈ' not in ph:
        k = next(i for i, c in enumerate(ph) if c in LONG)
        ph = ph[:k] + 'ˈ' + ph[k:]
    k = ph.index('ˈ') + 1
    while k < len(ph) and ph[k] not in LONG:
        k += 1
    if k < len(ph) and ph[k + 1:k + 2] != 'ː':
        ph = ph[:k] + LONG[ph[k]] + ph[k + 1:]
    return ph


def gop_seq(gop, ph):
    for a, b in (('ɫ', 'l'), ('ɾ', 'r'), ('ɟ', 'ɡ'), ('c', 'k')):
        ph = ph.replace(a, b)
    return gop.toks(ph)


def candidates(gop, voice, unit, seq, lengths, leads):
    wrap = lambda t: '[[ ' + t + ' ]]'
    out = []
    for ls in lengths:
        for noise in (0.33, 0.5, 0.667):
            out.append(ma.render(voice, wrap(unit), ls, noise))
            for k in (2, 3):
                out += cut_reps(gop, ma.render(voice, wrap(' '.join([unit] * k)), ls, noise), seq, [], k)
            for ld, ldseq in leads:
                out += cut_reps(gop, ma.render(voice, wrap(ld + ' ' + unit + ' ' + unit), ls, noise), seq, ldseq, 2)
    return out


def judge(gop, a, seq, dur_rng):
    """(pay, en yakın rakip, tanınan, uygun_mu). Uygun değil: süre aralık dışı, ünlü duyulmuyor ya da fazladan ses var."""
    a = ma.trim(a)
    dur = len(a) / 22050
    lp = gop.logp(a)
    ids = lp.argmax(-1).tolist()
    inv = {i: t for t, i in gop.vocab.items()}
    got, prev = [], None
    for i in ids:
        t = inv[i]
        if t != prev and t not in ('<pad>', '<s>', '</s>', ' ', '|'):
            got.append(t)
        prev = t
    al = gop.alts(seq)
    if not seq or not al:
        return 0.0, '?', ''.join(got), dur_rng[0] <= dur <= dur_rng[1]
    n = gop.nll_many(lp, [seq] + al)
    m, w = float(n[1:].min() - n[0]), ''.join(al[int(np.argmin(n[1:]))])
    cls = lambda t: next((i for i, g in enumerate(SAME_V) if t in g), t)
    vow = [t for t in seq if t in VOWELS]
    ok = dur_rng[0] <= dur <= dur_rng[1] and len(got) <= len(seq) + 2
    if vow and cls(vow[0]) not in [cls(t) for t in got]:
        ok = False
    return m, w, ''.join(got), ok


def load_mp3(path):
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', path, '-f', 'f32le', '-ac', '1', '-ar', '22050', '-'],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


AR_LEADS = [('wa', ['w', 'a'])]


def make_short(gop, arv, trv, key, names, phon):
    """Kısa öğe (harf adı ya da kısa Arapça hece/kelime) için en net kaydı üretir."""
    if key in names:
        ph = name_long(trv, names[key])
        seq = gop_seq(gop, ph)
        cands = candidates(gop, trv, ph, seq, (1.6, 1.9), [])
        if ph.startswith('ɣ'):             # Ğayn: Türkiye'de yaygın "Gayn" söylenişi ve Arapça ses de denenir
            cands += candidates(gop, trv, 'ɡ' + ph[1:], seq, (1.6, 1.9), [])
            cands += candidates(gop, arv, ph, seq, (1.5, 1.8), AR_LEADS)
        rng = (0.5, 1.1)
    else:
        ph = phon[key]
        seq = gop_seq(gop, ph)
        cands = candidates(gop, arv, ph, seq, (1.8, 2.2, 2.6), AR_LEADS)
        # Medli (uzun ünlülü) hece kısa heceden belirgin uzun kalsın
        rng = (0.6, 1.2) if 'ː' in ph else (0.4, 0.75)
    scored = [judge(gop, c, seq, rng) + (c,) for c in cands]
    pool = [x for x in scored if x[3]] or scored     # uygun aday yoksa en iyisi
    m, w, got, ok, a = max(pool, key=lambda x: x[0])
    return (m, w, got, a), ''.join(seq), len(cands)


def main():
    """Bütün kısa öğeleri yeniden üretir (ya da eşik verilirse yalnızca raporda zayıf kalanları)."""
    rep_path = os.path.join(ROOT, 'tools', 'short-report.tsv')
    rows = [r.split('\t') for r in open(rep_path, encoding='utf-8').read().splitlines() if r and not r.startswith('metin\t')]
    limit = float(sys.argv[2]) if len(sys.argv) > 2 else None
    keys = [r[0] for r in rows if limit is None or float(r[2]) < limit]
    man = json.load(open(os.path.join(ROOT, 'audio', 'manifest.json'), encoding='utf-8'))
    names = json.load(open(os.path.join(ROOT, 'tools', 'speech-texts.json'), encoding='utf-8'))['names']
    phon = json.load(open(os.path.join(ROOT, 'tools', 'phonemes.json'), encoding='utf-8'))
    arv = ma.PiperVoice.load(os.path.join(ma.VOICES, 'ar_JO-clartts-medium.onnx'))
    trv = ma.PiperVoice.load(os.path.join(ma.VOICES, 'tr_TR-dfki-medium.onnx'))
    gop = Gop(ma.Judge())
    done = {r[0]: r for r in rows}
    for key in keys:
        (m, w, got, a), seq, n = make_short(gop, arv, trv, key, names, phon)
        path = os.path.join(ROOT, 'audio', man[key])
        # Mevcut kayıttan daha iyi değilse dokunma
        if os.path.exists(path):
            old = load_mp3(path)
            om, ow, ogot, _ = judge(gop, old, gop_seq(gop, name_long(trv, names[key]) if key in names else phon[key]), (0, 9))
            if om >= m:
                m, w, got, a = om, ow, ogot, None
                print('(mevcut kayıt daha iyi)', end=' ')
        if a is not None:
            ma.write_mp3(a, path)
        dur = len(ma.trim(a if a is not None else load_mp3(path))) / 22050
        done[key] = [key, seq, f'{m:.2f}', w, got, f'{dur:.2f}']
        print('\t'.join(done[key]), flush=True)
    open(rep_path, 'w', encoding='utf-8').write('metin\thedef\tpay\ten_yakın_rakip\ttanınan\tsüre\n' +
                                                '\n'.join('\t'.join(r) for r in done.values()))


if __name__ == '__main__':
    main()
