// 第33章：远期利率模型（远期利率曲线动态演化模拟器 + HJM 无套利漂移锁定演示）
window.LAB_CHAPTERS.ch33 = {
  badge: "2个实验",
  shortTitle: "第33章 · 远期利率模型",
  html: `
  <div class="ch-banner">
    <h2>第33章 · 远期利率模型（HJM & LMM / BGM）</h2>
    <p>把视角从单点短期利率升级为整条远期利率曲线的波浪演化，亲眼见证 HJM 如何用波动率锁死无套利漂移项</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c33-p1">① 远期利率曲线动态演化（33.1–33.2）</button>
    <button class="tab" data-t="c33-p2">② HJM 无套利漂移锁定演示（33.1.1）</button>
  </div>

  <!-- TAB 1: FORWARD CURVE DYNAMIC EVOLUTION -->
  <section id="c33-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>远期利率曲线 F(t, T) 动态演化（单因子平行 vs 双因子扭曲）</h3>
          <span class="scrub-chip">👆 左右滑动演进时间 t</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">演进时间 t</div><div class="nm b" id="c33-m1">0.8 年</div></div>
          <div class="metric"><div class="lb">2年期远期利率</div><div class="nm" id="c33-m2">4.35%</div></div>
          <div class="metric"><div class="lb">10Y − 2Y 期限利差</div><div class="nm g" id="c33-m3">+112 bps</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c33-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>t=0 初始远期利率曲线 F(0,T)</span>
          <span><i class="dot" style="background:#1a73e8"></i>t 时刻演化后远期曲线 F(t,T)</span>
          <span><i class="dot" style="background:#7627bb"></i>LMM 离散远期节点（1Y 步长）</span>
        </div>
        <div class="insight" id="c33-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌊 多因子远期曲线驱动控制台</h3></div>
        <div class="seg">
          <button class="sb on" data-c33fac="two">🎭 双因子（平行 + 斜率扭曲）</button>
          <button class="sb" data-c33fac="one">📏 单因子（纯平行移动）</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c33-play">▶ 播放曲线波浪演化</button>
          <button class="chip" id="c33-shock-steep">📈 陡峭化冲击</button>
          <button class="chip" id="c33-shock-inv">🔄 扭曲倒挂冲击</button>
          <button class="chip" id="c33-reset1">重置 t=0</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 演进时间 t（年）</span><span class="val-pill" id="c33-tv">0.80 年</span></div><input type="range" id="c33-t" min="0" max="3.0" step="0.05" value="0.80"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>↕️ 因子 1：水平平行波动强度</span><span class="val-pill" id="c33-f1v">1.00%</span></div><input type="range" id="c33-f1" min="0.2" max="2.2" step="0.1" value="1.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎭 因子 2：扭曲/蝶形波动强度</span><span class="val-pill" style="background:#f3e8fd;color:#7627bb" id="c33-f2v">1.10%</span></div><input type="range" id="c33-f2" min="0" max="2.2" step="0.1" value="1.1"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>为什么华尔街钟爱多因子 LMM？</b>单因子模型中所有期限的远期利率像一根硬铁丝同步上下移动；加入第 2 因子后，短端加息的同时长端可保持平稳甚至下行，完美定价利差期权与百慕大互换期权！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: HJM NO-ARBITRAGE DRIFT LOCK -->
  <section id="c33-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>HJM 无套利漂移锁定：m(0, T) = s(0, T) · ∫ s(0, τ) dτ</h3>
          <span class="scrub-chip">👆 左右滑动期限 T 看漂移</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">观测期限 T</div><div class="nm b" id="c33-h1">10.0 年</div></div>
          <div class="metric"><div class="lb">强制无套利漂移 m(0,T)</div><div class="nm r" id="c33-h2">+18.0 bps/年</div></div>
          <div class="metric"><div class="lb">波动率翻倍时的漂移</div><div class="nm a" id="c33-h3">×4.0 倍!</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c33-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>当前波动率下的 HJM 强制漂移 m(0,T)（bps/年）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>基准对照（σ = 1.0% 时的漂移曲线）</span>
        </div>
        <div class="insight a" id="c33-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🔒 HJM 波动率结构调参（消除套利）</h3></div>
        <div class="chips">
          <button class="chip play" id="c33-h-const">📐 常数波动 Ho-Lee (λ=0)</button>
          <button class="chip" id="c33-h-hw">🧲 指数衰减 Hull-White (λ=0.12)</button>
          <button class="chip" id="c33-h-high">⚡ 高波动风暴 (σ=2.0%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 远期利率初始波动率 σ（平方放大！）</span><span class="val-pill" id="c33-sigv">1.50%</span></div><input type="range" id="c33-sig" min="0.4" max="2.5" step="0.05" value="1.50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📉 波动率期限衰减率 λ（s(t,T)=σ·e⁻λ⁽ᵀ⁻ᵗ⁾）</span><span class="val-pill" id="c33-lamv">0.05</span></div><input type="range" id="c33-lam" min="0" max="0.25" step="0.01" value="0.05"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 观测期限 T（年）</span><span class="val-pill" id="c33-t2v">10.0 年</span></div><input type="range" id="c33-t2" min="1" max="20" step="0.5" value="10"></div>
        <div class="step-card"><div class="step-badge">✓</div><div><b>为什么必须锁死漂移？</b>债券价格是利率的凸函数（利率跌时涨得更猛）。波动率 σ 越大，凸性红利越大；无套利条件强迫远期利率漂移按 <b>σ²</b> 比例抬高，正好把套利空间彻底抹平！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let facMode = 'two';
    let shockPhase = 0; // 0 = natural wave, 1 = steepen, -1 = invert
    let playTimer = null;

    function initForward(T) {
      // Smooth upward base forward curve from 3.4% to 5.4%
      return 0.054 - 0.020 * Math.exp(-0.28 * T);
    }

    function evolvedForward(t, T, f1, f2) {
      const base = initForward(T);
      const tau = Math.max(0, T - t);
      // Deterministic smooth Brownian-like path factors for educational clarity
      let z1 = Math.sin(t * 2.1 + 0.3) * 0.75 + 0.35 * Math.sin(t * 4.7);
      let z2 = Math.cos(t * 1.7) * 0.85 - 0.45 * Math.sin(t * 3.3);
      if (shockPhase === 1) { z1 = -0.35 * Math.min(1, t); z2 = 1.25 * Math.min(1, t); }
      if (shockPhase === -1) { z1 = 0.65 * Math.min(1, t); z2 = -1.35 * Math.min(1, t); }

      const levelMove = (f1 / 100) * Math.sqrt(Math.max(0.01, t)) * z1 * Math.exp(-0.03 * tau);
      // Factor 2: twist (negative at short end, positive at long end) + slight butterfly
      const twistShape = (1 - 2 * Math.exp(-0.26 * tau)) + 0.25 * Math.sin(tau * 0.45);
      const twistMove = facMode === 'two' ? (f2 / 100) * Math.sqrt(Math.max(0.01, t)) * z2 * twistShape : 0;
      // HJM drift convexity term (small upward push)
      const sigTot = (f1 / 100);
      const drift = 0.5 * sigTot * sigTot * tau * t;
      return Math.max(0.005, base + levelMove + twistMove + drift);
    }

    function drawEvolution() {
      const t = +$('c33-t').value;
      const f1 = +$('c33-f1').value;
      const f2 = +$('c33-f2').value;
      ['c33-t', 'c33-f1', 'c33-f2'].forEach(id => paintRange($(id)));

      const r2 = evolvedForward(t, 2, f1, f2);
      const r10 = evolvedForward(t, 10, f1, f2);
      const spreadBps = (r10 - r2) * 10000;

      $('c33-tv').textContent = t.toFixed(2) + ' 年';
      $('c33-f1v').textContent = f1.toFixed(2) + '%';
      $('c33-f2v').textContent = facMode === 'two' ? f2.toFixed(2) + '%' : '0.00% (已关)';
      $('c33-m1').textContent = t.toFixed(2) + ' 年';
      $('c33-m2').textContent = (r2 * 100).toFixed(2) + '%';
      $('c33-m3').textContent = `${spreadBps >= 0 ? '+' : ''}${spreadBps.toFixed(0)} bps`;
      $('c33-m3').className = 'nm ' + (spreadBps < 0 ? 'r' : 'g');

      const st = $('c33-story1');
      if (facMode === 'one') {
        st.className = 'insight';
        st.innerHTML = `<b>📏 单因子模式（平行移动）：</b>在时刻 t=${t.toFixed(2)} 年，整条远期曲线基本保持与初始灰线平行的姿态上下平移，10Y−2Y 利差几乎被锁定在 <b>${spreadBps >= 0 ? '+' : ''}${spreadBps.toFixed(0)} bps</b> 左右，无法产生真实市场中常见的曲线扭曲。`;
      } else if (spreadBps < 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>🔄 双因子触发“收益率曲线倒挂”！</b>短端 2Y 远期利率冲高至 <b>${(r2 * 100).toFixed(2)}%</b>，反而高于长端 10Y 的 <b>${(r10 * 100).toFixed(2)}%</b>（利差 <b>${spreadBps.toFixed(0)} bps</b>）。这就是多因子 HJM / LMM 定价曲线利差奇异品的真正威力！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>🌊 双因子波浪演化中（t = ${t.toFixed(2)} 年）：</b>蓝线既发生整体水平升降，又叠加了短端与长端的跷跷板扭曲；紫色圆点代表 <b>LMM / BGM 模型</b>在离散节点上追踪的真实可观测远期利率 F_k(t)！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c33-cv1');
      const P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const tMin = 0.5, tMax = 12, yMin = 0.015, yMax = 0.085;
      const X = v => P.l + (v - tMin) / (tMax - tMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 5; i++) {
        const v = yMax - (yMax - yMin) * i / 5, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v * 100).toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [1, 3, 5, 7, 9, 11].forEach(T => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(T + '年', X(T), H - P.b + 16);
      });

      // Shaded diff between initial and evolved curve
      x.fillStyle = 'rgba(26,115,232,0.10)';
      x.beginPath();
      for (let i = 0; i <= 70; i++) {
        const T = tMin + (tMax - tMin) * i / 70;
        const yy = Y(Math.max(yMin, Math.min(yMax, evolvedForward(t, T, f1, f2))));
        i ? x.lineTo(X(T), yy) : x.moveTo(X(T), yy);
      }
      for (let i = 70; i >= 0; i--) {
        const T = tMin + (tMax - tMin) * i / 70;
        x.lineTo(X(T), Y(initForward(T)));
      }
      x.closePath(); x.fill();

      // Initial F(0,T) dashed line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath();
      for (let i = 0; i <= 70; i++) {
        const T = tMin + (tMax - tMin) * i / 70;
        i ? x.lineTo(X(T), Y(initForward(T))) : x.moveTo(X(T), Y(initForward(T)));
      }
      x.stroke(); x.setLineDash([]);

      // Evolved curve F(t,T)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3;
      x.beginPath();
      for (let i = 0; i <= 70; i++) {
        const T = tMin + (tMax - tMin) * i / 70;
        const yy = Y(Math.max(yMin, Math.min(yMax, evolvedForward(t, T, f1, f2))));
        i ? x.lineTo(X(T), yy) : x.moveTo(X(T), yy);
      }
      x.stroke();

      // Discrete LMM nodes F_k(t) at integer years
      for (let k = 1; k <= 12; k++) {
        const fv = Math.max(yMin, Math.min(yMax, evolvedForward(t, k, f1, f2)));
        x.fillStyle = '#7627bb'; x.beginPath(); x.arc(X(k), Y(fv), 4.5, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.stroke();
      }

      const midFv = Math.max(yMin, Math.min(yMax, evolvedForward(t, 6, f1, f2)));
      drawPill(x, X(6), Y(midFv), `t=${t.toFixed(2)}年 · 6Y远期 ${(midFv * 100).toFixed(2)}%`, w, P.l, P.r, '#1a73e8');
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = $('c33-play'); if (b) b.textContent = '▶ 播放曲线波浪演化';
    }

    // ===== TAB 2: HJM NO-ARBITRAGE DRIFT LOCK =====
    // s(0, tau) = sig * exp(-lam * tau)
    // m(0, T) = s(0, T) * integral_0^T s(0, tau) dtau
    function hjmDriftBps(T, sigPct, lam) {
      const sig = sigPct / 100;
      if (lam < 0.002) {
        return sig * sig * T * 10000; // in bps/year
      }
      const sT = sig * Math.exp(-lam * T);
      const integral = (sig / lam) * (1 - Math.exp(-lam * T));
      return sT * integral * 10000;
    }

    function drawHjm() {
      const sig = +$('c33-sig').value;
      const lam = +$('c33-lam').value;
      const T = +$('c33-t2').value;
      ['c33-sig', 'c33-lam', 'c33-t2'].forEach(id => paintRange($(id)));

      const drift = hjmDriftBps(T, sig, lam);
      const baseDrift = hjmDriftBps(T, 1.0, lam);
      const ratio = sig * sig; // relative to sigma = 1.0%

      $('c33-sigv').textContent = sig.toFixed(2) + '%';
      $('c33-lamv').textContent = lam.toFixed(2) + (lam < 0.002 ? ' (常数波动)' : '');
      $('c33-t2v').textContent = T.toFixed(1) + ' 年';
      $('c33-h1').textContent = T.toFixed(1) + ' 年';
      $('c33-h2').textContent = `+${drift.toFixed(1)} bps/年`;
      $('c33-h3').textContent = `较 σ=1% 放大 ${ratio.toFixed(2)}×`;

      const st = $('c33-story2');
      st.className = drift > 35 ? 'insight r' : 'insight a';
      st.innerHTML = `<b>🔒 无套利漂移完全由 σ² 锁死！</b>当远期波动率 σ = <b>${sig.toFixed(2)}%</b>、衰减率 λ = <b>${lam.toFixed(2)}</b> 时，${T.toFixed(1)} 年期远期利率必须强制带有 <b>+${drift.toFixed(1)} bps/年</b> 的向上漂移（基准 σ=1% 时仅 +${baseDrift.toFixed(1)} bps/年）。${lam < 0.002 ? '无衰减（Ho-Lee）时漂移随期限 T 线性飙升；' : '存在衰减 λ>0 时，漂移呈现先上升后回落的驼峰结构，与真实利率市场高度吻合！'}`;

      const { ctx: x, w, h: H } = prepCanvas('c33-cv2');
      const P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const tMin = 0, tMax = 20;
      let maxVal = 25;
      for (let i = 1; i <= 40; i++) {
        const tt = tMax * i / 40;
        maxVal = Math.max(maxVal, hjmDriftBps(tt, sig, lam), hjmDriftBps(tt, 1.0, lam));
      }
      const yMax = Math.ceil(maxVal / 10) * 10 + 10;
      const X = v => P.l + (v - tMin) / (tMax - tMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax * (4 - i) / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0) + 'bp', P.l - 6, yy + 4);
      }
      [0, 5, 10, 15, 20].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '年', X(v), H - P.b + 16);
      });

      // Area under current HJM drift
      const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
      grad.addColorStop(0, 'rgba(197,34,31,0.20)'); grad.addColorStop(1, 'rgba(197,34,31,0.02)');
      x.fillStyle = grad;
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(hjmDriftBps(tt, sig, lam));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.lineTo(X(tMax), H - P.b); x.lineTo(X(tMin), H - P.b); x.closePath(); x.fill();

      // Baseline sigma = 1.0% curve
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(hjmDriftBps(tt, 1.0, lam));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke(); x.setLineDash([]);

      // Active HJM drift curve
      x.strokeStyle = '#c5221f'; x.lineWidth = 3;
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(hjmDriftBps(tt, sig, lam));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke();

      // Active point at T
      const cx = X(T), cy = Y(drift);
      x.strokeStyle = 'rgba(197,34,31,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(197,34,31,0.20)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, cy, `T=${T.toFixed(1)}年 · 强制漂移 +${drift.toFixed(1)} bps/年`, w, P.l, P.r, '#c5221f');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c33fac]').forEach(btn => {
      btn.onclick = () => {
        facMode = btn.dataset.c33fac;
        document.querySelectorAll('[data-c33fac]').forEach(b => b.classList.toggle('on', b === btn));
        drawEvolution();
      };
    });
    $('c33-play').onclick = () => {
      if (playTimer) { stopPlay(); return; }
      shockPhase = 0;
      $('c33-play').textContent = '⏸ 暂停演化';
      playTimer = setInterval(() => {
        let nt = +$('c33-t').value + 0.06;
        if (nt > 3.0) nt = 0;
        $('c33-t').value = nt.toFixed(2);
        drawEvolution();
      }, 90);
    };
    $('c33-shock-steep').onclick = () => { stopPlay(); facMode = 'two'; document.querySelectorAll('[data-c33fac]').forEach(b => b.classList.toggle('on', b.dataset.c33fac === 'two')); shockPhase = 1; $('c33-t').value = 1.2; $('c33-f2').value = 1.5; drawEvolution(); };
    $('c33-shock-inv').onclick = () => { stopPlay(); facMode = 'two'; document.querySelectorAll('[data-c33fac]').forEach(b => b.classList.toggle('on', b.dataset.c33fac === 'two')); shockPhase = -1; $('c33-t').value = 1.5; $('c33-f2').value = 1.8; drawEvolution(); };
    $('c33-reset1').onclick = () => { stopPlay(); shockPhase = 0; $('c33-t').value = 0; drawEvolution(); };
    ['c33-t', 'c33-f1', 'c33-f2'].forEach(id => $(id).oninput = () => { stopPlay(); drawEvolution(); });

    // Bind Tab 2
    $('c33-h-const').onclick = () => { $('c33-lam').value = 0; $('c33-sig').value = 1.5; drawHjm(); };
    $('c33-h-hw').onclick = () => { $('c33-lam').value = 0.12; $('c33-sig').value = 1.5; drawHjm(); };
    $('c33-h-high').onclick = () => { $('c33-lam').value = 0.04; $('c33-sig').value = 2.0; drawHjm(); };
    ['c33-sig', 'c33-lam', 'c33-t2'].forEach(id => $(id).oninput = drawHjm);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c33-cv1', () => ({ padL: 52, padR: 16, min: 0, max: 3.0, step: 0.05 }), v => { stopPlay(); $('c33-t').value = v; drawEvolution(); });
    bindChartScrub('c33-cv2', () => ({ padL: 56, padR: 16, min: 1, max: 20, step: 0.5 }), v => { $('c33-t2').value = v; drawHjm(); });

    this.cleanup = stopPlay;
    this.onResize = () => { drawEvolution(); drawHjm(); };
    this.onResize();
  }
};
