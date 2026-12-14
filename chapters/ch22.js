// 第22章：在险价值 VaR 与预期亏空 ES（尾部切刀对比 + 多资产分散化 VaR 模拟器）
window.LAB_CHAPTERS.ch22 = {
  badge: "2个实验",
  shortTitle: "第22章 · 在险价值 VaR 与 ES",
  html: `
  <div class="ch-banner">
    <h2>第22章 · 在险价值（VaR）与预期亏空（ES）</h2>
    <p>一刀切开收益分布左尾，直击 VaR 的肥尾盲区与 ES 尾部均值优势；拖动相关系数 ρ 亲测分散化如何大幅压低组合风险</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c22-p1">① VaR vs 预期亏空 ES 尾部切刀（22.1）</button>
    <button class="tab" data-t="c22-p2">② 多资产分散化 VaR 模拟器（22.3）</button>
  </div>

  <!-- TAB 1: VAR VS EXPECTED SHORTFALL TAIL SLICER -->
  <section id="c22-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>组合损益分布：VaR 门槛切线 vs ES 尾部真实均值</h3>
          <span class="scrub-chip">👆 左右滑动图表移动置信水平</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">在险价值 VaR</div><div class="nm a" id="c22-mvar">168.4 万</div></div>
          <div class="metric"><div class="lb">预期亏空 ES (CVaR)</div><div class="nm r" id="c22-mes">236.9 万</div></div>
          <div class="metric"><div class="lb">尾部隐藏超额风险</div><div class="nm r" id="c22-mgap">+40.7%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c22-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>真实市场损益分布（含肥尾）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>理想正态分布参考线</span>
          <span><i class="dot" style="background:#e37400"></i>VaR 切线（门槛）</span>
          <span><i class="dot" style="background:#c5221f"></i>ES 尾部均值（红色极端区重心）</span>
        </div>
        <div class="insight r" id="c22-st1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🔪 尾部风险切刀参数（日基准 σ = 20 万美元）</h3></div>
        <div class="chips">
          <button class="chip play" id="c22-p-norm">📏 纯正态世界（肥尾=0）</button>
          <button class="chip" id="c22-p-fat">💥 肥尾黑天鹅（ES 飙升！）</button>
          <button class="chip" id="c22-p-b2">🏦 巴塞尔 II (99%, 10天)</button>
          <button class="chip" id="c22-p-b3">🏛️ 巴塞尔 III (97.5%, 10天)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 置信水平 X%（左尾概率 = 100% − X%）</span><span class="val-pill" id="c22-av">99.0% (左尾 1.0%)</span></div><input type="range" id="c22-a" min="90" max="99.5" step="0.5" value="99"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 市场肥尾程度（极端黑天鹅权重）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c22-fv">45%</span></div><input type="range" id="c22-f" min="0" max="100" step="5" value="45"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 持有期 N 天（按 √N 平方根法则缩放）</span><span class="val-pill" id="c22-nv">10 天 (×3.16)</span></div><input type="range" id="c22-n" min="1" max="20" step="1" value="10"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>一眼看懂 VaR 盲区：</b>把肥尾滑块从 0% 慢慢拉到 100%——VaR 切线变化并不剧烈，但<b>红线 ES（尾部均值）一路向左狂飙</b>！这就是巴塞尔 III 用 97.5% ES 取代 99% VaR 的根本原因。</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: TWO-ASSET DIVERSIFICATION VAR -->
  <section id="c22-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>组合 10 天 99% VaR vs 相关系数 ρ（书例 22.3.3：微软 + AT&amp;T）</h3>
          <span class="scrub-chip">👆 左右滑动相关系数 ρ</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">单独 VaR 直接加总</div><div class="nm" id="c22-msum">183.9 万</div></div>
          <div class="metric"><div class="lb">分散化后组合 VaR</div><div class="nm b" id="c22-mport">162.0 万</div></div>
          <div class="metric"><div class="lb">分散化节省风险</div><div class="nm g" id="c22-msave">-21.9 万 (-11.9%)</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c22-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>无分散化上限（VaR_A + VaR_B，即 ρ = +1）</span>
          <span><i class="dot" style="background:#1a73e8"></i>真实组合 VaR（随 ρ 下降而弯曲降低）</span>
          <span><i class="dot" style="background:#137333"></i>绿色填充区 = 分散化省下的风险资本</span>
        </div>
        <div class="insight g" id="c22-st2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 两资产组合调参（默认书例 22.3.3）</h3></div>
        <div class="chips">
          <button class="chip play" id="c22-r-book">📘 还原书例 (ρ=+0.30)</button>
          <button class="chip" id="c22-r-1">🔗 同涨同跌 (ρ=+1.0)</button>
          <button class="chip" id="c22-r-0">🎲 互不相关 (ρ=0.0)</button>
          <button class="chip" id="c22-r-m1">🛡️ 完美对冲 (ρ=−1.0)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔗 两资产相关系数 ρ（−1 到 +1）</span><span class="val-pill" id="c22-rv">+0.30</span></div><input type="range" id="c22-r" min="-1" max="1" step="0.05" value="0.30"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💻 资产 A（微软，日波 2%）投资额</span><span class="val-pill" id="c22-wav">1000 万美元</span></div><input type="range" id="c22-wa" min="200" max="2000" step="100" value="1000"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📡 资产 B（AT&amp;T，日波 1%）投资额</span><span class="val-pill" id="c22-wbv">500 万美元</span></div><input type="range" id="c22-wb" min="100" max="2000" step="100" value="500"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>公式直觉：</b>σ_组合 = √(σ_A² + σ_B² + 2ρσ_Aσ_B)。只有 ρ = +1 时组合 VaR 才等于两者之和；只要 ρ &lt; 1，分散化就会免费削减风险；若找到负相关资产（如国债配股票），风险更会断崖式缩水！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // Normal PDF & CDF
    const nPdf = z => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
    function nCdf(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const ax = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * ax);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
      return 0.5 * (1 + sign * y);
    }

    // Two-component scale-mixture of Normals (unit variance normalized, with optional left-skewed fat tail!)
    // Component 1: calm body (1-w) * N(mu1, s1^2)
    // Component 2: crisis fat tail w * N(mu2, s2^2)
    function mixParams(fatPct) {
      const f = fatPct / 100;
      if (f < 1e-4) return { w: 0, m1: 0, s1: 1, m2: 0, s2: 1 };
      const w = 0.08 * f;           // up to 8% crisis probability
      const m2 = -1.35 * f;         // crisis crash shift
      const s2 = 1 + 2.1 * f;       // wide crisis volatility (up to 3.1x)
      const m1 = -(w * m2) / (1 - w); // keeps overall mean = 0
      // Keep core body SD close to ~0.85 so overall visual scale stays consistent while tail swells dramatically
      const s1 = Math.max(0.68, 1 - 0.22 * f);
      return { w, m1, s1, m2, s2 };
    }

    function mixPdf(z, p) {
      return (1 - p.w) * nPdf((z - p.m1) / p.s1) / p.s1 + p.w * nPdf((z - p.m2) / p.s2) / p.s2;
    }
    function mixCdf(z, p) {
      return (1 - p.w) * nCdf((z - p.m1) / p.s1) + p.w * nCdf((z - p.m2) / p.s2);
    }
    // Find z_q such that P(Z <= z_q) = q via bisection (q = 1 - alpha, left tail)
    function mixQuantile(q, p) {
      let lo = -18, hi = 4;
      for (let i = 0; i < 60; i++) {
        const mid = 0.5 * (lo + hi);
        if (mixCdf(mid, p) < q) lo = mid; else hi = mid;
      }
      return 0.5 * (lo + hi);
    }
    // Exact Expected Shortfall for Normal Mixture: E[-Z | Z <= z_q]
    // For N(m, s^2): integral_{-inf}^{z_q} x * phi((x-m)/s)/s dx = m * Phi(u) - s * phi(u), where u=(z_q-m)/s
    function mixES(q, zq, p) {
      const u1 = (zq - p.m1) / p.s1;
      const u2 = (zq - p.m2) / p.s2;
      const e1 = (1 - p.w) * (p.m1 * nCdf(u1) - p.s1 * nPdf(u1));
      const e2 = p.w * (p.m2 * nCdf(u2) - p.s2 * nPdf(u2));
      return -(e1 + e2) / q;
    }

    function drawTab1() {
      const alphaPct = +$('c22-a').value;
      const fatPct = +$('c22-f').value;
      const N = +$('c22-n').value;
      ['c22-a', 'c22-f', 'c22-n'].forEach(id => paintRange($(id)));

      const q = (100 - alphaPct) / 100; // left tail probability
      const scale = 20 * Math.sqrt(N);  // base daily SD = 20 万美元 * sqrt(N)
      const p = mixParams(fatPct);
      const zVaR = mixQuantile(q, p);   // negative number on P&L axis
      const varAmt = -zVaR * scale;
      const esZ = mixES(q, zVaR, p);    // positive loss multiplier
      const esAmt = esZ * scale;
      const gapPct = ((esAmt - varAmt) / Math.max(1e-6, varAmt)) * 100;

      // Also compare against pure normal
      const zNorm = mixQuantile(q, mixParams(0));
      const normVaR = -zNorm * scale;
      const normES = mixES(q, zNorm, mixParams(0)) * scale;

      $('c22-av').textContent = `${alphaPct.toFixed(1)}% (左尾 ${(100 - alphaPct).toFixed(1)}%)`;
      $('c22-fv').textContent = fatPct + '%';
      $('c22-nv').textContent = `${N} 天 (×${Math.sqrt(N).toFixed(2)})`;
      $('c22-mvar').textContent = varAmt.toFixed(1) + ' 万';
      $('c22-mes').textContent = esAmt.toFixed(1) + ' 万';
      $('c22-mgap').textContent = `+${gapPct.toFixed(1)}%`;

      const st = $('c22-st1');
      if (fatPct === 0) {
        st.className = 'insight';
        st.innerHTML = `<b>📏 纯正态分布（无肥尾）：</b>${N} 天、${alphaPct.toFixed(1)}% 置信水平下，VaR = <b>${varAmt.toFixed(1)} 万美元</b>，ES = <b>${esAmt.toFixed(1)} 万美元</b>（仅比 VaR 高 ${gapPct.toFixed(1)}%）。试着把“市场肥尾程度”往右拉，看看黑天鹅如何撕开 VaR 与 ES 的鸿沟！`;
      } else {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 肥尾警报（VaR 严重低估极端灾难）：</b>我们有 ${alphaPct.toFixed(1)}% 把握 ${N} 天内亏不超过 <b>${varAmt.toFixed(1)} 万美元</b>（VaR 门槛）；但一旦倒霉跌进那 ${(100 - alphaPct).toFixed(1)}% 的红色左尾，<b>平均亏损直接飙到 ${esAmt.toFixed(1)} 万美元（比 VaR 高出 ${gapPct.toFixed(1)}%，比正态 ES ${normES.toFixed(1)} 万高出 ${(esAmt - normES).toFixed(1)} 万）</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c22-cv1');
      const P = { l: 44, r: 16, t: 26, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const zMin = Math.min(-5.8, -esZ * 1.28), zMax = 3.6;
      const X = z => P.l + (z - zMin) / (zMax - zMin) * pw;
      const yMax = Math.max(mixPdf(p.m1, p), nPdf(0)) * 1.18;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      // Grid & X-axis in 万美元
      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '10.5px -apple-system, sans-serif';
      for (let i = 0; i <= 3; i++) {
        const yy = P.t + ph * i / 3;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
      }
      const ticks = 5;
      for (let i = 0; i <= ticks; i++) {
        const zv = zMin + (zMax - zMin) * i / ticks;
        const amt = zv * scale;
        x.fillStyle = '#747775'; x.textAlign = 'center';
        x.fillText((amt >= 0 ? '+' : '') + amt.toFixed(0) + '万', X(zv), H - P.b + 16);
      }

      // Zero P&L dashed line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(X(0), P.t); x.lineTo(X(0), H - P.b); x.stroke(); x.setLineDash([]);

      // Shade red left tail (z <= zVaR)
      const steps = 160;
      x.fillStyle = 'rgba(197,34,31,.28)';
      x.beginPath();
      x.moveTo(X(zMin), H - P.b);
      for (let i = 0; i <= steps; i++) {
        const zv = zMin + (zVaR - zMin) * i / steps;
        x.lineTo(X(zv), Y(mixPdf(zv, p)));
      }
      x.lineTo(X(zVaR), H - P.b);
      x.closePath(); x.fill();

      // Normal reference dashed curve
      x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.lineWidth = 1.6; x.beginPath();
      for (let i = 0; i <= 160; i++) {
        const zv = zMin + (zMax - zMin) * i / 160;
        i ? x.lineTo(X(zv), Y(nPdf(zv))) : x.moveTo(X(zv), Y(nPdf(zv)));
      }
      x.stroke(); x.setLineDash([]);

      // Actual fat-tail PDF solid blue curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6; x.beginPath();
      for (let i = 0; i <= 160; i++) {
        const zv = zMin + (zMax - zMin) * i / 160;
        i ? x.lineTo(X(zv), Y(mixPdf(zv, p))) : x.moveTo(X(zv), Y(mixPdf(zv, p)));
      }
      x.stroke();

      // VaR vertical knife line (amber)
      const xVaR = X(zVaR), yVaR = Y(mixPdf(zVaR, p));
      x.strokeStyle = '#e37400'; x.lineWidth = 2.4;
      x.beginPath(); x.moveTo(xVaR, P.t + 6); x.lineTo(xVaR, H - P.b); x.stroke();
      x.fillStyle = '#e37400'; x.beginPath(); x.arc(xVaR, yVaR, 5.5, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();

      // ES vertical line (red)
      const xES = Math.max(P.l + 4, X(-esZ));
      x.strokeStyle = '#c5221f'; x.setLineDash([4, 3]); x.lineWidth = 2.4;
      x.beginPath(); x.moveTo(xES, P.t + 6); x.lineTo(xES, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(xES, H - P.b - 10, 5.5, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();

      // Horizontal arrow between VaR and ES showing hidden tail gap
      const yArr = P.t + ph * 0.42;
      if (xVaR - xES > 14) {
        x.strokeStyle = '#c5221f'; x.lineWidth = 2;
        x.beginPath(); x.moveTo(xVaR - 2, yArr); x.lineTo(xES + 3, yArr); x.stroke();
      }

      drawPill(x, xVaR, P.t + 36, `VaR: −${varAmt.toFixed(0)}万 | ES: −${esAmt.toFixed(0)}万`, w, P.l, P.r, '#c5221f');
    }

    // ===== TAB 2: TWO-ASSET DIVERSIFICATION VAR =====
    function drawTab2() {
      const rho = +$('c22-r').value;
      const wA = +$('c22-wa').value; // 万美元
      const wB = +$('c22-wb').value; // 万美元
      ['c22-r', 'c22-wa', 'c22-wb'].forEach(id => paintRange($(id)));

      const sigA = wA * 0.02; // Microsoft 2%/day
      const sigB = wB * 0.01; // AT&T 1%/day
      const mult = 2.32635 * Math.sqrt(10); // 10-day 99% VaR factor

      const varA = sigA * mult;
      const varB = sigB * mult;
      const sumVar = varA + varB;
      const portVarAt = r => Math.sqrt(Math.max(0, sigA * sigA + sigB * sigB + 2 * r * sigA * sigB)) * mult;
      const curVar = portVarAt(rho);
      const save = sumVar - curVar;
      const savePct = (save / Math.max(1e-6, sumVar)) * 100;

      $('c22-rv').textContent = (rho >= 0 ? '+' : '') + rho.toFixed(2);
      $('c22-wav').textContent = wA + ' 万美元';
      $('c22-wbv').textContent = wB + ' 万美元';
      $('c22-msum').textContent = sumVar.toFixed(1) + ' 万';
      $('c22-mport').textContent = curVar.toFixed(1) + ' 万';
      $('c22-msave').textContent = `-${save.toFixed(1)} 万 (-${savePct.toFixed(1)}%)`;

      const st = $('c22-st2');
      if (rho >= 0.98) {
        st.className = 'insight r';
        st.innerHTML = `<b>🔗 完全正相关（ρ = +1.00）：</b>两只股票步调完全一致，分散化红利归零！组合 10 天 99% VaR 等于两者直接相加 <b>${sumVar.toFixed(1)} 万美元</b>（微软 ${varA.toFixed(1)} 万 + AT&amp;T ${varB.toFixed(1)} 万）。`;
      } else if (rho <= -0.95) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 完美负相关对冲（ρ = ${rho.toFixed(2)}）：</b>一个跌另一个必涨！组合 VaR 暴跌至 <b>${curVar.toFixed(1)} 万美元</b>（等于 |VaR_A − VaR_B|），狂省 <b>${save.toFixed(1)} 万美元（−${savePct.toFixed(1)}%）</b>！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>✨ 分散化威力显现（ρ = ${rho >= 0 ? '+' : ''}${rho.toFixed(2)}）：</b>单独持有两项资产的 10 天 99% VaR 分别为 ${varA.toFixed(1)} 万与 ${varB.toFixed(1)} 万美元（合 ${sumVar.toFixed(1)} 万）；打包持有后组合 VaR 降至 <b>${curVar.toFixed(1)} 万美元</b>，平白省下 <b>${save.toFixed(1)} 万美元（${savePct.toFixed(1)}%）</b> 风险资本！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c22-cv2');
      const P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMin = 0, yMax = sumVar * 1.15;
      const X = r => P.l + (r + 1) / 2 * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, val = yMax - yMax * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(val.toFixed(0) + '万', P.l - 6, yy + 4);
      }
      [-1, -0.5, 0, 0.5, 1].forEach(r => {
        x.fillStyle = '#747775'; x.textAlign = 'center';
        x.fillText('ρ=' + (r > 0 ? '+' : '') + r.toFixed(1), X(r), H - P.b + 16);
      });

      // Shaded green diversification benefit region between sumVar and portVar(r)
      x.fillStyle = 'rgba(19,115,51,.14)';
      x.beginPath();
      x.moveTo(X(-1), Y(sumVar)); x.lineTo(X(1), Y(sumVar));
      for (let i = 100; i >= 0; i--) {
        const r = -1 + 2 * i / 100;
        x.lineTo(X(r), Y(portVarAt(r)));
      }
      x.closePath(); x.fill();

      // Upper undiversified sum dashed line
      x.strokeStyle = '#9aa0a6'; x.setLineDash([5, 4]); x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(P.l, Y(sumVar)); x.lineTo(w - P.r, Y(sumVar)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`无分散化上限 ${sumVar.toFixed(1)} 万`, P.l + 6, Y(sumVar) - 6);

      // Portfolio VaR curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      for (let i = 0; i <= 100; i++) {
        const r = -1 + 2 * i / 100;
        i ? x.lineTo(X(r), Y(portVarAt(r))) : x.moveTo(X(r), Y(portVarAt(r)));
      }
      x.stroke();

      // Current rho marker + vertical green saving bar
      const cx = X(rho), cy = Y(curVar), yTop = Y(sumVar);
      x.strokeStyle = '#137333'; x.lineWidth = 3.2;
      x.beginPath(); x.moveTo(cx, yTop); x.lineTo(cx, cy); x.stroke();

      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `ρ=${rho >= 0 ? '+' : ''}${rho.toFixed(2)} · 组合VaR ${curVar.toFixed(1)}万 (省${save.toFixed(1)}万)`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1 controls
    $('c22-p-norm').onclick = () => { $('c22-f').value = 0; $('c22-a').value = 99; $('c22-n').value = 10; drawTab1(); };
    $('c22-p-fat').onclick = () => { $('c22-f').value = 85; $('c22-a').value = 99; $('c22-n').value = 10; drawTab1(); };
    $('c22-p-b2').onclick = () => { $('c22-a').value = 99; $('c22-n').value = 10; $('c22-f').value = 45; drawTab1(); };
    $('c22-p-b3').onclick = () => { $('c22-a').value = 97.5; $('c22-n').value = 10; $('c22-f').value = 45; drawTab1(); };
    ['c22-a', 'c22-f', 'c22-n'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2 controls
    $('c22-r-book').onclick = () => { $('c22-r').value = 0.30; $('c22-wa').value = 1000; $('c22-wb').value = 500; drawTab2(); };
    $('c22-r-1').onclick = () => { $('c22-r').value = 1.00; drawTab2(); };
    $('c22-r-0').onclick = () => { $('c22-r').value = 0.00; drawTab2(); };
    $('c22-r-m1').onclick = () => { $('c22-r').value = -1.00; drawTab2(); };
    ['c22-r', 'c22-wa', 'c22-wb'].forEach(id => $(id).oninput = drawTab2);

    // Bind touch scrubbing on both canvases
    // On cv1, dragging left -> higher confidence (99.5%), dragging right -> lower confidence (90%)
    bindChartScrub('c22-cv1', () => ({ padL: 44, padR: 16, min: 90, max: 99.5, step: 0.5 }), v => {
      // Invert so scrubbing left pushes knife deeper into the left tail (higher alpha)
      const inv = Math.round((189.5 - v) * 2) / 2;
      $('c22-a').value = Math.max(90, Math.min(99.5, inv));
      drawTab1();
    });
    bindChartScrub('c22-cv2', () => ({ padL: 54, padR: 16, min: -1, max: 1, step: 0.05 }), v => { $('c22-r').value = v; drawTab2(); });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
