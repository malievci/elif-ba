/* Elif – Keskin Nişancı: söylenen harfin hedefini dürbünle vur.
   Yalnızca öğrenilmiş harfler. Rastgele atış ödül getirmez:
   yanlış harfi vurmak can ve harf ustalığı götürür, boşa atış mermi götürür. */
const Sniper = (() => {
  const ROUNDS = 10, AMMO = 14, HEARTS = 3;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function start({ onExit }) {
    const pool = learnedLetters();
    const root = document.createElement('div');
    root.id = 'sn';
    root.innerHTML = `
      <canvas class="sn-c"></canvas>
      <div class="sn-hud">
        <button class="sn-x" aria-label="Çık">✕</button>
        <button class="sn-target"><span>🔊</span><b class="sn-name">…</b><small class="sn-round"></small></button>
        <div class="sn-stat"><span class="sn-hearts"></span><span class="sn-ammo"></span><span>🎯 <b class="sn-hits">0</b></span></div>
      </div>
      <div class="sn-pop"></div>
      <button class="sn-fire" aria-label="Ateş">🎯<b>ATEŞ</b></button>
      <div class="sn-screen"><div class="dg-panel">
        <div class="dg-emoji">🎯</div>
        <h1>Keskin Nişancı</h1>
        <p>Söylediğim harfi dinle, <b>dürbünle</b> o harfin hedefini vur!</p>
        <p class="dg-help">🎯 İlk atışta doğru vurursan <b>altın</b> kazanırsın. ❌ Yanlış harfi vurursan <b>can</b> gider. Boşa atış <b>mermi</b> götürür.</p>
        <p class="dg-help">🖱️ Fareyle nişan al, tıkla · 📱 Parmağınla dürbünü kaydır, ATEŞ'e bas · ⌨️ Ok tuşları + Boşluk</p>
        <button class="btn ok big sn-go">Başla 🎯</button>
        <button class="btn ghost sn-quit">Oyun Parkına dön</button>
      </div></div>`;
    document.body.appendChild(root); document.body.classList.add('dg-on');
    const $ = s => root.querySelector(s);
    const cv = $('.sn-c'), cx = cv.getContext('2d');
    const off = document.createElement('canvas'), ox = off.getContext('2d');
    let W = 0, H = 0, DPR = 1, R = 40, SR = 90;

    const S = { round: 0, hearts: HEARTS, ammo: AMMO, hits: 0, clean: 0, coins: 0, running: false, over: false, t: 0, shots: 0, wrong: 0 };
    const aim = { x: 0, y: 0 }, keys = new Set();
    let targets = [], cur = null, queue = [], flashT = -9, recoil = 0, isTouch = false;
    const holes = [];

    // Hedef sırası: her harf en az bir kez, zor olanlar (zayıf) öne
    function buildQueue() {
      const weak = pool.filter(L => Mastery.eff(L.id) < 80);
      let q = shuffle([...weak, ...pool]);
      while (q.length < ROUNDS) q = q.concat(shuffle(pool));
      // Arka arkaya aynı harf gelmesin
      const out = [];
      for (const L of q) { if (out.length && out[out.length - 1].id === L.id) continue; out.push(L); if (out.length === ROUNDS) break; }
      while (out.length < ROUNDS) out.push(shuffle(pool)[0]);
      return out;
    }

    // Çeldiriciler: önce aynı ailedeki (noktası farklı) harfler
    function distractors(T, n) {
      const fam = (typeof familyOf === 'function' ? familyOf(T.id) || [] : []).map(id => LBY[id]).filter(L => L && L.id !== T.id && pool.includes(L));
      const rest = shuffle(pool.filter(L => L.id !== T.id && !fam.includes(L)));
      const pick = shuffle(fam).concat(rest);
      const out = [];
      for (let i = 0; out.length < n && pick.length; i++) out.push(pick[i % pick.length]);
      return out;
    }

    function layout() {
      DPR = Math.min(2, window.devicePixelRatio || 1);
      W = window.innerWidth; H = window.innerHeight;
      for (const c of [cv, off]) { c.width = W * DPR; c.height = H * DPR; }
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
      R = clamp(Math.min(W, H) * 0.075, 26, 60);
      SR = clamp(Math.min(W, H) * 0.19, 70, 150);
      if (!aim.x) { aim.x = W / 2; aim.y = H / 2; }
    }

    const rows = () => [H * 0.33, H * 0.53, H * 0.73];
    function setupRound() {
      const T = queue[S.round];
      const speed = 1 + S.round * 0.08;
      const per = W < 700 ? 3 : 4;
      const letters = shuffle([T, ...distractors(T, per * 3 - 1)]);
      const rs = rows();
      targets = [];
      rs.forEach((y, ri) => {
        const dir = ri % 2 ? -1 : 1, v = dir * (W * 0.05 + ri * W * 0.012) * speed;
        for (let i = 0; i < per; i++) {
          targets.push({ L: letters[ri * per + i], x: (i + 0.5) * (W / per) + rnd(-10, 10), y, v, up: 0, down: false, born: S.t + ri * 0.15 + i * 0.07, wob: rnd(0, 6) });
        }
      });
      cur = { T, first: true, wrongs: 0 };
      $('.sn-name').textContent = T.name;
      $('.sn-round').textContent = `${S.round + 1}/${ROUNDS}`;
      hud();
      say();
    }
    const say = () => { if (cur) Voice.ar(cur.T.arName); };

    function hud() {
      $('.sn-hearts').innerHTML = '❤️'.repeat(Math.max(0, S.hearts)) + '<i>🖤</i>'.repeat(Math.max(0, HEARTS - S.hearts));
      $('.sn-ammo').innerHTML = `🔫 <b>${S.ammo}</b>`;
      $('.sn-ammo').classList.toggle('low', S.ammo <= 3);
      $('.sn-hits').textContent = S.hits;
    }
    function pop(txt, cls = '') {
      const p = $('.sn-pop'); p.textContent = txt; p.className = 'sn-pop show ' + cls;
      clearTimeout(pop.t); pop.t = setTimeout(() => { p.className = 'sn-pop'; }, 1300);
    }

    // Nişan salınımı (nefes) – küçük, çocuk için adil
    const sway = () => ({ x: Math.sin(S.t * 1.3) * R * 0.12, y: Math.sin(S.t * 1.9 + 1) * R * 0.09 });

    function fire() {
      if (!S.running || S.over || !cur) return;
      if (S.ammo <= 0) return;
      S.ammo--; S.shots++; recoil = 1; flashT = S.t;
      Sound.play('pop');
      const sw = sway(), px = aim.x + sw.x, py = aim.y + sw.y;
      let hit = null;
      for (const t of targets) if (!t.down && t.up > 0.8 && Math.hypot(px - t.x, py - t.y) < R) hit = t;
      if (!hit) {
        holes.push({ x: px, y: py, t: S.t });
        cur.first = false;
        pop('Iska! 💨', 'meh');
        hud();
        if (S.ammo <= 0) setTimeout(() => end('ammo'), 700);
        return;
      }
      hit.down = true; hit.hitT = S.t;
      if (hit.L.id === cur.T.id) {
        S.hits++;
        if (cur.first) {
          S.clean++; S.coins += 2; S.ammo += 1; Mastery.hit(cur.T.id);
          Sound.play('ok'); pop(`🎯 Tam isabet! +2 🪙`, 'good');
        } else {
          Sound.play('ok'); pop('✔️ Buldun! (ilk atışta olmadı, altın yok)', 'meh');
        }
        hud();
        S.round++;
        if (S.round >= ROUNDS) setTimeout(() => end('win'), 900);
        else setTimeout(() => { if (!S.over) setupRound(); }, 1100);
      } else {
        S.hearts--; S.wrong++; cur.first = false; cur.wrongs++;
        Mastery.miss(cur.T.id);
        Sound.play('no');
        pop(`❌ Bu ${hit.L.name}! Aradığın: ${cur.T.name}`, 'bad');
        hud();
        // Doğru hedef parlasın (öğretici ipucu, ödülsüz)
        targets.forEach(t => { if (t.L.id === cur.T.id) t.hint = S.t; });
        setTimeout(say, 900);
        if (S.hearts <= 0) setTimeout(() => end('hearts'), 900);
        else if (S.ammo <= 0) setTimeout(() => end('ammo'), 900);
      }
    }

    // ---- Çizim ----
    function scene(g) {
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      // Gökyüzü ve tepeler
      const sky = g.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#7ec8ff'); sky.addColorStop(0.55, '#c9ecff'); sky.addColorStop(0.56, '#8fd16a'); sky.addColorStop(1, '#4f9a3a');
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      g.fillStyle = '#6dbb55';
      g.beginPath(); g.moveTo(0, H * 0.3);
      for (let x = 0; x <= W; x += 20) g.lineTo(x, H * 0.27 + Math.sin(x * 0.006) * H * 0.04 + Math.sin(x * 0.017) * H * 0.015);
      g.lineTo(W, H); g.lineTo(0, H); g.fill();
      // Bulutlar
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 0; i < 4; i++) {
        const x = ((i * 0.31 * W + S.t * 12 * (i + 1)) % (W + 200)) - 100, y = H * (0.06 + i * 0.045);
        g.beginPath(); g.arc(x, y, 18, 0, 7); g.arc(x + 20, y - 8, 22, 0, 7); g.arc(x + 44, y, 17, 0, 7); g.fill();
      }
      // Raylar ve hedefler
      const rs = rows();
      rs.forEach(y => {
        g.fillStyle = '#8a5a2b'; g.fillRect(0, y + R * 1.25, W, R * 0.32);
        g.fillStyle = '#6b4220'; g.fillRect(0, y + R * 1.57, W, R * 0.12);
      });
      for (const t of targets) drawTarget(g, t);
      // Mermi delikleri
      for (const h of holes) { if (S.t - h.t > 1.5) continue; g.fillStyle = `rgba(40,30,20,${1 - (S.t - h.t) / 1.5})`; g.beginPath(); g.arc(h.x, h.y, 3.5, 0, 7); g.fill(); }
      // Ön tahta çit
      g.fillStyle = '#b07a43'; g.fillRect(0, H * 0.86, W, H * 0.14);
      g.fillStyle = '#8a5a2b'; for (let x = 0; x < W; x += 60) g.fillRect(x, H * 0.86, 6, H * 0.14);
    }
    function drawTarget(g, t) {
      if (t.up <= 0.01) return;
      const k = t.down ? Math.max(0, 1 - (S.t - t.hitT) * 3) : t.up;
      if (k <= 0.01) return;
      const bob = Math.sin(S.t * 3 + t.wob) * 2;
      g.save(); g.translate(t.x, t.y + R * 1.25 + bob);
      // Direk
      g.fillStyle = '#6b4220'; g.fillRect(-3, -R * 1.25 * k, 6, R * 1.25 * k);
      g.translate(0, -R * 1.25 * k); g.scale(1, k);
      // Halkalar
      const ringC = ['#e03131', '#fff', '#e03131', '#fff'];
      ringC.forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(0, 0, R * (1 - i * 0.13), 0, 7); g.fill(); });
      g.lineWidth = 3; g.strokeStyle = '#1b1530'; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke();
      // İpucu parıltısı
      if (t.hint && S.t - t.hint < 2.5 && !t.down) { g.strokeStyle = `rgba(255,212,59,${0.6 + 0.4 * Math.sin(S.t * 12)})`; g.lineWidth = 7; g.beginPath(); g.arc(0, 0, R + 6, 0, 7); g.stroke(); }
      g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, R * 0.56, 0, 7); g.fill();
      g.fillStyle = '#1b1530'; g.font = `700 ${R * 0.78}px "Noto Naskh Arabic", serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(t.L.ch, 0, R * 0.06);
      g.restore();
    }
    function draw() {
      scene(ox);
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.drawImage(off, 0, 0);
      if (!S.running) return;
      // Dürbün
      const sw = sway(), ax = aim.x + sw.x, ay = aim.y + sw.y - recoil * 14, Z = 2.2;
      cx.setTransform(DPR, 0, 0, DPR, 0, 0);
      cx.fillStyle = 'rgba(0,0,0,.35)';
      cx.beginPath(); cx.rect(0, 0, W, H); cx.arc(ax, ay, SR + 8, 0, 7, true); cx.fill();
      cx.save(); cx.beginPath(); cx.arc(ax, ay, SR, 0, 7); cx.clip();
      const sw2 = SR * 2 / Z;
      cx.drawImage(off, (ax - sw2 / 2) * DPR, (ay - sw2 / 2) * DPR, sw2 * DPR, sw2 * DPR, ax - SR, ay - SR, SR * 2, SR * 2);
      const vg = cx.createRadialGradient(ax, ay, SR * 0.7, ax, ay, SR);
      vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.45)');
      cx.fillStyle = vg; cx.fillRect(ax - SR, ay - SR, SR * 2, SR * 2);
      if (S.t - flashT < 0.08) { cx.fillStyle = 'rgba(255,240,180,.55)'; cx.fillRect(ax - SR, ay - SR, SR * 2, SR * 2); }
      cx.restore();
      // Artı işareti
      cx.strokeStyle = '#111'; cx.lineWidth = 2;
      cx.beginPath();
      cx.moveTo(ax - SR, ay); cx.lineTo(ax - 10, ay); cx.moveTo(ax + 10, ay); cx.lineTo(ax + SR, ay);
      cx.moveTo(ax, ay - SR); cx.lineTo(ax, ay - 10); cx.moveTo(ax, ay + 10); cx.lineTo(ax, ay + SR);
      cx.stroke();
      cx.strokeStyle = '#e03131'; cx.beginPath(); cx.arc(ax, ay, 4, 0, 7); cx.stroke();
      cx.lineWidth = 8; cx.strokeStyle = '#1b1530'; cx.beginPath(); cx.arc(ax, ay, SR + 4, 0, 7); cx.stroke();
    }

    // ---- Döngü ----
    let last = performance.now(), raf = 0;
    function frame(now) {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      S.t += dt;
      recoil = Math.max(0, recoil - dt * 6);
      for (const t of targets) {
        if (S.t > t.born) t.up = Math.min(1, t.up + dt * 3);
        t.x += t.v * dt;
        if (t.x > W + R) t.x -= W + 2 * R; else if (t.x < -R) t.x += W + 2 * R;
      }
      const kx = (keys.has('right') ? 1 : 0) - (keys.has('left') ? 1 : 0), ky = (keys.has('down') ? 1 : 0) - (keys.has('up') ? 1 : 0);
      if (kx || ky) { aim.x = clamp(aim.x + kx * W * 0.5 * dt, 0, W); aim.y = clamp(aim.y + ky * H * 0.5 * dt, 0, H); }
      draw();
    }

    // ---- Giriş ----
    const map = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', KeyA: 'left', KeyD: 'right', KeyW: 'up', KeyS: 'down' };
    const kd = e => { if (map[e.code]) { keys.add(map[e.code]); e.preventDefault(); } else if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); if (!e.repeat) fire(); } };
    const ku = e => { if (map[e.code]) keys.delete(map[e.code]); };
    window.addEventListener('keydown', kd); window.addEventListener('keyup', ku);
    // Dokunmatik: göreli sürükleme (parmak dürbünü kapatmaz), fare: doğrudan
    let drag = null;
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse') { aim.x = e.clientX; aim.y = e.clientY; fire(); return; }
      isTouch = true; root.classList.add('touch');
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ax: aim.x, ay: aim.y };
      try { cv.setPointerCapture(e.pointerId); } catch (er) { /* yok */ }
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerType === 'mouse') { aim.x = e.clientX; aim.y = e.clientY; return; }
      if (drag && drag.id === e.pointerId) { aim.x = clamp(drag.ax + (e.clientX - drag.x) * 1.1, 0, W); aim.y = clamp(drag.ay + (e.clientY - drag.y) * 1.1, 0, H); }
    });
    const endDrag = () => { drag = null; };
    cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', endDrag);
    $('.sn-fire').addEventListener('pointerdown', e => { e.preventDefault(); fire(); });
    $('.sn-target').onclick = say;
    $('.sn-x').onclick = () => end('quit');
    $('.sn-quit').onclick = () => exit(false);
    if (matchMedia('(pointer: coarse)').matches) root.classList.add('touch');

    const onResize = () => layout();
    window.addEventListener('resize', onResize);
    layout();
    queue = buildQueue();
    raf = requestAnimationFrame(frame);

    $('.sn-go').onclick = async () => {
      Sound.ensure(); Voice.unlock();
      try { await document.fonts.load(`700 40px "Noto Naskh Arabic"`, 'ابت'); } catch (e) { /* yok */ }
      $('.sn-screen').classList.add('hide');
      S.running = true;
      await Voice.instruct('Söylediğim harfi dürbünle bul ve vur!');
      setupRound();
    };

    function end(why) {
      if (S.over) return;
      S.over = true; S.running = false;
      const win = why === 'win';
      if (win && S.wrong === 0) S.coins += 5;
      App.save();
      Sound.play(win ? 'win' : 'no');
      const title = win ? (S.wrong === 0 ? 'Keskin nişancı! 🏆' : 'Bütün turlar bitti!') : why === 'hearts' ? 'Canların bitti!' : why === 'ammo' ? 'Mermin bitti!' : 'Atış bitti';
      const scr = $('.sn-screen');
      scr.innerHTML = `<div class="dg-panel">
        <div class="dg-emoji">${win ? '🏆' : '🎯'}</div>
        <h1>${title}</h1>
        ${!win && why !== 'quit' ? '<p>Harfleri iyice dinle, acele etme. Tekrar dene!</p>' : ''}
        <div class="dg-res"><span>🎯 ${S.hits}/${ROUNDS} hedef</span><span>⚡ ${S.clean} ilk atışta</span><span>❌ ${S.wrong} yanlış</span><span>🪙 +${S.coins} altın</span></div>
        <button class="btn ok big sn-again">Tekrar 🔁</button>
        <button class="btn ghost sn-out">Oyun Parkına dön</button>
      </div>`;
      scr.classList.remove('hide');
      scr.querySelector('.sn-again').onclick = () => exit(true);
      scr.querySelector('.sn-out').onclick = () => exit(false);
      if (win) Voice.tr(S.wrong === 0 ? 'Harika! Hiç hata yapmadın!' : 'Tebrikler, bütün turları bitirdin!');
    }

    let exited = false;
    function exit(again) {
      if (exited) return; exited = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('resize', onResize);
      Voice.stop();
      root.remove(); document.body.classList.remove('dg-on');
      onExit({ coins: S.coins, again });
    }
    if (/[?&]sndebug/.test(location.search)) window.__sn = { S, aim, get targets() { return targets; }, get cur() { return cur; }, fire, setupRound };
  }
  return { start };
})();
