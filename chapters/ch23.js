// 第23章：波动率估计（GARCH(1,1) vs EWMA 暴跌冲击响应 + EWMA 权重衰减曲线与幽灵效应对比）
window.LAB_CHAPTERS.ch23 = {
  badge: "2个实验",
  shortTitle: "第23章 · 波动率估计与 GARCH",
  html: `
  <div class="ch-banner">
    <h2>第23章 · 波动率估计（EWMA 与 GARCH）</h2>
    <p>模拟一次突发单日暴跌，看 GARCH(1,1) 如何拉着波动率向长期均衡 V_L 缓慢回归；对比 EWMA 指数衰减与等权移动平均的“幽灵悬崖”</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c23-p1">① GARCH(1,1) vs EWMA 冲击响应（23.3–23.6）</button>
    <button class="tab" data-t="c23-p2">② EWMA 权重衰减 vs 幽灵效应（23.1–23.2）</button>
  </div>

  <!-- TAB 1: GARCH(1,1) VS EWMA SHOCK RESPONSE -->
  <section id="c23-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>突发暴跌后的 60 天波动率预测路径（日波动率 %）</h3>
          <span class="scrub-chip">👆 左右滑动查看第 t 天预测</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">冲击次日 σ₁ (GARCH)</div><div class="nm r" id="c23-ms1">2.23%</div></div>
          <div class="metric"><div class="lb">第 t 天 GARCH / EWMA</div><div class="nm b" id="c23-mst">1.88% / 2.23%</div></div>
          <div class="metric"><div class="lb">回归半衰期 (α+β)</div><div class="nm g" id="c23-mhl">11.2 天 (0.94)</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c23-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>GARCH(1,1) 预测（向长期均值 √V_L 缓慢回归）</span>
          <span><i class="dot" style="background:#c5221f"></i>EWMA 预测（无均值回归，永远僵在冲击高位！）</span>
          <span><i class="dot" style="background:#137333"></i>长期均衡波动率 √V_L = 1.41%（年化 22.4%）</span>
        </div>
        <div class="insight" id="c23-st1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚡ 模拟单日暴跌冲击与 GARCH(1,1) 调参</h3></div>
        <div class="chips">
          <button class="chip play" id="c23-p-book">📘 书例 23-2 (α=0.13, β=0.86)</button>
          <button class="chip" id="c23-p-fast">🚀 快速回归 (α=0.12, β=0.80)</button>
          <button class="chip" id="c23-p-crash">💥 黑天鹅冲击 (−8% 暴跌)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>💥 第 0 天突发涨跌幅 |u₀|（从均值 1.41% 触发）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c23-uv">−5.0%</span></div><input type="range" id="c23-u" min="1" max="10" step="0.5" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 新息反应系数 α（冲击砸上去多狠）</span><span class="val-pill" id="c23-av">0.13</span></div><input type="range" id="c23-a" min="0.02" max="0.25" step="0.01" value="0.13"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 记忆衰减系数 β（保持高波动多久）</span><span class="val-pill" id="c23-bv">0.82</span></div><input type="range" id="c23-b" min="0.65" max="0.93" step="0.01" value="0.82"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 查看冲击后第 t 天（0–60 天）</span><span class="val-pill" id="c23-tv">第 15 天</span></div><input type="range" id="c23-t" min="0" max="60" step="1" value="15"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>核心公式：</b>E[σ²_{n+t}] = V_L + (α+β)^t (σ²_n − V_L)。只要 α + β &lt; 1，GARCH(1,1) 就像系了橡皮筋一样慢慢拉回 √V_L；而 EWMA（相当于 α+β=1）则永远卡在高位水平不动！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: EWMA WEIGHT DECAY VS GHOST EFFECT -->
  <section id="c23-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>历史数据权重分布：EWMA 平滑衰减 vs 30 天等权“幽灵悬崖”</h3>
          <span class="scrub-chip">👆 左右滑动滞后天数 k</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">第 k 天前单日权重</div><div class="nm b" id="c23-mwk">2.59%</div></div>
          <div class="metric"><div class="lb">近 k 天累计权重占比</div><div class="nm g" id="c23-mcum">58.9%</div></div>
          <div class="metric"><div class="lb">EWMA 权重半衰期</div><div class="nm a" id="c23-mwhl">11.2 天</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c23-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>EWMA 指数衰减权重 (1−λ)λ^(k−1)</span>
          <span><i class="dot" style="background:#e37400"></i>30 天等权移动平均（第 31 天悬崖断层 = 幽灵效应！）</span>
        </div>
        <div class="insight a" id="c23-st2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎚️ EWMA 衰减因子 λ 调参（0.80 – 0.98）</h3></div>
        <div class="chips">
          <button class="chip play" id="c23-l-rm">🏦 RiskMetrics 标准 (λ=0.94)</button>
          <button class="chip" id="c23-l-book">📘 书例 23-1 (λ=0.90)</button>
          <button class="chip" id="c23-l-fast">⚡ 敏锐短记忆 (λ=0.82)</button>
          <button class="chip" id="c23-l-slow">🧊 平滑长记忆 (λ=0.97)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📉 衰减因子 λ（越大记忆越长、曲线越平缓）</span><span class="val-pill" id="c23-lv">0.94</span></div><input type="range" id="c23-l" min="0.80" max="0.98" step="0.01" value="0.94"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔍 透视第 k 天前的历史数据（1–60 天）</span><span class="val-pill" id="c23-kv">第 15 天前</span></div><input type="range" id="c23-k" min="1" max="60" step="1" value="15"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>为什么告别等权移动平均？</b>橙色虚线在过去 30 天里给每天同等 3.33% 权重，却在第 31 天瞬间归零——导致 30 天前的老暴跌在滑出窗口当天引发虚假的“幽灵暴跌”；而蓝色 EWMA 曲线丝滑趋近于零，彻底杜绝断崖跳跃！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // ===== TAB 1: GARCH(1,1) vs EWMA SHOCK RESPONSE =====
    function drawTab1() {
      const uPct = +$('c23-u').value;
      let alpha = +$('c23-a').value;
      let beta = +$('c23-b').value;
      const dayT = +$('c23-t').value;

      // Enforce stationarity alpha + beta <= 0.995
      if (alpha + beta > 0.995) {
        beta = Math.max(0.65, +(0.995 - alpha).toFixed(2));
        $('c23-b').value = beta;
      }
      ['c23-u', 'c23-a', 'c23-b', 'c23-t'].forEach(id => paintRange($(id)));

      const persist = alpha + beta;
      const gamma = Math.max(0.001, 1 - persist);
      const VL = 0.0002; // Hull Example 23-2: long-run daily variance 0.0002 => sqrt(VL) = 1.414% daily (~22.4% annual)
      const sigL = Math.sqrt(VL);
      const omega = gamma * VL;
      const u0 = uPct / 100;

      // Before shock (t=0): at long-run equilibrium sigma_0^2 = VL
      // After shock u0 at day 0 -> day 1 variance:
      const var1G = omega + alpha * u0 * u0 + beta * VL;
      const sig1G = Math.sqrt(var1G);

      // Matching EWMA (lambda = 1 - alpha, same immediate shock reaction or standard 0.94; using lambda = 1-alpha highlights pure persistence difference!)
      const lamE = 1 - alpha;
      const var1E = lamE * VL + alpha * u0 * u0;
      const sig1E = Math.sqrt(var1E);

      const garchAt = t => {
        if (t === 0) return sigL * 100;
        const v = VL + Math.pow(persist, t - 1) * (var1G - VL);
        return Math.sqrt(Math.max(1e-9, v)) * 100;
      };
      const ewmaAt = t => (t === 0 ? sigL * 100 : sig1E * 100);

      const curG = garchAt(dayT), curE = ewmaAt(dayT);
      const hl = Math.log(0.5) / Math.log(persist);

      $('c23-uv').textContent = `−${uPct.toFixed(1)}%`;
      $('c23-av').textContent = alpha.toFixed(2);
      $('c23-bv').textContent = beta.toFixed(2);
      $('c23-tv').textContent = `第 ${dayT} 天`;
      $('c23-ms1').textContent = `${(sig1G * 100).toFixed(2)}% (年${(sig1G * Math.sqrt(252) * 100).toFixed(0)}%)`;
      $('c23-mst').textContent = `${curG.toFixed(2)}% / ${curE.toFixed(2)}%`;
      $('c23-mhl').textContent = `${hl.toFixed(1)} 天 (${persist.toFixed(2)})`;

      const st = $('c23-st1');
      st.className = persist > 0.985 ? 'insight a' : 'insight';
      st.innerHTML = `<b>📉 冲击响应解析：</b>平静市场日波 <b>1.41%</b>（年化 22.4%）突遭 <b>−${uPct.toFixed(1)}%</b> 暴跌，次日 GARCH(1,1) 波动率瞬间飙升至 <b>${(sig1G * 100).toFixed(2)}%</b>（年化 <b>${(sig1G * Math.sqrt(252) * 100).toFixed(1)}%</b>）。由于 α+β = <b>${persist.toFixed(2)}</b>（γ = ${gamma.toFixed(3)}，半衰期 <b>${hl.toFixed(1)} 天</b>），到第 <b>${dayT}</b> 天已温和回落至 <b>${curG.toFixed(2)}%</b>；而红线 EWMA 因缺乏均值回归，始终僵死在 <b>${curE.toFixed(2)}%</b>！`;

      const { ctx: x, w, h: H } = prepCanvas('c23-cv1');
      const P = { l: 48, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMin = 0.8, yMax = Math.max(3.4, Math.max(sig1G, sig1E) * 100 * 1.18);
      const X = t => P.l + (t / 60) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, val = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(val.toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [0, 10, 20, 30, 40, 50, 60].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t + '天', X(t), H - P.b + 16);
      });

      // Long-run equilibrium green dashed line
      x.strokeStyle = '#137333'; x.setLineDash([5, 4]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(P.l, Y(sigL * 100)); x.lineTo(w - P.r, Y(sigL * 100)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.textAlign = 'right'; x.fillText(`长期均衡 √V_L = ${(sigL * 100).toFixed(2)}%`, w - P.r - 4, Y(sigL * 100) + 13);

      // Shaded reversion gap between EWMA and GARCH
      x.fillStyle = 'rgba(26,115,232,.09)';
      x.beginPath();
      for (let t = 1; t <= 60; t++) t === 1 ? x.moveTo(X(t), Y(ewmaAt(t))) : x.lineTo(X(t), Y(ewmaAt(t)));
      for (let t = 60; t >= 1; t--) x.lineTo(X(t), Y(garchAt(t)));
      x.closePath(); x.fill();

      // EWMA red dashed/solid line
      x.strokeStyle = '#c5221f'; x.setLineDash([5, 3]); x.lineWidth = 2.2; x.beginPath();
      x.moveTo(X(0), Y(ewmaAt(0)));
      for (let t = 1; t <= 60; t++) x.lineTo(X(t), Y(ewmaAt(t)));
      x.stroke(); x.setLineDash([]);

      // GARCH(1,1) blue solid curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      x.moveTo(X(0), Y(garchAt(0)));
      for (let t = 1; t <= 60; t++) x.lineTo(X(t), Y(garchAt(t)));
      x.stroke();

      // Current day T marker
      const cx = X(dayT), cyG = Y(curG), cyE = Y(curE);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cyE, 4.8, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.stroke();

      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cyG, 11, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cyG, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cyG, `第${dayT}天 · GARCH ${curG.toFixed(2)}% (年${(curG * Math.sqrt(252)).toFixed(0)}%)`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: EWMA WEIGHT DECAY VS EQUAL-WEIGHT GHOST EFFECT =====
    function drawTab2() {
      const lam = +$('c23-l').value;
      const K = +$('c23-k').value;
      ['c23-l', 'c23-k'].forEach(id => paintRange($(id)));

      const wAt = k => (1 - lam) * Math.pow(lam, k - 1);
      const curW = wAt(K) * 100;
      const cumW = (1 - Math.pow(lam, K)) * 100;
      const hl = Math.log(0.5) / Math.log(lam);

      $('c23-lv').textContent = lam.toFixed(2);
      $('c23-kv').textContent = `第 ${K} 天前`;
      $('c23-mwk').textContent = curW.toFixed(2) + '%';
      $('c23-mcum').textContent = cumW.toFixed(1) + '%';
      $('c23-mwhl').textContent = hl.toFixed(1) + ' 天';

      const st = $('c23-st2');
      st.className = K === 30 || K === 31 ? 'insight r' : 'insight a';
      st.innerHTML = `<b>🎚️ 当前 λ = ${lam.toFixed(2)}（半衰期 ${hl.toFixed(1)} 天）：</b>昨天（k=1）数据拿走 <b>${((1 - lam) * 100).toFixed(1)}%</b> 的最高权重；到第 <b>${K}</b> 天前已平滑衰落至 <b>${curW.toFixed(2)}%</b>，最近 ${K} 天合计贡献 <b>${cumW.toFixed(1)}%</b> 权重。对比橙色 30 天等权线：它在第 30 天还硬扛着 <b>3.33%</b>，第 31 天却瞬间腰斩归零——这就是制造虚假波动率跳水的<b>“幽灵悬崖”</b>！`;

      const { ctx: x, w, h: H } = prepCanvas('c23-cv2');
      const P = { l: 48, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMax = Math.max(8, (1 - lam) * 100 * 1.18);
      const X = k => P.l + ((k - 1) / 59) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, val = yMax - yMax * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(val.toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [1, 10, 20, 30, 40, 50, 60].forEach(k => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(k + '天前', X(k), H - P.b + 16);
      });

      // Draw EWMA bars (highlighted up to lag K)
      const barW = Math.max(2, pw / 60 - 1.5);
      for (let k = 1; k <= 60; k++) {
        const wk = wAt(k) * 100;
        const bx = X(k) - barW / 2, by = Y(wk);
        x.fillStyle = k <= K ? 'rgba(26,115,232,.30)' : 'rgba(26,115,232,.10)';
        x.fillRect(bx, by, barW, (H - P.b) - by);
      }

      // Equal-weight 30-day step line (ghost cliff at k=30->31)
      const eqW = 100 / 30; // 3.333%
      x.strokeStyle = '#e37400'; x.setLineDash([5, 3]); x.lineWidth = 2.2;
      x.beginPath();
      x.moveTo(X(1), Y(eqW));
      x.lineTo(X(30), Y(eqW));
      x.lineTo(X(30.5), Y(0));
      x.lineTo(X(60), Y(0));
      x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b06000'; x.textAlign = 'left';
      x.fillText('← 第31天幽灵悬崖!', X(30.8), Y(eqW * 0.55));

      // Smooth EWMA envelope curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
      for (let k = 1; k <= 60; k++) {
        const yy = Y(wAt(k) * 100);
        k === 1 ? x.moveTo(X(k), yy) : x.lineTo(X(k), yy);
      }
      x.stroke();

      // Active lag K marker
      const cx = X(K), cy = Y(curW);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `k=${K}天前 · 权重 ${curW.toFixed(2)}% (累计 ${cumW.toFixed(0)}%)`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1 controls
    $('c23-p-book').onclick = () => { $('c23-u').value = 5; $('c23-a').value = 0.13; $('c23-b').value = 0.86; $('c23-t').value = 20; drawTab1(); };
    $('c23-p-fast').onclick = () => { $('c23-u').value = 5; $('c23-a').value = 0.12; $('c23-b').value = 0.80; $('c23-t').value = 15; drawTab1(); };
    $('c23-p-crash').onclick = () => { $('c23-u').value = 8; $('c23-a').value = 0.15; $('c23-b').value = 0.82; $('c23-t').value = 10; drawTab1(); };
    ['c23-u', 'c23-a', 'c23-b', 'c23-t'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2 controls
    $('c23-l-rm').onclick = () => { $('c23-l').value = 0.94; $('c23-k').value = 15; drawTab2(); };
    $('c23-l-book').onclick = () => { $('c23-l').value = 0.90; $('c23-k').value = 10; drawTab2(); };
    $('c23-l-fast').onclick = () => { $('c23-l').value = 0.82; $('c23-k').value = 8; drawTab2(); };
    $('c23-l-slow').onclick = () => { $('c23-l').value = 0.97; $('c23-k').value = 25; drawTab2(); };
    ['c23-l', 'c23-k'].forEach(id => $(id).oninput = drawTab2);

    // Bind touch scrubbing on both canvases
    bindChartScrub('c23-cv1', () => ({ padL: 48, padR: 16, min: 0, max: 60, step: 1 }), v => { $('c23-t').value = v; drawTab1(); });
    bindChartScrub('c23-cv2', () => ({ padL: 48, padR: 16, min: 1, max: 60, step: 1 }), v => { $('c23-k').value = v; drawTab2(); });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
