// 第7章：互换合约（比较优势互换拆解器 + 利率互换两只债券差值估值视图）
window.LAB_CHAPTERS.ch07 = {
  badge: "2个实验",
  shortTitle: "第7章 · 互换合约",
  html: `
  <div class="ch-banner">
    <h2>第7章 · 互换合约</h2>
    <p>亲手拆解 AAACorp 与 BBBCorp 的“比较优势”双赢拼图，并把利率互换拆成“固定债 − 浮动债”看懂估值跳动</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c07-p1">① 比较优势互换拆解器（7.5 · 表7-5）</button>
    <button class="tab" data-t="c07-p2">② 利率互换估值：两只债券差值（7.6）</button>
  </div>

  <!-- TAB 1: COMPARATIVE ADVANTAGE SWAP -->
  <section id="c07-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>总节余 |a − b| 拆解与双方真实融资成本（表7-5）</h3>
          <span class="scrub-chip">👆 左右滑动固定端利差 a 看节余变化</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">总潜在节余 (a−b)</div><div class="nm b" id="c07-ktot">+0.50% (50bp)</div></div>
          <div class="metric"><div class="lb">AAA 最终省息</div><div class="nm g" id="c07-kaaa">-23bp</div></div>
          <div class="metric"><div class="lb">BBB 最终省息</div><div class="nm g" id="c07-kbbb">-23bp</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c07-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>AAA 省下的利息</span>
          <span><i class="dot" style="background:#137333"></i>BBB 省下的利息</span>
          <span><i class="dot" style="background:#f29900"></i>做市银行抽成</span>
        </div>
        <div class="insight g" id="c07-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🤝 互换利润谈判桌（AAA 固定基准 4.0%）</h3></div>
        <div class="chips">
          <button class="chip play" id="c07-t75">📘 还原表7-5（无银行 各省25bp）</button>
          <button class="chip" id="c07-bank">🏦 银行介入抽水 4bp（各省23bp）</button>
          <button class="chip" id="c07-zero">🚫 利差相等（无套利空间）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔒 固定端信用利差 a（BBB − AAA）</span><span class="val-pill" id="c07-av">1.20% (120bp)</span></div><input type="range" id="c07-a" min="0.2" max="2.6" step="0.05" value="1.20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 浮动端信用利差 b（BBB − AAA）</span><span class="val-pill" id="c07-bv">0.70% (70bp)</span></div><input type="range" id="c07-b" min="0.1" max="2.0" step="0.05" value="0.70"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 做市银行买卖价差抽成</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c07-fv">0.04% (4bp)</span></div><input type="range" id="c07-f" min="0" max="0.40" step="0.02" value="0.04"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚖️ 净节余分配给 AAA 的比例</span><span class="val-pill" id="c07-sv">50% / 50%</span></div><input type="range" id="c07-s" min="10" max="90" step="5" value="50"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>Hull 7.5.2 提醒：</b>固定利差大于浮动利差往往并非“白捡午餐”，而是因为 BBB 借短期滚动浮动贷款需要独自承担未来信用恶化时的<b>续贷风险</b>。</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: SWAP VALUATION AS TWO BONDS -->
  <section id="c07-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>把利率互换拆成两只债券：B_fix(r) vs B_fl(r) ≈ 1亿</h3>
          <span class="scrub-chip">👆 左右滑动当前市场利率 r</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">固定端债券 B_fix</div><div class="nm b" id="c07-kbfix">93.42 M</div></div>
          <div class="metric"><div class="lb">浮动端债券 B_fl</div><div class="nm" id="c07-kbfl">100.00 M</div></div>
          <div class="metric"><div class="lb">互换净值 V_swap</div><div class="nm r" id="c07-kvswap">-6.58 M</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c07-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>固定利率债券价值 B_fix（随利率下跌而暴涨）</span>
          <span><i class="dot" style="background:#747775"></i>浮动利率债券价值 B_fl（重置日锚定 1 亿美元）</span>
        </div>
        <div class="insight" id="c07-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📊 互换估值实验室（名义本金 L = 1 亿美元）</h3></div>
        <div class="seg">
          <button class="sb on" data-c07side="recv">📥 收固定 · 付浮动 (B_fix − B_fl)</button>
          <button class="sb" data-c07side="pay">📤 付固定 · 收浮动 (B_fl − B_fix)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c07-eq">⚖️ 刚签约（r = K，价值=0）</button>
          <button class="chip" id="c07-cut">📉 央行大降息 (r=2.0%)</button>
          <button class="chip" id="c07-hike">📈 央行大加息 (r=6.5%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 当前市场无风险利率 r（连续复利）</span><span class="val-pill" id="c07-rv">5.50%</span></div><input type="range" id="c07-r" min="1.0" max="8.0" step="0.1" value="5.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔒 合约锁定的固定互换利率 K（半年付息）</span><span class="val-pill" id="c07-kv">4.00%</span></div><input type="range" id="c07-k" min="2.0" max="6.5" step="0.25" value="4.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 互换剩余期限 T（年）</span><span class="val-pill" id="c07-tv">5.0 年</span></div><input type="range" id="c07-t" min="1" max="10" step="1" value="5"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let side = 'recv';

    // ===== TAB 1: COMPARATIVE ADVANTAGE =====
    function drawCompAdv() {
      const a = +$('c07-a').value, b = +$('c07-b').value, fee = +$('c07-f').value, share = +$('c07-s').value / 100;
      ['c07-a', 'c07-b', 'c07-f', 'c07-s'].forEach(id => paintRange($(id)));

      const gross = a - b; // %
      const net = gross - fee;
      const feasible = net > 0.001;
      const saveA = feasible ? net * share : 0;
      const saveB = feasible ? net * (1 - share) : 0;

      const aaaFix = 4.00, bbbFix = aaaFix + a;
      const aaaFltSpread = -0.10, bbbFltSpread = aaaFltSpread + b;
      const aaaEffFlt = aaaFltSpread - saveA;
      const bbbEffFix = bbbFix - saveB;
      const swapFixedToAAA = aaaFix - aaaEffFlt; // AAA pays Ref, receives swapFixedToAAA
      const swapFixedFromBBB = swapFixedToAAA + fee;

      $('c07-av').textContent = `${a.toFixed(2)}% (${Math.round(a * 100)}bp)`;
      $('c07-bv').textContent = `${b.toFixed(2)}% (${Math.round(b * 100)}bp)`;
      $('c07-fv').textContent = `${fee.toFixed(2)}% (${Math.round(fee * 100)}bp)`;
      $('c07-sv').textContent = `${Math.round(share * 100)}% / ${Math.round((1 - share) * 100)}%`;

      $('c07-ktot').textContent = `${gross >= 0 ? '+' : ''}${gross.toFixed(2)}% (${Math.round(gross * 100)}bp)`;
      $('c07-ktot').className = 'nm ' + (feasible ? 'b' : 'r');
      $('c07-kaaa').textContent = feasible ? `省 ${Math.round(saveA * 100)}bp` : '无法成交';
      $('c07-kaaa').className = 'nm ' + (feasible ? 'g' : 'r');
      $('c07-kbbb').textContent = feasible ? `省 ${Math.round(saveB * 100)}bp` : '无法成交';
      $('c07-kbbb').className = 'nm ' + (feasible ? 'g' : 'r');

      const st = $('c07-story1');
      if (!feasible) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚫 互换无法双赢！</b>固定端利差 a (${a.toFixed(2)}%) − 浮动端利差 b (${b.toFixed(2)}%) = <b>${gross.toFixed(2)}%</b>，不足以覆盖银行抽成 (${fee.toFixed(2)}%)。两家公司直接各自借钱更划算！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>🤝 互换双赢达成！</b>AAA 借固定 ${aaaFix.toFixed(2)}% 换入固定 ${swapFixedToAAA.toFixed(2)}% 并付浮动，实际浮动成本降为 <b>SOFR ${aaaEffFlt >= 0 ? '+' : ''}${aaaEffFlt.toFixed(2)}%</b>（省 ${Math.round(saveA * 100)}bp）；BBB 借浮动 +${bbbFltSpread.toFixed(2)}% 并向银行付固定 ${swapFixedFromBBB.toFixed(2)}%，实际固定成本降为 <b>${bbbEffFix.toFixed(2)}%</b>（省 ${Math.round(saveB * 100)}bp）！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c07-cv1'), P = { l: 54, r: 22, t: 28, b: 36 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      // Top half: sensitivity curve of Net Savings vs Fixed Spread a (so scrubbing X = a feels super responsive!)
      const aMin = 0.2, aMax = 2.6;
      const yMin = -0.6, yMax = 2.2;
      const X = v => P.l + (v - aMin) / (aMax - aMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      [-0.5, 0, 0.5, 1.0, 1.5, 2.0].forEach(v => {
        const yy = Y(v); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v >= 0 ? '+' : '') + v.toFixed(1) + '%', P.l - 6, yy + 4);
      });
      [0.2, 0.8, 1.4, 2.0, 2.6].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('a=' + v.toFixed(1) + '%', X(v), H - P.b + 16); });

      // Zero line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();

      // Break-even a = b + fee vertical marker
      const aBE = b + fee;
      if (aBE >= aMin && aBE <= aMax) {
        x.strokeStyle = '#c5221f'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
        x.beginPath(); x.moveTo(X(aBE), P.t); x.lineTo(X(aBE), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#c5221f'; x.textAlign = 'center'; x.fillText(`盈亏临界 a=${aBE.toFixed(2)}%`, X(aBE), P.t + 12);
      }

      // Stacked shaded areas for a > aBE: Bank fee + BBB save + AAA save
      const aStart = Math.max(aMin, Math.min(aMax, aBE));
      if (aStart < aMax) {
        // Bank fee band [0, fee]
        x.fillStyle = 'rgba(242,153,0,.22)'; x.beginPath();
        x.moveTo(X(aStart), Y(0)); x.lineTo(X(aMax), Y(0)); x.lineTo(X(aMax), Y(fee)); x.lineTo(X(aStart), Y(fee)); x.closePath(); x.fill();
        // BBB share band [fee, fee + (a-b-fee)*(1-share)]
        const topB = fee + (aMax - b - fee) * (1 - share);
        x.fillStyle = 'rgba(19,115,51,.18)'; x.beginPath();
        x.moveTo(X(aStart), Y(fee)); x.lineTo(X(aMax), Y(fee)); x.lineTo(X(aMax), Y(topB)); x.lineTo(X(aStart), Y(fee)); x.closePath(); x.fill();
        // AAA share band [topB, aMax - b]
        const topAll = aMax - b;
        x.fillStyle = 'rgba(26,115,232,.18)'; x.beginPath();
        x.moveTo(X(aStart), Y(fee)); x.lineTo(X(aMax), Y(topB)); x.lineTo(X(aMax), Y(topAll)); x.lineTo(X(aStart), Y(fee)); x.closePath(); x.fill();
      }

      // Total gross spread line (a - b)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
      x.moveTo(X(aMin), Y(Math.max(yMin, aMin - b))); x.lineTo(X(aMax), Y(Math.min(yMax, aMax - b))); x.stroke();

      // Current a marker & stacked vertical segment
      const cx = X(a), cy = Y(Math.max(yMin, Math.min(yMax, gross)));
      if (feasible) {
        x.strokeStyle = '#f29900'; x.lineWidth = 6; x.beginPath(); x.moveTo(cx, Y(0)); x.lineTo(cx, Y(fee)); x.stroke();
        x.strokeStyle = '#137333'; x.lineWidth = 6; x.beginPath(); x.moveTo(cx, Y(fee)); x.lineTo(cx, Y(fee + saveB)); x.stroke();
        x.strokeStyle = '#1a73e8'; x.lineWidth = 6; x.beginPath(); x.moveTo(cx, Y(fee + saveB)); x.lineTo(cx, Y(gross)); x.stroke();
      }
      const col = feasible ? '#137333' : '#c5221f';
      x.fillStyle = col + '30'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, feasible ? `总节余 +${Math.round(gross * 100)}bp (AAA ${Math.round(saveA * 100)} / BBB ${Math.round(saveB * 100)})` : `无双赢空间 (${Math.round(gross * 100)}bp)`, w, P.l, P.r, col);
    }

    // ===== TAB 2: TWO-BOND SWAP VALUATION =====
    function calcFixedBond(K, T, r) {
      const L = 100; // $100M
      const n = T * 2, c = L * K / 2;
      let sum = 0;
      for (let i = 1; i <= n; i++) {
        const t = i * 0.5, cf = i === n ? L + c : c;
        sum += cf * Math.exp(-r * t);
      }
      return sum;
    }

    function drawVal() {
      const rPct = +$('c07-r').value, r = rPct / 100;
      const kPct = +$('c07-k').value, K = kPct / 100;
      const T = +$('c07-t').value;
      ['c07-r', 'c07-k', 'c07-t'].forEach(id => paintRange($(id)));

      const bFix = calcFixedBond(K, T, r);
      const bFl = 100.0; // At reset date, floating bond = Par ($100M)
      const vSwap = side === 'recv' ? (bFix - bFl) : (bFl - bFix);

      $('c07-rv').textContent = rPct.toFixed(2) + '%';
      $('c07-kv').textContent = kPct.toFixed(2) + '%';
      $('c07-tv').textContent = `${T.toFixed(1)} 年`;
      $('c07-kbfix').textContent = bFix.toFixed(2) + ' M';
      $('c07-kbfl').textContent = bFl.toFixed(2) + ' M';
      $('c07-kvswap').textContent = `${vSwap >= 0 ? '+' : ''}${vSwap.toFixed(2)} M`;
      $('c07-kvswap').className = 'nm ' + (vSwap > 0.05 ? 'g' : (vSwap < -0.05 ? 'r' : ''));

      const st = $('c07-story2');
      if (Math.abs(vSwap) < 0.2) {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 互换价值归零：</b>当前市场利率 r (${rPct.toFixed(1)}%) 与合约固定利率 K (${kPct.toFixed(2)}%) 等价，固定端债券 (${bFix.toFixed(2)}M) 恰好等于浮动端面值 (100M)，这正是互换刚签约时的公平状态！`;
      } else if (vSwap > 0) {
        st.className = 'insight g';
        st.innerHTML = side === 'recv'
          ? `<b>📈 市场降息让你大赚 +${vSwap.toFixed(2)} 百万美元！</b>你是<b>收固定利率 K=${kPct.toFixed(2)}%</b> 的一方，市场利率跌到 ${rPct.toFixed(1)}% 后，你手里的固定债涨到 <b>${bFix.toFixed(2)}M</b>，而欠对方的浮动债始终锚在 100M！`
          : `<b>📈 市场加息让你大赚 +${vSwap.toFixed(2)} 百万美元！</b>你是<b>付固定 K=${kPct.toFixed(2)}% · 收浮动</b>的一方，市场加息到 ${rPct.toFixed(1)}% 让固定债缩水成 <b>${bFix.toFixed(2)}M</b>，你的固定负债大大减轻！`;
      } else {
        st.className = 'insight r';
        st.innerHTML = side === 'recv'
          ? `<b>📉 市场加息让你浮亏 ${vSwap.toFixed(2)} 百万美元！</b>作为<b>收固定 K=${kPct.toFixed(2)}%</b> 一方，加息至 ${rPct.toFixed(1)}% 使固定债跌到 <b>${bFix.toFixed(2)}M</b>，低于需支付的浮动端 100M。`
          : `<b>📉 市场降息让你浮亏 ${vSwap.toFixed(2)} 百万美元！</b>作为<b>付固定 K=${kPct.toFixed(2)}%</b> 一方，降息至 ${rPct.toFixed(1)}% 使你被高固定利率套牢（固定债升至 <b>${bFix.toFixed(2)}M</b>）。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c07-cv2'), P = { l: 54, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const rMin = 1.0, rMax = 8.0;
      const pHi = calcFixedBond(K, T, rMin / 100), pLo = calcFixedBond(K, T, rMax / 100);
      const yMin = Math.min(82, pLo - 4), yMax = Math.max(118, pHi + 4);
      const X = v => P.l + (v - rMin) / (rMax - rMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0) + 'M', P.l - 6, yy + 4);
      }
      [1, 2.5, 4, 5.5, 7, 8].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '%', X(v), H - P.b + 16); });

      // Shaded gain/loss area between B_fix and B_fl=100
      for (let i = 0; i < 70; i++) {
        const r1 = rMin + (rMax - rMin) * i / 70, r2 = rMin + (rMax - rMin) * (i + 1) / 70;
        const b1 = calcFixedBond(K, T, r1 / 100), b2 = calcFixedBond(K, T, r2 / 100);
        const gain = side === 'recv' ? ((b1 + b2) / 2 >= 100) : ((b1 + b2) / 2 <= 100);
        x.fillStyle = gain ? 'rgba(19,115,51,.12)' : 'rgba(197,34,31,.11)';
        x.beginPath();
        x.moveTo(X(r1), Y(100)); x.lineTo(X(r1), Y(b1)); x.lineTo(X(r2), Y(b2)); x.lineTo(X(r2), Y(100)); x.closePath(); x.fill();
      }

      // Floating bond line B_fl = 100M
      x.strokeStyle = '#747775'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(P.l, Y(100)); x.lineTo(w - P.r, Y(100)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#5f6368'; x.textAlign = 'left'; x.fillText('B_fl = 100M（重置日面值）', P.l + 6, Y(100) - 6);

      // Fixed bond curve B_fix(r)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= 70; i++) {
        const rv = rMin + (rMax - rMin) * i / 70;
        i ? x.lineTo(X(rv), Y(calcFixedBond(K, T, rv / 100))) : x.moveTo(X(rv), Y(calcFixedBond(K, T, rv / 100)));
      }
      x.stroke();

      // Vertical gap bar at current r
      const cx = X(rPct), yFix = Y(bFix), yFl = Y(100);
      const col = vSwap >= 0 ? '#137333' : '#c5221f';
      x.strokeStyle = col; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, yFl); x.lineTo(cx, yFix); x.stroke();
      x.fillStyle = '#747775'; x.beginPath(); x.arc(cx, yFl, 4.5, 0, 6.29); x.fill();
      x.fillStyle = col + '30'; x.beginPath(); x.arc(cx, yFix, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, yFix, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, yFix, `r=${rPct.toFixed(1)}% → V_swap ${vSwap >= 0 ? '+' : ''}${vSwap.toFixed(2)}M`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    $('c07-t75').onclick = () => { $('c07-a').value = 1.20; $('c07-b').value = 0.70; $('c07-f').value = 0; $('c07-s').value = 50; drawCompAdv(); };
    $('c07-bank').onclick = () => { $('c07-a').value = 1.20; $('c07-b').value = 0.70; $('c07-f').value = 0.04; $('c07-s').value = 50; drawCompAdv(); };
    $('c07-zero').onclick = () => { $('c07-a').value = 0.70; $('c07-b').value = 0.70; $('c07-f').value = 0.04; drawCompAdv(); };
    ['c07-a', 'c07-b', 'c07-f', 'c07-s'].forEach(id => $(id).oninput = drawCompAdv);

    // Bind Tab 2
    document.querySelectorAll('[data-c07side]').forEach(b => b.onclick = () => {
      side = b.dataset.c07side;
      document.querySelectorAll('[data-c07side]').forEach(el => el.classList.toggle('on', el === b));
      drawVal();
    });
    $('c07-eq').onclick = () => { const K = +$('c07-k').value; $('c07-r').value = (2 * Math.log(1 + K / 200) * 100).toFixed(1); drawVal(); };
    $('c07-cut').onclick = () => { $('c07-k').value = 4.0; $('c07-r').value = 2.0; drawVal(); };
    $('c07-hike').onclick = () => { $('c07-k').value = 4.0; $('c07-r').value = 6.5; drawVal(); };
    ['c07-r', 'c07-k', 'c07-t'].forEach(id => $(id).oninput = drawVal);

    // Direct touch scrubbing
    bindChartScrub('c07-cv1', () => ({ padL: 54, padR: 22, min: 0.2, max: 2.6, step: 0.05 }), v => { $('c07-a').value = v; drawCompAdv(); });
    bindChartScrub('c07-cv2', () => ({ padL: 54, padR: 18, min: 1.0, max: 8.0, step: 0.1 }), v => { $('c07-r').value = v; drawVal(); });

    this.onResize = () => { drawCompAdv(); drawVal(); };
    this.onResize();
  }
};
