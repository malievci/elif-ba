'use strict';
/* =========================================================
   Elif – Ses efektleri (Web Audio) ve seslendirme (Web Speech)
   ========================================================= */

const Sound = {
  ctx: null,
  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  },
  tone(f, t, d, type = 'sine', v = 0.18, f2 = null) {
    const c = this.ctx;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(v, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + d + 0.05);
  },
  play(name) {
    if (typeof App === 'undefined' || !App.S || !App.S.settings.sfx) return;
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + 0.01;
    switch (name) {
      case 'ok': this.tone(784, t, 0.14, 'triangle'); this.tone(1175, t + 0.1, 0.26, 'triangle'); break;
      case 'no': this.tone(240, t, 0.16, 'square', 0.06); this.tone(190, t + 0.12, 0.22, 'square', 0.06); break;
      case 'pop': this.tone(900, t, 0.12, 'sine', 0.25, 180); break;
      case 'tap': this.tone(620, t, 0.06, 'sine', 0.12); break;
      case 'coin': this.tone(988, t, 0.08, 'square', 0.05); this.tone(1319, t + 0.07, 0.2, 'square', 0.05); break;
      case 'win':
        [523, 659, 784, 1047].forEach((f, i) => this.tone(f, t + i * 0.12, 0.3, 'triangle'));
        this.tone(1319, t + 0.5, 0.7, 'triangle', 0.14);
        break;
    }
  }
};

/* Arapça harf adı yazımı → Türkiye'deki okunuşu (ör. بَاء → Be) */
const NAME_OF = Object.fromEntries(LETTERS.map(L => [L.arName, L.name]));

/* Harf adlarının seslendirmesi: sounds/ klasöründeki kayıtlar (Türkiye'deki elif-ba okunuşu: Elif, Be, Te…).
   Harf kimliği → dosya adı (uzantısız). 28_hamzah ve 29_laaa (Hemze, Lamelif) şimdilik kullanılmıyor. */
const LETTER_SOUNDS = {
  alif: '1_alif', ba: '2_baa', ta: '3_taa', tha: '4_thaa', jim: '5_jeem', hha: '6_haa', kha: '7_khaa',
  dal: '8_daal', dhal: '9_zaal', ra: '10_raa', zay: '11_zaa', sin: '12_seen', shin: '13_sheen', sad: '14_saad',
  dad: '15_daad', tta: '16_taah', zza: '17_zhaa', ayn: '18_ain', ghayn: '19_ghain', fa: '20_faa', qaf: '21_qaaf',
  kaf: '22_kaaf', lam: '23_laam', mim: '24_meem', nun: '25_noon', ha: '26_haah', waw: '27_waw', ya: '30_yaa'
};

const Voice = {
  hasSynth: 'speechSynthesis' in window,
  arVoice: null, trVoice: null, map: {}, alt: {}, token: 0, cur: null, lastCancel: 0, unlocked: false, checked: false,

  init() {
    if (this.hasSynth) {
      const load = () => {
        const vs = speechSynthesis.getVoices();
        if (!vs.length) return;
        this.arVoice = this.pick(vs, 'ar');
        this.trVoice = this.pick(vs, 'tr');
        this.checked = true;
      };
      load();
      if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', load);
      else speechSynthesis.onvoiceschanged = load;
      setTimeout(() => { load(); this.checked = true; }, 2000);
    }
    // İsteğe bağlı kayıtlı sesler: audio/manifest.json → { "بَ": "ba.mp3", ... }
    // Harf adlarında sounds/ klasöründeki kayıtlar önceliklidir (manifest gelmese de çalışır)
    const own = () => { const o = {}; LETTERS.forEach(L => { if (LETTER_SOUNDS[L.id]) o[L.arName] = 'sounds/' + LETTER_SOUNDS[L.id] + '.mp3'; }); return o; };
    this.map = own();
    fetch('audio/manifest.json', { cache: 'no-cache' })
      .then(r => (r.ok ? r.json() : {}))
      .then(m => { this.alt = m || {}; this.map = Object.assign({}, m || {}, own()); })
      .catch(() => {});
  },

  pick(vs, lang) {
    const c = vs.filter(v => (v.lang || '').toLowerCase().replace('_', '-').startsWith(lang));
    if (!c.length) return null;
    // Erkek sesler önce (bilinen ses adları), sonra kaliteli sesler
    const MALE = /\b(male|erkek|tolga|maged|tarik|naayf|hamed|shakir|fahed|hamdan|omar|zayd|majed|ahmet|cem|emre)\b/i;
    const FEMALE = /\b(female|kadın|yelda|seda|emel|zeynep|laila|hoda|salma|zariyah|mariam|amira|layla)\b/i;
    const score = v => (MALE.test(v.name) ? 4 : 0) - (FEMALE.test(v.name) ? 2 : 0) +
      (/google|natural|neural|premium|enhanced|siri/i.test(v.name) ? 2 : 0) + (/sa|eg/i.test(v.lang.slice(3)) ? 1 : 0);
    return c.sort((a, b) => score(b) - score(a))[0];
  },

  unlock() {
    if (!this.hasSynth || this.unlocked) return;
    this.unlocked = true;
    try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* yok say */ }
  },

  stop() {
    this.token++;
    if (this.hasSynth) { speechSynthesis.cancel(); this.lastCancel = Date.now(); }
    if (this.cur) { try { this.cur.pause(); } catch (e) { /* yok say */ } this.cur = null; }
  },

  speak(text, lang) {
    return new Promise(res => {
      if (!this.hasSynth || !text) { res(); return; }
      const u = new SpeechSynthesisUtterance(text);
      const v = lang === 'ar' ? this.arVoice : this.trVoice;
      u.lang = v ? v.lang : (lang === 'ar' ? 'ar-SA' : 'tr-TR');
      if (v) u.voice = v;
      u.rate = lang === 'ar' ? App.S.settings.rate : 1;
      u.pitch = 0.9;
      let done = false;
      const fin = () => { if (done) return; done = true; clearTimeout(tm); res(); };
      u.onend = fin; u.onerror = fin;
      const tm = setTimeout(fin, 1500 + text.length * 250);
      const go = () => speechSynthesis.speak(u);
      if (Date.now() - this.lastCancel < 120) setTimeout(go, 80); else go();
    });
  },

  // alt: kayıt açılamazsa (eksik/bozuk dosya) yerine çalınacak yedek kayıt
  file(f, rate = 1, alt = null) {
    return new Promise(res => {
      const a = new Audio(f.startsWith('sounds/') ? f : 'audio/' + f);
      a.playbackRate = rate; a.preservesPitch = true;
      this.cur = a;
      const fail = () => {
        if (alt && alt !== f && this.cur === a) this.file(alt, rate).then(res); else res();
      };
      a.onended = res; a.onerror = fail;
      a.play().catch(() => { if (!a.error) res(); }); // yükleme hatasını onerror ele alır
    });
  },

  // Arapça okuma hızı ayarı kayıtlı seslere de uygulanır (0.8 = kaydın kendi hızı)
  arRate() { return Math.min(1.35, Math.max(0.7, (App.S.settings.rate || 0.8) / 0.8)); },
  _ar(t) {
    if (!t) return Promise.resolve();
    if (this.map[t]) return this.file(this.map[t], NAME_OF[t] ? 1 : this.arRate(), this.alt[t]);
    // Kayıt yoksa harf adı Türkiye'deki okunuşuyla (Be, Te, Şın…) Türkçe sesle söylenir
    if (NAME_OF[t] && this.trVoice) return this.speak(NAME_OF[t], 'tr');
    return this.speak(t, 'ar');
  },
  ar(t) { this.stop(); return this._ar(t); },
  _tr(t) {
    const k = String(t || '');
    return this.map[k] ? this.file(this.map[k]) : this.speak(k, 'tr');
  },
  canTr(t) { return App.S.settings.voiceTr && (!!this.trVoice || (t !== undefined && !!this.map[t])); },
  tr(t) { this.stop(); return this.canTr(t) ? this._tr(t) : Promise.resolve(); },

  async instruct(trText, arText) {
    this.stop();
    const my = this.token;
    if (trText && this.canTr(trText)) await this._tr(trText);
    if (my !== this.token) return;
    if (arText) await this._ar(arText);
  },

  status() {
    const rec = Object.keys(this.map).length;
    if (rec > 100) return { ok: true, text: `🎙️ ${rec} kayıtlı erkek sesi kullanılıyor ✅` };
    if (!this.hasSynth) return { ok: false, text: 'Bu tarayıcı sesli okumayı desteklemiyor.' };
    if (!this.checked) return { ok: true, text: 'Sesler yükleniyor…' };
    const recorded = Object.keys(this.map).length;
    if (this.arVoice) return { ok: true, text: `Arapça ses: ${this.arVoice.name} ✅` + (recorded ? ` · ${recorded} kayıtlı ses` : '') };
    if (recorded) return { ok: true, text: `${recorded} kayıtlı ses dosyası kullanılıyor ✅` };
    return {
      ok: false,
      text: 'Bu cihazda Arapça ses bulunamadı. Android: Ayarlar › Metin okuma çıktısı › Google Metin Okuma › Arapça ses verisini indirin. iPhone/iPad: Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Arapça. Windows: Ayarlar › Zaman ve dil › Konuşma › Ses ekle › Arapça.'
    };
  }
};
