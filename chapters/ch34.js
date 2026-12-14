// 第34章：互换再探讨（区间计息互换 Range Accrual 模拟器 + 股权互换 Equity Swap 现金流拆解器）
window.LAB_CHAPTERS.ch34 = {
  badge: "2个实验",
  shortTitle: "第34章 · 互换再探讨",
  html: `
  <div class="ch-banner">
    <h2>第34章 · 非常规互换再探讨</h2>
    <p>拆解结构化互换的“高息诱惑与隐藏期权”：亲手测试区间计息走廊悬崖，以及 1 亿美元股权互换的双向现金流</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c34-p1">① 区间计息互换收益模拟器（34.5.1）</button>
    <button class="tab" data-t="c34-p2">② 股权互换现金流拆解器（34.4）</button>
  </div>

  <!-- TAB 1: RANGE ACCRUAL SWAP -->
  <section id="c34-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>区间计息互换（Range Accrual）：安全走廊内的天数占比决定票息</h3>
          <span class="scrub-chip">👆 左右滑动市场利率 r</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">预期落入走廊天数</div><div class="nm b" id="c34-m1">215 / 252天 (85%)</div></div>
          <div class="metric"><div class="lb">预期实得增强票息</div><div class="nm g" id="c34-m2">6.38%</div></div>
          <div class="metric"><div class="lb">vs 市场利率净利差</div><div class="nm" id="c34-m3">+238 bps</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c34-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>安全计息走廊 [L, U] 内概率（每日计高息 Q）</span>
          <span><i class="dot" style="background:#c5221f"></i>走廊外区域（当日利息瞬间归零！）</span>
          <span><i class="dot" style="background:#1a73e8"></i>实得预期票息曲线</span>
        </div>
        <div class="insight g" id="c34-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎯 利率安全走廊与波动率控制台</h3></div>
        <div class="chips">
          <button class="chip play" id="c34-p-sweet">🍯 走廊正中吃满高息</button>
          <button class="chip" id="c34-p-spike">🚨 央行激进加息破顶归零</button>
          <button class="chip" id="c34-p-vol">🌊 高波动冲击（卖波动率反噬）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 当前市场基准利率 r（SOFR）</span><span class="val-pill" id="c34-rv">4.00%</span></div><input type="range" id="c34-r" min="0.5" max="8.5" step="0.1" value="4.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔽 计息走廊下限 L</span><span class="val-pill" id="c34-lv">2.50%</span></div><input type="range" id="c34-lo" min="0.5" max="5.0" step="0.25" value="2.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔼 计息走廊上限 U</span><span class="val-pill" id="c34-uv">5.50%</span></div><input type="range" id="c34-hi" min="3.0" max="8.0" step="0.25" value="5.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 利率年化波动率 σ（越大越容易逃出走廊）</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c34-sv">1.00%</span></div><input type="range" id="c34-s" min="0.2" max="2.5" step="0.1" value="1.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💰 约定增强高票息 Q（在走廊内生效）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c34-qv">7.50%</span></div><input type="range" id="c34-q" min="4.0" max="11.0" step="0.25" value="7.5"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: EQUITY SWAP CASHFLOW -->
  <section id="c34-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>总收益股权互换（TRS · 名义本金 1 亿美元）双向交割拆解</h3>
          <span class="scrub-chip">👆 左右滑动股指年涨跌幅</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">股指总收益端现金流</div><div class="nm g" id="c34-e1">+$1,200万</div></div>
          <div class="metric"><div class="lb">融资利率端现金流</div><div class="nm r" id="c34-e2">-$450万</div></div>
          <div class="metric"><div class="lb">你的净交割额（收−付）</div><div class="nm b" id="c34-e3">+$750万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c34-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>你的净交割盈亏（名义本金 1 亿美元）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>盈亏平衡线（股指总收益 = 融资利率）</span>
        </div>
        <div class="insight g" id="c34-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📊 股权互换参数（业界事例 34-3：标普500 vs SOFR）</h3></div>
        <div class="seg">
          <button class="sb on" data-c34side="rec">📈 收股指收益 / 付利率（合成做多）</button>
          <button class="sb" data-c34side="pay">🛡️ 付股指收益 / 收利率（合成做空）</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c34-eq-bull">🚀 牛市大涨 (+15%)</button>
          <button class="chip" id="c34-eq-flat">⚖️ 横盘微涨 (+4%)</button>
          <button class="chip" id="c34-eq-bear">📉 熊市倒贴 (-12%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 标普500 年价格涨跌幅</span><span class="val-pill" id="c34-retv">+10.0%</span></div><input type="range" id="c34-ret" min="-25" max="30" step="1" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎁 股指年股息率（总收益含股息再投资）</span><span class="val-pill" id="c34-divv">+2.0%</span></div><input type="range" id="c34-div" min="0" max="5" step="0.25" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 融资端利率（SOFR + 利差）</span><span class="val-pill" id="c34-frv">4.50%</span></div><input type="range" id="c34-fr" min="1.0" max="8.0" step="0.25" value="4.5"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>核心惊奇点：</b>当股指下跌（总收益为负）时，<b>“收股指方”不但要照付利息，还要把股指跌幅的本金损失倒贴给对手方！</b>所以 TRS 无需买现货，却拥有与 1 亿美元满仓股票一模一样的杠杆盈亏。</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let eqSide = 'rec';

    // Standard normal CDF (Abramowitz & Stegun approximation)
    function normCdf(z) {
      const t = 1 / (1 + 0.2316419 * Math.abs(z));
      const d = 0.3989422804 * Math.exp(-0.5 * z * z);
      const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
      return z >= 0 ? 1 - p : p;
    }

    // Expected fraction of trading days in [lo, hi] over 1 year under N(r, s^2 * t)
    function expectedAccrualRatio(r, lo, hi, sig) {
      if (hi <= lo) return 0;
      let sum = 0;
      const N = 24;
      for (let i = 1; i <= N; i++) {
        const ti = i / N;
        const sd = Math.max(0.05, sig * Math.sqrt(ti));
        sum += normCdf((hi - r) / sd) - normCdf((lo - r) / sd);
      }
      return sum / N;
    }

    function drawRangeAccrual() {
      let lo = +$('c34-lo').value, hi = +$('c34-hi').value;
      if (lo >= hi - 0.5) { hi = Math.min(8.0, lo + 0.5); $('c34-hi').value = hi; }
      const r = +$('c34-r').value;
      const sig = +$('c34-s').value;
      const Q = +$('c34-q').value;
      ['c34-r', 'c34-lo', 'c34-hi', 'c34-s', 'c34-q'].forEach(id => paintRange($(id)));

      const ratio = expectedAccrualRatio(r, lo, hi, sig);
      const days = Math.round(ratio * 252);
      const effCoupon = Q * ratio;
      const netBps = (effCoupon - r) * 100;

      $('c34-rv').textContent = r.toFixed(2) + '%';
      $('c34-lv').textContent = lo.toFixed(2) + '%';
      $('c34-uv').textContent = hi.toFixed(2) + '%';
      $('c34-sv').textContent = sig.toFixed(2) + '%';
      $('c34-qv').textContent = Q.toFixed(2) + '%';

      $('c34-m1').textContent = `${days}/252天 (${(ratio * 100).toFixed(0)}%)`;
      $('c34-m2').textContent = effCoupon.toFixed(2) + '%';
      $('c34-m2').className = 'nm ' + (effCoupon >= r ? 'g' : 'r');
      $('c34-m3').textContent = `${netBps >= 0 ? '+' : ''}${netBps.toFixed(0)} bps`;
      $('c34-m3').className = 'nm ' + (netBps >= 0 ? 'g' : 'r');

      const st = $('c34-story1');
      if (r < lo || r > hi) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 悬崖警报！利率 ${r.toFixed(2)}% 已冲出安全走廊 [${lo.toFixed(2)}%, ${hi.toFixed(2)}%]！</b>预期计息天数暴跌到 <b>${days} 天（${(ratio * 100).toFixed(0)}%）</b>，实得票息缩水至 <b>${effCoupon.toFixed(2)}%</b>，远低于要付出的浮动利率 ${r.toFixed(2)}%（净亏 <b>${Math.abs(netBps).toFixed(0)} bps</b>）！这就是卖波动率博高息的致命尾险。`;
      } else if (netBps > 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>🍯 舒适区吃息中：</b>当前利率 ${r.toFixed(2)}% 稳居走廊内，预计全年约 <b>${days} 天（${(ratio * 100).toFixed(0)}%）</b>成功计息，实得增强票息 <b>${effCoupon.toFixed(2)}%</b>，跑赢市场浮动端 <b>+${netBps.toFixed(0)} bps</b>！试着调高波动率 σ，看预期收益如何被悄悄啃食。`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⚠️ 高波动侵蚀票息：</b>虽然利率还在走廊边缘，但 σ=${sig.toFixed(2)}% 导致大量交易日容易飘出走廊，预期实得票息 <b>${effCoupon.toFixed(2)}%</b> 已经跌破市场浮动利率 ${r.toFixed(2)}%！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c34-cv1');
      const P = { l: 50, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const rMin = 0.5, rMax = 8.5;
      const yMax = Math.max(Q * 1.15, 9.5);
      const X = v => P.l + (v - rMin) / (rMax - rMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      // Grid
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax * (4 - i) / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [1, 2.5, 4, 5.5, 7, 8.5].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v.toFixed(1) + '%', X(v), H - P.b + 16);
      });

      // Corridor shaded green band & outside red tint
      x.fillStyle = 'rgba(197,34,31,0.06)';
      x.fillRect(P.l, P.t, X(lo) - P.l, ph);
      x.fillRect(X(hi), P.t, w - P.r - X(hi), ph);
      x.fillStyle = 'rgba(19,115,51,0.11)';
      x.fillRect(X(lo), P.t, X(hi) - X(lo), ph);

      // Corridor boundary lines
      x.strokeStyle = '#137333'; x.setLineDash([4, 4]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(X(lo), P.t); x.lineTo(X(lo), H - P.b); x.moveTo(X(hi), P.t); x.lineTo(X(hi), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.font = '600 10.5px -apple-system, sans-serif'; x.textAlign = 'center';
      x.fillText(`安全走廊 [${lo.toFixed(1)}%, ${hi.toFixed(1)}%]`, (X(lo) + X(hi)) / 2, P.t + 14);

      // Floating leg benchmark line (y = r)
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.8; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(X(rMin), Y(rMin)); x.lineTo(X(rMax), Y(Math.min(yMax, rMax))); x.stroke(); x.setLineDash([]);

      // Expected coupon curve vs current market rate
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3;
      x.beginPath();
      for (let i = 0; i <= 100; i++) {
        const rv = rMin + (rMax - rMin) * i / 100;
        const cp = Q * expectedAccrualRatio(rv, lo, hi, sig);
        i ? x.lineTo(X(rv), Y(cp)) : x.moveTo(X(rv), Y(cp));
      }
      x.stroke();

      // Current rate point
      const cx = X(r), cy = Y(effCoupon), col = effCoupon >= r ? '#137333' : '#c5221f';
      x.strokeStyle = 'rgba(26,115,232,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = effCoupon >= r ? 'rgba(19,115,51,0.20)' : 'rgba(197,34,31,0.20)';
      x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, cy, `r=${r.toFixed(1)}% → 实得 ${effCoupon.toFixed(2)}% (${(ratio * 100).toFixed(0)}%天数)`, w, P.l, P.r, col);
    }

    // ===== TAB 2: EQUITY SWAP CASHFLOW =====
    function drawEquitySwap() {
      const priceRet = +$('c34-ret').value;
      const divY = +$('c34-div').value;
      const finR = +$('c34-fr').value;
      ['c34-ret', 'c34-div', 'c34-fr'].forEach(id => paintRange($(id)));

      const notional = 100; // 100 million USD (1亿美元 = 10000万美元)
      const totEqRet = priceRet + divY;
      const eqLeg = notional * totEqRet / 100; // in $M
      const finLeg = notional * finR / 100;    // in $M
      const net = eqSide === 'rec' ? (eqLeg - finLeg) : (finLeg - eqLeg);

      $('c34-retv').textContent = (priceRet >= 0 ? '+' : '') + priceRet.toFixed(1) + '%';
      $('c34-divv').textContent = '+' + divY.toFixed(2) + '%';
      $('c34-frv').textContent = finR.toFixed(2) + '%';

      const fmtWan = v => `${v >= 0 ? '+' : '-'}$${Math.abs(v * 100).toFixed(0)}万`;
      const myEq = eqSide === 'rec' ? eqLeg : -eqLeg;
      const myFin = eqSide === 'rec' ? -finLeg : finLeg;

      $('c34-e1').textContent = fmtWan(myEq);
      $('c34-e1').className = 'nm ' + (myEq >= 0 ? 'g' : 'r');
      $('c34-e2').textContent = fmtWan(myFin);
      $('c34-e2').className = 'nm ' + (myFin >= 0 ? 'g' : 'r');
      $('c34-e3').textContent = fmtWan(net);
      $('c34-e3').className = 'nm ' + (net >= 0 ? 'g' : 'r');

      const st = $('c34-story2');
      if (eqSide === 'rec') {
        if (totEqRet < 0) {
          st.className = 'insight r';
          st.innerHTML = `<b>🚨 双向倒贴！</b>标普500总收益跌至 <b>${totEqRet.toFixed(1)}%</b>（价格 ${priceRet.toFixed(1)}% + 股息 ${divY.toFixed(1)}%）。作为“收股指方”，你不仅要支付融资利息 <b>$${(finLeg * 100).toFixed(0)}万</b>，还要向投行倒贴本金下跌损失 <b>$${(Math.abs(eqLeg) * 100).toFixed(0)}万</b>，净流出 <b>-$${(Math.abs(net) * 100).toFixed(0)}万</b>！`;
        } else {
          st.className = net >= 0 ? 'insight g' : 'insight a';
          st.innerHTML = `<b>📈 合成满仓做多（零初始买股资金）：</b>股指总收益 <b>+${totEqRet.toFixed(1)}%</b> 带来 <b>+$${(eqLeg * 100).toFixed(0)}万</b>，扣除融资利息 <b>-$${(finLeg * 100).toFixed(0)}万</b>，净交割 <b>${fmtWan(net)}</b>（盈亏平衡点为价格涨幅 ${(finR - divY).toFixed(1)}%）。`;
        }
      } else {
        st.className = net >= 0 ? 'insight g' : 'insight r';
        st.innerHTML = `<b>🛡️ 合成做空/剥离股票风险：</b>大盘总收益 <b>${totEqRet >= 0 ? '+' : ''}${totEqRet.toFixed(1)}%</b>，你收固定/浮动利息 <b>+$${(finLeg * 100).toFixed(0)}万</b> 并支付股指总收益 <b>${fmtWan(myEq)}</b>，净交割 <b>${fmtWan(net)}</b>！适合机构在不触发卖股缴税的前提下锁定大盘风险。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c34-cv2');
      const P = { l: 58, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = -25, xMax = 30, yMin = -35, yMax = 35; // in $M
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      [-30, -15, 0, 15, 30].forEach(v => {
        const yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v > 0 ? '+$' : v < 0 ? '-$' : '$') + Math.abs(v) + 'M', P.l - 6, yy + 4);
      });
      [-25, -15, -5, 5, 15, 25].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v > 0 ? '+' : '') + v + '%', X(v), H - P.b + 16);
      });

      // Zero line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();

      const netAt = r => {
        const eq = notional * (r + divY) / 100;
        return eqSide === 'rec' ? (eq - finLeg) : (finLeg - eq);
      };

      // Green / red profit shading
      const be = finR - divY; // break-even price return
      for (let i = 0; i < 110; i++) {
        const r1 = xMin + (xMax - xMin) * i / 110;
        const r2 = xMin + (xMax - xMin) * (i + 1) / 110;
        const v1 = netAt(r1), v2 = netAt(r2);
        x.fillStyle = (v1 + v2) >= 0 ? 'rgba(19,115,51,0.12)' : 'rgba(197,34,31,0.12)';
        x.beginPath();
        x.moveTo(X(r1), Y(0)); x.lineTo(X(r1), Y(v1)); x.lineTo(X(r2), Y(v2)); x.lineTo(X(r2), Y(0));
        x.closePath(); x.fill();
      }

      // Payoff line
      x.strokeStyle = eqSide === 'rec' ? '#137333' : '#1a73e8'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(X(xMin), Y(netAt(xMin))); x.lineTo(X(xMax), Y(netAt(xMax))); x.stroke();

      // Break-even dot
      if (be >= xMin && be <= xMax) {
        x.fillStyle = '#5f6368'; x.beginPath(); x.arc(X(be), Y(0), 4.5, 0, 6.29); x.fill();
        x.fillStyle = '#5f6368'; x.textAlign = 'center'; x.fillText(`盈亏平衡 ${be >= 0 ? '+' : ''}${be.toFixed(1)}%`, X(be), Y(0) - 10);
      }

      // Current point
      const cx = X(priceRet), cy = Y(net), col = net >= 0 ? '#137333' : '#c5221f';
      x.strokeStyle = 'rgba(26,115,232,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = net >= 0 ? 'rgba(19,115,51,0.20)' : 'rgba(197,34,31,0.20)';
      x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, cy, `股指 ${priceRet >= 0 ? '+' : ''}${priceRet}% → 净交割 ${fmtWan(net)}`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    $('c34-p-sweet').onclick = () => { $('c34-lo').value = 2.5; $('c34-hi').value = 5.5; $('c34-r').value = 4.0; $('c34-s').value = 0.8; $('c34-q').value = 7.5; drawRangeAccrual(); };
    $('c34-p-spike').onclick = () => { $('c34-lo').value = 2.5; $('c34-hi').value = 5.5; $('c34-r').value = 6.4; $('c34-s').value = 1.0; $('c34-q').value = 7.5; drawRangeAccrual(); };
    $('c34-p-vol').onclick = () => { $('c34-lo').value = 3.0; $('c34-hi').value = 5.0; $('c34-r').value = 4.0; $('c34-s').value = 2.2; $('c34-q').value = 7.5; drawRangeAccrual(); };
    ['c34-r', 'c34-lo', 'c34-hi', 'c34-s', 'c34-q'].forEach(id => $(id).oninput = drawRangeAccrual);

    // Bind Tab 2
    document.querySelectorAll('[data-c34side]').forEach(btn => {
      btn.onclick = () => {
        eqSide = btn.dataset.c34side;
        document.querySelectorAll('[data-c34side]').forEach(b => b.classList.toggle('on', b === btn));
        drawEquitySwap();
      };
    });
    $('c34-eq-bull').onclick = () => { $('c34-ret').value = 15; drawEquitySwap(); };
    $('c34-eq-flat').onclick = () => { $('c34-ret').value = 4; drawEquitySwap(); };
    $('c34-eq-bear').onclick = () => { $('c34-ret').value = -12; drawEquitySwap(); };
    ['c34-ret', 'c34-div', 'c34-fr'].forEach(id => $(id).oninput = drawEquitySwap);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c34-cv1', () => ({ padL: 50, padR: 16, min: 0.5, max: 8.5, step: 0.1 }), v => { $('c34-r').value = v; drawRangeAccrual(); });
    bindChartScrub('c34-cv2', () => ({ padL: 58, padR: 16, min: -25, max: 30, step: 1 }), v => { $('c34-ret').value = v; drawEquitySwap(); });

    this.onResize = () => { drawRangeAccrual(); drawEquitySwap(); };
    this.onResize();
  }
};
