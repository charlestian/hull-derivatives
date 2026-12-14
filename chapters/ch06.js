// 第6章：利率期货（最便宜可交割券 CTD 筛选器 + 债券组合久期对冲器）
window.LAB_CHAPTERS.ch06 = {
  badge: "2个实验",
  shortTitle: "第6章 · 利率期货",
  html: `
  <div class="ch-banner">
    <h2>第6章 · 利率期货</h2>
    <p>亲眼见证市场利率跨过 6% 分水岭时“最便宜可交割券 CTD”的冠军切换，并用国债期货像旋钮一样精准锁定债券组合久期</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c06-p1">① 最便宜可交割券 CTD 筛选器（6.2）</button>
    <button class="tab" data-t="c06-p2">② 债券组合久期对冲器（6.4 · 例6-6）</button>
  </div>

  <!-- TAB 1: CTD SELECTOR -->
  <section id="c06-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>三只可交割国债净交割成本（报价 − 期货价×CF）vs 收益率</h3>
          <span class="scrub-chip">👆 左右滑动市场收益率看 CTD 切换</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前最便宜 CTD</div><div class="nm g" id="c06-kctd">债C (10%·15年)</div></div>
          <div class="metric"><div class="lb">当前市场收益率</div><div class="nm b" id="c06-ky">4.00%</div></div>
          <div class="metric"><div class="lb">期货隐含报价 F</div><div class="nm" id="c06-kfut">125.60</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c06-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>债A（低息长久期 4%·24年）</span>
          <span><i class="dot" style="background:#7627bb"></i>债B（标准票息 6%·20年）</span>
          <span><i class="dot" style="background:#137333"></i>债C（高息短久期 10%·15年）</span>
        </div>
        <div class="insight g" id="c06-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏦 国债期货交割篮子（6% 转换因子基准）</h3></div>
        <div class="chips">
          <button class="chip play" id="c06-ylow">📉 低利率 3.5%（高息短久期胜）</button>
          <button class="chip" id="c06-y6">⚖️ 6.0% 转换因子分水岭</button>
          <button class="chip" id="c06-yhi">📈 高利率 8.5%（低息长久期胜）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 市场国债收益率 y（半年复利）</span><span class="val-pill" id="c06-yv">4.00%</span></div><input type="range" id="c06-y" min="2.0" max="10.0" step="0.1" value="4.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧩 空头交割期权贴水（期货基差）</span><span class="val-pill" id="c06-bv">1.50 美元</span></div><input type="range" id="c06-b" min="0.5" max="3.0" step="0.1" value="1.5"></div>
        <div id="c06-ctdlist"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: DURATION-BASED HEDGING -->
  <section id="c06-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>利率冲击 Δy 下债券组合总价值（例6-6：1000万美元组合）</h3>
          <span class="scrub-chip">👆 左右滑动利率冲击 Δy</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">所需国债期货</div><div class="nm b" id="c06-kn">做空 79 手</div></div>
          <div class="metric"><div class="lb">对冲后组合总值</div><div class="nm g" id="c06-ktot">1000.0 万</div></div>
          <div class="metric"><div class="lb">免受利率损失</div><div class="nm" id="c06-ksave">+102.0 万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c06-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>未对冲原债券组合（利率涨则暴跌）</span>
          <span><i class="dot" style="background:#137333"></i>久期对冲后总头寸（目标久期 D*）</span>
        </div>
        <div class="insight g" id="c06-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 组合久期旋钮（N* = P(D*−D_P)/(V_F·D_F)）</h3></div>
        <div class="chips">
          <button class="chip play" id="c06-hd0">🛡️ 完全免疫 D*=0（例6-6 空79手）</button>
          <button class="chip" id="c06-hd3">⚖️ 久期减半 D*=3.4（空40手）</button>
          <button class="chip" id="c06-hd9">🚀 加长久期博降息 D*=9.5（多32手）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 收益率曲线平行变动 Δy</span><span class="val-pill" id="c06-dyv">+1.50% (+150bp)</span></div><input type="range" id="c06-dy" min="-3.0" max="3.0" step="0.1" value="1.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎛️ 目标组合久期 D*（年）</span><span class="val-pill" id="c06-dtv">0.00 年</span></div><input type="range" id="c06-dt" min="0" max="10" step="0.2" value="0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📘 原债券组合久期 D_P（例6-6 为 6.80 年）</span><span class="val-pill" id="c06-dpv">6.80 年</span></div><input type="range" id="c06-dp" min="2.0" max="12.0" step="0.2" value="6.8"></div>
        <div class="step-card"><div class="step-badge">6</div><div><b>例6-6 原书参数：</b>组合价值 P = <b>1,000 万美元</b>，期货报价 93-02（每手 V_F = <b>93,062.50 美元</b>），CTD 债券久期 D_F = <b>9.20 年</b>。完全对冲手数 N* = (1000万 × 6.80) / (93,062.5 × 9.20) = <b>79.42 ≈ 79 手</b>！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // ===== TAB 1: CTD SCREENING =====
    function bondPriceSA(cpn, years, y) {
      const n = years * 2, c = 100 * cpn / 2, r = y / 2;
      if (Math.abs(r) < 1e-8) return 100 + c * n;
      const pvC = c * (1 - Math.pow(1 + r, -n)) / r;
      const pvP = 100 * Math.pow(1 + r, -n);
      return pvC + pvP;
    }

    const BONDS = [
      { id: 'A', name: '债A（4%票息 · 24年）', short: '债A (4%·24年)', cpn: 0.04, yrs: 24, col: '#1a73e8' },
      { id: 'B', name: '债B（6%票息 · 20年）', short: '债B (6%·20年)', cpn: 0.06, yrs: 20, col: '#7627bb' },
      { id: 'C', name: '债C（10%票息 · 15年）', short: '债C (10%·15年)', cpn: 0.10, yrs: 15, col: '#137333' }
    ].map(b => ({ ...b, cf: bondPriceSA(b.cpn, b.yrs, 0.06) / 100 }));

    function evalCTD(y, basis) {
      const ratios = BONDS.map(b => {
        const p = bondPriceSA(b.cpn, b.yrs, y);
        return { ...b, price: p, ratio: p / b.cf };
      });
      const minRatio = Math.min(...ratios.map(r => r.ratio));
      const fut = Math.max(40, minRatio - basis);
      const items = ratios.map(r => ({ ...r, cost: r.price - fut * r.cf }));
      let winner = items[0];
      items.forEach(it => { if (it.cost < winner.cost) winner = it; });
      return { fut, items, winner };
    }

    function drawCTD() {
      const yPct = +$('c06-y').value, y = yPct / 100, basis = +$('c06-b').value;
      ['c06-y', 'c06-b'].forEach(id => paintRange($(id)));

      const { fut, items, winner } = evalCTD(y, basis);
      $('c06-yv').textContent = yPct.toFixed(2) + '%';
      $('c06-bv').textContent = basis.toFixed(2) + ' 美元';
      $('c06-kctd').textContent = winner.short;
      $('c06-kctd').style.color = winner.col;
      $('c06-ky').textContent = yPct.toFixed(2) + '%';
      $('c06-kfut').textContent = fut.toFixed(2);

      $('c06-ctdlist').innerHTML = items.map(it => {
        const isW = it.id === winner.id;
        return `<div class="step-card" style="${isW ? 'background:#e6f4ea;border:1px solid #137333' : ''}">
          <div class="step-badge" style="background:${it.col}">${it.id}</div>
          <div><b>${it.name}</b>${isW ? ' <span style="color:#137333">★ 当前最便宜 CTD</span>' : ''}<br>
          报价 ${it.price.toFixed(2)} − (${fut.toFixed(2)} × CF ${it.cf.toFixed(4)}) = <b>${it.cost.toFixed(2)} 美元</b></div>
        </div>`;
      }).join('');

      const st = $('c06-story1');
      if (yPct < 5.7) {
        st.className = 'insight g';
        st.innerHTML = `<b>📉 低利率区间（y = ${yPct.toFixed(1)}% &lt; 6%）：</b>市场利率低于转换因子基准 6%，低久期高票息的 <b>债C（10%·15年）</b> 涨幅比长久期债慢，成为空头买来交货最省钱的 <b>CTD</b>（交割成本仅 ${winner.cost.toFixed(2)} 美元）！`;
      } else if (yPct > 6.3) {
        st.className = 'insight';
        st.innerHTML = `<b>📈 高利率区间（y = ${yPct.toFixed(1)}% &gt; 6%）：</b>跨过 6% 分水岭后 CTD 彻底换人！高久期低票息的 <b>债A（4%·24年）</b> 在加息中价格跌得最狠，变成空头最便宜的交割目标（成本仅 ${winner.cost.toFixed(2)} 美元）！`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⚖️ 刚好踩在 6% 转换因子分水岭附近：</b>三只债券的“报价 − 期货×CF”几乎打成平手！收益率只要稍微向上或向下偏离 6%，CTD 就会立刻在债A与债C之间切换。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c06-cv1'), P = { l: 52, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMinX = 2.0, yMaxX = 10.0;
      const samples = [];
      let maxCost = 4;
      for (let i = 0; i <= 80; i++) {
        const yy = yMinX + (yMaxX - yMinX) * i / 80;
        const ev = evalCTD(yy / 100, basis);
        samples.push({ yy, items: ev.items });
        ev.items.forEach(it => { if (it.cost > maxCost) maxCost = it.cost; });
      }
      const cMin = 0, cMax = Math.min(35, maxCost * 1.08);
      const X = v => P.l + (v - yMinX) / (yMaxX - yMinX) * pw;
      const Y = v => P.t + (cMax - v) / (cMax - cMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = cMax * (1 - i / 4);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0), P.l - 6, yy + 4);
      }
      [2, 4, 6, 8, 10].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '%', X(v), H - P.b + 16); });

      // 6% conversion factor watershed line
      x.strokeStyle = '#f29900'; x.setLineDash([4, 4]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(X(6), P.t); x.lineTo(X(6), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b06000'; x.textAlign = 'center'; x.fillText('6% 切换分水岭', X(6), P.t + 12);

      // Draw each bond's net delivery cost curve
      BONDS.forEach((b, idx) => {
        x.strokeStyle = b.col; x.lineWidth = 2.5; x.beginPath();
        samples.forEach((s, i) => {
          const val = Math.min(cMax, s.items[idx].cost);
          i ? x.lineTo(X(s.yy), Y(val)) : x.moveTo(X(s.yy), Y(val));
        });
        x.stroke();
      });

      // Current yield guide & dots
      const cx = X(yPct);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      items.forEach(it => {
        const cy = Y(Math.min(cMax, it.cost)), isW = it.id === winner.id;
        if (isW) { x.fillStyle = it.col + '30'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill(); }
        x.fillStyle = it.col; x.beginPath(); x.arc(cx, cy, isW ? 6.5 : 4.2, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      });
      drawPill(x, cx, Y(Math.min(cMax, winner.cost)), `CTD: ${winner.short} · 成本 ${winner.cost.toFixed(2)}`, w, P.l, P.r, winner.col);
    }

    // ===== TAB 2: DURATION HEDGING (Example 6-6) =====
    function drawDurHedge() {
      const dyPct = +$('c06-dy').value, dy = dyPct / 100;
      const Dt = +$('c06-dt').value, Dp = +$('c06-dp').value;
      ['c06-dy', 'c06-dt', 'c06-dp'].forEach(id => paintRange($(id)));

      const P0 = 10_000_000, VF = 93_062.50, DF = 9.20;
      const exactN = P0 * (Dt - Dp) / (VF * DF); // negative = short, positive = long
      const N = Math.round(exactN);

      const calcAt = dyp => {
        const d = dyp / 100;
        // Include realistic slight convexity on bond portfolio (C ≈ Dp*(Dp+1)) vs linear duration hedge
        const unhedged = P0 * (1 - Dp * d + 0.5 * (Dp * Dp * 0.45) * d * d);
        const futPnl = N * VF * (-DF * d);
        return { unhedged, futPnl, total: unhedged + futPnl };
      };

      const cur = calcAt(dyPct);
      const saved = cur.total - cur.unhedged;

      $('c06-dyv').textContent = `${dyPct >= 0 ? '+' : ''}${dyPct.toFixed(2)}% (${dyPct >= 0 ? '+' : ''}${Math.round(dyPct * 100)}bp)`;
      $('c06-dtv').textContent = `${Dt.toFixed(2)} 年`;
      $('c06-dpv').textContent = `${Dp.toFixed(2)} 年`;

      const nEl = $('c06-kn');
      if (N === 0) { nEl.textContent = '0 手 (不对冲)'; nEl.className = 'nm'; }
      else if (N < 0) { nEl.textContent = `做空 ${Math.abs(N)} 手`; nEl.className = 'nm b'; }
      else { nEl.textContent = `做多 ${N} 手`; nEl.className = 'nm a'; }

      $('c06-ktot').textContent = (cur.total / 1e4).toFixed(1) + ' 万美元';
      $('c06-ktot').className = 'nm ' + (cur.total >= P0 - 50000 ? 'g' : 'r');
      $('c06-ksave').textContent = `${cur.futPnl >= 0 ? '+' : '-'}${Math.abs(cur.futPnl / 1e4).toFixed(1)} 万`;
      $('c06-ksave').className = 'nm ' + (cur.futPnl >= 0 ? 'g' : 'r');

      const st = $('c06-story2');
      if (Dt < 0.15) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 完美久期免疫（D* = 0）：</b>做空 <b>${Math.abs(N)} 手</b>国债期货！当利率变动 <b>${dyPct >= 0 ? '+' : ''}${dyPct.toFixed(1)}%</b> 时，原债券组合变成 <b>${(cur.unhedged / 1e4).toFixed(1)} 万</b>，期货端对冲盈亏 <b>${cur.futPnl >= 0 ? '+' : ''}${(cur.futPnl / 1e4).toFixed(1)} 万</b>，总价值稳稳守在 <b>${(cur.total / 1e4).toFixed(1)} 万美元</b>附近！`;
      } else if (Dt < Dp) {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 降久期防御（${Dp.toFixed(1)}年 → ${Dt.toFixed(1)}年）：</b>做空 <b>${Math.abs(N)} 手</b>国债期货，不必抛售现货债券就能把组合利率敏感度砍掉 <b>${((1 - Dt / Dp) * 100).toFixed(0)}%</b>！`;
      } else if (Dt > Dp + 0.1) {
        st.className = 'insight a';
        st.innerHTML = `<b>🚀 拉长久期进攻（${Dp.toFixed(1)}年 → ${Dt.toFixed(1)}年）：</b>做多 <b>${N} 手</b>国债期货！如果央行降息（向左拖 Δy），你的总组合收益将大幅跑赢原组合；但若加息，亏损也会成倍放大。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>保持原久期（D* ≈ D_P = ${Dp.toFixed(1)} 年）：</b>未动用国债期货，组合价值随利率直接起伏。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c06-cv2'), P = { l: 58, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = -3, xMax = 3, yMin = 700, yMax = 1350; // in 万美元
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.round(v) + '万', P.l - 6, yy + 4);
      }
      [-3, -1.5, 0, 1.5, 3].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v > 0 ? '+' : '') + v.toFixed(1) + '%', X(v), H - P.b + 16); });

      // 1000万 baseline
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(1000)); x.lineTo(w - P.r, Y(1000)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText('期初 1000 万美元', P.l + 6, Y(1000) - 5);

      // Unhedged curve
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath();
      for (let i = 0; i <= 60; i++) {
        const v = xMin + (xMax - xMin) * i / 60, vv = Math.max(yMin, Math.min(yMax, calcAt(v).unhedged / 1e4));
        i ? x.lineTo(X(v), Y(vv)) : x.moveTo(X(v), Y(vv));
      }
      x.stroke(); x.setLineDash([]);

      // Hedged curve
      const col = Dt < 0.2 ? '#137333' : (Dt > Dp ? '#e37400' : '#1a73e8');
      x.strokeStyle = col; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= 60; i++) {
        const v = xMin + (xMax - xMin) * i / 60, vv = Math.max(yMin, Math.min(yMax, calcAt(v).total / 1e4));
        i ? x.lineTo(X(v), Y(vv)) : x.moveTo(X(v), Y(vv));
      }
      x.stroke();

      // Current shock bar
      const cx = X(dyPct), yUn = Y(Math.max(yMin, Math.min(yMax, cur.unhedged / 1e4))), yHe = Y(Math.max(yMin, Math.min(yMax, cur.total / 1e4)));
      x.strokeStyle = 'rgba(242,153,0,.75)'; x.lineWidth = 3.2; x.beginPath(); x.moveTo(cx, yUn); x.lineTo(cx, yHe); x.stroke();
      x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, yUn, 4.5, 0, 6.29); x.fill();
      x.fillStyle = col + '30'; x.beginPath(); x.arc(cx, yHe, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, yHe, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, yHe, `Δy=${dyPct >= 0 ? '+' : ''}${dyPct.toFixed(1)}% → ${(cur.total / 1e4).toFixed(1)}万`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    $('c06-ylow').onclick = () => { $('c06-y').value = 3.5; drawCTD(); };
    $('c06-y6').onclick = () => { $('c06-y').value = 6.0; drawCTD(); };
    $('c06-yhi').onclick = () => { $('c06-y').value = 8.5; drawCTD(); };
    ['c06-y', 'c06-b'].forEach(id => $(id).oninput = drawCTD);

    // Bind Tab 2
    $('c06-hd0').onclick = () => { $('c06-dp').value = 6.8; $('c06-dt').value = 0; $('c06-dy').value = 1.5; drawDurHedge(); };
    $('c06-hd3').onclick = () => { $('c06-dp').value = 6.8; $('c06-dt').value = 3.4; $('c06-dy').value = 1.5; drawDurHedge(); };
    $('c06-hd9').onclick = () => { $('c06-dp').value = 6.8; $('c06-dt').value = 9.5; $('c06-dy').value = -1.5; drawDurHedge(); };
    ['c06-dy', 'c06-dt', 'c06-dp'].forEach(id => $(id).oninput = drawDurHedge);

    // Direct touch scrubbing
    bindChartScrub('c06-cv1', () => ({ padL: 52, padR: 18, min: 2.0, max: 10.0, step: 0.1 }), v => { $('c06-y').value = v; drawCTD(); });
    bindChartScrub('c06-cv2', () => ({ padL: 58, padR: 18, min: -3.0, max: 3.0, step: 0.1 }), v => { $('c06-dy').value = v; drawDurHedge(); });

    this.onResize = () => { drawCTD(); drawDurHedge(); };
    this.onResize();
  }
};
