// 第32章：短期利率无套利模型（无套利曲线贴合实验室 + Hull-White 三叉树分支与均值回归可视化）
window.LAB_CHAPTERS.ch32 = {
  badge: "2个实验",
  shortTitle: "第32章 · 无套利利率模型",
  html: `
  <div class="ch-banner">
    <h2>第32章 · 短期利率无套利模型</h2>
    <p>从“输出曲线”的均衡模型跃迁到“输入今天真实曲线”的无套利世界，亲手调节 θ(t) 与三叉树非标准回归分支</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c32-p1">① 无套利贴合曲线实验室（32.1）</button>
    <button class="tab" data-t="c32-p2">② Hull-White 三叉树分支与均值回归（32.4–32.5）</button>
  </div>

  <!-- TAB 1: NO-ARBITRAGE CURVE FITTING LAB -->
  <section id="c32-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>零息收益率曲线：均衡模型误差 vs Hull-White 精确贴合</h3>
          <span class="scrub-chip">👆 左右滑动查看期限 T</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">观测期限 · 市场零息率</div><div class="nm b" id="c32-m1">5.0年 · 4.82%</div></div>
          <div class="metric"><div class="lb">均衡模型(Vasicek)偏差</div><div class="nm r" id="c32-m2">-42 bps</div></div>
          <div class="metric"><div class="lb">无套利漂移 θ(T)</div><div class="nm g" id="c32-m3">+0.78%/年²</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c32-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>市场真实零息曲线 = Hull-White 无套利曲线（0误差重合）</span>
          <span><i class="dot" style="background:#c5221f"></i>均衡模型 Vasicek 拟合曲线（存在系统性偏差）</span>
          <span><i class="dot" style="background:#1a73e8"></i>瞬时远期利率曲线 F(0,T)</span>
        </div>
        <div class="insight g" id="c32-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 市场曲线形态与无套利调参</h3></div>
        <div class="seg" style="grid-template-columns:1fr 1fr 1fr">
          <button class="sb on" data-c32shape="steep">📈 陡峭上升</button>
          <button class="sb" data-c32shape="hump">🐫 驼峰曲线</button>
          <button class="sb" data-c32shape="invert">📉 倒挂曲线</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c32-btn-hw">🎯 对比 Hull-White (a=0.10)</button>
          <button class="chip" id="c32-btn-hl">📐 切换 Ho-Lee (a=0)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 观测期限 T（直接拖图也可）</span><span class="val-pill" id="c32-tv">5.0 年</span></div><input type="range" id="c32-t" min="0.5" max="10" step="0.25" value="5.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 均值回归速度 a（0 = Ho-Lee）</span><span class="val-pill" id="c32-av">0.10</span></div><input type="range" id="c32-a" min="0" max="0.40" step="0.02" value="0.10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 短期利率波动率 σ</span><span class="val-pill" id="c32-sv">1.20%</span></div><input type="range" id="c32-s" min="0.4" max="2.5" step="0.1" value="1.2"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚖️ 均衡模型常数长期均值 b（Vasicek）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c32-bv">4.50%</span></div><input type="range" id="c32-b" min="2.0" max="7.5" step="0.1" value="4.5"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>核心公式：</b>Hull-White 令 <b>θ(t) = Fₜ(0,t) + a·F(0,t) + σ²(1−e⁻²ᵃᵗ)/(2a)</b>。只需把固定常数 b 换成时变 θ(t)，模型立刻与市场零息曲线 100% 严丝合缝！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: HULL-WHITE TRINOMIAL TREE & MEAN REVERSION -->
  <section id="c32-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>Hull-White 三叉树：上下边界“弯折回归分支”防发散</h3>
          <span class="scrub-chip">👆 左右滑动高亮时间步 i</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">临界折返层数 j_max</div><div class="nm b" id="c32-t1">±2 层</div></div>
          <div class="metric"><div class="lb">网格间距 Δr = σ√(3Δt)</div><div class="nm" id="c32-t2">1.73%</div></div>
          <div class="metric"><div class="lb">当前步平移量 α_i</div><div class="nm g" id="c32-t3">5.21%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c32-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>标准三分支 (j+1, j, j−1)</span>
          <span><i class="dot" style="background:#c5221f"></i>上边界弯折回归 (j, j−1, j−2)</span>
          <span><i class="dot" style="background:#137333"></i>下边界弯折回归 (j+2, j+1, j)</span>
        </div>
        <div class="insight" id="c32-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌲 三叉树两步法构建器（书例表 32-1）</h3></div>
        <div class="seg">
          <button class="sb on" data-c32tree="shifted">第2步：平移贴合市场 R = r* + α</button>
          <button class="sb" data-c32tree="zero">第1步：零均值骨架树 r*</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c32-tr-book">📖 还原表32-1 (a=0.10, Δt=1)</button>
          <button class="chip" id="c32-tr-strong">🧲 强均值回归 (a=0.30 → j_max=1)</button>
          <button class="chip" id="c32-tr-weak">🌀 弱回归张开 (a=0.05 → j_max=4)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 均值回归速度 a（越大越早弯折！）</span><span class="val-pill" id="c32-a2v">0.10</span></div><input type="range" id="c32-a2" min="0.04" max="0.35" step="0.01" value="0.10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏱️ 单步时间间隔 Δt</span><span class="val-pill" id="c32-dtv">1.00 年</span></div><input type="range" id="c32-dt" min="0.5" max="1.5" step="0.25" value="1.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 查看时间步 i（共 5 步）</span><span class="val-pill" id="c32-stepv">第 2 步</span></div><input type="range" id="c32-step" min="0" max="5" step="1" value="2"></div>
        <div class="step-card"><div class="step-badge">✓</div><div><b>为什么必须弯折？</b>当节点爬到 <b>j_max = ⌈0.184 / (a·Δt)⌉</b> 时，均值回归向下的拉扯过猛，若还用标准分支会让向上概率变成负数！改为向下弯折三分支后，概率恒为正且树宽锁定成平稳管道。</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let shape = 'steep';
    let treeMode = 'shifted';

    // Synthetic smooth Nelson-Siegel-like market zero curves R(0, T) in decimal
    function marketCurve(T) {
      const t = Math.max(0.02, T);
      let b0, b1, b2, tau;
      if (shape === 'steep') {
        b0 = 0.058; b1 = -0.026; b2 = -0.012; tau = 2.2;
      } else if (shape === 'hump') {
        b0 = 0.036; b1 = -0.008; b2 = 0.055; tau = 1.8;
      } else {
        b0 = 0.030; b1 = 0.028; b2 = -0.010; tau = 2.0;
      }
      const x = t / tau;
      const e = Math.exp(-x);
      const f1 = (1 - e) / x;
      const f2 = f1 - e;
      return b0 + b1 * f1 + b2 * f2;
    }

    // Instantaneous forward rate F(0, T) = d(T * R(0, T)) / dT
    function forwardRate(T) {
      const eps = 0.01;
      const t1 = Math.max(0.01, T - eps), t2 = T + eps;
      return (t2 * marketCurve(t2) - t1 * marketCurve(t1)) / (t2 - t1);
    }

    function forwardSlope(T) {
      const eps = 0.02;
      const t1 = Math.max(0.02, T - eps), t2 = T + eps;
      return (forwardRate(t2) - forwardRate(t1)) / (t2 - t1);
    }

    // Vasicek equilibrium model zero yield R_vas(0, T)
    function vasicekZero(T, r0, a, b, sig) {
      const t = Math.max(0.02, T);
      if (a < 0.005) {
        // Limit as a -> 0: R(0, T) ≈ r0 - sig^2 * T^2 / 6
        return r0 - (sig * sig * t * t) / 6;
      }
      const B = (1 - Math.exp(-a * t)) / a;
      const lnA = (B - t) * (b - (sig * sig) / (2 * a * a)) - (sig * sig * B * B) / (4 * a);
      const lnP = lnA - B * r0;
      return -lnP / t;
    }

    function drawCurveLab() {
      const T = +$('c32-t').value;
      const a = +$('c32-a').value;
      const sig = +$('c32-s').value / 100;
      const b = +$('c32-b').value / 100;
      ['c32-t', 'c32-a', 'c32-s', 'c32-b'].forEach(id => paintRange($(id)));

      const r0 = marketCurve(0.02);
      const mktR = marketCurve(T);
      const fwdR = forwardRate(T);
      const fwdS = forwardSlope(T);
      const vasR = vasicekZero(T, r0, Math.max(a, 0.08), b, sig);
      const errBps = (vasR - mktR) * 10000;

      // Hull-White / Ho-Lee theta(T)
      const theta = a < 0.005
        ? fwdS + sig * sig * T
        : fwdS + a * fwdR + (sig * sig / (2 * a)) * (1 - Math.exp(-2 * a * T));

      $('c32-tv').textContent = T.toFixed(2) + ' 年';
      $('c32-av').textContent = a.toFixed(2) + (a < 0.005 ? ' (Ho-Lee)' : '');
      $('c32-sv').textContent = (sig * 100).toFixed(2) + '%';
      $('c32-bv').textContent = (b * 100).toFixed(2) + '%';

      $('c32-m1').textContent = `${T.toFixed(1)}年 · ${(mktR * 100).toFixed(2)}%`;
      $('c32-m2').textContent = `${errBps >= 0 ? '+' : ''}${errBps.toFixed(0)} bps`;
      $('c32-m2').className = 'nm ' + (Math.abs(errBps) > 15 ? 'r' : 'a');
      $('c32-m3').textContent = `${theta >= 0 ? '+' : ''}${(theta * 100).toFixed(2)}%/年`;

      const st = $('c32-story1');
      const modelName = a < 0.005 ? 'Ho-Lee（a=0 无回归）' : `Hull-White（a=${a.toFixed(2)}）`;
      const shapeDesc = shape === 'steep' ? '陡峭上升' : (shape === 'hump' ? '先升后降驼峰' : '长短端倒挂');
      st.className = 'insight g';
      st.innerHTML = `<b>✅ ${modelName} 实现 0 误差贴合！</b>面对当前<b>${shapeDesc}</b>市场曲线，均衡模型 Vasicek 仅靠固定参数在 ${T.toFixed(1)} 年期出现 <b>${errBps >= 0 ? '+' : ''}${errBps.toFixed(0)} 个基点</b>的定价偏差（足以让债券期权报错价）；而无套利模型把该期限的时变漂移设为 <b>θ(${T.toFixed(1)}) = ${(theta * 100).toFixed(2)}%</b>，强迫模型零息曲线与市场完美重合！`;

      const { ctx: x, w, h: H } = prepCanvas('c32-cv1');
      const P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const tMin = 0.5, tMax = 10;
      const yMin = 0.015, yMax = 0.078;
      const X = v => P.l + (v - tMin) / (tMax - tMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      // Grid
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 5; i++) {
        const v = yMax - (yMax - yMin) * i / 5, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v * 100).toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [1, 3, 5, 7, 9, 10].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t + '年', X(t), H - P.b + 16);
      });

      // Shaded error region between Vasicek and Market/HW
      x.fillStyle = 'rgba(197,34,31,0.10)';
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(marketCurve(tt));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      for (let i = 80; i >= 0; i--) {
        const tt = tMin + (tMax - tMin) * i / 80;
        x.lineTo(X(tt), Y(vasicekZero(tt, r0, Math.max(a, 0.08), b, sig)));
      }
      x.closePath(); x.fill();

      // Forward curve F(0,T)
      x.strokeStyle = 'rgba(26,115,232,0.75)'; x.lineWidth = 1.8; x.setLineDash([4, 4]);
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(Math.max(yMin, Math.min(yMax, forwardRate(tt))));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke(); x.setLineDash([]);

      // Equilibrium Vasicek curve
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.4; x.setLineDash([6, 4]);
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(Math.max(yMin, Math.min(yMax, vasicekZero(tt, r0, Math.max(a, 0.08), b, sig))));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke(); x.setLineDash([]);

      // Market Zero = Hull-White No-Arbitrage curve
      x.strokeStyle = '#137333'; x.lineWidth = 3.2;
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const tt = tMin + (tMax - tMin) * i / 80;
        const yy = Y(marketCurve(tt));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke();

      // Vertical error bar at T
      const cx = X(T), yMkt = Y(mktR), yVas = Y(Math.max(yMin, Math.min(yMax, vasR)));
      x.strokeStyle = 'rgba(26,115,232,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.strokeStyle = '#c5221f'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(cx, yMkt); x.lineTo(cx, yVas); x.stroke();

      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, yVas, 5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(19,115,51,0.22)'; x.beginPath(); x.arc(cx, yMkt, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yMkt, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, yMkt, `T=${T.toFixed(1)}年 · 市场 ${(mktR * 100).toFixed(2)}% (误差 ${errBps >= 0 ? '+' : ''}${errBps.toFixed(0)}bp)`, w, P.l, P.r, '#137333');
    }

    // ===== TAB 2: HULL-WHITE TRINOMIAL TREE =====
    function drawTree() {
      const a = +$('c32-a2').value;
      const dt = +$('c32-dt').value;
      const hiStep = +$('c32-step').value;
      ['c32-a2', 'c32-dt', 'c32-step'].forEach(id => paintRange($(id)));

      const sig = 0.01; // Hull Table 32-1: sigma = 1%
      const dr = sig * Math.sqrt(3 * dt);
      const jMax = Math.max(1, Math.min(4, Math.ceil(0.184 / (a * dt))));
      const steps = 5;

      // Approximate alpha_i matching Table 32-1 upward curve (3.824%, 5.205%, 6.253%...)
      const alphaAt = i => 0.03824 + 0.0138 * i * dt - 0.0012 * i * i * dt * dt;

      $('c32-a2v').textContent = a.toFixed(2);
      $('c32-dtv').textContent = dt.toFixed(2) + ' 年';
      $('c32-stepv').textContent = `第 ${hiStep} 步 (t=${(hiStep * dt).toFixed(1)}年)`;
      $('c32-t1').textContent = `±${jMax} 层`;
      $('c32-t2').textContent = (dr * 100).toFixed(2) + '%';
      $('c32-t3').textContent = treeMode === 'shifted' ? (alphaAt(hiStep) * 100).toFixed(2) + '%' : '0.00% (未平移)';

      // Compute branching probabilities at boundary jMax for story
      const ajdt = a * jMax * dt;
      const puTop = 7 / 6 + 0.5 * (ajdt * ajdt - 3 * ajdt);
      const pmTop = -1 / 3 - ajdt * ajdt + 2 * ajdt;
      const pdTop = 1 / 6 + 0.5 * (ajdt * ajdt - ajdt);

      const st = $('c32-story2');
      st.className = 'insight';
      st.innerHTML = `<b>🌲 边界弯折直觉（j_max = ${jMax}）：</b>在 <b>a = ${a.toFixed(2)}、Δt = ${dt.toFixed(2)}</b> 下，树形最多向上/下延伸 <b>${jMax} 层</b>就会碰到管道天花板！在顶部红点（j = +${jMax}），分支改为向内弯折到 (j, j−1, j−2)，对应概率为 <b>p_u=${(puTop * 100).toFixed(1)}% / p_m=${(pmTop * 100).toFixed(1)}% / p_d=${(pdTop * 100).toFixed(1)}%</b>（全为正数！）。${treeMode === 'shifted' ? `当前第 ${hiStep} 步整体向上平移 <b>α_${hiStep} = ${(alphaAt(hiStep) * 100).toFixed(2)}%</b> 以精确贴合零息曲线。` : '当前处于第 1 步零均值骨架树，对称围绕 0% 展开。'}`;

      const { ctx: x, w, h: H } = prepCanvas('c32-cv2');
      const P = { l: 54, r: 24, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      // Determine vertical rate range
      const maxAlpha = treeMode === 'shifted' ? alphaAt(steps) : 0;
      const minAlpha = treeMode === 'shifted' ? alphaAt(0) : 0;
      const rTop = maxAlpha + (jMax + 0.7) * dr;
      const rBot = minAlpha - (jMax + 0.7) * dr;
      const X = i => P.l + (i / steps) * pw;
      const Y = r => P.t + (rTop - r) / Math.max(rTop - rBot, 0.01) * ph;

      // Horizontal grid
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let k = 0; k <= 4; k++) {
        const rv = rTop - (rTop - rBot) * k / 4, yy = Y(rv);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((rv * 100).toFixed(1) + '%', P.l - 6, yy + 4);
      }
      for (let i = 0; i <= steps; i++) {
        x.fillStyle = i === hiStep ? '#0b57d0' : '#747775';
        x.font = i === hiStep ? '700 11px -apple-system, sans-serif' : '11px -apple-system, sans-serif';
        x.textAlign = 'center';
        x.fillText(`i=${i}`, X(i), H - P.b + 16);
      }

      // Highlight active column
      x.fillStyle = 'rgba(26,115,232,0.07)';
      const colW = pw / steps * 0.44;
      x.fillRect(X(hiStep) - colW / 2, P.t, colW, ph);

      // Draw edges
      for (let i = 0; i < steps; i++) {
        const jLim = Math.min(i, jMax);
        const a0 = treeMode === 'shifted' ? alphaAt(i) : 0;
        const a1 = treeMode === 'shifted' ? alphaAt(i + 1) : 0;
        for (let j = -jLim; j <= jLim; j++) {
          const x1 = X(i), y1 = Y(a0 + j * dr);
          let targets, col, lw;
          if (j === jMax && i >= jMax) {
            targets = [j, j - 1, j - 2]; col = '#c5221f'; lw = 2.0;
          } else if (j === -jMax && i >= jMax) {
            targets = [j + 2, j + 1, j]; col = '#137333'; lw = 2.0;
          } else {
            targets = [j + 1, j, j - 1]; col = i === hiStep ? '#1a73e8' : 'rgba(26,115,232,0.42)'; lw = i === hiStep ? 2.1 : 1.3;
          }
          x.strokeStyle = col; x.lineWidth = lw;
          targets.forEach(tj => {
            if (Math.abs(tj) <= Math.min(i + 1, jMax)) {
              x.beginPath(); x.moveTo(x1, y1); x.lineTo(X(i + 1), Y(a1 + tj * dr)); x.stroke();
            }
          });
        }
      }

      // Draw nodes
      for (let i = 0; i <= steps; i++) {
        const jLim = Math.min(i, jMax);
        const ai = treeMode === 'shifted' ? alphaAt(i) : 0;
        for (let j = -jLim; j <= jLim; j++) {
          const cx = X(i), cy = Y(ai + j * dr);
          const isTop = (j === jMax && i >= jMax);
          const isBot = (j === -jMax && i >= jMax);
          const col = isTop ? '#c5221f' : (isBot ? '#137333' : '#1a73e8');
          const rad = i === hiStep ? 6 : 4.5;
          x.fillStyle = col; x.beginPath(); x.arc(cx, cy, rad, 0, 6.29); x.fill();
          x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.stroke();
          if (i === hiStep && (j === jLim || j === 0 || j === -jLim)) {
            x.fillStyle = '#1f1f1f'; x.font = '600 10.5px -apple-system, sans-serif'; x.textAlign = 'left';
            x.fillText(`${((ai + j * dr) * 100).toFixed(2)}%`, cx + 8, cy + 3.5);
          }
        }
      }

      const midY = Y((treeMode === 'shifted' ? alphaAt(hiStep) : 0));
      drawPill(x, X(hiStep), midY, `第 ${hiStep} 步 · 中心利率 ${((treeMode === 'shifted' ? alphaAt(hiStep) : 0) * 100).toFixed(2)}%`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c32shape]').forEach(btn => {
      btn.onclick = () => {
        shape = btn.dataset.c32shape;
        document.querySelectorAll('[data-c32shape]').forEach(b => b.classList.toggle('on', b === btn));
        drawCurveLab();
      };
    });
    $('c32-btn-hw').onclick = () => { $('c32-a').value = 0.10; $('c32-s').value = 1.2; drawCurveLab(); };
    $('c32-btn-hl').onclick = () => { $('c32-a').value = 0.00; $('c32-s').value = 1.2; drawCurveLab(); };
    ['c32-t', 'c32-a', 'c32-s', 'c32-b'].forEach(id => $(id).oninput = drawCurveLab);

    // Bind Tab 2
    document.querySelectorAll('[data-c32tree]').forEach(btn => {
      btn.onclick = () => {
        treeMode = btn.dataset.c32tree;
        document.querySelectorAll('[data-c32tree]').forEach(b => b.classList.toggle('on', b === btn));
        drawTree();
      };
    });
    $('c32-tr-book').onclick = () => { $('c32-a2').value = 0.10; $('c32-dt').value = 1.0; $('c32-step').value = 2; drawTree(); };
    $('c32-tr-strong').onclick = () => { $('c32-a2').value = 0.30; $('c32-dt').value = 1.0; $('c32-step').value = 3; drawTree(); };
    $('c32-tr-weak').onclick = () => { $('c32-a2').value = 0.05; $('c32-dt').value = 1.0; $('c32-step').value = 4; drawTree(); };
    ['c32-a2', 'c32-dt', 'c32-step'].forEach(id => $(id).oninput = drawTree);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c32-cv1', () => ({ padL: 52, padR: 16, min: 0.5, max: 10, step: 0.25 }), v => { $('c32-t').value = v; drawCurveLab(); });
    bindChartScrub('c32-cv2', () => ({ padL: 54, padR: 24, min: 0, max: 5, step: 1 }), v => { $('c32-step').value = v; drawTree(); });

    this.onResize = () => { drawCurveLab(); drawTree(); };
    this.onResize();
  }
};
