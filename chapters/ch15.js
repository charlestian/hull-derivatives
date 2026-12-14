// 第15章：布莱克-斯科尔斯-默顿（BSM）定价模型（BSM实时定价器 + 隐含波动率IV反推实验室）
window.LAB_CHAPTERS.ch15 = {
  badge: "2个实验",
  shortTitle: "第15章 · BSM 定价模型",
  html: `
  <div class="ch-banner">
    <h2>第15章 · BSM 定价模型</h2>
    <p>把复杂偏微分方程变成手边直觉：实时观察 BSM 现价曲线与时间价值，并用市场价毫秒级反推隐含波动率（IV）</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c15-p1">① BSM 实时定价器（15.8）</button>
    <button class="tab" data-t="c15-p2">② 隐含波动率 IV 反推实验室（15.11）</button>
  </div>

  <!-- TAB 1: BSM REAL-TIME PRICER -->
  <section id="c15-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>BSM 现价曲线 vs 到期折线（阴影 = 时间价值）</h3>
          <span class="scrub-chip">👆 左右滑动股价 S₀</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">BSM 期权理论价</div><div class="nm b" id="c15-kprice">$4.76</div></div>
          <div class="metric"><div class="lb" id="c15-kd1lb">N(d₁) · 看涨Delta</div><div class="nm g" id="c15-kd1">77.9%</div></div>
          <div class="metric"><div class="lb" id="c15-kd2lb">N(d₂) · 行权概率</div><div class="nm a" id="c15-kd2">73.5%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c15-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>BSM 当前理论价格曲线</span>
          <span><i class="dot" style="background:#9aa0a6"></i>到期内在价值折线 max(±(S−K), 0)</span>
          <span><i class="dot" style="background:rgba(26,115,232,.35)"></i>时间价值（曲率溢价）</span>
        </div>
        <div class="insight" id="c15-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ BSM 五大输入参数（默认书例 15-6）</h3></div>
        <div class="seg">
          <button class="sb on" data-c15type="call">📈 欧式看涨期权 (Call)</button>
          <button class="sb" data-c15type="put">📉 欧式看跌期权 (Put)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c15-pre1">📘 书例 15-6 (S=42,K=40)</button>
          <button class="chip" id="c15-pre2">⚖️ 平值 ATM (S=K=50)</button>
          <button class="chip" id="c15-pre3">🔥 高波动长周期 (σ=50%)</button>
          <button class="chip" id="c15-pre4">⏳ 临近到期 (T=0.05年)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 标的现价 S₀</span><span class="val-pill" id="c15-sv">$42.0</span></div><input type="range" id="c15-s" min="15" max="85" step="0.5" value="42"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📌 执行价格 K</span><span class="val-pill" id="c15-kv">$40.0</span></div><input type="range" id="c15-k" min="20" max="75" step="1" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 年化波动率 σ</span><span class="val-pill" id="c15-sigv">20%</span></div><input type="range" id="c15-sig" min="5" max="80" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏱️ 剩余期限 T（年）</span><span class="val-pill" id="c15-tv">0.50 年</span></div><input type="range" id="c15-t" min="0.05" max="3.0" step="0.05" value="0.50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c15-rv">10.0%</span></div><input type="range" id="c15-r" min="0" max="15" step="0.5" value="10"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: IMPLIED VOLATILITY LAB -->
  <section id="c15-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>价格-波动率单调映射：市场价反推隐含波动率 σ_imp</h3>
          <span class="scrub-chip">👆 左右滑动图表探索波动率</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">观察市场期权价</div><div class="nm" id="c15-imkt">$1.88</div></div>
          <div class="metric"><div class="lb">反推隐含波动率 IV</div><div class="nm b" id="c15-iiv">23.5%</div></div>
          <div class="metric"><div class="lb">无套利理论下限</div><div class="nm g" id="c15-ilow">$1.49</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c15-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>BSM 理论价随波动率 σ 递增曲线</span>
          <span><i class="dot" style="background:#c5221f"></i>当前观察到的市场成交价水平线</span>
        </div>
        <div class="insight" id="c15-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🔍 隐含波动率反推仪（二分+牛顿求解）</h3></div>
        <div class="seg">
          <button class="sb on" data-c15itype="call">📈 看涨期权反推 IV</button>
          <button class="sb" data-c15itype="put">📉 看跌期权反推 IV</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c15-ipre1">📘 书例 15.11 ($1.875 → 23.5%)</button>
          <button class="chip" id="c15-ipre2">😱 恐慌飙升 VIX 时刻 ($3.20)</button>
          <button class="chip" id="c15-ipre3">⚠️ 跌破下限套利警报</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>💵 观察到的市场期权价格</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c15-mv">$1.88</span></div><input type="range" id="c15-m" min="0.10" max="8.00" step="0.025" value="1.875"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 标的股价 S₀</span><span class="val-pill" id="c15-isv">$21.0</span></div><input type="range" id="c15-is" min="14" max="30" step="0.5" value="21"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📌 执行价格 K</span><span class="val-pill" id="c15-ikv">$20.0</span></div><input type="range" id="c15-ik" min="15" max="28" step="0.5" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏱️ 剩余期限 T（年）</span><span class="val-pill" id="c15-itv">0.25 年</span></div><input type="range" id="c15-it" min="0.10" max="2.00" step="0.05" value="0.25"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>为什么交易员报“隐含波动率”而不是美元价？</b>股价每秒都在跳，期权美元价跟着乱变；但反推出来的 <b>IV</b> 代表期权的“相对贵贱”，就像看 VIX 恐慌指数一样一目了然！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let optType = 'call', ivType = 'call';

    // Self-contained Normal PDF/CDF & BSM functions
    function normPDF(x) {
      return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI);
    }
    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }
    function bsm(S, K, r, sig, T, type) {
      if (T <= 1e-6 || sig <= 1e-6) {
        const val = type === 'call' ? Math.max(0, S - K * Math.exp(-r * T)) : Math.max(0, K * Math.exp(-r * T) - S);
        const itm = type === 'call' ? (S > K ? 1 : 0) : (S < K ? 1 : 0);
        return { price: val, d1: 0, d2: 0, nd1: itm, nd2: itm, vega: 0 };
      }
      const sqrtT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqrtT);
      const d2 = d1 - sig * sqrtT;
      const df = Math.exp(-r * T);
      const nd1 = normCDF(d1), nd2 = normCDF(d2);
      const price = type === 'call'
        ? S * nd1 - K * df * nd2
        : K * df * normCDF(-d2) - S * normCDF(-d1);
      const vega = S * normPDF(d1) * sqrtT;
      return { price, d1, d2, nd1, nd2, vega };
    }
    function solveIV(mkt, S, K, r, T, type) {
      const df = Math.exp(-r * T);
      const lowBound = type === 'call' ? Math.max(0, S - K * df) : Math.max(0, K * df - S);
      const upBound = type === 'call' ? S : K * df;
      if (mkt <= lowBound + 1e-5) return { ok: false, reason: 'below', lowBound };
      if (mkt >= upBound - 1e-5) return { ok: false, reason: 'above', lowBound };
      let lo = 0.0005, hi = 3.0;
      for (let i = 0; i < 60; i++) {
        const mid = 0.5 * (lo + hi);
        const p = bsm(S, K, r, mid, T, type).price;
        if (p < mkt) lo = mid; else hi = mid;
      }
      let sig = 0.5 * (lo + hi);
      for (let i = 0; i < 6; i++) {
        const res = bsm(S, K, r, sig, T, type);
        if (res.vega < 1e-8) break;
        const diff = res.price - mkt;
        if (Math.abs(diff) < 1e-7) break;
        sig = Math.max(0.0005, Math.min(3.0, sig - diff / res.vega));
      }
      return { ok: true, iv: sig, lowBound };
    }

    // ===== TAB 1: BSM REAL-TIME PRICER =====
    function drawBSM() {
      const S = +$('c15-s').value, K = +$('c15-k').value;
      const sig = +$('c15-sig').value / 100, T = +$('c15-t').value, r = +$('c15-r').value / 100;
      ['c15-s', 'c15-k', 'c15-sig', 'c15-t', 'c15-r'].forEach(id => paintRange($(id)));

      const res = bsm(S, K, r, sig, T, optType);
      const intrinsic = optType === 'call' ? Math.max(0, S - K) : Math.max(0, K - S);
      const timeVal = res.price - intrinsic;
      const probEx = optType === 'call' ? res.nd2 : (1 - res.nd2);
      const deltaDisp = optType === 'call' ? res.nd1 : (res.nd1 - 1);

      $('c15-sv').textContent = '$' + S.toFixed(1);
      $('c15-kv').textContent = '$' + K.toFixed(1);
      $('c15-sigv').textContent = (sig * 100).toFixed(0) + '%';
      $('c15-tv').textContent = T.toFixed(2) + ' 年';
      $('c15-rv').textContent = (r * 100).toFixed(1) + '%';

      $('c15-kprice').textContent = '$' + res.price.toFixed(2);
      $('c15-kd1lb').textContent = optType === 'call' ? 'N(d₁) · 看涨Delta' : 'N(d₁)−1 · 看跌Delta';
      $('c15-kd1').textContent = optType === 'call' ? `${(res.nd1 * 100).toFixed(1)}%` : `${deltaDisp.toFixed(3)}`;
      $('c15-kd2lb').textContent = optType === 'call' ? 'N(d₂) · 行权概率' : 'N(−d₂) · 行权概率';
      $('c15-kd2').textContent = `${(probEx * 100).toFixed(1)}%`;

      const st = $('c15-story1');
      st.className = 'insight ' + (Math.abs(S - K) / K < 0.08 ? 'a' : 'g');
      const moneyness = (optType === 'call' ? S - K : K - S);
      const statusTxt = Math.abs(S - K) < 1.5 ? '平值（ATM，时间价值最肥厚）' : (moneyness > 0 ? '实值（ITM）' : '虚值（OTM）');
      st.innerHTML = `<b>${optType === 'call' ? '看涨' : '看跌'}期权当前处于${statusTxt}：</b>理论价 <b>$${res.price.toFixed(2)}</b> = 内在价值 <b>$${intrinsic.toFixed(2)}</b> + 时间价值 <b>${timeVal >= 0 ? '+$' : '-$'}${Math.abs(timeVal).toFixed(2)}</b>。<br>拆解参数：d₁ = <b>${res.d1.toFixed(3)}</b>，d₂ = <b>${res.d2.toFixed(3)}</b>；风险中性世界里到期行权概率 <b>${(probEx * 100).toFixed(1)}%</b>，股票对冲比率 Delta = <b>${deltaDisp.toFixed(3)}</b>。`;

      const { ctx: x, w, h: H } = prepCanvas('c15-cv1'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 15, xMax = 85;
      const maxEdge = optType === 'call'
        ? Math.max(bsm(xMax, K, r, sig, T, 'call').price, xMax - K)
        : Math.max(bsm(xMin, K, r, sig, T, 'put').price, K - xMin);
      const yMin = 0, yMax = Math.max(12, maxEdge * 1.12);
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [15, 30, 45, 60, 75, 85].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v, X(v), H - P.b + 16);
      });

      // Strike vertical line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(`K=$${K}`, X(K), P.t + 10);

      // Shaded time value between BSM and intrinsic
      const pts = [];
      for (let i = 0; i <= 90; i++) {
        const sv = xMin + (xMax - xMin) * i / 90;
        const pv = bsm(sv, K, r, sig, T, optType).price;
        const iv = optType === 'call' ? Math.max(0, sv - K) : Math.max(0, K - sv);
        pts.push({ sv, pv, iv });
      }
      x.fillStyle = 'rgba(26,115,232,.13)';
      x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.sv), Y(p.pv)) : x.moveTo(X(p.sv), Y(p.pv)));
      for (let i = pts.length - 1; i >= 0; i--) x.lineTo(X(pts[i].sv), Y(pts[i].iv));
      x.closePath(); x.fill();

      // Intrinsic payoff dashed hockey stick
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.sv), Y(p.iv)) : x.moveTo(X(p.sv), Y(p.iv)));
      x.stroke(); x.setLineDash([]);

      // BSM curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3;
      x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.sv), Y(p.pv)) : x.moveTo(X(p.sv), Y(p.pv)));
      x.stroke();

      // Current S highlight
      const cx = X(S), cy = Y(res.price), cyI = Y(intrinsic);
      x.strokeStyle = 'rgba(242,153,0,.75)'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(cx, cyI); x.lineTo(cx, cy); x.stroke();
      x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, cyI, 4.2, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cy, `S=$${S.toFixed(1)} → $${res.price.toFixed(2)} (时间值$${timeVal.toFixed(2)})`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: IMPLIED VOLATILITY SOLVER =====
    function drawIV() {
      const mkt = +$('c15-m').value, S = +$('c15-is').value, K = +$('c15-ik').value, T = +$('c15-it').value;
      const r = 0.10;
      ['c15-m', 'c15-is', 'c15-ik', 'c15-it'].forEach(id => paintRange($(id)));

      $('c15-mv').textContent = '$' + mkt.toFixed(3);
      $('c15-isv').textContent = '$' + S.toFixed(1);
      $('c15-ikv').textContent = '$' + K.toFixed(1);
      $('c15-itv').textContent = T.toFixed(2) + ' 年';
      $('c15-imkt').textContent = '$' + mkt.toFixed(3);

      const solved = solveIV(mkt, S, K, r, T, ivType);
      $('c15-ilow').textContent = '$' + solved.lowBound.toFixed(2);

      const st = $('c15-story2');
      if (!solved.ok) {
        $('c15-iiv').textContent = solved.reason === 'below' ? '无解 (套利!)' : '> 300%';
        $('c15-iiv').className = 'nm r';
        st.className = 'insight r';
        st.innerHTML = solved.reason === 'below'
          ? `<b>🚨 跌破无套利理论下限（$${solved.lowBound.toFixed(2)}）！</b>即使波动率 σ = 0%，该期权也至少值 $${solved.lowBound.toFixed(2)}。市场上若真出现 $${mkt.toFixed(3)} 的报价，存在无风险白捡钱的套利机会！`
          : `<b>⚠️ 报价超过理论上限：</b>市场价高得离谱，无法对应合理隐含波动率。`;
      } else {
        const ivPct = solved.iv * 100;
        $('c15-iiv').textContent = ivPct.toFixed(1) + '%';
        $('c15-iiv').className = 'nm ' + (ivPct > 45 ? 'r' : ivPct < 18 ? 'g' : 'b');
        st.className = 'insight ' + (ivPct > 45 ? 'a' : 'g');
        st.innerHTML = `<b>🎯 反推成功：隐含波动率 σ_imp = ${ivPct.toFixed(2)}%！</b><br>当市场报出 <b>$${mkt.toFixed(3)}</b> 时，把红线水平往右撞上蓝色 BSM 曲线，交点正下方就是市场共识的未来年化波动率 <b>${ivPct.toFixed(1)}%</b>（固定 r = 10%）。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c15-cv2'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sigMin = 0.02, sigMax = 1.00;
      const maxCurveP = bsm(S, K, r, sigMax, T, ivType).price;
      const yMin = 0, yMax = Math.max(maxCurveP, mkt, 3) * 1.12;
      const X = v => P.l + (v - sigMin) / (sigMax - sigMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4);
      }
      [0.1, 0.25, 0.5, 0.75, 1.0].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v * 100).toFixed(0) + '%', X(v), H - P.b + 16);
      });

      // Lower bound reference
      if (solved.lowBound > 0.01) {
        x.strokeStyle = '#137333'; x.setLineDash([3, 3]); x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(P.l, Y(solved.lowBound)); x.lineTo(w - P.r, Y(solved.lowBound)); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#137333'; x.textAlign = 'left'; x.fillText(`无套利下限 $${solved.lowBound.toFixed(2)}`, P.l + 6, Y(solved.lowBound) - 5);
      }

      // BSM(sigma) curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      for (let i = 0; i <= 90; i++) {
        const sv = sigMin + (sigMax - sigMin) * i / 90;
        const pv = bsm(S, K, r, sv, T, ivType).price;
        i ? x.lineTo(X(sv), Y(pv)) : x.moveTo(X(sv), Y(pv));
      }
      x.stroke();

      // Market price horizontal dashed line
      const my = Y(mkt);
      x.strokeStyle = '#c5221f'; x.setLineDash([5, 4]); x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(P.l, my); x.lineTo(w - P.r, my); x.stroke(); x.setLineDash([]);

      if (solved.ok && solved.iv >= sigMin && solved.iv <= sigMax) {
        const cx = X(solved.iv), cy = Y(mkt);
        x.strokeStyle = 'rgba(26,115,232,.45)'; x.setLineDash([4, 3]); x.lineWidth = 1.5;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(197,34,31,.2)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
        x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
        drawPill(x, cx, cy, `市价 $${mkt.toFixed(3)} → IV = ${(solved.iv * 100).toFixed(1)}%`, w, P.l, P.r, '#c5221f');
      } else {
        drawPill(x, P.l + pw * 0.5, Math.max(P.t + 20, Math.min(H - P.b - 20, my)), solved.ok ? `IV = ${(solved.iv * 100).toFixed(1)}% (超出100%轴)` : '无合理隐含波动率', w, P.l, P.r, '#c5221f');
      }
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c15type]').forEach(b => b.onclick = () => {
      optType = b.dataset.c15type;
      document.querySelectorAll('[data-c15type]').forEach(el => el.classList.toggle('on', el === b));
      drawBSM();
    });
    $('c15-pre1').onclick = () => { $('c15-s').value = 42; $('c15-k').value = 40; $('c15-sig').value = 20; $('c15-t').value = 0.50; $('c15-r').value = 10; drawBSM(); };
    $('c15-pre2').onclick = () => { $('c15-s').value = 50; $('c15-k').value = 50; $('c15-sig').value = 25; $('c15-t').value = 1.00; $('c15-r').value = 5; drawBSM(); };
    $('c15-pre3').onclick = () => { $('c15-s').value = 45; $('c15-k').value = 45; $('c15-sig').value = 50; $('c15-t').value = 2.00; $('c15-r').value = 5; drawBSM(); };
    $('c15-pre4').onclick = () => { $('c15-s').value = 42; $('c15-k').value = 40; $('c15-sig').value = 20; $('c15-t').value = 0.05; $('c15-r').value = 10; drawBSM(); };
    ['c15-s', 'c15-k', 'c15-sig', 'c15-t', 'c15-r'].forEach(id => $(id).oninput = drawBSM);

    // Bind Tab 2
    document.querySelectorAll('[data-c15itype]').forEach(b => b.onclick = () => {
      ivType = b.dataset.c15itype;
      document.querySelectorAll('[data-c15itype]').forEach(el => el.classList.toggle('on', el === b));
      const S = +$('c15-is').value, K = +$('c15-ik').value, T = +$('c15-it').value;
      const p25 = bsm(S, K, 0.10, 0.25, T, ivType).price;
      $('c15-m').value = Math.min(8, Math.max(0.1, Math.round(p25 / 0.025) * 0.025)).toFixed(3);
      drawIV();
    });
    $('c15-ipre1').onclick = () => {
      ivType = 'call';
      document.querySelectorAll('[data-c15itype]').forEach(el => el.classList.toggle('on', el.dataset.c15itype === 'call'));
      $('c15-is').value = 21; $('c15-ik').value = 20; $('c15-it').value = 0.25; $('c15-m').value = 1.875; drawIV();
    };
    $('c15-ipre2').onclick = () => { $('c15-is').value = 21; $('c15-ik').value = 20; $('c15-it').value = 0.25; $('c15-m').value = 3.20; drawIV(); };
    $('c15-ipre3').onclick = () => {
      ivType = 'call';
      document.querySelectorAll('[data-c15itype]').forEach(el => el.classList.toggle('on', el.dataset.c15itype === 'call'));
      $('c15-is').value = 21; $('c15-ik').value = 20; $('c15-it').value = 0.25; $('c15-m').value = 1.10; drawIV();
    };
    ['c15-m', 'c15-is', 'c15-ik', 'c15-it'].forEach(id => $(id).oninput = drawIV);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c15-cv1', () => ({ padL: 52, padR: 16, min: 15, max: 85, step: 0.5 }), v => { $('c15-s').value = v; drawBSM(); });
    bindChartScrub('c15-cv2', () => ({ padL: 52, padR: 16, min: 0.02, max: 1.00, step: 0.01 }), sigVal => {
      const S = +$('c15-is').value, K = +$('c15-ik').value, T = +$('c15-it').value;
      const p = bsm(S, K, 0.10, sigVal, T, ivType).price;
      $('c15-m').value = Math.min(8, Math.max(0.1, Math.round(p / 0.025) * 0.025)).toFixed(3);
      drawIV();
    });

    this.onResize = () => { drawBSM(); drawIV(); };
    this.onResize();
  }
};
