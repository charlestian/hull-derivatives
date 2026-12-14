// 第26章：奇异期权（障碍期权敲出模拟器 + 亚式期权 vs 欧式期权均价平滑实验）
window.LAB_CHAPTERS.ch26 = {
  badge: "2个实验",
  shortTitle: "第26章 · 奇异期权",
  html: `
  <div class="ch-banner">
    <h2>第26章 · 奇异期权（Exotic Options）</h2>
    <p>亲眼见证障碍红线一触即失效的“敲出魔法”，以及亚式均价如何抹平毛刺、把期权费直接砍掉四成</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c26-p1">① 障碍期权敲出模拟器</button>
    <button class="tab" data-t="c26-p2">② 亚式 vs 欧式均价平滑对比</button>
  </div>

  <!-- TAB 1: BARRIER OPTION KNOCK-OUT SIMULATOR -->
  <section id="c26-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>多条股价路径 vs 障碍红线 H（触碰即敲出失效）</h3>
          <span class="scrub-chip">👆 左右滑动调节障碍价 H</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">普通香草看涨价</div><div class="nm b" id="c26-kvan">$12.34</div></div>
          <div class="metric"><div class="lb">敲出期权价 (KO)</div><div class="nm g" id="c26-kko">$2.22</div></div>
          <div class="metric"><div class="lb">敲入期权价 (KI)</div><div class="nm a" id="c26-kki">$10.11</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c26-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>未触线且盈利（存活路径）</span>
          <span><i class="dot" style="background:#1a73e8"></i>未触线但虚值</span>
          <span><i class="dot" style="background:#c5221f"></i>触碰障碍 H（立刻敲出作废 ✕）</span>
        </div>
        <div class="insight g" id="c26-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🚧 障碍期权参数台（S₀=100 · K=100 · T=1年）</h3></div>
        <div class="seg">
          <button class="sb on" data-c26type="uo">⬆️ 向上敲出看涨 (Up-and-Out)</button>
          <button class="sb" data-c26type="do">⬇️ 向下敲出看涨 (Down-and-Out)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c26-reseed">🎲 换一批随机路径</button>
          <button class="chip" id="c26-preclose">⚠️ 贴近现价高危区</button>
          <button class="chip" id="c26-prefar">🛡️ 远离现价（趋近香草）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🚧 障碍价格红线 H（核心参数）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c26-hv">$130</span></div><input type="range" id="c26-h" min="105" max="175" step="1" value="130"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 标的年化波动率 σ</span><span class="val-pill" id="c26-sigv">25%</span></div><input type="range" id="c26-sig" min="10" max="50" step="1" value="25"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c26-rv">5.0%</span></div><input type="range" id="c26-r" min="0" max="10" step="0.5" value="5"></div>
        <div class="step-card">
          <div class="step-badge">=</div>
          <div><b>平价铁律：</b>任意时刻必有 <b>香草价 = 敲出价 (KO) + 敲入价 (KI)</b>。观察下方数值验证：<span id="c26-parity" style="font-weight:700;color:#0b57d0"></span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: ASIAN VS EUROPEAN OPTION -->
  <section id="c26-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>实时股价 S(t) vs 累计均价 S̄(t)（均价天然抗毛刺）</h3>
          <span class="scrub-chip">👆 左右滑动推进时间 t</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">欧式香草看涨价</div><div class="nm b" id="c26-keur">$10.10</div></div>
          <div class="metric"><div class="lb">亚式均价看涨价</div><div class="nm g" id="c26-kasi">$5.62</div></div>
          <div class="metric"><div class="lb">亚式省下保费</div><div class="nm a" id="c26-ksave">-44.4%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c26-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>标的瞬时股价 S(t)（剧烈上下晃动）</span>
          <span><i class="dot" style="background:#137333"></i>亚式累计均价 S̄(t)（丝滑稳健）</span>
          <span><i class="dot" style="background:#b06000"></i>执行价格 K</span>
        </div>
        <div class="insight" id="c26-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌏 亚式均价期权实验室（默认书例 26-3）</h3></div>
        <div class="chips">
          <button class="chip play" id="c26-newpath">🎲 生成新股价路径</button>
          <button class="chip" id="c26-book263">📖 恢复书例 26-3 (S₀=50, σ=40%)</button>
          <button class="chip" id="c26-spike">⚡ 模拟尾盘恶意拉升</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 观察时间进度 t（共 1 年）</span><span class="val-pill" id="c26-tv">1.00 年</span></div><input type="range" id="c26-t" min="0.05" max="1.00" step="0.01" value="1.00"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 股票年化波动率 σ</span><span class="val-pill" id="c26-asigv">40%</span></div><input type="range" id="c26-asig" min="10" max="65" step="1" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K（期初股价 S₀ = 50）</span><span class="val-pill" id="c26-akv">$50</span></div><input type="range" id="c26-ak" min="35" max="65" step="1" value="50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c26-arv">10.0%</span></div><input type="range" id="c26-ar" min="0" max="15" step="0.5" value="10"></div>
        <div class="step-card">
          <div class="step-badge">σ</div>
          <div><b>有效波动率塌缩：</b>原波动率 <b id="c26-rawsig">40.0%</b> → 连续算术均价等效波动率仅 <b id="c26-effsig" style="color:#137333">23.5%</b>（约打 0.58 折！），这就是亚式期权大降价的数学真相。</div>
        </div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // Self-contained normal CDF
    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }

    function bsmCall(S, K, r, q, sig, T) {
      if (T <= 1e-8 || sig <= 1e-8) return Math.max(0, S * Math.exp(-q * T) - K * Math.exp(-r * T));
      const sqT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r - q + 0.5 * sig * sig) * T) / (sig * sqT);
      const d2 = d1 - sig * sqT;
      return S * Math.exp(-q * T) * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
    }

    // Exact Hull (26.9) / Reiner-Rubinstein continuous barrier call formulas (q=0)
    function barrierCallPrices(type, S, K, H, r, sig, T) {
      const van = bsmCall(S, K, r, 0, sig, T);
      const s2 = sig * sig, sqT = Math.sqrt(T);
      const lam = (r + s2 / 2) / s2;

      if (type === 'do') {
        if (H >= S) return { van, ko: 0, ki: van };
        if (H <= K) {
          const y = Math.log((H * H) / (S * K)) / (sig * sqT) + lam * sig * sqT;
          const cdi = S * Math.pow(H / S, 2 * lam) * normCDF(y) - K * Math.exp(-r * T) * Math.pow(H / S, 2 * lam - 2) * normCDF(y - sig * sqT);
          const ki = Math.max(0, Math.min(van, cdi));
          return { van, ko: Math.max(0, van - ki), ki };
        } else {
          const x1 = Math.log(S / H) / (sig * sqT) + lam * sig * sqT;
          const y1 = Math.log(H / S) / (sig * sqT) + lam * sig * sqT;
          const cdo = S * normCDF(x1) - K * Math.exp(-r * T) * normCDF(x1 - sig * sqT)
            - S * Math.pow(H / S, 2 * lam) * normCDF(y1)
            + K * Math.exp(-r * T) * Math.pow(H / S, 2 * lam - 2) * normCDF(y1 - sig * sqT);
          const ko = Math.max(0, Math.min(van, cdo));
          return { van, ko, ki: Math.max(0, van - ko) };
        }
      } else {
        // Up-and-Out Call (H > S)
        if (H <= S || H <= K) return { van, ko: 0, ki: van };
        const x1 = Math.log(S / H) / (sig * sqT) + lam * sig * sqT;
        const y = Math.log((H * H) / (S * K)) / (sig * sqT) + lam * sig * sqT;
        const y1 = Math.log(H / S) / (sig * sqT) + lam * sig * sqT;
        const cui = S * normCDF(x1) - K * Math.exp(-r * T) * normCDF(x1 - sig * sqT)
          - S * Math.pow(H / S, 2 * lam) * (normCDF(-y) - normCDF(-y1))
          + K * Math.exp(-r * T) * Math.pow(H / S, 2 * lam - 2) * (normCDF(-y + sig * sqT) - normCDF(-y1 + sig * sqT));
        const ki = Math.max(0, Math.min(van, cui));
        return { van, ko: Math.max(0, van - ki), ki };
      }
    }

    // Turnbull-Wakeman moment-matching approximation for continuous arithmetic Asian Call (Hull 26.13)
    function asianCallTW(S0, K, r, sig, T) {
      const m1 = Math.abs(r) < 1e-6 ? S0 : S0 * (Math.exp(r * T) - 1) / (r * T);
      const s2 = sig * sig;
      let m2;
      if (Math.abs(r) < 1e-5) {
        m2 = (2 * S0 * S0 / (s2 * s2 * T * T)) * (Math.exp(s2 * T) - 1 - s2 * T);
      } else {
        const term1 = (2 * Math.exp((2 * r + s2) * T) * S0 * S0) / ((r + s2) * (2 * r + s2) * T * T);
        const term2 = (2 * S0 * S0 / (r * T * T)) * (1 / (2 * r + s2) - Math.exp(r * T) / (r + s2));
        m2 = term1 + term2;
      }
      const effVar = Math.max(1e-8, Math.log(Math.max(m2 / (m1 * m1), 1 + 1e-8)) / T);
      const effSig = Math.sqrt(effVar);
      // Black formula with F0 = m1
      const sqT = Math.sqrt(T);
      const d1 = (Math.log(m1 / K) + 0.5 * effVar * T) / (effSig * sqT);
      const d2 = d1 - effSig * sqT;
      const price = Math.exp(-r * T) * (m1 * normCDF(d1) - K * normCDF(d2));
      return { price: Math.max(0, price), m1, effSig };
    }

    // Deterministic mulberry32 PRNG + Box-Muller
    function makePRNG(seed) {
      let a = seed >>> 0;
      const rand = () => {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      return () => {
        const u1 = Math.max(1e-9, rand()), u2 = rand();
        return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
      };
    }

    // Pre-generate standard normal shock matrices so changing H/sig animates smoothly
    let seed1 = 202601, shocks1 = [];
    const N_PATHS = 12, N_STEPS = 100;
    function regenShocks1() {
      const nrm = makePRNG(seed1);
      shocks1 = Array.from({ length: N_PATHS }, () => Array.from({ length: N_STEPS }, () => nrm()));
    }
    regenShocks1();

    let bType = 'uo'; // 'uo' or 'do'

    function configureBarrierRange() {
      const hEl = $('c26-h');
      if (bType === 'uo') {
        hEl.min = 105; hEl.max = 175;
        if (+hEl.value < 105 || +hEl.value > 175) hEl.value = 130;
      } else {
        hEl.min = 50; hEl.max = 98;
        if (+hEl.value < 50 || +hEl.value > 98) hEl.value = 85;
      }
    }

    function drawBarrier() {
      const H = +$('c26-h').value, sig = +$('c26-sig').value / 100, r = +$('c26-r').value / 100;
      ['c26-h', 'c26-sig', 'c26-r'].forEach(id => paintRange($(id)));
      const S0 = 100, K = 100, T = 1.0, dt = T / N_STEPS;

      $('c26-hv').textContent = '$' + H.toFixed(0);
      $('c26-sigv').textContent = (sig * 100).toFixed(0) + '%';
      $('c26-rv').textContent = (r * 100).toFixed(1) + '%';

      const res = barrierCallPrices(bType, S0, K, H, r, sig, T);
      $('c26-kvan').textContent = '$' + res.van.toFixed(2);
      $('c26-kko').textContent = '$' + res.ko.toFixed(2);
      $('c26-kki').textContent = '$' + res.ki.toFixed(2);
      $('c26-parity').textContent = `$${res.ko.toFixed(2)} + $${res.ki.toFixed(2)} = $${(res.ko + res.ki).toFixed(2)} (香草 $${res.van.toFixed(2)})`;

      // Build paths & check knock-out
      let knockedCount = 0, aliveItmCount = 0;
      const paths = shocks1.map(zs => {
        const pts = [S0];
        let hitIdx = -1;
        for (let i = 0; i < N_STEPS; i++) {
          const prev = pts[i];
          const next = prev * Math.exp((r - 0.5 * sig * sig) * dt + sig * Math.sqrt(dt) * zs[i]);
          pts.push(next);
          if (hitIdx === -1) {
            if (bType === 'uo' && next >= H) hitIdx = i + 1;
            if (bType === 'do' && next <= H) hitIdx = i + 1;
          }
        }
        if (hitIdx !== -1) knockedCount++;
        else if (pts[N_STEPS] > K) aliveItmCount++;
        return { pts, hitIdx };
      });

      const discountPct = res.van > 0 ? (1 - res.ko / res.van) * 100 : 0;
      const st = $('c26-story1');
      if (knockedCount >= 7) {
        st.className = 'insight r';
        st.innerHTML = `<b>💥 大面积敲出！</b>12 条模拟路径中有 <b>${knockedCount} 条</b>中途触碰红线 $${H} 直接作废！因此敲出期权只值 <b>$${res.ko.toFixed(2)}</b>（比香草便宜 <b>${discountPct.toFixed(0)}%</b>），大部分价值跑进了敲入期权（$${res.ki.toFixed(2)}）。`;
      } else if (knockedCount === 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 红线远离战场：</b>12 条路径全员幸存（0 条敲出），其中 <b>${aliveItmCount} 条</b>到期盈利！此时敲出期权价 <b>$${res.ko.toFixed(2)}</b> 非常接近普通香草 <b>$${res.van.toFixed(2)}</b>。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>🚧 障碍筛选效应：</b>12 条路径里 <b>${knockedCount} 条</b>碰线作废、<b>${aliveItmCount} 条</b>幸存且盈利。砍掉碰线赔付后，买方只需花 <b>$${res.ko.toFixed(2)}</b>（省下 <b>${discountPct.toFixed(0)}%</b> 期权费）就能博取温和上涨收益！`;
      }

      const { ctx: x, w, h: CH } = prepCanvas('c26-cv1'), P = { l: 48, r: 18, t: 22, b: 30 }, pw = w - P.l - P.r, ph = CH - P.t - P.b;
      const yMin = 45, yMax = 185;
      const X = i => P.l + (i / N_STEPS) * pw;
      const Y = v => P.t + (yMax - Math.max(yMin, Math.min(yMax, v))) / (yMax - yMin) * ph;

      // Grid
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      [50, 80, 100, 130, 160, 180].forEach(v => {
        const yy = Y(v); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v, P.l - 6, yy + 4);
      });
      [0, 0.25, 0.5, 0.75, 1].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t === 0 ? '0' : t.toFixed(2) + '年', X(t * N_STEPS), CH - P.b + 16);
      });

      // Danger zone shading beyond barrier H
      x.fillStyle = 'rgba(197,34,31,.07)';
      if (bType === 'uo') {
        x.fillRect(P.l, P.t, pw, Math.max(0, Y(H) - P.t));
      } else {
        x.fillRect(P.l, Y(H), pw, Math.max(0, (CH - P.b) - Y(H)));
      }

      // Strike K=100 line
      x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(K)); x.lineTo(w - P.r, Y(K)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText('执行价 K=$100', P.l + 5, Y(K) + 13);

      // Draw paths: knocked-out first, then alive
      paths.forEach(({ pts, hitIdx }) => {
        if (hitIdx !== -1) {
          // Alive segment before hit
          x.strokeStyle = 'rgba(197,34,31,.38)'; x.lineWidth = 1.5; x.beginPath();
          for (let i = 0; i <= hitIdx; i++) i ? x.lineTo(X(i), Y(pts[i])) : x.moveTo(X(i), Y(pts[i]));
          x.stroke();
          // Dead tail after hit
          x.strokeStyle = 'rgba(154,160,166,.28)'; x.setLineDash([2, 3]); x.lineWidth = 1.2; x.beginPath();
          for (let i = hitIdx; i <= N_STEPS; i++) i === hitIdx ? x.moveTo(X(i), Y(pts[i])) : x.lineTo(X(i), Y(pts[i]));
          x.stroke(); x.setLineDash([]);
          // Cross marker at breach
          const bx = X(hitIdx), by = Y(H);
          x.strokeStyle = '#c5221f'; x.lineWidth = 2;
          x.beginPath(); x.moveTo(bx - 3.5, by - 3.5); x.lineTo(bx + 3.5, by + 3.5); x.moveTo(bx + 3.5, by - 3.5); x.lineTo(bx - 3.5, by + 3.5); x.stroke();
        }
      });

      paths.forEach(({ pts, hitIdx }) => {
        if (hitIdx === -1) {
          const itm = pts[N_STEPS] > K;
          x.strokeStyle = itm ? 'rgba(19,115,51,.82)' : 'rgba(26,115,232,.55)';
          x.lineWidth = itm ? 2.1 : 1.5;
          x.beginPath();
          for (let i = 0; i <= N_STEPS; i++) i ? x.lineTo(X(i), Y(pts[i])) : x.moveTo(X(i), Y(pts[i]));
          x.stroke();
          x.fillStyle = itm ? '#137333' : '#1a73e8';
          x.beginPath(); x.arc(X(N_STEPS), Y(pts[N_STEPS]), 3, 0, Math.PI * 2); x.fill();
        }
      });

      // Barrier H solid red line + pill
      const yH = Y(H);
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.6;
      x.beginPath(); x.moveTo(P.l, yH); x.lineTo(w - P.r, yH); x.stroke();
      const pillX = P.l + pw * ((H - (+$('c26-h').min)) / Math.max(1, (+$('c26-h').max) - (+$('c26-h').min)));
      drawPill(x, pillX, yH, `障碍红线 H=$${H} · 敲出 ${knockedCount}/12 条 · KO=$${res.ko.toFixed(2)}`, w, P.l, P.r, '#c5221f');
    }

    // ===== TAB 2: ASIAN VS EUROPEAN =====
    let seed2 = 2603, shocks2 = [], tailSpike = false;
    const A_STEPS = 100;
    function regenShocks2() {
      const nrm = makePRNG(seed2);
      shocks2 = Array.from({ length: A_STEPS }, () => nrm());
    }
    regenShocks2();

    function drawAsian() {
      const tCur = +$('c26-t').value, sig = +$('c26-asig').value / 100, K = +$('c26-ak').value, r = +$('c26-ar').value / 100;
      ['c26-t', 'c26-asig', 'c26-ak', 'c26-ar'].forEach(id => paintRange($(id)));
      const S0 = 50, T = 1.0, dt = T / A_STEPS;

      $('c26-tv').textContent = tCur.toFixed(2) + ' 年';
      $('c26-asigv').textContent = (sig * 100).toFixed(0) + '%';
      $('c26-akv').textContent = '$' + K.toFixed(0);
      $('c26-arv').textContent = (r * 100).toFixed(1) + '%';

      const eur = bsmCall(S0, K, r, 0, sig, T);
      const asi = asianCallTW(S0, K, r, sig, T);
      const savePct = eur > 1e-6 ? ((asi.price - eur) / eur) * 100 : 0;

      $('c26-keur').textContent = '$' + eur.toFixed(2);
      $('c26-kasi').textContent = '$' + asi.price.toFixed(2);
      $('c26-ksave').textContent = savePct.toFixed(1) + '%';
      $('c26-rawsig').textContent = (sig * 100).toFixed(1) + '%';
      $('c26-effsig').textContent = (asi.effSig * 100).toFixed(1) + '%';

      // Construct path & running average
      const Spts = [S0], Apts = [S0];
      let sum = S0;
      for (let i = 0; i < A_STEPS; i++) {
        let next = Spts[i] * Math.exp((r - 0.5 * sig * sig) * dt + sig * Math.sqrt(dt) * shocks2[i]);
        if (tailSpike && i >= A_STEPS - 8) {
          next *= 1.045; // artificial last-month manipulation spike
        }
        Spts.push(next);
        sum += next;
        Apts.push(sum / (i + 2));
      }

      const idx = Math.max(1, Math.min(A_STEPS, Math.round(tCur * A_STEPS)));
      const curS = Spts[idx], curA = Apts[idx];
      const eurPay = Math.max(0, Spts[A_STEPS] - K), asiPay = Math.max(0, Apts[A_STEPS] - K);

      const st = $('c26-story2');
      if (tailSpike) {
        st.className = 'insight a';
        st.innerHTML = `<b>⚡ 防尾盘操纵实测！</b>最后几周股价被恶意拉高至 <b>$${Spts[A_STEPS].toFixed(1)}</b>（欧式赔付飙升到 <b>$${eurPay.toFixed(2)}</b>），但全年的亚式均价只微升到 <b>$${Apts[A_STEPS].toFixed(1)}</b>（亚式赔付 <b>$${asiPay.toFixed(2)}</b>）——庄家拉尾盘完全失效！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>📉 均价平滑的魔力：</b>t = ${tCur.toFixed(2)} 年时，瞬时股价 <b>$${curS.toFixed(1)}</b> 上蹿下跳，但累计均价稳稳走在 <b>$${curA.toFixed(1)}</b>！由于均价有效波动率从 <b>${(sig * 100).toFixed(0)}%</b> 骤降到 <b>${(asi.effSig * 100).toFixed(1)}%</b>，亚式期权仅售 <b>$${asi.price.toFixed(2)}</b>，比欧式便宜 <b>${Math.abs(savePct).toFixed(1)}%</b>！`;
      }

      const { ctx: x, w, h: CH } = prepCanvas('c26-cv2'), P = { l: 48, r: 18, t: 22, b: 30 }, pw = w - P.l - P.r, ph = CH - P.t - P.b;
      const allVals = Spts.concat(Apts, [K, S0]);
      const yMin = Math.max(5, Math.floor(Math.min(...allVals) * 0.88 / 5) * 5);
      const yMax = Math.ceil(Math.max(...allVals) * 1.12 / 5) * 5;
      const X = i => P.l + (i / A_STEPS) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 0.25, 0.5, 0.75, 1].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t === 0 ? '0' : t.toFixed(2) + '年', X(t * A_STEPS), CH - P.b + 16);
      });

      // Strike K line
      x.strokeStyle = '#b06000'; x.setLineDash([5, 4]); x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(P.l, Y(K)); x.lineTo(w - P.r, Y(K)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b06000'; x.textAlign = 'left'; x.fillText(`执行价 K=$${K}`, P.l + 5, Y(K) - 5);

      // Pale future preview
      x.strokeStyle = 'rgba(26,115,232,.22)'; x.lineWidth = 1.5; x.beginPath();
      Spts.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v))); x.stroke();
      x.strokeStyle = 'rgba(19,115,51,.22)'; x.lineWidth = 2; x.beginPath();
      Apts.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v))); x.stroke();

      // Shaded smoothing gap up to idx
      x.fillStyle = 'rgba(26,115,232,.09)'; x.beginPath();
      for (let i = 0; i <= idx; i++) i ? x.lineTo(X(i), Y(Spts[i])) : x.moveTo(X(i), Y(Spts[i]));
      for (let i = idx; i >= 0; i--) x.lineTo(X(i), Y(Apts[i]));
      x.closePath(); x.fill();

      // Active S(t)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.2; x.beginPath();
      for (let i = 0; i <= idx; i++) i ? x.lineTo(X(i), Y(Spts[i])) : x.moveTo(X(i), Y(Spts[i]));
      x.stroke();

      // Active Running Average A(t)
      x.strokeStyle = '#137333'; x.lineWidth = 3.2; x.beginPath();
      for (let i = 0; i <= idx; i++) i ? x.lineTo(X(i), Y(Apts[i])) : x.moveTo(X(i), Y(Apts[i]));
      x.stroke();

      // Cursor guide & dots
      const cx = X(idx);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, CH - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, Y(curS), 5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      x.fillStyle = 'rgba(19,115,51,.2)'; x.beginPath(); x.arc(cx, Y(curA), 11, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, Y(curA), 6, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Y(curA), `t=${tCur.toFixed(2)}年 · 瞬时 $${curS.toFixed(1)} vs 均价 $${curA.toFixed(1)}`, w, P.l, P.r, '#137333');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c26type]').forEach(b => b.onclick = () => {
      bType = b.dataset.c26type;
      document.querySelectorAll('[data-c26type]').forEach(x => x.classList.toggle('on', x === b));
      configureBarrierRange();
      drawBarrier();
    });
    $('c26-reseed').onclick = () => { seed1 = (seed1 * 1664525 + 1013904223) >>> 0; regenShocks1(); drawBarrier(); };
    $('c26-preclose').onclick = () => { $('c26-h').value = bType === 'uo' ? 112 : 93; drawBarrier(); };
    $('c26-prefar').onclick = () => { $('c26-h').value = bType === 'uo' ? 165 : 60; drawBarrier(); };
    ['c26-h', 'c26-sig', 'c26-r'].forEach(id => $(id).oninput = drawBarrier);

    // Bind Tab 2
    $('c26-newpath').onclick = () => { tailSpike = false; seed2 = (seed2 * 1664525 + 1013904223) >>> 0; regenShocks2(); drawAsian(); };
    $('c26-book263').onclick = () => { tailSpike = false; $('c26-t').value = 1.00; $('c26-asig').value = 40; $('c26-ak').value = 50; $('c26-ar').value = 10; drawAsian(); };
    $('c26-spike').onclick = () => { tailSpike = true; $('c26-t').value = 1.00; drawAsian(); };
    ['c26-t', 'c26-asig', 'c26-ak', 'c26-ar'].forEach(id => $(id).oninput = drawAsian);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c26-cv1', () => ({ padL: 48, padR: 18, min: +$('c26-h').min, max: +$('c26-h').max, step: 1 }), v => { $('c26-h').value = v; drawBarrier(); });
    bindChartScrub('c26-cv2', () => ({ padL: 48, padR: 18, min: 0.05, max: 1.00, step: 0.01 }), v => { $('c26-t').value = v; drawAsian(); });

    this.onResize = () => { drawBarrier(); drawAsian(); };
    this.onResize();
  }
};
