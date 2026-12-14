// 第5章：远期与期货定价（持有成本无套利探测仪 + 商品期限结构 Contango vs Backwardation）
window.LAB_CHAPTERS.ch05 = {
  badge: "2个实验",
  shortTitle: "第5章 · 远期与期货定价",
  html: `
  <div class="ch-banner">
    <h2>第5章 · 远期与期货定价</h2>
    <p>亲手触发无套利“印钞机”验证持有成本公式 F₀ = S₀e^{(r-q)T}，并拨动储存成本与便利收益率看透商品正向/反向市场</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c05-p1">① 持有成本与无套利探测仪（5.4–5.6）</button>
    <button class="tab" data-t="c05-p2">② 商品期限结构 Contango vs Backwardation（5.11）</button>
  </div>

  <!-- TAB 1: COST OF CARRY & ARBITRAGE DETECTOR -->
  <section id="c05-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>无套利利润 V 型探测图（表5-2：偏离 F₀ 立即触发套利）</h3>
          <span class="scrub-chip">👆 左右滑动市场期货价 F</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">理论无套利价 F₀</div><div class="nm b" id="c05-kf0">40.50 美元</div></div>
          <div class="metric"><div class="lb">当前市场报价 F</div><div class="nm" id="c05-kfm">43.00 美元</div></div>
          <div class="metric"><div class="lb">锁定无风险利润</div><div class="nm g" id="c05-kprof">+2.50 美元</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c05-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>右侧 F &gt; F₀：正向套利（买现货+卖期货）</span>
          <span><i class="dot" style="background:#e37400"></i>左侧 F &lt; F₀：反向套利（卖空现货+买期货）</span>
        </div>
        <div class="insight g" id="c05-story1"></div>
        <div id="c05-steps"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 套利雷达调参（默认还原表5-2）</h3></div>
        <div class="chips">
          <button class="chip play" id="c05-pre1">📈 表5-2 正向套利 (F=43)</button>
          <button class="chip" id="c05-pre2">📉 表5-2 反向套利 (F=39)</button>
          <button class="chip" id="c05-pre0">⚖️ 无套利均衡 (F=F₀)</button>
          <button class="chip" id="c05-prefx">💱 澳元外汇平价 (q=r_f=3%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 市场期货/远期报价 F</span><span class="val-pill" id="c05-fmv">43.00 美元</span></div><input type="range" id="c05-fm" min="34" max="48" step="0.1" value="43.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏷️ 现货当前价格 S₀</span><span class="val-pill" id="c05-s0v">40.00 美元</span></div><input type="range" id="c05-s0" min="35" max="45" step="0.5" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 本币无风险利率 r（连续复利）</span><span class="val-pill" id="c05-rv">5.0%</span></div><input type="range" id="c05-r" min="0" max="12" step="0.5" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎁 股息率 q / 外币利率 r_f</span><span class="val-pill" id="c05-qv">0.0%</span></div><input type="range" id="c05-q" min="0" max="10" step="0.5" value="0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 合约到期时间 T（年）</span><span class="val-pill" id="c05-tv">0.25 年（3个月）</span></div><input type="range" id="c05-t" min="0.25" max="2.0" step="0.25" value="0.25"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: COMMODITY TERM STRUCTURE -->
  <section id="c05-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>商品远期曲线：F(T) = S₀·e^{(r + u − y)T}</h3>
          <span class="scrub-chip">👆 左右滑动交割期限 T</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前市场形态</div><div class="nm g" id="c05-kreg">正向 Contango</div></div>
          <div class="metric"><div class="lb">净持有成本 r+u−y</div><div class="nm b" id="c05-knet">+5.0%/年</div></div>
          <div class="metric"><div class="lb" id="c05-ktlb">2.0 年期期货价</div><div class="nm" id="c05-kft">88.41 美元</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c05-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>纯资金+仓租上限 S₀e^{(r+u)T}</span>
          <span><i class="dot" style="background:#137333"></i>实际远期曲线（含便利收益率 y 下拉）</span>
        </div>
        <div class="insight" id="c05-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛢️ 储存成本 u vs 便利收益率 y</h3></div>
        <div class="chips">
          <button class="chip play" id="c05-cm1">📦 库存爆仓 Contango</button>
          <button class="chip" id="c05-cm2">🔥 原油短缺 Backwardation</button>
          <button class="chip" id="c05-cm3">🥇 黄金投资品 (y=0)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 查看交割期限 T（年）</span><span class="val-pill" id="c05-t2v">2.0 年</span></div><input type="range" id="c05-t2" min="0.2" max="5.0" step="0.1" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险融资利率 r</span><span class="val-pill" id="c05-r2v">4.0%</span></div><input type="range" id="c05-r2" min="0" max="10" step="0.5" value="4"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏭 年化储存成本率 u（仓租+保险）</span><span class="val-pill" id="c05-uv">3.0%</span></div><input type="range" id="c05-u" min="0" max="12" step="0.5" value="3"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 便利收益率 y（现货紧缺溢价）</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c05-yv">2.0%</span></div><input type="range" id="c05-y" min="0" max="20" step="0.5" value="2"></div>
        <div class="step-card"><div class="step-badge">y</div><div><b>什么是便利收益率 y？</b>当仓库空了、生产线随时可能停工时，手里攥着现货比拿一张期货纸合同值钱得多！<b>y 越大，把远月曲线往下压得越狠</b>，直到远月价格低于现货（反向市场 Backwardation）。</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // ===== TAB 1: ARBITRAGE DETECTOR =====
    function drawArb() {
      const Fm = +$('c05-fm').value, S0 = +$('c05-s0').value;
      const r = +$('c05-r').value / 100, q = +$('c05-q').value / 100, T = +$('c05-t').value;
      ['c05-fm', 'c05-s0', 'c05-r', 'c05-q', 'c05-t'].forEach(id => paintRange($(id)));

      const F0 = S0 * Math.exp((r - q) * T);
      const diff = Fm - F0;
      const prof = Math.abs(diff);

      $('c05-fmv').textContent = Fm.toFixed(2) + ' 美元';
      $('c05-s0v').textContent = S0.toFixed(2) + ' 美元';
      $('c05-rv').textContent = (r * 100).toFixed(1) + '%';
      $('c05-qv').textContent = (q * 100).toFixed(1) + '%';
      $('c05-tv').textContent = `${T.toFixed(2)} 年（${Math.round(T * 12)}个月）`;

      $('c05-kf0').textContent = F0.toFixed(2) + ' 美元';
      $('c05-kfm').textContent = Fm.toFixed(2) + ' 美元';
      $('c05-kprof').textContent = prof < 0.05 ? '0.00 美元' : `+${prof.toFixed(2)} 美元`;
      $('c05-kprof').className = 'nm ' + (prof < 0.05 ? '' : (diff > 0 ? 'g' : 'a'));

      const st = $('c05-story1'), steps = $('c05-steps');
      const buyUnits = Math.exp(-q * T);
      const initCost = S0 * buyUnits;
      if (prof < 0.05) {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 无套利均衡状态（F ≈ F₀ = ${F0.toFixed(2)} 美元）：</b>市场期货价刚好等于理论持有成本价，正向与反向套利均无利可图，市场达成均衡。`;
        steps.innerHTML = '';
      } else if (diff > 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>💰 触发正向套利（期货高估 +${diff.toFixed(2)} 美元）！</b>期货卖得太贵了：立刻<b>借钱买现货 + 卖空期货</b>，不管到期现货涨跌，到期净赚 <b>+${prof.toFixed(2)} 美元</b>！`;
        steps.innerHTML = `
          <div class="step-card"><div class="step-badge">1</div><div><b>今天（t=0）：</b>按 ${(r * 100).toFixed(1)}% 借入 <b>${initCost.toFixed(2)} 美元</b>，买入 ${buyUnits.toFixed(3)} 份现货（含红利再投资到期正好凑足 1 份），同时<b>做空 1 份远期</b>锁定售价 <b>${Fm.toFixed(2)} 美元</b>。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>到期（T=${T.toFixed(2)}年）：</b>交割 1 份现货收款 <b>+${Fm.toFixed(2)} 美元</b>，偿还银行本息 <b>-${F0.toFixed(2)} 美元</b>，稳落口袋 <b>+${prof.toFixed(2)} 美元</b>！</div></div>`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⚡ 触发反向套利（期货低估 -${prof.toFixed(2)} 美元）！</b>期货卖得太便宜了：立刻<b>卖空现货存银行 + 做多期货</b>，到期白赚无风险利润 <b>+${prof.toFixed(2)} 美元</b>！`;
        steps.innerHTML = `
          <div class="step-card"><div class="step-badge">1</div><div><b>今天（t=0）：</b>融券卖空 ${buyUnits.toFixed(3)} 份现货拿到 <b>${initCost.toFixed(2)} 美元</b>存入银行生息（${(r * 100).toFixed(1)}%），同时<b>做多 1 份远期</b>锁定买价 <b>${Fm.toFixed(2)} 美元</b>。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>到期（T=${T.toFixed(2)}年）：</b>银行连本带利取出 <b>+${F0.toFixed(2)} 美元</b>，花 <b>-${Fm.toFixed(2)} 美元</b>履约买回 1 份现货还券，净赚 <b>+${prof.toFixed(2)} 美元</b>！</div></div>`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c05-cv1'), P = { l: 52, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 34, xMax = 48;
      const yMax = Math.max(Math.abs(xMax - F0), Math.abs(F0 - xMin), 5) * 1.15;
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax * (1 - i / 4);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('+' + v.toFixed(1), P.l - 6, yy + 4);
      }
      [34, 37.5, 41, 44.5, 48].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v.toFixed(1), X(v), H - P.b + 16); });

      // Left branch (Reverse Cash-and-Carry)
      const f0Clamped = Math.max(xMin, Math.min(xMax, F0));
      x.fillStyle = 'rgba(227,116,0,.10)'; x.beginPath();
      x.moveTo(X(xMin), Y(Math.abs(xMin - F0))); x.lineTo(X(f0Clamped), Y(0)); x.lineTo(X(xMin), Y(0)); x.closePath(); x.fill();
      x.strokeStyle = '#e37400'; x.lineWidth = 2.6; x.beginPath();
      x.moveTo(X(xMin), Y(Math.abs(xMin - F0))); x.lineTo(X(f0Clamped), Y(0)); x.stroke();

      // Right branch (Cash-and-Carry)
      x.fillStyle = 'rgba(19,115,51,.12)'; x.beginPath();
      x.moveTo(X(f0Clamped), Y(0)); x.lineTo(X(xMax), Y(Math.abs(xMax - F0))); x.lineTo(X(xMax), Y(0)); x.closePath(); x.fill();
      x.strokeStyle = '#137333'; x.lineWidth = 2.6; x.beginPath();
      x.moveTo(X(f0Clamped), Y(0)); x.lineTo(X(xMax), Y(Math.abs(xMax - F0))); x.stroke();

      // Vertical F0 equilibrium line
      if (F0 >= xMin && F0 <= xMax) {
        x.strokeStyle = '#1a73e8'; x.setLineDash([4, 4]); x.lineWidth = 1.6;
        x.beginPath(); x.moveTo(X(F0), P.t); x.lineTo(X(F0), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#1a73e8'; x.textAlign = 'center'; x.fillText(`无套利 F₀=${F0.toFixed(2)}`, X(F0), P.t + 12);
      }

      // Current marker
      const cx = X(Fm), cy = Y(prof);
      const col = prof < 0.05 ? '#1a73e8' : (diff > 0 ? '#137333' : '#e37400');
      x.fillStyle = col + '30'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `F=${Fm.toFixed(2)} → 套利 +${prof.toFixed(2)} 美元`, w, P.l, P.r, col);
    }

    // ===== TAB 2: COMMODITY TERM STRUCTURE =====
    function drawComm() {
      const T = +$('c05-t2').value, r = +$('c05-r2').value / 100;
      const u = +$('c05-u').value / 100, y = +$('c05-y').value / 100;
      ['c05-t2', 'c05-r2', 'c05-u', 'c05-y'].forEach(id => paintRange($(id)));

      const S0 = 80;
      const net = r + u - y;
      const fCur = S0 * Math.exp(net * T);
      const fCap = S0 * Math.exp((r + u) * T);

      $('c05-t2v').textContent = `${T.toFixed(1)} 年`;
      $('c05-r2v').textContent = (r * 100).toFixed(1) + '%';
      $('c05-uv').textContent = (u * 100).toFixed(1) + '%';
      $('c05-yv').textContent = (y * 100).toFixed(1) + '%';
      $('c05-ktlb').textContent = `${T.toFixed(1)} 年期期货价`;
      $('c05-kft').textContent = fCur.toFixed(2) + ' 美元';
      $('c05-knet').textContent = `${net >= 0 ? '+' : ''}${(net * 100).toFixed(1)}%/年`;

      const regEl = $('c05-kreg'), st = $('c05-story2');
      if (net > 0.004) {
        regEl.textContent = '正向 Contango'; regEl.className = 'nm g';
        st.className = 'insight g';
        st.innerHTML = `<b>📦 正向市场（Contango，远月更贵）：</b>资金成本 r (${(r * 100).toFixed(1)}%) + 仓储成本 u (${(u * 100).toFixed(1)}%) 大于便利收益率 y (${(y * 100).toFixed(1)}%)，净持有成本为正 <b>+${(net * 100).toFixed(1)}%/年</b>。库存充裕时，买远月期货等于替仓库付了利息与仓租。`;
      } else if (net < -0.004) {
        regEl.textContent = '反向 Backwardation'; regEl.className = 'nm r';
        st.className = 'insight r';
        st.innerHTML = `<b>🔥 反向市场（Backwardation，现货飙升、远月更便宜）：</b>便利收益率 y = <b>${(y * 100).toFixed(1)}%</b> 压倒了资金与仓租之和（${((r + u) * 100).toFixed(1)}%）！说明市场正在经历现货紧缺，企业宁愿多花 <b>${(fCap - fCur).toFixed(1)} 美元</b> 也要立刻拿到实物！`;
      } else {
        regEl.textContent = '平坦市场 Flat'; regEl.className = 'nm b';
        st.className = 'insight';
        st.innerHTML = `<b>➖ 平坦曲线：</b>便利收益率 y 恰好抵消了利率与储存成本（r + u = y），各期限期货价与现货价 80 美元基本持平。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c05-cv2'), P = { l: 54, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const tMin = 0, tMax = 5;
      const yMax = Math.max(120, S0 * Math.exp((r + u) * tMax) * 1.06);
      const yMin = Math.min(45, S0 * Math.exp(net * tMax) * 0.90);
      const X = tt => P.l + (tt - tMin) / (tMax - tMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 1, 2, 3, 4, 5].forEach(tt => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(tt + '年', X(tt), H - P.b + 16); });

      // Spot S0 horizontal line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(S0)); x.lineTo(w - P.r, Y(S0)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`现货 S₀ = ${S0} 美元`, P.l + 6, Y(S0) - 5);

      // Shaded convenience yield discount between ceiling and actual curve
      x.fillStyle = 'rgba(242,153,0,.12)'; x.beginPath();
      for (let i = 0; i <= 60; i++) { const tt = tMax * i / 60; i ? x.lineTo(X(tt), Y(S0 * Math.exp((r + u) * tt))) : x.moveTo(X(tt), Y(S0 * Math.exp((r + u) * tt))); }
      for (let i = 60; i >= 0; i--) { const tt = tMax * i / 60; x.lineTo(X(tt), Y(S0 * Math.exp(net * tt))); }
      x.closePath(); x.fill();

      // Ceiling curve (y=0)
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath();
      for (let i = 0; i <= 60; i++) { const tt = tMax * i / 60; i ? x.lineTo(X(tt), Y(S0 * Math.exp((r + u) * tt))) : x.moveTo(X(tt), Y(S0 * Math.exp((r + u) * tt))); }
      x.stroke(); x.setLineDash([]);

      // Actual commodity curve
      const lineCol = net > 0.004 ? '#137333' : (net < -0.004 ? '#c5221f' : '#1a73e8');
      x.strokeStyle = lineCol; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= 60; i++) { const tt = tMax * i / 60; i ? x.lineTo(X(tt), Y(S0 * Math.exp(net * tt))) : x.moveTo(X(tt), Y(S0 * Math.exp(net * tt))); }
      x.stroke();

      // Current T marker
      const cx = X(T), cy = Y(fCur), cyCap = Y(fCap);
      x.strokeStyle = 'rgba(242,153,0,.7)'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx, cyCap); x.lineTo(cx, cy); x.stroke();
      x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, cyCap, 4, 0, 6.29); x.fill();
      x.fillStyle = lineCol + '30'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = lineCol; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `T=${T.toFixed(1)}年 → ${fCur.toFixed(2)} 美元`, w, P.l, P.r, lineCol);
    }

    // Bind Tab 1
    $('c05-pre1').onclick = () => { $('c05-s0').value = 40; $('c05-r').value = 5; $('c05-q').value = 0; $('c05-t').value = 0.25; $('c05-fm').value = 43.0; drawArb(); };
    $('c05-pre2').onclick = () => { $('c05-s0').value = 40; $('c05-r').value = 5; $('c05-q').value = 0; $('c05-t').value = 0.25; $('c05-fm').value = 39.0; drawArb(); };
    $('c05-pre0').onclick = () => { const f0 = +$('c05-s0').value * Math.exp((+$('c05-r').value - +$('c05-q').value) / 100 * +$('c05-t').value); $('c05-fm').value = Math.max(34, Math.min(48, f0)).toFixed(1); drawArb(); };
    $('c05-prefx').onclick = () => { $('c05-s0').value = 40; $('c05-r').value = 1; $('c05-q').value = 3; $('c05-t').value = 2.0; $('c05-fm').value = 37.2; drawArb(); };
    ['c05-fm', 'c05-s0', 'c05-r', 'c05-q', 'c05-t'].forEach(id => $(id).oninput = drawArb);

    // Bind Tab 2
    $('c05-cm1').onclick = () => { $('c05-r2').value = 4; $('c05-u').value = 5; $('c05-y').value = 1; $('c05-t2').value = 2.5; drawComm(); };
    $('c05-cm2').onclick = () => { $('c05-r2').value = 4; $('c05-u').value = 3; $('c05-y').value = 14; $('c05-t2').value = 2.5; drawComm(); };
    $('c05-cm3').onclick = () => { $('c05-r2').value = 5; $('c05-u').value = 0.5; $('c05-y').value = 0; $('c05-t2').value = 2.0; drawComm(); };
    ['c05-t2', 'c05-r2', 'c05-u', 'c05-y'].forEach(id => $(id).oninput = drawComm);

    // Direct touch scrubbing
    bindChartScrub('c05-cv1', () => ({ padL: 52, padR: 18, min: 34, max: 48, step: 0.1 }), v => { $('c05-fm').value = v; drawArb(); });
    bindChartScrub('c05-cv2', () => ({ padL: 54, padR: 18, min: 0.2, max: 5.0, step: 0.1 }), v => { $('c05-t2').value = v; drawComm(); });

    this.onResize = () => { drawArb(); drawComm(); };
    this.onResize();
  }
};
