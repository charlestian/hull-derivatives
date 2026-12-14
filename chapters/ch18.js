// 第18章：期货期权定价（Black 1976 期货期权定价实验室 + 期货期权 vs 现货期权对照仪）
window.LAB_CHAPTERS.ch18 = {
  badge: "2个实验",
  shortTitle: "第18章 · 期货期权定价",
  html: `
  <div class="ch-banner">
    <h2>第18章 · 期货期权与 Black(1976) 模型</h2>
    <p>把期货看成“连续收益率 q = r 的资产”：亲眼看到深度实值欧式期货期权为何低于立即行权价，再对比正/反向市场中期货与现货期权价差</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c18-p1">① Black(1976) 定价实验室（18.7）</button>
    <button class="tab" data-t="c18-p2">② 期货期权 vs 现货期权对照仪（18.10）</button>
  </div>

  <!-- TAB 1: BLACK (1976) FUTURES OPTION LAB -->
  <section id="c18-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>Black(1976) 欧式价 vs 立即行权收益（深度实值可破折线！）</h3>
          <span class="scrub-chip">👆 左右滑动期货价格 F₀</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">Black(1976) 欧式价</div><div class="nm b" id="c18-kbp">$1.12</div></div>
          <div class="metric"><div class="lb">内在价值 |F₀−K|₊</div><div class="nm" id="c18-kint">$0.00</div></div>
          <div class="metric"><div class="lb">时间价值（可为负!）</div><div class="nm g" id="c18-ktv">+$1.12</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c18-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>Black(1976) 欧式期货期权价格</span>
          <span><i class="dot" style="background:#9aa0a6"></i>立即行权内在价值 max(±(F₀−K), 0)</span>
          <span><i class="dot" style="background:#137333"></i>美式期货期权价格（总 ≥ 内在价值）</span>
        </div>
        <div class="insight" id="c18-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛢️ Black(1976) 参数面板（默认书例 18-6 原油）</h3></div>
        <div class="seg">
          <button class="sb" data-c18type="call">📈 期货看涨期权 (Call)</button>
          <button class="sb on" data-c18type="put">📉 期货看跌期权 (Put)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c18-pre1">📘 书例 18-6 原油看跌 ($1.12)</button>
          <button class="chip" id="c18-pre2">⚡ 深度实值看涨 (演示负时间价值!)</button>
          <button class="chip" id="c18-pre3">🔥 高波动商品 (σ=45%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 当前期货价格 F₀</span><span class="val-pill" id="c18-fv">$20.0</span></div><input type="range" id="c18-f" min="10" max="40" step="0.5" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📌 执行价格 K</span><span class="val-pill" id="c18-kv">$20.0</span></div><input type="range" id="c18-k" min="12" max="36" step="0.5" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 期货波动率 σ</span><span class="val-pill" id="c18-sigv">25%</span></div><input type="range" id="c18-sig" min="5" max="70" step="1" value="25"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏱️ 期权剩余期限 T（年）</span><span class="val-pill" id="c18-tv">0.33 年</span></div><input type="range" id="c18-t" min="0.05" max="2.50" step="0.01" value="0.33"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c18-rv">9.0%</span></div><input type="range" id="c18-r" min="0" max="15" step="0.5" value="9.0"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: FUTURES OPTION VS SPOT OPTION -->
  <section id="c18-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>美式期货期权 vs 美式现货期权（正/反向市场交叉！）</h3>
          <span class="scrub-chip">👆 左右滑动便利收益/股息率 q</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">期货价 F₀ (现货$50)</div><div class="nm b" id="c18-cf0">$52.04</div></div>
          <div class="metric"><div class="lb">美式期货期权价</div><div class="nm g" id="c18-cfopt">$6.05</div></div>
          <div class="metric"><div class="lb">美式现货期权价</div><div class="nm a" id="c18-csopt">$5.92</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c18-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>美式期货期权价格（随 q 变化）</span>
          <span><i class="dot" style="background:#e37400"></i>美式现货期权价格（随 q 变化）</span>
        </div>
        <div class="insight" id="c18-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 市场结构切换：F₀ &gt; S₀ vs F₀ &lt; S₀（S₀=K=$50, T=1年）</h3></div>
        <div class="seg">
          <button class="sb on" data-c18ctype="call">📈 对比美式看涨 (Call)</button>
          <button class="sb" data-c18ctype="put">📉 对比美式看跌 (Put)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c18-cpre1">📈 正向市场 Contango (r=8%, q=1%)</button>
          <button class="chip" id="c18-cpre2">⚖️ 期现平水 (r=6%, q=6%)</button>
          <button class="chip" id="c18-cpre3">📉 反向市场 Backwardation (r=4%, q=12%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c18-crv">8.0%</span></div><input type="range" id="c18-cr" min="0" max="15" step="0.5" value="8.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌾 便利收益率 / 连续股息率 q</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c18-cqv">1.0%</span></div><input type="range" id="c18-cq" min="0" max="15" step="0.5" value="1.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 年化波动率 σ</span><span class="val-pill" id="c18-csigv">25%</span></div><input type="range" id="c18-csig" min="10" max="50" step="1" value="25"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>记忆口诀：</b>如果期货价高于现货价（正向市场 F₀ &gt; S₀），提前行权拿期货看涨更赚、拿期货看跌更亏，因此<b>美式期货看涨 &gt; 现货看涨，美式期货看跌 &lt; 现货看跌</b>！反向市场则完全颠倒。</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let optType = 'put', cmpType = 'call';

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }
    function black76(F, K, r, sig, T, type) {
      if (T <= 1e-6) return { price: Math.exp(-r * T) * (type === 'call' ? Math.max(0, F - K) : Math.max(0, K - F)), d1: 0, d2: 0 };
      const sqrtT = Math.sqrt(T);
      const d1 = (Math.log(F / K) + 0.5 * sig * sig * T) / (sig * sqrtT);
      const d2 = d1 - sig * sqrtT;
      const df = Math.exp(-r * T);
      const price = type === 'call'
        ? df * (F * normCDF(d1) - K * normCDF(d2))
        : df * (K * normCDF(-d2) - F * normCDF(-d1));
      return { price, d1, d2 };
    }
    // Generic CRR Binomial Tree for American option with yield q (set q = r for futures option)
    function americanTree(S0, K, r, q, sig, T, type, steps = 50) {
      const dt = T / steps;
      const u = Math.exp(sig * Math.sqrt(dt));
      const d = 1 / u;
      const a = Math.exp((r - q) * dt);
      const p = Math.min(1, Math.max(0, (a - d) / (u - d)));
      const disc = Math.exp(-r * dt);
      const vals = new Float64Array(steps + 1);
      for (let j = 0; j <= steps; j++) {
        const S = S0 * Math.pow(u, j) * Math.pow(d, steps - j);
        vals[j] = type === 'call' ? Math.max(0, S - K) : Math.max(0, K - S);
      }
      for (let i = steps - 1; i >= 0; i--) {
        for (let j = 0; j <= i; j++) {
          const S = S0 * Math.pow(u, j) * Math.pow(d, i - j);
          const cont = disc * (p * vals[j + 1] + (1 - p) * vals[j]);
          const ex = type === 'call' ? Math.max(0, S - K) : Math.max(0, K - S);
          vals[j] = Math.max(cont, ex);
        }
      }
      return vals[0];
    }

    // ===== TAB 1: BLACK (1976) LAB =====
    function drawBlack() {
      const F = +$('c18-f').value, K = +$('c18-k').value;
      const sig = +$('c18-sig').value / 100, T = +$('c18-t').value, r = +$('c18-r').value / 100;
      ['c18-f', 'c18-k', 'c18-sig', 'c18-t', 'c18-r'].forEach(id => paintRange($(id)));

      const res = black76(F, K, r, sig, T, optType);
      const amVal = americanTree(F, K, r, r, sig, T, optType, 45);
      const intrinsic = optType === 'call' ? Math.max(0, F - K) : Math.max(0, K - F);
      const tv = res.price - intrinsic;

      $('c18-fv').textContent = '$' + F.toFixed(1);
      $('c18-kv').textContent = '$' + K.toFixed(1);
      $('c18-sigv').textContent = (sig * 100).toFixed(0) + '%';
      $('c18-tv').textContent = T.toFixed(2) + ' 年';
      $('c18-rv').textContent = (r * 100).toFixed(1) + '%';

      $('c18-kbp').textContent = '$' + res.price.toFixed(2);
      $('c18-kint').textContent = '$' + intrinsic.toFixed(2);
      $('c18-ktv').textContent = (tv >= 0 ? '+$' : '-$') + Math.abs(tv).toFixed(2);
      $('c18-ktv').className = 'nm ' + (tv < -0.01 ? 'r' : 'g');

      const st = $('c18-story1');
      if (tv < -0.01) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 发现“负时间价值”奇观！</b>深度实值时，欧式期货期权价 <b>$${res.price.toFixed(2)}</b> 竟然<b>低于</b>立刻行权能拿到的现金 <b>$${intrinsic.toFixed(2)}</b>（因为要按 e<sup>−rT</sup> 折现，白白损失等待期利息）！所以同条款<b>美式期货期权</b>值 <b>$${amVal.toFixed(2)}</b>——这正是深度实值美式期货看涨/看跌期权都值得提前行权的铁证！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>Black(1976) 精准定价：</b>d₁ = <b>${res.d1.toFixed(3)}</b>，d₂ = <b>${res.d2.toFixed(3)}</b>（注意内部完全不含 r！）。欧式期货${optType === 'call' ? '看涨' : '看跌'}价 <b>$${res.price.toFixed(2)}</b>，含时间价值 <b>+$${tv.toFixed(2)}</b>；同条款美式期货期权因可提前行权，价值略高为 <b>$${amVal.toFixed(2)}</b>。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c18-cv1'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 10, xMax = 40;
      const maxE = optType === 'call' ? Math.max(xMax - K, black76(xMax, K, r, sig, T, 'call').price) : Math.max(K - xMin, black76(xMin, K, r, sig, T, 'put').price);
      const yMin = 0, yMax = Math.max(6, maxE * 1.15);
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4);
      }
      [10, 17.5, 25, 32.5, 40].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v.toFixed(0), X(v), H - P.b + 16);
      });

      // Strike guide
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(`K=$${K}`, X(K), P.t + 10);

      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const fv = xMin + (xMax - xMin) * i / 60;
        const eu = black76(fv, K, r, sig, T, optType).price;
        const am = americanTree(fv, K, r, r, sig, T, optType, 32);
        const iv = optType === 'call' ? Math.max(0, fv - K) : Math.max(0, K - fv);
        pts.push({ fv, eu, am, iv });
      }

      // Intrinsic dashed line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.fv), Y(p.iv)) : x.moveTo(X(p.fv), Y(p.iv)));
      x.stroke(); x.setLineDash([]);

      // American futures option curve (green)
      x.strokeStyle = '#137333'; x.lineWidth = 2.2; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.fv), Y(p.am)) : x.moveTo(X(p.fv), Y(p.am)));
      x.stroke();

      // Black-76 European curve (blue)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.fv), Y(p.eu)) : x.moveTo(X(p.fv), Y(p.eu)));
      x.stroke();

      const cx = X(F), cy = Y(res.price), cyI = Y(intrinsic);
      x.strokeStyle = tv < 0 ? '#c5221f' : 'rgba(242,153,0,.75)'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(cx, cyI); x.lineTo(cx, cy); x.stroke();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cy, `F₀=$${F.toFixed(1)} → 欧式 $${res.price.toFixed(2)} (美式 $${amVal.toFixed(2)})`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: FUTURES OPTION VS SPOT OPTION =====
    function drawCompare() {
      const r = +$('c18-cr').value / 100, q = +$('c18-cq').value / 100, sig = +$('c18-csig').value / 100;
      const S0 = 50, K = 50, T = 1.0;
      ['c18-cr', 'c18-cq', 'c18-csig'].forEach(id => paintRange($(id)));

      const F0 = S0 * Math.exp((r - q) * T);
      const futOpt = americanTree(F0, K, r, r, sig, T, cmpType, 45);
      const spotOpt = americanTree(S0, K, r, q, sig, T, cmpType, 45);
      const diff = futOpt - spotOpt;

      $('c18-crv').textContent = (r * 100).toFixed(1) + '%';
      $('c18-cqv').textContent = (q * 100).toFixed(1) + '%';
      $('c18-csigv').textContent = (sig * 100).toFixed(0) + '%';

      $('c18-cf0').textContent = '$' + F0.toFixed(2);
      $('c18-cfopt').textContent = '$' + futOpt.toFixed(2);
      $('c18-csopt').textContent = '$' + spotOpt.toFixed(2);

      const st = $('c18-story2');
      if (Math.abs(r - q) < 0.002) {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 期现平水交汇点（r = q = ${(r * 100).toFixed(1)}%）：</b>此时期货价 F₀ = 现货价 S₀ = <b>$50.00</b>，美式期货期权与美式现货期权完全相等（均为 <b>$${futOpt.toFixed(2)}</b>）！`;
      } else if (F0 > S0) {
        st.className = 'insight g';
        st.innerHTML = `<b>📈 正向市场 Contango（r &gt; q，F₀ = $${F0.toFixed(2)} &gt; S₀ = $50）：</b>${cmpType === 'call'
          ? `美式期货看涨（<b>$${futOpt.toFixed(2)}</b>）<b>高于</b>美式现货看涨（<b>$${spotOpt.toFixed(2)}</b>），溢价 <b>+$${diff.toFixed(2)}</b>！因为任何时刻提前行权拿 F − K 都比拿 S − K 更划算。`
          : `美式期货看跌（<b>$${futOpt.toFixed(2)}</b>）<b>低于</b>美式现货看跌（<b>$${spotOpt.toFixed(2)}</b>），便宜 <b>$${Math.abs(diff).toFixed(2)}</b>！因为期货价偏高，提前行权卖期货的收益 K − F 不如卖现货 K − S。`}`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>📉 反向市场 Backwardation（r &lt; q，F₀ = $${F0.toFixed(2)} &lt; S₀ = $50）：</b>${cmpType === 'call'
          ? `美式期货看涨（<b>$${futOpt.toFixed(2)}</b>）<b>低于</b>美式现货看涨（<b>$${spotOpt.toFixed(2)}</b>），便宜 <b>$${Math.abs(diff).toFixed(2)}</b>！高便利收益/股息把期货价压在现货下方。`
          : `美式期货看跌（<b>$${futOpt.toFixed(2)}</b>）<b>高于</b>美式现货看跌（<b>$${spotOpt.toFixed(2)}</b>），溢价 <b>+$${diff.toFixed(2)}</b>！期货贴水让美式期货看跌提前行权更有肉。`}`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c18-cv2'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const qMin = 0, qMax = 0.15;
      const pts = [];
      let yMax = 8;
      for (let i = 0; i <= 30; i++) {
        const qv = qMin + (qMax - qMin) * i / 30;
        const fqv = S0 * Math.exp((r - qv) * T);
        const fp = americanTree(fqv, K, r, r, sig, T, cmpType, 34);
        const sp = americanTree(S0, K, r, qv, sig, T, cmpType, 34);
        if (fp > yMax) yMax = fp;
        if (sp > yMax) yMax = sp;
        pts.push({ qv, fp, sp });
      }
      const yMin = 0; yMax *= 1.15;
      const X = v => P.l + (v - qMin) / (qMax - qMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4);
      }
      [0, 3, 6, 9, 12, 15].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('q=' + v + '%', X(v / 100), H - P.b + 16);
      });

      // Vertical crossing line q = r (F0 = S0)
      if (r >= qMin && r <= qMax) {
        x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
        x.beginPath(); x.moveTo(X(r), P.t); x.lineTo(X(r), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(`F₀=S₀ (q=r=${(r * 100).toFixed(0)}%)`, X(r), P.t + 11);
      }

      // Spot option curve (amber)
      x.strokeStyle = '#e37400'; x.lineWidth = 2.8; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.qv), Y(p.sp)) : x.moveTo(X(p.qv), Y(p.sp)));
      x.stroke();

      // Futures option curve (green)
      x.strokeStyle = '#137333'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.qv), Y(p.fp)) : x.moveTo(X(p.qv), Y(p.fp)));
      x.stroke();

      // Current q marker
      const cx = X(q), yF = Y(futOpt), yS = Y(spotOpt);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#e37400'; x.beginPath(); x.arc(cx, yS, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      x.fillStyle = 'rgba(19,115,51,.2)'; x.beginPath(); x.arc(cx, yF, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yF, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, Math.min(yF, yS), `期货期权 $${futOpt.toFixed(2)} vs 现货 $${spotOpt.toFixed(2)}`, w, P.l, P.r, '#137333');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c18type]').forEach(b => b.onclick = () => {
      optType = b.dataset.c18type;
      document.querySelectorAll('[data-c18type]').forEach(el => el.classList.toggle('on', el === b));
      drawBlack();
    });
    $('c18-pre1').onclick = () => {
      optType = 'put';
      document.querySelectorAll('[data-c18type]').forEach(el => el.classList.toggle('on', el.dataset.c18type === 'put'));
      $('c18-f').value = 20; $('c18-k').value = 20; $('c18-sig').value = 25; $('c18-t').value = 0.33; $('c18-r').value = 9.0; drawBlack();
    };
    $('c18-pre2').onclick = () => {
      optType = 'call';
      document.querySelectorAll('[data-c18type]').forEach(el => el.classList.toggle('on', el.dataset.c18type === 'call'));
      $('c18-f').value = 34; $('c18-k').value = 20; $('c18-sig').value = 20; $('c18-t').value = 1.50; $('c18-r').value = 10.0; drawBlack();
    };
    $('c18-pre3').onclick = () => { $('c18-f').value = 22; $('c18-k').value = 20; $('c18-sig').value = 45; $('c18-t').value = 0.75; $('c18-r').value = 5.0; drawBlack(); };
    ['c18-f', 'c18-k', 'c18-sig', 'c18-t', 'c18-r'].forEach(id => $(id).oninput = drawBlack);

    // Bind Tab 2
    document.querySelectorAll('[data-c18ctype]').forEach(b => b.onclick = () => {
      cmpType = b.dataset.c18ctype;
      document.querySelectorAll('[data-c18ctype]').forEach(el => el.classList.toggle('on', el === b));
      drawCompare();
    });
    $('c18-cpre1').onclick = () => { $('c18-cr').value = 8.0; $('c18-cq').value = 1.0; $('c18-csig').value = 25; drawCompare(); };
    $('c18-cpre2').onclick = () => { $('c18-cr').value = 6.0; $('c18-cq').value = 6.0; $('c18-csig').value = 25; drawCompare(); };
    $('c18-cpre3').onclick = () => { $('c18-cr').value = 4.0; $('c18-cq').value = 12.0; $('c18-csig').value = 25; drawCompare(); };
    ['c18-cr', 'c18-cq', 'c18-csig'].forEach(id => $(id).oninput = drawCompare);

    // Direct touch scrubbing
    bindChartScrub('c18-cv1', () => ({ padL: 52, padR: 16, min: 10, max: 40, step: 0.5 }), v => { $('c18-f').value = v; drawBlack(); });
    bindChartScrub('c18-cv2', () => ({ padL: 52, padR: 16, min: 0, max: 15, step: 0.5 }), v => { $('c18-cq').value = v; drawCompare(); });

    this.onResize = () => { drawBlack(); drawCompare(); };
    this.onResize();
  }
};
