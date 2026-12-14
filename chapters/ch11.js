// 第11章：期权价格性质（看涨-看跌平价套利探测器 + 期权价格上下界走廊与美式提前行权）
window.LAB_CHAPTERS.ch11 = {
  badge: "2个实验",
  shortTitle: "第11章 · 期权价格性质",
  html: `
  <div class="ch-banner">
    <h2>第11章 · 期权价格性质</h2>
    <p>用无套利杠杆锁定看涨-看跌平价利润，并亲眼看见“无股息美式看涨为何活着比死了值钱”</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c11-p1">① 看涨-看跌平价套利探测器</button>
    <button class="tab" data-t="c11-p2">② 期权价格上下界走廊图</button>
  </div>

  <!-- TAB 1: PUT-CALL PARITY ARBITRAGE -->
  <section id="c11-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>组合 A (c + Ke⁻ʳᵀ) vs 组合 C (p + S₀)：只要偏离就能白捡钱！</h3>
          <span class="scrub-chip">👆 滑动市场看涨报价 c</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">平价理论看涨价 c*</div><div class="nm b" id="c11-k1th">$3.00</div></div>
          <div class="metric"><div class="lb">当前定价偏离 (c − c*)</div><div class="nm" id="c11-k1diff">$0.00</div></div>
          <div class="metric"><div class="lb">锁定无风险套利(到期)</div><div class="nm g" id="c11-k1arb">$0.00</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c11-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>组合 A 成本 = c + Ke⁻ʳᵀ</span>
          <span><i class="dot" style="background:#7627bb"></i>组合 C 成本 = p + S₀</span>
          <span><i class="dot" style="background:#137333"></i>绿色竖差 = 锁定无风险利润</span>
        </div>
        <div id="c11-arb-steps"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 平价偏离调节器（书例表 11-3）</h3></div>
        <div class="chips">
          <button class="chip play" id="c11-p1eq">🎯 回到无套利平衡</button>
          <button class="chip" id="c11-p1hi">📈 看涨高估 (+$0.80)</button>
          <button class="chip" id="c11-p1lo">📉 看涨低估 (-$0.80)</button>
          <button class="chip" id="c11-p1t113">📘 表11-3 (p=$1.00)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏷️ 市场看涨期权报价 c（主控）</span><span class="val-pill" id="c11-cv">$3.80</span></div><input type="range" id="c11-c" min="0.50" max="6.00" step="0.05" value="3.80"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏷️ 市场看跌期权报价 p</span><span class="val-pill" id="c11-pv">$1.26</span></div><input type="range" id="c11-p" min="0.20" max="4.00" step="0.02" value="1.26"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 标的股票现价 S₀</span><span class="val-pill" id="c11-s0v">$31.0</span></div><input type="range" id="c11-s0" min="25" max="37" step="0.5" value="31"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K（T=3个月, r=10%）</span><span class="val-pill" id="c11-kv">$30.0</span></div><input type="range" id="c11-k" min="25" max="35" step="0.5" value="30"></div>
        <div class="insight" style="margin-top:8px">
          <b>恒等式：</b><code>c + Ke⁻ʳᵀ = p + S₀</code><br>
          无论到期股价涨破 K 还是跌破 K，组合 A 与组合 C 到期价值恒为 <code>max(S_T, K)</code>，因此今天谁贵就卖谁、谁便宜就买谁！
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: UPPER & LOWER BOUNDS CORRIDOR -->
  <section id="c11-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c11-t2hd">无股息看涨期权价格走廊：为什么“活着比死了值钱”？</h3>
          <span class="scrub-chip">👆 左右滑动标的股价 S₀</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">理论下界 / 上界</div><div class="nm b" id="c11-k2bnd">$3.91 ~ $51</div></div>
          <div class="metric"><div class="lb">美式 vs 欧式价格</div><div class="nm g" id="c11-k2px">$5.80 = $5.80</div></div>
          <div class="metric"><div class="lb">立刻行权内在价值</div><div class="nm a" id="c11-k2ex">$1.00</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c11-cv2"></canvas></div>
        <div class="legend" id="c11-leg2"></div>
        <div class="insight g" id="c11-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🧭 走廊边界 & 提前行权检验</h3></div>
        <div class="seg">
          <button class="sb on" data-c11t2="call">无股息看涨 (绝不提前)</button>
          <button class="sb" data-c11t2="put">无股息看跌 (深实值提前!)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c11-b-ex1">📘 书例 11-1 看涨</button>
          <button class="chip" id="c11-b-ex2">📘 书例 11-2 看跌</button>
          <button class="chip" id="c11-b-deep">⚡ 深实值看跌提前行权</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 当前股票价格 S₀</span><span class="val-pill" id="c11-bsv">$51</span></div><input type="range" id="c11-bs" min="10" max="90" step="1" value="51"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K</span><span class="val-pill" id="c11-bkv">$50</span></div><input type="range" id="c11-bk" min="30" max="70" step="1" value="50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 剩余期限 T（年）</span><span class="val-pill" id="c11-btv">0.50 年</span></div><input type="range" id="c11-bt" min="0.10" max="2.00" step="0.05" value="0.50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c11-brv">12%</span></div><input type="range" id="c11-br" min="1" max="15" step="0.5" value="12"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let side2 = 'call';

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1, z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + p * z);
      return 0.5 * (1 + sign * (1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z)));
    }

    function bsm(S, K, T, r, sig, isCall) {
      if (T <= 1e-4) return isCall ? Math.max(S - K, 0) : Math.max(K - S, 0);
      const sq = Math.sqrt(T);
      const d1 = (Math.log(Math.max(S, 1e-4) / K) + (r + 0.5 * sig * sig) * T) / (sig * sq);
      const d2 = d1 - sig * sq;
      return isCall ? S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2)
                    : K * Math.exp(-r * T) * normCDF(-d2) - S * normCDF(-d1);
    }

    function americanPutCRR(S, K, T, r, sig, steps = 40) {
      const dt = T / steps, u = Math.exp(sig * Math.sqrt(dt)), d = 1 / u;
      const disc = Math.exp(-r * dt), p = (Math.exp(r * dt) - d) / (u - d);
      const vals = new Float64Array(steps + 1);
      for (let i = 0; i <= steps; i++) {
        const st = S * Math.pow(u, steps - i) * Math.pow(d, i);
        vals[i] = Math.max(K - st, 0);
      }
      for (let step = steps - 1; step >= 0; step--) {
        for (let i = 0; i <= step; i++) {
          const st = S * Math.pow(u, step - i) * Math.pow(d, i);
          const hold = disc * (p * vals[i] + (1 - p) * vals[i + 1]);
          vals[i] = Math.max(hold, K - st);
        }
      }
      return vals[0];
    }

    // ===== TAB 1: PUT-CALL PARITY =====
    function drawParity() {
      const c = +$('c11-c').value, p = +$('c11-p').value, S0 = +$('c11-s0').value, K = +$('c11-k').value;
      const r = 0.10, T = 0.25;
      ['c11-c', 'c11-p', 'c11-s0', 'c11-k'].forEach(id => paintRange($(id)));

      const pvK = K * Math.exp(-r * T);
      const comboA = c + pvK;
      const comboC = p + S0;
      const cStar = Math.max(0, comboC - pvK);
      const diff = comboA - comboC; // >0 means Call overpriced (A > C)
      const arbFV = Math.abs(diff) * Math.exp(r * T);

      $('c11-cv').textContent = '$' + c.toFixed(2);
      $('c11-pv').textContent = '$' + p.toFixed(2);
      $('c11-s0v').textContent = '$' + S0.toFixed(1);
      $('c11-kv').textContent = '$' + K.toFixed(1);

      $('c11-k1th').textContent = '$' + cStar.toFixed(2);
      $('c11-k1diff').textContent = (diff >= 0 ? '+$' : '-$') + Math.abs(diff).toFixed(2);
      $('c11-k1diff').className = 'nm ' + (Math.abs(diff) < 0.03 ? 'g' : (diff > 0 ? 'r' : 'a'));
      $('c11-k1arb').textContent = (arbFV < 0.03 ? '$0.00 (均衡)' : '+$' + arbFV.toFixed(2));

      const box = $('c11-arb-steps');
      if (Math.abs(diff) < 0.03) {
        box.innerHTML = `<div class="insight g"><b>⚖️ 市场完美均衡（无套利空间）：</b>组合 A ($${comboA.toFixed(2)}) ≈ 组合 C ($${comboC.toFixed(2)})，看涨报价刚好踩在平价理论值 <b>$${cStar.toFixed(2)}</b> 上。试着拖偏 <b>c</b> 看看印钞机如何启动！</div>`;
      } else if (diff > 0) {
        const borrow = S0 + p - c;
        const repay = borrow * Math.exp(r * T);
        box.innerHTML = `
          <div class="insight g"><b>🚨 捕捉到套利！看涨期权偏贵（组合 A $${comboA.toFixed(2)} &gt; 组合 C $${comboC.toFixed(2)}）→ 卖 A 买 C：</b></div>
          <div class="step-card"><div class="step-badge">1</div><div><b>今日建仓：</b>卖出看涨 (+$${c.toFixed(2)}) + 买入看跌 (-$${p.toFixed(2)}) + 买入股票 (-$${S0.toFixed(1)})，净借入现金 <b>$${borrow.toFixed(2)}</b>（年息 10%）。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>3个月到期锁利：</b>无论股价涨跌，看涨空头与看跌多头合体必按 <b>$${K.toFixed(1)}</b> 卖出股票，归还本息 <b>$${repay.toFixed(2)}</b>，稳赚无风险利润 <b>+$${(K - repay).toFixed(2)}</b>（现值 +$${diff.toFixed(2)}）！</div></div>`;
      } else {
        const invest = S0 + p - c;
        const grow = invest * Math.exp(r * T);
        box.innerHTML = `
          <div class="insight g"><b>🚨 捕捉到套利！看涨期权偏便宜（组合 A $${comboA.toFixed(2)} &lt; 组合 C $${comboC.toFixed(2)}）→ 买 A 卖 C：</b></div>
          <div class="step-card"><div class="step-badge">1</div><div><b>今日建仓：</b>买入看涨 (-$${c.toFixed(2)}) + 卖出看跌 (+$${p.toFixed(2)}) + 卖空股票 (+$${S0.toFixed(1)})，立刻净落袋现金 <b>$${invest.toFixed(2)}</b> 存无风险利息。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>3个月到期锁利：</b>存款滚成 <b>$${grow.toFixed(2)}</b>，期权组合必定以 <b>$${K.toFixed(1)}</b> 买回股票平仓，稳赚无风险利润 <b>+$${(grow - K).toFixed(2)}</b>（现值 +$${Math.abs(diff).toFixed(2)}）！</div></div>`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c11-cv1');
      const P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const cMin = 0.5, cMax = 6.0;
      const yMin = Math.min(cMin + pvK, comboC) - 1.2;
      const yMax = Math.max(cMax + pvK, comboC) + 1.2;
      const X = v => P.l + (v - cMin) / (cMax - cMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4);
      }
      [0.5, 1.5, 2.5, 3.5, 4.5, 5.5].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('c=$' + v.toFixed(1), X(v), H - P.b + 16);
      });

      // Shaded arbitrage wedges between Combo A and Combo C
      x.fillStyle = 'rgba(19,115,51,.12)';
      x.beginPath();
      x.moveTo(X(cMin), Y(cMin + pvK)); x.lineTo(X(cMax), Y(cMax + pvK));
      x.lineTo(X(cMax), Y(comboC)); x.lineTo(X(cMin), Y(comboC));
      x.closePath(); x.fill();

      // Combo C flat line
      x.strokeStyle = '#7627bb'; x.lineWidth = 2.6;
      x.beginPath(); x.moveTo(X(cMin), Y(comboC)); x.lineTo(X(cMax), Y(comboC)); x.stroke();

      // Combo A sloped line
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6;
      x.beginPath(); x.moveTo(X(cMin), Y(cMin + pvK)); x.lineTo(X(cMax), Y(cMax + pvK)); x.stroke();

      // Equilibrium point c*
      if (cStar >= cMin && cStar <= cMax) {
        x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(X(cStar), P.t); x.lineTo(X(cStar), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#137333'; x.beginPath(); x.arc(X(cStar), Y(comboC), 5, 0, 6.29); x.fill();
        x.fillStyle = '#137333'; x.textAlign = 'center'; x.fillText(`平价点 c*=$${cStar.toFixed(2)}`, X(cStar), P.t + 11);
      }

      // Current c vertical arbitrage bar
      const cx = X(c), yA = Y(comboA), yC = Y(comboC);
      if (Math.abs(diff) >= 0.03) {
        x.strokeStyle = '#137333'; x.lineWidth = 4.5;
        x.beginPath(); x.moveTo(cx, yA); x.lineTo(cx, yC); x.stroke();
      }
      x.fillStyle = '#7627bb'; x.beginPath(); x.arc(cx, yC, 5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, yA, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, yA, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      const pillTxt = Math.abs(diff) < 0.03 ? `c=$${c.toFixed(2)} 无套利` : `c=$${c.toFixed(2)} · 锁利 +$${arbFV.toFixed(2)}`;
      drawPill(x, cx, Math.min(yA, yC), pillTxt, w, P.l, P.r, Math.abs(diff) < 0.03 ? '#1a73e8' : '#137333');
    }

    // ===== TAB 2: BOUNDS CORRIDOR & EARLY EXERCISE =====
    function drawBounds() {
      const S0 = +$('c11-bs').value, K = +$('c11-bk').value, T = +$('c11-bt').value, r = +$('c11-br').value / 100;
      const sig = 0.30, isCall = side2 === 'call';
      ['c11-bs', 'c11-bk', 'c11-bt', 'c11-br'].forEach(id => paintRange($(id)));

      const pvK = K * Math.exp(-r * T);
      const eur = bsm(S0, K, T, r, sig, isCall);
      const am = isCall ? eur : americanPutCRR(S0, K, T, r, sig, 40);
      const intr = isCall ? Math.max(S0 - K, 0) : Math.max(K - S0, 0);
      const lower = isCall ? Math.max(S0 - pvK, 0) : Math.max(pvK - S0, 0);
      const upper = isCall ? S0 : K;

      $('c11-bsv').textContent = '$' + S0;
      $('c11-bkv').textContent = '$' + K;
      $('c11-btv').textContent = T.toFixed(2) + ' 年';
      $('c11-brv').textContent = (r * 100).toFixed(1) + '%';

      $('c11-k2bnd').textContent = `$${lower.toFixed(2)} ~ $${upper.toFixed(1)}`;
      $('c11-k2px').textContent = isCall ? `$${am.toFixed(2)} = $${eur.toFixed(2)}` : `美$${am.toFixed(2)} / 欧$${eur.toFixed(2)}`;
      $('c11-k2ex').textContent = '$' + intr.toFixed(2);

      const st = $('c11-story2');
      if (isCall) {
        $('c11-t2hd').textContent = '无股息看涨期权价格走廊：为什么“活着比死了值钱”？';
        $('c11-leg2').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>美式/欧式看涨价 C = c</span><span><i class="dot" style="background:#137333"></i>理论下界 S₀ − Ke⁻ʳᵀ</span><span><i class="dot" style="background:#f29900"></i>立刻行权价 S₀ − K（永远更低！）</span>`;
        const intSave = K - pvK;
        st.className = 'insight g';
        st.innerHTML = `<b>💎 绝不提前行权铁证：</b>当前看涨价 <b>$${eur.toFixed(2)}</b> 不仅高于下界 <b>$${lower.toFixed(2)}</b>，更远远高于立刻行权所得 <b>$${intr.toFixed(2)}</b>！多出的 <b>$${(eur - intr).toFixed(2)}</b> 包含：① 晚掏执行价省下的无风险利息 <b>$${intSave.toFixed(2)}</b>；② 万一暴跌的免费防跌保险！想落袋为安应该<b>直接卖掉期权</b>，绝不提前行权。`;
      } else {
        $('c11-t2hd').textContent = '无股息看跌期权走廊：深度实值时欧式跌破内在价值，美式提前行权！';
        $('c11-leg2').innerHTML = `<span><i class="dot" style="background:#137333"></i>美式看跌 P（紧贴内在价值）</span><span><i class="dot" style="background:#1a73e8"></i>欧式看跌 p（深实值竟低于 K−S₀！）</span><span><i class="dot" style="background:#f29900"></i>立刻行权 K − S₀</span>`;
        const earlyOpt = (am - intr) < 0.08 && intr > 0;
        st.className = earlyOpt ? 'insight a' : 'insight';
        if (earlyOpt) {
          st.innerHTML = `<b>⚡ 触发美式看跌最优提前行权区！</b>股价深跌至 <b>$${S0}</b>，欧式看跌因为干等到期拿不到利息，价格（<b>$${eur.toFixed(2)}</b>）竟然<b>低于</b>内在价值 <b>$${intr.toFixed(2)}</b>！而美式看跌可以<b>立刻行权拿回 $${K} 现金存银行吃息</b>，价值死守在 <b>$${am.toFixed(2)}</b>（比欧式贵出 +$${(am - eur).toFixed(2)}）！`;
        } else {
          st.innerHTML = `<b>⚖️ 美式看跌 vs 欧式看跌：</b>当前美式价 <b>$${am.toFixed(2)}</b> &gt; 欧式价 <b>$${eur.toFixed(2)}</b>（提前行权溢价 +$${(am - eur).toFixed(2)}）。把股价 <b>S₀</b> 往左拖向 $15–$25，看蓝色欧式曲线如何跌穿橙色内在价值线！`;
        }
      }

      const { ctx: x, w, h: H } = prepCanvas('c11-cv2');
      const P = { l: 50, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = 10, sMax = 90;
      const yMax = isCall ? 95 : Math.max(75, K * 1.15);
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax * (1 - i / 4);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [10, 30, 50, 70, 90].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v, X(v), H - P.b + 16);
      });

      // Shaded valid arbitrage-free corridor
      x.fillStyle = 'rgba(26,115,232,.07)';
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const up = isCall ? sv : K;
        i ? x.lineTo(X(sv), Y(up)) : x.moveTo(X(sv), Y(up));
      }
      for (let i = 80; i >= 0; i--) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const lo = isCall ? Math.max(sv - pvK, 0) : Math.max(pvK - sv, 0);
        x.lineTo(X(sv), Y(lo));
      }
      x.closePath(); x.fill();

      // Upper bound
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.6; x.setLineDash([4, 4]);
      x.beginPath();
      if (isCall) { x.moveTo(X(sMin), Y(sMin)); x.lineTo(X(sMax), Y(sMax)); }
      else { x.moveTo(X(sMin), Y(K)); x.lineTo(X(sMax), Y(K)); }
      x.stroke();

      // Lower bound (European)
      x.strokeStyle = '#137333'; x.lineWidth = 1.8; x.setLineDash([5, 3]);
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const lo = isCall ? Math.max(sv - pvK, 0) : Math.max(pvK - sv, 0);
        i ? x.lineTo(X(sv), Y(lo)) : x.moveTo(X(sv), Y(lo));
      }
      x.stroke();

      // Intrinsic value line (early exercise payoff)
      x.strokeStyle = '#f29900'; x.lineWidth = 2; x.setLineDash([3, 3]);
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const iv = isCall ? Math.max(sv - K, 0) : Math.max(K - sv, 0);
        i ? x.lineTo(X(sv), Y(iv)) : x.moveTo(X(sv), Y(iv));
      }
      x.stroke(); x.setLineDash([]);

      // European option curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8;
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const vv = bsm(sv, K, T, r, sig, isCall);
        i ? x.lineTo(X(sv), Y(vv)) : x.moveTo(X(sv), Y(vv));
      }
      x.stroke();

      // American Put curve (only distinct from European for Put)
      if (!isCall) {
        x.strokeStyle = '#137333'; x.lineWidth = 2.8;
        x.beginPath();
        for (let i = 0; i <= 40; i++) {
          const sv = sMin + (sMax - sMin) * i / 40;
          const vv = americanPutCRR(sv, K, T, r, sig, 24);
          i ? x.lineTo(X(sv), Y(vv)) : x.moveTo(X(sv), Y(vv));
        }
        x.stroke();
      }

      // Highlight vertical bar at S0
      const cx = X(S0), yMain = Y(am), yEx = Y(intr);
      x.strokeStyle = 'rgba(242,153,0,.7)'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(cx, yEx); x.lineTo(cx, yMain); x.stroke();
      x.fillStyle = '#f29900'; x.beginPath(); x.arc(cx, yEx, 4.5, 0, 6.29); x.fill();
      const col = isCall ? '#1a73e8' : '#137333';
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, yMain, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, yMain, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, yMain, `S₀=$${S0} · ${isCall ? 'C=c=$' + am.toFixed(2) : '美P=$' + am.toFixed(2) + ' / 欧p=$' + eur.toFixed(2)}`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    $('c11-p1eq').onclick = () => {
      const pvK = (+$('c11-k').value) * Math.exp(-0.10 * 0.25);
      const cStar = Math.max(0.5, Math.min(6.0, (+$('c11-p').value) + (+$('c11-s0').value) - pvK));
      $('c11-c').value = cStar.toFixed(2); drawParity();
    };
    $('c11-p1hi').onclick = () => {
      $('c11-s0').value = 31; $('c11-k').value = 30; $('c11-p').value = 1.26; $('c11-c').value = 3.80; drawParity();
    };
    $('c11-p1lo').onclick = () => {
      $('c11-s0').value = 31; $('c11-k').value = 30; $('c11-p').value = 1.26; $('c11-c').value = 2.20; drawParity();
    };
    $('c11-p1t113').onclick = () => {
      $('c11-s0').value = 31; $('c11-k').value = 30; $('c11-p').value = 1.00; $('c11-c').value = 3.00; drawParity();
    };
    ['c11-c', 'c11-p', 'c11-s0', 'c11-k'].forEach(id => $(id).oninput = drawParity);

    // Bind Tab 2
    document.querySelectorAll('[data-c11t2]').forEach(b => b.onclick = () => {
      side2 = b.dataset.c11t2;
      document.querySelectorAll('[data-c11t2]').forEach(x => x.classList.toggle('on', x === b));
      drawBounds();
    });
    $('c11-b-ex1').onclick = () => {
      side2 = 'call';
      document.querySelectorAll('[data-c11t2]').forEach(x => x.classList.toggle('on', x.dataset.c11t2 === 'call'));
      $('c11-bs').value = 51; $('c11-bk').value = 50; $('c11-bt').value = 0.50; $('c11-br').value = 12; drawBounds();
    };
    $('c11-b-ex2').onclick = () => {
      side2 = 'put';
      document.querySelectorAll('[data-c11t2]').forEach(x => x.classList.toggle('on', x.dataset.c11t2 === 'put'));
      $('c11-bs').value = 38; $('c11-bk').value = 40; $('c11-bt').value = 0.25; $('c11-br').value = 10; drawBounds();
    };
    $('c11-b-deep').onclick = () => {
      side2 = 'put';
      document.querySelectorAll('[data-c11t2]').forEach(x => x.classList.toggle('on', x.dataset.c11t2 === 'put'));
      $('c11-bs').value = 22; $('c11-bk').value = 50; $('c11-bt').value = 1.00; $('c11-br').value = 12; drawBounds();
    };
    ['c11-bs', 'c11-bk', 'c11-bt', 'c11-br'].forEach(id => $(id).oninput = drawBounds);

    bindChartScrub('c11-cv1', () => ({ padL: 54, padR: 16, min: 0.5, max: 6.0, step: 0.05 }), v => { $('c11-c').value = v; drawParity(); });
    bindChartScrub('c11-cv2', () => ({ padL: 50, padR: 16, min: 10, max: 90, step: 1 }), v => { $('c11-bs').value = v; drawBounds(); });

    this.onResize = () => { drawParity(); drawBounds(); };
    this.onResize();
  }
};
