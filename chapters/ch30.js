// 第30章：凸性与Quanto调整（利率凸性偏差透视仪 + Quanto跨币种漂移调整器）
window.LAB_CHAPTERS.ch30 = {
  badge: "2个实验",
  shortTitle: "第30章 · 凸性与Quanto调整",
  html: `
  <div class="ch-banner">
    <h2>第30章 · 凸性、时间与 Quanto 调整</h2>
    <p>亲眼看见债券曲线的弯曲度如何把期望收益率推高，再滑动相关性 ρ 揭秘“用日元买标普500”隐藏的汇率相关性成本</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c30-p1">① 利率凸性偏差透视仪</button>
    <button class="tab" data-t="c30-p2">② Quanto 跨币种漂移调整器</button>
  </div>

  <!-- TAB 1: CONVEXITY ADJUSTMENT EXPLORER -->
  <section id="c30-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>债券价格-收益率曲线 G(y)：弯曲度如何抬高期望利率？</h3>
          <span class="scrub-chip">👆 左右滑动收益率波动率 σ_y</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">市场远期收益率 y₀</div><div class="nm" id="c30-ky0">6.000%</div></div>
          <div class="metric"><div class="lb">凸性调整量 (bps)</div><div class="nm r" id="c30-kbps">+9.8 bps</div></div>
          <div class="metric"><div class="lb">调整后期望收益率</div><div class="nm b" id="c30-kyadj">6.098%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c30-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>债券价格曲线 G(y)（严格向下凸）</span>
          <span><i class="dot" style="background:#e37400"></i>对称波动弦线（中点 = 期望价格 E[G]）</span>
          <span><i class="dot" style="background:#c5221f"></i>凸性价差 → 迫使 E[y_T] 向右抬升</span>
        </div>
        <div class="insight a" id="c30-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📐 CMS 凸性调整实验室（默认书例 30-1）</h3></div>
        <div class="chips">
          <button class="chip play" id="c30-book301">📖 还原书例 30-1 (3年债, +9.8bps)</button>
          <button class="chip" id="c30-long10">🔥 10年长债高波动 (凸性爆表!)</button>
          <button class="chip" id="c30-lowvol">📏 低波动测试 (σ_y=5%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 远期收益率波动率 σ_y（核心平方项！）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c30-sigv">22%</span></div><input type="range" id="c30-sig" min="5" max="45" step="1" value="22"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 等待支付期限 T（年）</span><span class="val-pill" id="c30-tv">3.0 年</span></div><input type="range" id="c30-t" min="0.5" max="10" step="0.5" value="3.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📊 当前远期互换收益率 y₀</span><span class="val-pill" id="c30-y0v">6.0%</span></div><input type="range" id="c30-y0" min="2.0" max="10.0" step="0.5" value="6.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📜 参考债券/互换期限 N（越长越弯！）</span><span class="val-pill" id="c30-nv">3 年期</span></div><input type="range" id="c30-n" min="1" max="10" step="1" value="3"></div>
        <div class="step-card">
          <div class="step-badge">C</div>
          <div><b>几何直观：</b>因为蓝线往下弯，收益率左右对称震荡 ±Δy 后，橙色弦线中点（期望价格）必定<b>高悬在蓝线上方</b>！为守住无套利，期望收益率必须往右挪 <b id="c30-bps2">+9.8 bps</b>！</div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: QUANTO DRIFT ADJUSTER -->
  <section id="c30-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>日元买标普500 Quanto 看涨价 vs 股汇相关性 ρ(S, E)</h3>
          <span class="scrub-chip">👆 左右滑动股-汇相关性 ρ</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">Quanto 漂移调整 (−ρσ_Sσ_E)</div><div class="nm a" id="c30-kadj">-1.44%/年</div></div>
          <div class="metric"><div class="lb">Quanto 理论期权价</div><div class="nm b" id="c30-kqpx">¥432.8 /点</div></div>
          <div class="metric"><div class="lb">相对 ρ=0 基准溢价/折价</div><div class="nm g" id="c30-kdiff">-6.7%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c30-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>Quanto 看涨期权价（1点固定赔 ¥100）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>忽略相关性（ρ = 0）时的基准价</span>
        </div>
        <div class="insight" id="c30-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>💱 Quanto 跨币种控制台（标普 S₀=5000 · K=5000 · 日元结算）</h3></div>
        <div class="chips">
          <button class="chip play" id="c30-qpos">📈 正相关 ρ=+0.60（标普涨+美元强）</button>
          <button class="chip" id="c30-qzero">⚖️ 零相关 ρ=0.00</button>
          <button class="chip" id="c30-qneg">📉 负相关 ρ=-0.60（标普涨+美元弱）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 标普 S 与汇率 E(日元/美元) 相关性 ρ</span><span class="val-pill" id="c30-rhov">+0.60</span></div><input type="range" id="c30-rho" min="-1.0" max="1.0" step="0.05" value="0.60"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 标普500 年化波动率 σ_S</span><span class="val-pill" id="c30-ssv">20%</span></div><input type="range" id="c30-ss" min="10" max="40" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💱 美元/日元汇率波动率 σ_E</span><span class="val-pill" id="c30-sev">12%</span></div><input type="range" id="c30-se" min="2" max="25" step="1" value="12"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 期权到期期限 T（年）</span><span class="val-pill" id="c30-qt2v">1.0 年</span></div><input type="range" id="c30-qt2" min="0.5" max="5.0" step="0.5" value="1.0"></div>
        <div class="step-card">
          <div class="step-badge">¥</div>
          <div><b>漂移铁律：</b>美元利率 5%、股息 1.5%、日元利率 1%。调整后标普期望增速 = <b>5% − 1.5% − ρ·σ_S·σ_E = <span id="c30-qdrift" style="color:#0b57d0">+2.06%</span></b>，最后用<b>日元利率 1%</b> 折现！</div>
        </div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }

    // ===== TAB 1: CONVEXITY ADJUSTMENT =====
    // Par bond price G(y) with coupon c = y0, maturity N years (annual payments)
    function bondG(y, c, N) {
      let g = 0, g1 = 0, g2 = 0;
      for (let i = 1; i <= N; i++) {
        const cf = i === N ? (1 + c) : c;
        const d1 = Math.pow(1 + y, -i);
        g += cf * d1;
        g1 += -i * cf * Math.pow(1 + y, -(i + 1));
        g2 += i * (i + 1) * cf * Math.pow(1 + y, -(i + 2));
      }
      return { g, g1, g2 };
    }

    function drawConvexity() {
      const sigY = +$('c30-sig').value / 100, T = +$('c30-t').value, y0 = +$('c30-y0').value / 100, N = +$('c30-n').value;
      ['c30-sig', 'c30-t', 'c30-y0', 'c30-n'].forEach(id => paintRange($(id)));

      $('c30-sigv').textContent = (sigY * 100).toFixed(0) + '%';
      $('c30-tv').textContent = T.toFixed(1) + ' 年';
      $('c30-y0v').textContent = (y0 * 100).toFixed(1) + '%';
      $('c30-nv').textContent = N + ' 年期';

      const b0 = bondG(y0, y0, N);
      // Hull eq 30-3: adj = -0.5 * y0^2 * sigY^2 * T * (G'' / G')
      const adj = -0.5 * y0 * y0 * sigY * sigY * T * (b0.g2 / b0.g1);
      const bps = adj * 10000;
      const yAdj = y0 + adj;

      $('c30-ky0').textContent = (y0 * 100).toFixed(3) + '%';
      $('c30-kbps').textContent = '+' + bps.toFixed(1) + ' bps';
      $('c30-kyadj').textContent = (yAdj * 100).toFixed(3) + '%';
      $('c30-bps2').textContent = '+' + bps.toFixed(1) + ' bps';

      const st = $('c30-story1');
      if (bps > 40) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 凸性偏差高达 +${bps.toFixed(1)} bps！</b>债券期限越长（${N}年）、波动越大（${(sigY * 100).toFixed(0)}%），蓝线弯曲度越剧烈，期望收益率从 <b>${(y0 * 100).toFixed(2)}%</b> 暴涨到 <b>${(yAdj * 100).toFixed(2)}%</b>——忽略凸性调整会直接导致报价巨亏！`;
      } else if (bps < 2) {
        st.className = 'insight g';
        st.innerHTML = `<b>📏 波动极低（凸性仅 +${bps.toFixed(1)} bps）：</b>收益率摆幅很窄，曲线局部近乎直线，橙色弦线几乎贴死在蓝线上，远期收益率 ≈ 期望收益率。`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>📐 经典凸性红利（+${bps.toFixed(1)} bps）：</b>当前参数（${N}年期债，T=${T.toFixed(1)}年，σ_y=${(sigY * 100).toFixed(0)}%）下，G'(y₀)=${b0.g1.toFixed(2)}，G''(y₀)=${b0.g2.toFixed(2)}。由于下跌涨得多、上涨跌得少，期望收益率上修至 <b>${(yAdj * 100).toFixed(3)}%</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c30-cv1'), P = { l: 52, r: 18, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      // Plot yield range around y0 so curvature & chord are clearly visible
      const dy = Math.min(y0 * 0.85, Math.max(0.008, y0 * sigY * Math.sqrt(T)));
      const xMin = Math.max(0.002, y0 - Math.max(0.045, dy * 1.35));
      const xMax = y0 + Math.max(0.045, dy * 1.35);

      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const yy = xMin + (xMax - xMin) * i / 80;
        pts.push({ y: yy, p: bondG(yy, y0, N).g * 100 });
      }
      const yMin = Math.floor(Math.min(...pts.map(pt => pt.p)) * 0.98);
      const yMax = Math.ceil(Math.max(...pts.map(pt => pt.p)) * 1.02);
      const X = v => P.l + (v - xMin) / Math.max(1e-6, xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      for (let i = 0; i <= 4; i++) {
        const yv = xMin + (xMax - xMin) * i / 4;
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((yv * 100).toFixed(1) + '%', X(yv), H - P.b + 16);
      }

      // Secant chord between y0 - dy and y0 + dy
      const yLo = Math.max(xMin, y0 - dy), yHi = Math.min(xMax, y0 + dy);
      const pLo = bondG(yLo, y0, N).g * 100, pHi = bondG(yHi, y0, N).g * 100;
      const pMidChord = 0.5 * (pLo + pHi);
      const pAtY0 = 100; // par bond G(y0) = 100

      // Shaded convexity region between chord and curve
      x.fillStyle = 'rgba(242,153,0,.18)'; x.beginPath();
      x.moveTo(X(yLo), Y(pLo)); x.lineTo(X(yHi), Y(pHi));
      for (let i = pts.length - 1; i >= 0; i--) {
        if (pts[i].y >= yLo && pts[i].y <= yHi) x.lineTo(X(pts[i].y), Y(pts[i].p));
      }
      x.closePath(); x.fill();

      // Bond price curve G(y)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((pt, i) => i ? x.lineTo(X(pt.y), Y(pt.p)) : x.moveTo(X(pt.y), Y(pt.p))); x.stroke();

      // Secant chord line
      x.strokeStyle = '#e37400'; x.lineWidth = 2.2; x.setLineDash([5, 3]);
      x.beginPath(); x.moveTo(X(yLo), Y(pLo)); x.lineTo(X(yHi), Y(pHi)); x.stroke(); x.setLineDash([]);

      // Endpoints on curve
      [ [yLo, pLo], [yHi, pHi] ].forEach(([yy, pp]) => {
        x.fillStyle = '#e37400'; x.beginPath(); x.arc(X(yy), Y(pp), 4.5, 0, Math.PI * 2); x.fill();
      });

      // Vertical red gap at y0 between G(y0) and chord midpoint E[G(y)]
      const cx = X(y0);
      x.strokeStyle = '#c5221f'; x.lineWidth = 3.2;
      x.beginPath(); x.moveTo(cx, Y(pAtY0)); x.lineTo(cx, Y(pMidChord)); x.stroke();

      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, Y(pAtY0), 5.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, Y(pMidChord), 6, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Y(pMidChord), `σ_y=${(sigY * 100).toFixed(0)}% · 期望价高于曲线 +$${(pMidChord - pAtY0).toFixed(2)} → +${bps.toFixed(1)}bps`, w, P.l, P.r, '#c5221f');
    }

    // ===== TAB 2: QUANTO ADJUSTER =====
    function quantoCallJPY(rho, sigS, sigE, T) {
      // S&P500 S0=5000, K=5000, r_USD=5%, q=1.5%, r_JPY=1%, fixed 100 JPY per point -> report JPY per 1 index point * 100? Wait: show JPY for 1 index unit scaled by 1 (i.e. 1 point = 100 JPY, so price in JPY per 0.01 contract or per point)
      // Better: S0=5000, K=5000, multiplier = 1 JPY/point -> price around ¥430 per point! Super clean!
      const S0 = 5000, K = 5000, rF = 0.05, q = 0.015, rD = 0.01;
      const adj = -rho * sigS * sigE;
      const driftQ = rF - q + adj;
      const Fq = S0 * Math.exp(driftQ * T);
      const sqT = Math.sqrt(T);
      const d1 = (Math.log(Fq / K) + 0.5 * sigS * sigS * T) / (sigS * sqT);
      const d2 = d1 - sigS * sqT;
      const price = Math.exp(-rD * T) * (Fq * normCDF(d1) - K * normCDF(d2));
      return { price, adj, driftQ };
    }

    function drawQuanto() {
      const rho = +$('c30-rho').value, sigS = +$('c30-ss').value / 100, sigE = +$('c30-se').value / 100, T = +$('c30-qt2').value;
      ['c30-rho', 'c30-ss', 'c30-se', 'c30-qt2'].forEach(id => paintRange($(id)));

      $('c30-rhov').textContent = (rho >= 0 ? '+' : '') + rho.toFixed(2);
      $('c30-ssv').textContent = (sigS * 100).toFixed(0) + '%';
      $('c30-sev').textContent = (sigE * 100).toFixed(0) + '%';
      $('c30-qt2v').textContent = T.toFixed(1) + ' 年';

      const base = quantoCallJPY(0, sigS, sigE, T);
      const cur = quantoCallJPY(rho, sigS, sigE, T);
      const diffPct = (cur.price / base.price - 1) * 100;

      $('c30-kadj').textContent = (cur.adj >= 0 ? '+' : '') + (cur.adj * 100).toFixed(2) + '%/年';
      $('c30-kadj').className = 'nm ' + (cur.adj < -0.001 ? 'g' : (cur.adj > 0.001 ? 'r' : ''));
      $('c30-kqpx').textContent = '¥' + cur.price.toFixed(1);
      $('c30-kdiff').textContent = (diffPct >= 0 ? '+' : '') + diffPct.toFixed(1) + '%';
      $('c30-kdiff').className = 'nm ' + (diffPct < -0.5 ? 'g' : (diffPct > 0.5 ? 'r' : ''));
      $('c30-qdrift').textContent = (cur.driftQ >= 0 ? '+' : '') + (cur.driftQ * 100).toFixed(2) + '%';

      const st = $('c30-story2');
      if (rho > 0.1) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎁 正相关让 Quanto 期权打折 (${diffPct.toFixed(1)}%)！</b>标普大涨时美元也对日元升值，投行对冲赚到的美元利润换回日元更值钱，这份额外红利让漂移率下调 <b>${(cur.adj * 100).toFixed(2)}%/年</b>，日元买家少付 <b>¥${(base.price - cur.price).toFixed(1)}</b>！`;
      } else if (rho < -0.1) {
        st.className = 'insight r';
        st.innerHTML = `<b>💸 负相关让 Quanto 期权大涨价 (+${diffPct.toFixed(1)}%)！</b>标普涨时美元反而贬值，投行赚的美元换回日元缩水，却要按固定汇率付全额日元！投行把相关性流血成本打入报价，期权贵了 <b>¥${(cur.price - base.price).toFixed(1)}</b>！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 股汇零相关（ρ ≈ 0）：</b>Quanto 漂移调整项 −ρσ_Sσ_E 归零，但注意：期望增长率仍用<b>美元利率 5% − 股息 1.5%</b>，而最终折现用<b>日元利率 1%</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c30-cv2'), P = { l: 54, r: 18, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const rh = -1 + 2 * i / 80;
        pts.push({ rh, val: quantoCallJPY(rh, sigS, sigE, T).price });
      }
      const allV = pts.map(p => p.val);
      const yMin = Math.max(0, Math.floor(Math.min(...allV) * 0.90 / 20) * 20);
      const yMax = Math.ceil(Math.max(...allV) * 1.10 / 20) * 20;
      const X = v => P.l + (v + 1) / 2 * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('¥' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [-1, -0.5, 0, 0.5, 1].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v > 0 ? '+' : '') + v.toFixed(1), X(v), H - P.b + 16);
      });

      // Shaded wedge relative to rho=0 baseline
      x.fillStyle = 'rgba(197,34,31,.11)'; x.beginPath();
      pts.filter(p => p.rh <= 0).forEach((p, i) => i ? x.lineTo(X(p.rh), Y(p.val)) : x.moveTo(X(p.rh), Y(p.val)));
      x.lineTo(X(0), Y(base.price)); x.lineTo(X(-1), Y(base.price)); x.closePath(); x.fill();

      x.fillStyle = 'rgba(19,115,51,.11)'; x.beginPath();
      pts.filter(p => p.rh >= 0).forEach((p, i) => i ? x.lineTo(X(p.rh), Y(p.val)) : x.moveTo(X(p.rh), Y(p.val)));
      x.lineTo(X(1), Y(base.price)); x.lineTo(X(0), Y(base.price)); x.closePath(); x.fill();

      // Baseline rho=0
      x.strokeStyle = '#9aa0a6'; x.setLineDash([5, 4]); x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(P.l, Y(base.price)); x.lineTo(w - P.r, Y(base.price)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(`ρ=0 基准价 ¥${base.price.toFixed(0)}`, w - P.r - 4, Y(base.price) - 6);

      // Quanto curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.rh), Y(p.val)) : x.moveTo(X(p.rh), Y(p.val))); x.stroke();

      // Current rho marker
      const cx = X(rho), cy = Y(cur.price), col = rho < 0 ? '#c5221f' : (rho > 0 ? '#137333' : '#1a73e8');
      x.strokeStyle = '#f29900'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, Y(base.price)); x.lineTo(cx, cy); x.stroke();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, Math.PI * 2); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `ρ=${rho >= 0 ? '+' : ''}${rho.toFixed(2)} → ¥${cur.price.toFixed(1)} (${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%)`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    $('c30-book301').onclick = () => { $('c30-sig').value = 22; $('c30-t').value = 3.0; $('c30-y0').value = 6.0; $('c30-n').value = 3; drawConvexity(); };
    $('c30-long10').onclick = () => { $('c30-sig').value = 32; $('c30-t').value = 5.0; $('c30-y0').value = 6.0; $('c30-n').value = 10; drawConvexity(); };
    $('c30-lowvol').onclick = () => { $('c30-sig').value = 5; $('c30-t').value = 3.0; $('c30-y0').value = 6.0; $('c30-n').value = 3; drawConvexity(); };
    ['c30-sig', 'c30-t', 'c30-y0', 'c30-n'].forEach(id => $(id).oninput = drawConvexity);

    // Bind Tab 2
    $('c30-qpos').onclick = () => { $('c30-rho').value = 0.60; drawQuanto(); };
    $('c30-qzero').onclick = () => { $('c30-rho').value = 0.00; drawQuanto(); };
    $('c30-qneg').onclick = () => { $('c30-rho').value = -0.60; drawQuanto(); };
    ['c30-rho', 'c30-ss', 'c30-se', 'c30-qt2'].forEach(id => $(id).oninput = drawQuanto);

    // Scrubbing
    bindChartScrub('c30-cv1', () => ({ padL: 52, padR: 18, min: 5, max: 45, step: 1 }), v => { $('c30-sig').value = v; drawConvexity(); });
    bindChartScrub('c30-cv2', () => ({ padL: 54, padR: 18, min: -1.0, max: 1.0, step: 0.05 }), v => { $('c30-rho').value = v; drawQuanto(); });

    this.onResize = () => { drawConvexity(); drawQuanto(); };
    this.onResize();
  }
};
