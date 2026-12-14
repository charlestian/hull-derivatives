// 第3章：利用期货的对冲策略（上半场 3.1–3.4：最小方差对冲比率 + 基差风险）
window.LAB_CHAPTERS.ch03 = {
  badge: "2个实验",
  shortTitle: "第3章 · 期货对冲策略（3.1–3.4）",
  html: `
  <div class="ch-banner">
    <h2>第3章 · 期货对冲策略</h2>
    <p>亲手转动回归直线与风险U型曲线，一眼看懂为什么 1:1 对冲不是最稳的（附表3-2航空燃油真实数据）</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c3-p1">① 最小方差对冲比率（例3-3）</button>
    <button class="tab" data-t="c3-p2">② 基差风险实验室（3.3节）</button>
  </div>

  <!-- TAB 1: MINIMUM VARIANCE HEDGE RATIO -->
  <section id="c3-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c3-v1title">对冲比率 h vs 剩余风险（U型最低谷 = h*）</h3>
          <span class="scrub-chip">👆 滑动图表找最低风险</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">你选的对冲比率 h</div><div class="nm b" id="c3-kh">0.78</div></div>
          <div class="metric"><div class="lb">剩余波动（标准差）</div><div class="nm g" id="c3-ksd">-</div></div>
          <div class="metric"><div class="lb">需买取暖油期货</div><div class="nm" id="c3-kn">37 手</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c3-cv1"></canvas></div>
        <div class="legend" id="c3-leg1">
          <span><i class="dot" style="background:#1a73e8"></i>不同 h 对应的对冲后波动率（越低越稳）</span>
          <span><i class="dot" style="background:#137333"></i>理论最稳谷底 h* = ρ·(σ_S/σ_F)</span>
        </div>
        <div class="insight g" id="c3-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>✈️ 航空公司交叉对冲调参（表3-2）</h3></div>
        <div class="seg">
          <button class="sb on" data-c3view="ucurve">📉 风险 U 型谷底图</button>
          <button class="sb" data-c3view="scatter">🔵 15个月散点回归图</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c3-snap">🎯 一键对齐最稳 h*</button>
          <button class="chip" id="c3-try1">试试 1:1 对冲(h=1.0)</button>
          <button class="chip" id="c3-try0">试试不对冲(h=0)</button>
          <button class="chip" id="c3-reset">恢复书例表3-2</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>手动测试：对冲比率 h</span><span class="val-pill" id="c3-hv">0.78</span></div><input type="range" id="c3-h" min="0" max="1.4" step="0.01" value="0.78"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>相关系数 ρ（步调同步度）</span><span class="val-pill" id="c3-rhov">0.928</span></div><input type="range" id="c3-rho" min="0.1" max="1.0" step="0.01" value="0.928"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>现货波动 σ_S（航空燃油脾气）</span><span class="val-pill" id="c3-ssv">0.0263</span></div><input type="range" id="c3-ss" min="0.010" max="0.050" step="0.0005" value="0.0263"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>期货波动 σ_F（取暖油脾气）</span><span class="val-pill" id="c3-sfv">0.0313</span></div><input type="range" id="c3-sf" min="0.010" max="0.050" step="0.0005" value="0.0313"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: BASIS RISK -->
  <section id="c3-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>有效成交价 = F₁ + b₂（无论现货怎么飙，只怕基差变！）</h3>
          <span class="scrub-chip">👆 左右滑动平仓现货价 S₂</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">平仓现货价 S₂</div><div class="nm b" id="c3-bk1">$2.00</div></div>
          <div class="metric"><div class="lb">期货端盈亏</div><div class="nm" id="c3-bk2">+$0.30</div></div>
          <div class="metric"><div class="lb">最终有效成交价</div><div class="nm g" id="c3-bk3">$2.30</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c3-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>不对冲（直接承受 S₂ 大幅波动）</span>
          <span><i class="dot" style="background:#137333"></i>对冲后有效价（死死盯在 F₁ + b₂ 水平线上）</span>
        </div>
        <div class="insight" id="c3-bstory"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 拆解基差风险（书例 3.3.1）</h3></div>
        <div class="seg">
          <button class="sb on" data-c3bside="short">空头对冲（将来卖货）</button>
          <button class="sb" data-c3bside="long">多头对冲（将来买货）</button>
        </div>
        <div class="chips">
          <button class="chip" id="c3-bpre">恢复书例 (F₁=2.20, b₂=0.10)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>开仓时锁定的期货价 F₁</span><span class="val-pill" id="c3-f1v">$2.20</span></div><input type="range" id="c3-f1" min="1.5" max="3.0" step="0.05" value="2.20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 平仓日现货价 S₂（随便拖！）</span><span class="val-pill" id="c3-s2v">$2.00</span></div><input type="range" id="c3-s2" min="1.2" max="3.4" step="0.02" value="2.00"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚠️ 平仓日基差 b₂ = S₂ - F₂</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c3-b2v">+$0.10</span></div><input type="range" id="c3-b2" min="-0.40" max="0.60" step="0.02" value="0.10"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    // Exact 15-month data from Hull 11th ed Table 3-2 (ΔF, ΔS)
    const TABLE_32 = [
      [0.021, 0.029], [0.035, 0.020], [-0.046, -0.044], [0.001, 0.008], [0.044, 0.026],
      [-0.029, -0.019], [-0.026, -0.010], [-0.029, -0.007], [0.048, 0.043], [-0.006, 0.011],
      [-0.036, -0.036], [-0.011, -0.018], [0.019, 0.009], [-0.027, -0.032], [0.029, 0.023]
    ];
    let view1 = 'ucurve', bside = 'short';

    function drawHedge() {
      const h = +$('c3-h').value, rho = +$('c3-rho').value, ss = +$('c3-ss').value, sf = +$('c3-sf').value;
      ['c3-h', 'c3-rho', 'c3-ss', 'c3-sf'].forEach(id => paintRange($(id)));
      const hStar = rho * (ss / sf);
      const sdOf = hh => Math.sqrt(Math.max(1e-10, ss * ss + hh * hh * sf * sf - 2 * hh * rho * ss * sf));
      const curSD = sdOf(h), minSD = sdOf(hStar), r2 = rho * rho;
      const QA = 2_000_000, QF = 42_000;
      const nCur = Math.round((h * QA) / QF), nStar = Math.round((hStar * QA) / QF);

      $('c3-hv').textContent = h.toFixed(2);
      $('c3-rhov').textContent = rho.toFixed(3);
      $('c3-ssv').textContent = ss.toFixed(4);
      $('c3-sfv').textContent = sf.toFixed(4);
      $('c3-kh').textContent = h.toFixed(2) + (Math.abs(h - hStar) < 0.02 ? ' (最优!)' : '');
      $('c3-ksd').textContent = '$' + curSD.toFixed(4) + '/加仑';
      $('c3-ksd').className = 'nm ' + (Math.abs(h - hStar) < 0.03 ? 'g' : (curSD > ss * 0.8 ? 'r' : 'a'));
      $('c3-kn').textContent = `${nCur} 手 (最优${nStar}手)`;

      const st = $('c3-story1');
      const reduction = Math.max(0, (1 - (curSD * curSD) / (ss * ss)) * 100);
      if (h === 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>裸奔状态（h = 0）：</b>1手期货都不买，完全承受航空燃油自身波动 <b>σ_S = $${ss.toFixed(4)}</b>。`;
      } else if (Math.abs(h - hStar) < 0.025) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎯 刚好踩在最稳谷底 h* = ${hStar.toFixed(2)}！</b>买 <b>${nStar} 手</b>取暖油期货，一共砍掉了 <b>${(r2 * 100).toFixed(1)}%</b> 的价格方差（R² = ρ²），剩余波动降到最低 <b>$${minSD.toFixed(4)}</b>！`;
      } else if (h > hStar) {
        st.className = 'insight a';
        st.innerHTML = `<b>⚠️ 过度对冲（h = ${h.toFixed(2)} &gt; h* = ${hStar.toFixed(2)}）：</b>取暖油期货脾气更暴躁，买多了反而把期货自己的噪音带进来了！剩余波动从最低 $${minSD.toFixed(4)} 反弹到 <b>$${curSD.toFixed(4)}</b>（砍掉 ${reduction.toFixed(1)}% 方差）。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>📉 对冲不足（h = ${h.toFixed(2)} &lt; h* = ${hStar.toFixed(2)}）：</b>目前砍掉了 ${reduction.toFixed(1)}% 的方差，再往右加仓到 <b>h* = ${hStar.toFixed(2)}（${nStar} 手）</b>风险还能继续下降！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c3-cv1'), P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      if (view1 === 'ucurve') {
        $('c3-v1title').textContent = '对冲比率 h vs 剩余风险（U型最低谷 = h*）';
        $('c3-leg1').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>对冲后总波动率（越低越稳）</span><span><i class="dot" style="background:#137333"></i>理论最稳点 h* = ${hStar.toFixed(2)}</span>`;
        const hMin = 0, hMax = 1.4;
        const yMax = Math.max(sdOf(0), sdOf(1.4)) * 1.15, yMin = 0;
        const X = v => P.l + (v - hMin) / (hMax - hMin) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(3), P.l - 6, yy + 4); }
        [0, 0.35, 0.7, 1.05, 1.4].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('h=' + v.toFixed(2), X(v), H - P.b + 16); });

        // Gradient under U curve
        const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
        grad.addColorStop(0, 'rgba(26,115,232,.16)'); grad.addColorStop(1, 'rgba(26,115,232,.01)');
        x.fillStyle = grad; x.beginPath();
        for (let i = 0; i <= 100; i++) { const hh = hMin + (hMax - hMin) * i / 100; i ? x.lineTo(X(hh), Y(sdOf(hh))) : x.moveTo(X(hh), Y(sdOf(hh))); }
        x.lineTo(X(hMax), H - P.b); x.lineTo(X(hMin), H - P.b); x.closePath(); x.fill();

        // U curve
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
        for (let i = 0; i <= 100; i++) { const hh = hMin + (hMax - hMin) * i / 100; i ? x.lineTo(X(hh), Y(sdOf(hh))) : x.moveTo(X(hh), Y(sdOf(hh))); }
        x.stroke();

        // Optimal h* marker
        if (hStar <= hMax) {
          x.strokeStyle = '#137333'; x.setLineDash([4, 4]); x.lineWidth = 1.5;
          x.beginPath(); x.moveTo(X(hStar), P.t); x.lineTo(X(hStar), H - P.b); x.stroke(); x.setLineDash([]);
          x.fillStyle = '#137333'; x.beginPath(); x.arc(X(hStar), Y(minSD), 5.5, 0, 6.29); x.fill();
          x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
        }

        // Active h dot
        const cx = X(h), cy = Y(curSD), col = Math.abs(h - hStar) < 0.03 ? '#137333' : '#1a73e8';
        x.strokeStyle = 'rgba(26,115,232,.35)'; x.lineWidth = 1.3; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
        x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
        drawPill(x, cx, cy, `h=${h.toFixed(2)} · 波动 $${curSD.toFixed(4)}`, w, P.l, P.r, col);
      } else {
        $('c3-v1title').textContent = '15个月历史散点（表3-2）：最优直线斜率就是 h*';
        $('c3-leg1').innerHTML = `<span><i class="dot" style="background:#747775"></i>表3-2 真实月度变化点 (ΔF, ΔS)</span><span><i class="dot" style="background:#137333"></i>最优回归线(斜率h*)</span><span><i class="dot" style="background:#1a73e8"></i>你选的直线(斜率h=${h.toFixed(2)})</span>`;
        const lim = 0.06;
        const X = v => P.l + (v + lim) / (2 * lim) * pw, Y = v => P.t + (lim - v) / (2 * lim) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        [-0.06, -0.03, 0, 0.03, 0.06].forEach(v => {
          x.beginPath(); x.moveTo(P.l, Y(v)); x.lineTo(w - P.r, Y(v)); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(2), P.l - 6, Y(v) + 4);
          x.beginPath(); x.moveTo(X(v), P.t); x.lineTo(X(v), H - P.b); x.stroke();
          x.textAlign = 'center'; x.fillText(v.toFixed(2), X(v), H - P.b + 16);
        });
        x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();
        x.beginPath(); x.moveTo(X(0), P.t); x.lineTo(X(0), H - P.b); x.stroke();

        // Residual vertical bars from points to user's line y = h * x
        TABLE_32.forEach(([df, ds]) => {
          const pred = h * df;
          x.strokeStyle = 'rgba(242,153,0,.45)'; x.lineWidth = 1.4;
          x.beginPath(); x.moveTo(X(df), Y(ds)); x.lineTo(X(df), Y(pred)); x.stroke();
          x.fillStyle = '#3c4043'; x.beginPath(); x.arc(X(df), Y(ds), 4.2, 0, 6.29); x.fill();
        });

        // Optimal regression line (green dashed)
        x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([5, 4]);
        x.beginPath(); x.moveTo(X(-0.055), Y(-0.055 * hStar)); x.lineTo(X(0.055), Y(0.055 * hStar)); x.stroke(); x.setLineDash([]);

        // User's line (blue)
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8;
        x.beginPath(); x.moveTo(X(-0.055), Y(-0.055 * h)); x.lineTo(X(0.055), Y(0.055 * h)); x.stroke();
        drawPill(x, X(0.025), Y(0.025 * h), `当前斜率 h=${h.toFixed(2)} (最优 ${hStar.toFixed(2)})`, w, P.l, P.r, '#1a73e8');
      }
    }

    // TAB 2: Basis Risk
    function drawBasis() {
      const F1 = +$('c3-f1').value, S2 = +$('c3-s2').value, b2 = +$('c3-b2').value;
      ['c3-f1', 'c3-s2', 'c3-b2'].forEach(id => paintRange($(id)));
      const F2 = S2 - b2;
      const futPnl = bside === 'short' ? (F1 - F2) : (F2 - F1);
      const eff = F1 + b2; // Notice: both short (S2 + F1 - F2) and long (S2 - (F2 - F1)) equal F1 + b2!

      $('c3-f1v').textContent = '$' + F1.toFixed(2);
      $('c3-s2v').textContent = '$' + S2.toFixed(2);
      $('c3-b2v').textContent = (b2 >= 0 ? '+$' : '-$') + Math.abs(b2).toFixed(2);
      $('c3-bk1').textContent = '$' + S2.toFixed(2);
      $('c3-bk2').textContent = (futPnl >= 0 ? '+$' : '-$') + Math.abs(futPnl).toFixed(2);
      $('c3-bk2').className = 'nm ' + (futPnl >= 0 ? 'g' : 'r');
      $('c3-bk3').textContent = '$' + eff.toFixed(2);

      const st = $('c3-bstory');
      if (bside === 'short') {
        st.className = b2 >= 0 ? 'insight g' : 'insight a';
        st.innerHTML = `<b>📦 空头对冲（卖货人）：</b>现货卖出收 $${S2.toFixed(2)} + 期货盈亏 ${futPnl >= 0 ? '+$' : '-$'}${Math.abs(futPnl).toFixed(2)} = 最终到手 <b>$${eff.toFixed(2)}</b>（正好 = F₁ + b₂）。<br>试着疯狂拖 <b>S₂</b>，绿线死死不动！再拖 <b>基差 b₂</b>：基差增强（变大）对卖货人<b>更有利</b>！`;
      } else {
        st.className = b2 <= 0 ? 'insight g' : 'insight a';
        st.innerHTML = `<b>🛒 多头对冲（买货人）：</b>现货买入付 $${S2.toFixed(2)} − 期货盈亏 ${futPnl >= 0 ? '+$' : '-$'}${Math.abs(futPnl).toFixed(2)} = 实际买价 <b>$${eff.toFixed(2)}</b>（同样 = F₁ + b₂）。<br>注意：基差增强（b₂ 变大）会让买货人付出<b>更高成本</b>，基差减弱才对买货人有利！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c3-cv2'), P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const mn = 1.2, mx = 3.4, yMin = 1.0, yMax = 3.6;
      const X = v => P.l + (v - mn) / (mx - mn) * pw, Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4); }
      [1.2, 1.75, 2.3, 2.85, 3.4].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v.toFixed(1), X(v), H - P.b + 16); });

      // Unhedged diagonal (price = S2)
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(X(mn), Y(mn)); x.lineTo(X(mx), Y(mx)); x.stroke();

      // F1 reference line
      x.strokeStyle = '#dadce0'; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(P.l, Y(F1)); x.lineTo(w - P.r, Y(F1)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`F₁=$${F1.toFixed(2)}`, P.l + 5, Y(F1) - 5);

      // Hedged horizontal line = F1 + b2
      x.strokeStyle = '#137333'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(P.l, Y(eff)); x.lineTo(w - P.r, Y(eff)); x.stroke();

      // Vertical bar showing futures offset at S2
      const cx = X(S2), yUn = Y(S2), yHe = Y(eff);
      x.strokeStyle = '#f29900'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx, yUn); x.lineTo(cx, yHe); x.stroke();
      x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, yUn, 5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(19,115,51,.2)'; x.beginPath(); x.arc(cx, yHe, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yHe, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, yHe, `S₂=$${S2.toFixed(2)} → 锁定 $${eff.toFixed(2)}`, w, P.l, P.r, '#137333');
    }

    document.querySelectorAll('[data-c3view]').forEach(b => b.onclick = () => { view1 = b.dataset.c3view; document.querySelectorAll('[data-c3view]').forEach(x => x.classList.toggle('on', x === b)); drawHedge(); });
    $('c3-snap').onclick = () => { const hStar = (+$('c3-rho').value) * (+$('c3-ss').value / +$('c3-sf').value); $('c3-h').value = Math.min(1.4, Math.max(0, hStar)).toFixed(2); drawHedge(); };
    $('c3-try1').onclick = () => { $('c3-h').value = 1.00; drawHedge(); };
    $('c3-try0').onclick = () => { $('c3-h').value = 0.00; drawHedge(); };
    $('c3-reset').onclick = () => { $('c3-rho').value = 0.928; $('c3-ss').value = 0.0263; $('c3-sf').value = 0.0313; $('c3-h').value = 0.78; drawHedge(); };
    ['c3-h', 'c3-rho', 'c3-ss', 'c3-sf'].forEach(id => $(id).oninput = drawHedge);

    document.querySelectorAll('[data-c3bside]').forEach(b => b.onclick = () => { bside = b.dataset.c3bside; document.querySelectorAll('[data-c3bside]').forEach(x => x.classList.toggle('on', x === b)); drawBasis(); });
    $('c3-bpre').onclick = () => { $('c3-f1').value = 2.20; $('c3-s2').value = 2.00; $('c3-b2').value = 0.10; drawBasis(); };
    ['c3-f1', 'c3-s2', 'c3-b2'].forEach(id => $(id).oninput = drawBasis);

    bindChartScrub('c3-cv1', () => ({ padL: 56, padR: 16, min: 0, max: 1.4, step: 0.01 }), v => { $('c3-h').value = v; drawHedge(); });
    bindChartScrub('c3-cv2', () => ({ padL: 54, padR: 16, min: 1.2, max: 3.4, step: 0.02 }), v => { $('c3-s2').value = v; drawBasis(); });

    this.onResize = () => { drawHedge(); drawBasis(); };
    this.onResize();
  }
};
