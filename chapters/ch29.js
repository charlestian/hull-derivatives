// 第29章：利率衍生产品（Cap/Collar 护盾模拟器 + Black 模型 Swaption 互换期权定价器）
window.LAB_CHAPTERS.ch29 = {
  badge: "2个实验",
  shortTitle: "第29章 · 利率衍生产品",
  html: `
  <div class="ch-banner">
    <h2>第29章 · 利率衍生产品（标准市场模型）</h2>
    <p>给企业浮息贷款装上利率上限 Cap 与零成本领子 Collar 护盾，再用 Black 模型秒算书例 29-4 的 1 亿美元互换期权</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c29-p1">① 利率上限 Cap 与领子 Collar 护盾</button>
    <button class="tab" data-t="c29-p2">② Black 模型 Swaption 互换期权定价</button>
  </div>

  <!-- TAB 1: CAP & COLLAR SHIELD SIMULATOR -->
  <section id="c29-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>8个季度浮息走势、封顶后有效利率与每期赔付柱状图</h3>
          <span class="scrub-chip">👆 左右滑动查看各季度赔付</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前季度浮息 → 实付</div><div class="nm b" id="c29-kqrate">7.8% → 6.5%</div></div>
          <div class="metric"><div class="lb">本季期权现金流</div><div class="nm g" id="c29-kqpay">+$3.25万</div></div>
          <div class="metric"><div class="lb">2年累计净保护现金流</div><div class="nm g" id="c29-ktot">+$12.8万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c29-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>市场浮动利率路径（未保护）</span>
          <span><i class="dot" style="background:#137333"></i>护盾后企业真实利率</span>
          <span><i class="dot" style="background:#c5221f"></i>上限 Cap / 橙线 Floor</span>
        </div>
        <div class="insight g" id="c29-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛡️ 企业 1,000 万美元浮息债护盾（每季付息）</h3></div>
        <div class="seg">
          <button class="sb on" data-c29mode="cap">🛡️ 单买上限 Cap（只封顶）</button>
          <button class="sb" data-c29mode="collar">⚖️ 领子 Collar（买Cap+卖Floor）</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c29-hike">🔥 暴力加息周期</button>
          <button class="chip" id="c29-cut">❄️ 降息周期（测 Collar 痛点）</button>
          <button class="chip" id="c29-wave">🌊 先加后降震荡</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🚀 市场利率走势偏移（加息 / 降息力度）</span><span class="val-pill" id="c29-shv">+1.8%</span></div><input type="range" id="c29-sh" min="-3.0" max="4.0" step="0.2" value="1.8"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🚧 上限执行利率 R_cap（天花板）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c29-capv">6.5%</span></div><input type="range" id="c29-cap" min="4.0" max="9.5" step="0.25" value="6.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧱 下限执行利率 R_floor（Collar 地板）</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c29-flrv">4.0%</span></div><input type="range" id="c29-flr" min="1.5" max="6.0" step="0.25" value="4.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 检查第几个季度（Q1 – Q8）</span><span class="val-pill" id="c29-qv">第 6 季</span></div><input type="range" id="c29-q" min="1" max="8" step="1" value="6"></div>
        <div class="step-card">
          <div class="step-badge">$</div>
          <div><b>Black 期初保费对比（σ=20%）：</b>单买 Cap 需付 <b id="c29-pcap" style="color:#c5221f">-</b>，卖出 Floor 收入 <b id="c29-pflr" style="color:#137333">-</b>，领子净保费 <b id="c29-pnet" style="color:#0b57d0">-</b>！</div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: BLACK SWAPTION PRICER -->
  <section id="c29-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>Swaption 期权价值 vs 远期互换利率 s₀（书例 29-4）</h3>
          <span class="scrub-chip">👆 左右滑动远期互换利率 s₀</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">Swaption 理论价值</div><div class="nm b" id="c29-kval">$207.2万</div></div>
          <div class="metric"><div class="lb">年金现值因子 A</div><div class="nm g" id="c29-kann">1.9817</div></div>
          <div class="metric"><div class="lb">期权时间价值</div><div class="nm a" id="c29-ktv">$207.2万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c29-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>Black 模型 Swaption 现值（基于年金测度）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>折现内在价值 L·A·max(±(s₀ − s_K), 0)</span>
        </div>
        <div class="insight" id="c29-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏦 欧式互换期权控制台（本金 1 亿美元 · 3年期互换）</h3></div>
        <div class="seg">
          <button class="sb on" data-c29side="payer">📈 付固定选择权 (Payer)</button>
          <button class="sb" data-c29side="receiver">📉 收固定选择权 (Receiver)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c29-book294">📖 还原书例 29-4 (5x3, s₀=6.19%)</button>
          <button class="chip" id="c29-itm">🔥 深度实值演练</button>
          <button class="chip" id="c29-highvol">🌪️ 高利率波动 (σ=35%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📊 远期互换利率 s₀（半年复利）</span><span class="val-pill" id="c29-s0v">6.19%</span></div><input type="range" id="c29-s0" min="2.0" max="10.5" step="0.05" value="6.19"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行固定利率 s_K</span><span class="val-pill" id="c29-skv">6.20%</span></div><input type="range" id="c29-sk" min="2.5" max="10.0" step="0.1" value="6.20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 远期互换利率波动率 σ</span><span class="val-pill" id="c29-svv">20%</span></div><input type="range" id="c29-sv" min="5" max="45" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 期权等待期 T₀（几年后开始互换）</span><span class="val-pill" id="c29-t0v">5.0 年</span></div><input type="range" id="c29-t0" min="1" max="10" step="0.5" value="5.0"></div>
        <div class="step-card">
          <div class="step-badge">A</div>
          <div><b>年金因子 A 的含义：</b>在 5 年后开始的 3 年期半年付息互换中，每 1% 利差折现到今天的现值系数恰好为 <b>A = <span id="c29-ann2">1.9817</span></b>（每 1 亿美元本金每 100 bps 利差值 <b>$<span id="c29-bpv">198万</span></b>）。</div>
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

    function blackOpt(isCall, F, K, sig, T) {
      if (T <= 1e-8 || sig <= 1e-8) return isCall ? Math.max(0, F - K) : Math.max(0, K - F);
      const sqT = Math.sqrt(T);
      const d1 = (Math.log(F / K) + 0.5 * sig * sig * T) / (sig * sqT);
      const d2 = d1 - sig * sqT;
      return isCall ? (F * normCDF(d1) - K * normCDF(d2)) : (K * normCDF(-d2) - F * normCDF(-d1));
    }

    // ===== TAB 1: CAP & COLLAR =====
    let mode1 = 'cap'; // 'cap' or 'collar'
    let shape1 = 'hike'; // 'hike', 'cut', 'wave'

    function getFloatRates(shift) {
      // Base 8-quarter shape around 5.0%
      const base = shape1 === 'hike'
        ? [4.6, 5.0, 5.5, 6.0, 6.4, 6.8, 7.1, 6.9]
        : shape1 === 'cut'
          ? [5.2, 4.7, 4.1, 3.6, 3.2, 2.9, 2.7, 2.8]
          : [4.8, 5.6, 6.4, 6.9, 6.2, 5.1, 4.1, 3.5];
      return base.map(v => Math.max(0.5, Math.min(11.5, v + shift)));
    }

    function drawCapCollar() {
      const sh = +$('c29-sh').value, Rcap = +$('c29-cap').value;
      let Rflr = +$('c29-flr').value;
      if (Rflr > Rcap - 0.5) { Rflr = Math.max(1.5, Rcap - 0.5); $('c29-flr').value = Rflr; }
      const qIdx = Math.max(0, Math.min(7, Math.round(+$('c29-q').value) - 1));
      ['c29-sh', 'c29-cap', 'c29-flr', 'c29-q'].forEach(id => paintRange($(id)));

      $('c29-shv').textContent = (sh >= 0 ? '+' : '') + sh.toFixed(1) + '%';
      $('c29-capv').textContent = Rcap.toFixed(2) + '%';
      $('c29-flrv').textContent = Rflr.toFixed(2) + '%';
      $('c29-qv').textContent = `第 ${qIdx + 1} 季`;

      const L = 10_000_000, delta = 0.25; // $10M quarterly
      const floats = getFloatRates(sh);
      const effs = [], pays = [];
      let totalPay = 0;

      for (let i = 0; i < 8; i++) {
        const Rf = floats[i];
        const capPay = L * delta * Math.max(0, Rf - Rcap) / 100;
        const flrLoss = mode1 === 'collar' ? L * delta * Math.max(0, Rflr - Rf) / 100 : 0;
        const net = capPay - flrLoss;
        const eff = mode1 === 'collar' ? Math.max(Rflr, Math.min(Rcap, Rf)) : Math.min(Rcap, Rf);
        effs.push(eff);
        pays.push(net);
        totalPay += net;
      }

      // Compute upfront Black prices for 7 caplets/floorlets (Q2..Q8, forward rate = 5.2%, sig = 20%, r = 5.0%)
      let capPrem = 0, flrPrem = 0;
      for (let k = 1; k < 8; k++) {
        const tk = k * 0.25, tk1 = (k + 1) * 0.25;
        const P = Math.exp(-0.05 * tk1);
        capPrem += L * delta * P * blackOpt(true, 0.052, Rcap / 100, 0.20, tk);
        flrPrem += L * delta * P * blackOpt(false, 0.052, Rflr / 100, 0.20, tk);
      }
      $('c29-pcap').textContent = '$' + (capPrem / 1e4).toFixed(2) + '万';
      $('c29-pflr').textContent = '$' + (flrPrem / 1e4).toFixed(2) + '万';
      const netPrem = capPrem - flrPrem;
      $('c29-pnet').textContent = (netPrem >= 0 ? '$' : '-$') + (Math.abs(netPrem) / 1e4).toFixed(2) + '万' + (Math.abs(netPrem) < 8000 ? ' (近零成本!)' : '');

      const curF = floats[qIdx], curE = effs[qIdx], curP = pays[qIdx];
      $('c29-kqrate').textContent = `${curF.toFixed(2)}% → ${curE.toFixed(2)}%`;
      $('c29-kqpay').textContent = `${curP >= 0 ? '+$' : '-$'}${(Math.abs(curP) / 1e4).toFixed(2)}万`;
      $('c29-kqpay').className = 'nm ' + (curP > 0 ? 'g' : (curP < 0 ? 'r' : ''));
      $('c29-ktot').textContent = `${totalPay >= 0 ? '+$' : '-$'}${(Math.abs(totalPay) / 1e4).toFixed(2)}万`;
      $('c29-ktot').className = 'nm ' + (totalPay >= 0 ? 'g' : 'r');

      const st = $('c29-story1');
      if (curP > 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 第 ${qIdx + 1} 季 Cap 上限触发护盾！</b>市场浮息飙到 <b>${curF.toFixed(2)}%</b>，超出上限 ${Rcap.toFixed(2)}%，银行直接赔付你 <b>+$${(curP / 1e4).toFixed(2)} 万</b>，企业真实利率稳稳封死在 <b>${curE.toFixed(2)}%</b>！`;
      } else if (curP < 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>⚠️ 第 ${qIdx + 1} 季领子地板触发！</b>市场浮息大跌至 <b>${curF.toFixed(2)}%</b>，但因你当初卖了 ${Rflr.toFixed(2)}% 下限来省保费，本季需倒贴 <b>-$${(Math.abs(curP) / 1e4).toFixed(2)} 万</b>，真实利率卡在地板 <b>${curE.toFixed(2)}%</b>。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>😌 第 ${qIdx + 1} 季处于安全通道内：</b>市场浮息 <b>${curF.toFixed(2)}%</b> 未触发上限${mode1 === 'collar' ? '或下限' : ''}，企业按市场价正常付息（本季赔付 $0）。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c29-cv1'), P = { l: 48, r: 44, t: 22, b: 30 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMin = 0, yMax = 11.5;
      const X = i => P.l + (i + 0.5) * (pw / 8);
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      [0, 3, 6, 9, 11.5].forEach(v => {
        const yy = Y(v); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0) + '%', P.l - 6, yy + 4);
      });
      for (let i = 0; i < 8; i++) {
        x.fillStyle = i === qIdx ? '#0b57d0' : '#747775';
        x.font = i === qIdx ? '700 11px -apple-system, sans-serif' : '11px -apple-system, sans-serif';
        x.textAlign = 'center';
        x.fillText('Q' + (i + 1), X(i), H - P.b + 16);
      }

      // Draw payout bars anchored at bottom axis (scaled cleanly)
      const maxBarH = ph * 0.32;
      const barW = Math.min(28, (pw / 8) * 0.52);
      const maxAbsPay = Math.max(50000, ...pays.map(p => Math.abs(p)));
      for (let i = 0; i < 8; i++) {
        const p = pays[i];
        if (Math.abs(p) < 10) continue;
        const bh = (Math.abs(p) / maxAbsPay) * maxBarH;
        const bx = X(i) - barW / 2, by = (H - P.b) - bh;
        x.fillStyle = p > 0 ? (i === qIdx ? 'rgba(19,115,51,.55)' : 'rgba(19,115,51,.25)') : (i === qIdx ? 'rgba(197,34,31,.55)' : 'rgba(197,34,31,.25)');
        x.fillRect(bx, by, barW, bh);
        x.fillStyle = p > 0 ? '#137333' : '#c5221f';
        x.font = '600 10px -apple-system, sans-serif'; x.textAlign = 'center';
        x.fillText((p > 0 ? '+' : '-') + (Math.abs(p) / 1e4).toFixed(1) + 'w', X(i), by - 4);
      }

      // Cap line
      x.strokeStyle = '#c5221f'; x.setLineDash([5, 4]); x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(P.l, Y(Rcap)); x.lineTo(w - P.r, Y(Rcap)); x.stroke();
      x.fillStyle = '#c5221f'; x.textAlign = 'right'; x.font = '600 10.5px -apple-system, sans-serif';
      x.fillText(`Cap ${Rcap.toFixed(1)}%`, w - P.r + 40, Y(Rcap) + 4);

      // Floor line if collar
      if (mode1 === 'collar') {
        x.strokeStyle = '#e37400'; x.lineWidth = 1.8;
        x.beginPath(); x.moveTo(P.l, Y(Rflr)); x.lineTo(w - P.r, Y(Rflr)); x.stroke();
        x.fillStyle = '#b06000'; x.textAlign = 'right';
        x.fillText(`Flr ${Rflr.toFixed(1)}%`, w - P.r + 40, Y(Rflr) + 4);
      }
      x.setLineDash([]);

      // Unhedged floating rate dashed gray line
      x.strokeStyle = '#747775'; x.setLineDash([4, 3]); x.lineWidth = 2; x.beginPath();
      floats.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v))); x.stroke(); x.setLineDash([]);

      // Hedged effective rate thick green line
      x.strokeStyle = '#137333'; x.lineWidth = 3; x.beginPath();
      effs.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v))); x.stroke();

      // Highlight selected quarter
      const cx = X(qIdx);
      x.strokeStyle = 'rgba(26,115,232,.32)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.beginPath(); x.arc(cx, Y(curF), 4.5, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, Y(curE), 6.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Y(curE), `Q${qIdx + 1} · 浮息${curF.toFixed(1)}% → 实付${curE.toFixed(1)}% (${curP >= 0 ? '+' : '-'}$${(Math.abs(curP) / 1e4).toFixed(1)}万)`, w, P.l, P.r, curP < 0 ? '#c5221f' : '#137333');
    }

    // ===== TAB 2: BLACK SWAPTION =====
    let swapSide = 'payer'; // 'payer' or 'receiver'

    function drawSwaption() {
      const s0 = +$('c29-s0').value / 100, sK = +$('c29-sk').value / 100, sig = +$('c29-sv').value / 100, T0 = +$('c29-t0').value;
      ['c29-s0', 'c29-sk', 'c29-sv', 'c29-t0'].forEach(id => paintRange($(id)));

      $('c29-s0v').textContent = (s0 * 100).toFixed(2) + '%';
      $('c29-skv').textContent = (sK * 100).toFixed(2) + '%';
      $('c29-svv').textContent = (sig * 100).toFixed(0) + '%';
      $('c29-t0v').textContent = T0.toFixed(1) + ' 年';

      // 3-year swap, semi-annual payments (6 periods), flat 6% continuous OIS rate (Hull Ex 29-4)
      const L = 100_000_000, rCont = 0.06, m = 2, swapYears = 3;
      let A = 0;
      for (let i = 1; i <= m * swapYears; i++) {
        A += (1 / m) * Math.exp(-rCont * (T0 + i / m));
      }

      const isPayer = swapSide === 'payer';
      const priceAt = s => L * A * blackOpt(isPayer, s, sK, sig, T0);
      const intrAt = s => L * A * (isPayer ? Math.max(0, s - sK) : Math.max(0, sK - s));

      const curVal = priceAt(s0), curIntr = intrAt(s0), tv = Math.max(0, curVal - curIntr);

      $('c29-kval').textContent = '$' + (curVal / 1e4).toFixed(1) + '万';
      $('c29-kann').textContent = A.toFixed(4);
      $('c29-ktv').textContent = '$' + (tv / 1e4).toFixed(1) + '万';
      $('c29-ann2').textContent = A.toFixed(4);
      $('c29-bpv').textContent = (A * 100).toFixed(0) + '万';

      const st = $('c29-story2');
      const moneyness = isPayer ? (s0 - sK) : (sK - s0);
      if (Math.abs(moneyness) < 0.0025) {
        st.className = 'insight';
        st.innerHTML = `<b>🎯 平值附近（时间价值拉满！）：</b>当前 ${T0.toFixed(1)}x3 ${isPayer ? '付固定' : '收固定'}互换期权价值 <b>$${(curVal / 1e4).toFixed(1)} 万</b>（对照书例 29-4 为 $207.2 万），几乎全部来自未来 ${T0.toFixed(1)} 年的利率波动潜力！`;
      } else if (moneyness > 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>💰 实值状态（锁定 ${Math.abs(moneyness * 10000).toFixed(0)} bps 优势）：</b>内在价值高达 <b>$${(curIntr / 1e4).toFixed(1)} 万</b>，叠加时间价值 $${(tv / 1e4).toFixed(1)} 万，总值 <b>$${(curVal / 1e4).toFixed(1)} 万</b>！`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⏳ 虚值状态：</b>内在价值为 $0，但只要未来 ${T0.toFixed(1)} 年利率波动够大，这份选择权仍值 <b>$${(curVal / 1e4).toFixed(1)} 万</b>（试着调高 σ 看蓝线整体鼓起！）。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c29-cv2'), P = { l: 56, r: 18, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 0.02, xMax = 0.105;
      const pts = [];
      for (let i = 0; i <= 85; i++) {
        const s = xMin + (xMax - xMin) * i / 85;
        pts.push({ s, val: priceAt(s) / 1e6, intr: intrAt(s) / 1e6 });
      }
      const yMin = 0, yMax = Math.max(4, Math.ceil(Math.max(...pts.map(p => p.val)) * 1.12));
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax * (4 - i) / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1) + 'M', P.l - 6, yy + 4);
      }
      [0.02, 0.04, 0.06, 0.08, 0.10].forEach(s => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((s * 100).toFixed(0) + '%', X(s), H - P.b + 16);
      });

      // Strike vertical line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(X(sK), P.t); x.lineTo(X(sK), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`执行 s_K=${(sK * 100).toFixed(1)}%`, X(sK) + 4, P.t + 12);

      // Time value shaded area
      x.fillStyle = 'rgba(26,115,232,.11)'; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.val)) : x.moveTo(X(p.s), Y(p.val)));
      for (let i = pts.length - 1; i >= 0; i--) x.lineTo(X(pts[i].s), Y(pts[i].intr));
      x.closePath(); x.fill();

      // Intrinsic hockey stick
      x.strokeStyle = '#9aa0a6'; x.setLineDash([5, 4]); x.lineWidth = 2; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.intr)) : x.moveTo(X(p.s), Y(p.intr))); x.stroke(); x.setLineDash([]);

      // Black Swaption curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.val)) : x.moveTo(X(p.s), Y(p.val))); x.stroke();

      // Current s0 cursor
      const cx = X(s0), cy = Y(curVal / 1e6);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `s₀=${(s0 * 100).toFixed(2)}% → 价值 $${(curVal / 1e4).toFixed(1)}万`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c29mode]').forEach(b => b.onclick = () => {
      mode1 = b.dataset.c29mode;
      document.querySelectorAll('[data-c29mode]').forEach(x => x.classList.toggle('on', x === b));
      drawCapCollar();
    });
    $('c29-hike').onclick = () => { shape1 = 'hike'; $('c29-sh').value = 1.8; $('c29-q').value = 7; drawCapCollar(); };
    $('c29-cut').onclick = () => { shape1 = 'cut'; $('c29-sh').value = -0.6; mode1 = 'collar'; document.querySelectorAll('[data-c29mode]').forEach(x => x.classList.toggle('on', x.dataset.c29mode === 'collar')); $('c29-q').value = 7; drawCapCollar(); };
    $('c29-wave').onclick = () => { shape1 = 'wave'; $('c29-sh').value = 0.6; $('c29-q').value = 4; drawCapCollar(); };
    ['c29-sh', 'c29-cap', 'c29-flr', 'c29-q'].forEach(id => $(id).oninput = drawCapCollar);

    // Bind Tab 2
    document.querySelectorAll('[data-c29side]').forEach(b => b.onclick = () => {
      swapSide = b.dataset.c29side;
      document.querySelectorAll('[data-c29side]').forEach(x => x.classList.toggle('on', x === b));
      drawSwaption();
    });
    $('c29-book294').onclick = () => { swapSide = 'payer'; document.querySelectorAll('[data-c29side]').forEach(x => x.classList.toggle('on', x.dataset.c29side === 'payer')); $('c29-s0').value = 6.19; $('c29-sk').value = 6.20; $('c29-sv').value = 20; $('c29-t0').value = 5.0; drawSwaption(); };
    $('c29-itm').onclick = () => { $('c29-s0').value = swapSide === 'payer' ? 8.20 : 4.20; drawSwaption(); };
    $('c29-highvol').onclick = () => { $('c29-sv').value = 35; drawSwaption(); };
    ['c29-s0', 'c29-sk', 'c29-sv', 'c29-t0'].forEach(id => $(id).oninput = drawSwaption);

    // Scrubbing
    bindChartScrub('c29-cv1', () => ({ padL: 48, padR: 44, min: 1, max: 8, step: 1 }), v => { $('c29-q').value = v; drawCapCollar(); });
    bindChartScrub('c29-cv2', () => ({ padL: 56, padR: 18, min: 2.0, max: 10.5, step: 0.05 }), v => { $('c29-s0').value = v; drawSwaption(); });

    this.onResize = () => { drawCapCollar(); drawSwaption(); };
    this.onResize();
  }
};
