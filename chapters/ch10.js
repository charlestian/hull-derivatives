// 第10章：期权市场机制（内在价值 vs 时间价值拆解 + 卖空裸露期权保证金曲线）
window.LAB_CHAPTERS.ch10 = {
  badge: "2个实验",
  shortTitle: "第10章 · 期权市场机制",
  html: `
  <div class="ch-banner">
    <h2>第10章 · 期权市场机制</h2>
    <p>拆解期权总价值中的“内在价值 + 时间价值”，并直击裸卖期权保证金如何在暴涨/暴跌中突然翻倍</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c10-p1">① 内在价值 vs 时间价值拆解器</button>
    <button class="tab" data-t="c10-p2">② 卖空期权保证金计算器</button>
  </div>

  <!-- TAB 1: INTRINSIC VS TIME VALUE -->
  <section id="c10-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>期权市场价 = 内在价值 + 时间价值（平值附近时间价值最大）</h3>
          <span class="scrub-chip">👆 左右滑动标的价格 S</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">期权总价值</div><div class="nm b" id="c10-k1tot">$0.00</div></div>
          <div class="metric"><div class="lb">内在价值</div><div class="nm g" id="c10-k1int">$0.00</div></div>
          <div class="metric"><div class="lb">时间价值 · 状态</div><div class="nm a" id="c10-k1tv">$0.00</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c10-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>期权当前总价值（光滑曲线）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>内在价值折线（到期日收益）</span>
          <span><i class="dot" style="background:#f29900"></i>时间价值溢价（橙色阴影）</span>
        </div>
        <div class="insight" id="c10-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 拆解参数调节</h3></div>
        <div class="seg">
          <button class="sb on" data-c10t1="call">看涨期权 (Call)</button>
          <button class="sb" data-c10t1="put">看跌期权 (Put)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c10-p1atm">🎯 刚好平值 (ATM)</button>
          <button class="chip" id="c10-p1itm">💰 深度实值 (ITM)</button>
          <button class="chip" id="c10-p1otm">🎟️ 虚值彩票 (OTM)</button>
          <button class="chip" id="c10-p1exp">⏳ 临近到期 (T→0)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 标的股票当前价格 S</span><span class="val-pill" id="c10-sv">$100</span></div><input type="range" id="c10-s" min="60" max="140" step="1" value="100"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K</span><span class="val-pill" id="c10-kv">$100</span></div><input type="range" id="c10-k" min="80" max="120" step="2" value="100"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 剩余期限 T（年）</span><span class="val-pill" id="c10-tv">0.50 年</span></div><input type="range" id="c10-t" min="0.01" max="2.00" step="0.01" value="0.50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 标的波动率 σ</span><span class="val-pill" id="c10-sigv">30%</span></div><input type="range" id="c10-sig" min="10" max="60" step="1" value="30"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>规律提示：</b>把剩余时间 <b>T</b> 从 1.0 年一路拖向 0.01 年，亲眼看蓝色曲线如何像冰块一样“融化”，最终死死贴回灰色折线！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: NAKED OPTION MARGIN CALCULATOR -->
  <section id="c10-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>CBOE 裸卖期权保证金压力曲线（书例 10-3 规则）</h3>
          <span class="scrub-chip">👆 滑动标的股价 S 看追保压力</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">总保证金要求</div><div class="nm r" id="c10-k2tot">$4,240</div></div>
          <div class="metric"><div class="lb">生效档位规则</div><div class="nm b" id="c10-k2rule">20%S − 虚值</div></div>
          <div class="metric"><div class="lb">扣权利金后净掏现金</div><div class="nm a" id="c10-k2net">$2,240</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c10-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>实际所需总保证金（两档取大）</span>
          <span><i class="dot" style="background:#1a73e8"></i>规则①：权利金 + 20%S − 虚值额</span>
          <span><i class="dot" style="background:#137333"></i>规则②保底：权利金 + 10%保底</span>
        </div>
        <div class="insight r" id="c10-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏦 卖空裸露期权参数（每份 = 100 股）</h3></div>
        <div class="seg">
          <button class="sb on" data-c10t2="call">裸卖看涨 (Naked Call)</button>
          <button class="sb" data-c10t2="put">裸卖看跌 (Naked Put)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c10-m-ex">📘 还原书例 10-3 (4份,S=38,K=40)</button>
          <button class="chip" id="c10-m-squeeze">🔥 模拟不利大行情追保</button>
          <button class="chip" id="c10-m-otm">🛡️ 深度虚值触发10%保底</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 标的股票价格 S</span><span class="val-pill" id="c10-msv">$38</span></div><input type="range" id="c10-ms" min="15" max="75" step="1" value="38"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K</span><span class="val-pill" id="c10-mkv">$40</span></div><input type="range" id="c10-mk" min="25" max="55" step="1" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📦 卖出合约份数（每份 100 股）</span><span class="val-pill" id="c10-mnv">4 份 (400股)</span></div><input type="range" id="c10-mn" min="1" max="10" step="1" value="4"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💵 基准权利金（开仓时每股）</span><span class="val-pill" id="c10-mpv">$5.00</span></div><input type="range" id="c10-mp" min="1" max="12" step="0.5" value="5"></div>
        <div class="trap-box" style="margin-top:8px;margin-bottom:0">
          <b>📐 CBOE 核心公式：</b><br>
          裸卖 Call：<code>权利金 + max(20%S − 虚值额, 10%S)</code><br>
          裸卖 Put：<code>权利金 + max(20%S − 虚值额, 10%K)</code><br>
          <span style="font-size:12px;color:#5f6368">注：随股价 S 变动，每日盯市按期权市价重算（且至少不低于内在价值）。</span>
        </div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let type1 = 'call', type2 = 'call';

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }

    function bsm(S, K, T, r, sig, isCall) {
      if (T <= 1e-4) return isCall ? Math.max(S - K, 0) : Math.max(K - S, 0);
      const sqrtT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqrtT);
      const d2 = d1 - sig * sqrtT;
      if (isCall) return S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
      return K * Math.exp(-r * T) * normCDF(-d2) - S * normCDF(-d1);
    }

    // ===== TAB 1: INTRINSIC VS TIME VALUE =====
    function drawTab1() {
      const S = +$('c10-s').value, K = +$('c10-k').value, T = +$('c10-t').value, sig = +$('c10-sig').value / 100;
      const r = 0.04;
      ['c10-s', 'c10-k', 'c10-t', 'c10-sig'].forEach(id => paintRange($(id)));

      const isCall = type1 === 'call';
      const val = bsm(S, K, T, r, sig, isCall);
      const intr = isCall ? Math.max(S - K, 0) : Math.max(K - S, 0);
      const tv = Math.max(0, val - intr);
      const state = Math.abs(S - K) <= 2 ? '平值 ATM' : ((isCall ? S > K : S < K) ? '实值 ITM' : '虚值 OTM');

      $('c10-sv').textContent = '$' + S;
      $('c10-kv').textContent = '$' + K;
      $('c10-tv').textContent = T.toFixed(2) + ' 年';
      $('c10-sigv').textContent = Math.round(sig * 100) + '%';

      $('c10-k1tot').textContent = '$' + val.toFixed(2);
      $('c10-k1int').textContent = '$' + intr.toFixed(2);
      $('c10-k1tv').textContent = `$${tv.toFixed(2)} (${state})`;

      const st = $('c10-story1');
      if (T <= 0.03) {
        st.className = 'insight a';
        st.innerHTML = `<b>⏳ 临近到期（T = ${T.toFixed(2)} 年）：</b>时间价值几乎完全融化（仅剩 <b>$${tv.toFixed(2)}</b>），期权总价值 <b>$${val.toFixed(2)}</b> 紧紧贴合内在价值折线！`;
      } else if (state === '平值 ATM') {
        st.className = 'insight g';
        st.innerHTML = `<b>🎯 平值附近（S = $${S} ≈ K = $${K}）：</b>内在价值几乎为 $0，但<b>时间价值达到巅峰 $${tv.toFixed(2)}</b>！因为此处涨跌反转的悬念最大，买方最愿意为“翻盘希望”付溢价。`;
      } else if (state === '虚值 OTM') {
        st.className = 'insight';
        st.innerHTML = `<b>🎟️ 虚值期权（${state}）：</b>现在立刻行权一分钱拿不到（内在价值 = <b>$0</b>），但市场上依然值 <b>$${val.toFixed(2)}</b>——这 <b>100% 全是时间价值</b>（买的是未来 ${T.toFixed(2)} 年内逆风翻盘的彩票权）！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>💰 实值期权（${state}）：</b>总价值 <b>$${val.toFixed(2)}</b> = 立刻行权能赚的 <b>$${intr.toFixed(2)}</b>（内在价值） + 继续持有的 <b>$${tv.toFixed(2)}</b>（时间价值）。越深入实值，时间价值占比越小。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c10-cv1');
      const P = { l: 50, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = 60, sMax = 140;
      const yMax = Math.max(52, bsm(isCall ? sMax : sMin, K, T, r, sig, isCall) * 1.12);
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax * (1 - i / 4);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [60, 80, 100, 120, 140].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v, X(v), H - P.b + 16);
      });

      // Strike vertical guide
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('K=$' + K, X(K), P.t + 10);

      // Shaded time value area between total value and intrinsic
      x.fillStyle = 'rgba(242,153,0,.16)';
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const vv = bsm(sv, K, T, r, sig, isCall);
        i ? x.lineTo(X(sv), Y(vv)) : x.moveTo(X(sv), Y(vv));
      }
      for (let i = 80; i >= 0; i--) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const iv = isCall ? Math.max(sv - K, 0) : Math.max(K - sv, 0);
        x.lineTo(X(sv), Y(iv));
      }
      x.closePath(); x.fill();

      // Intrinsic hockey stick
      x.strokeStyle = '#80868b'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const iv = isCall ? Math.max(sv - K, 0) : Math.max(K - sv, 0);
        i ? x.lineTo(X(sv), Y(iv)) : x.moveTo(X(sv), Y(iv));
      }
      x.stroke(); x.setLineDash([]);

      // Option total value curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8;
      x.beginPath();
      for (let i = 0; i <= 80; i++) {
        const sv = sMin + (sMax - sMin) * i / 80;
        const vv = bsm(sv, K, T, r, sig, isCall);
        i ? x.lineTo(X(sv), Y(vv)) : x.moveTo(X(sv), Y(vv));
      }
      x.stroke();

      // Current S breakdown bar
      const cx = X(S), y0 = Y(0), yInt = Y(intr), yVal = Y(val);
      if (intr > 0.05) {
        x.strokeStyle = '#137333'; x.lineWidth = 4;
        x.beginPath(); x.moveTo(cx, y0); x.lineTo(cx, yInt); x.stroke();
      }
      if (tv > 0.05) {
        x.strokeStyle = '#f29900'; x.lineWidth = 4;
        x.beginPath(); x.moveTo(cx, yInt); x.lineTo(cx, yVal); x.stroke();
      }

      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, yVal, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, yVal, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, yVal, `S=$${S} · 内在$${intr.toFixed(1)} + 时间$${tv.toFixed(1)}`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: NAKED OPTION MARGIN =====
    function calcMargin(S, K, N, premBase, isCall) {
      // Smooth mark-to-market option premium: calibrated so at S=38, K=40, premBase=5 -> prem=5.00 exact (Hull Ex 10-3)
      // At other S, reflects intrinsic + decaying time value proportional to premBase
      const intr = isCall ? Math.max(S - K, 0) : Math.max(K - S, 0);
      const refIntr = isCall ? Math.max(38 - K, 0) : Math.max(K - 38, 0);
      const baseTV = Math.max(0.5, premBase - refIntr);
      const dist = Math.abs(S - K) / Math.max(K, 1);
      const refDist = Math.abs(38 - K) / Math.max(K, 1);
      const tvScale = Math.exp(-3.2 * (dist * dist - refDist * refDist));
      const optPrice = intr + baseTV * Math.min(2.2, tvScale);

      const otm = isCall ? Math.max(K - S, 0) : Math.max(S - K, 0);
      const r1PerShare = optPrice + 0.20 * S - otm;
      const r2PerShare = optPrice + (isCall ? 0.10 * S : 0.10 * K);
      const shares = N * 100;
      const rule1 = r1PerShare * shares;
      const rule2 = r2PerShare * shares;
      const total = Math.max(rule1, rule2);
      const premCash = optPrice * shares;
      return { optPrice, otm, rule1, rule2, total, netCash: total - premCash, hitFloor: rule2 > rule1 };
    }

    function drawTab2() {
      const S = +$('c10-ms').value, K = +$('c10-mk').value, N = +$('c10-mn').value, prem = +$('c10-mp').value;
      ['c10-ms', 'c10-mk', 'c10-mn', 'c10-mp'].forEach(id => paintRange($(id)));
      const isCall = type2 === 'call';
      const cur = calcMargin(S, K, N, prem, isCall);

      $('c10-msv').textContent = '$' + S;
      $('c10-mkv').textContent = '$' + K;
      $('c10-mnv').textContent = `${N} 份 (${N * 100}股)`;
      $('c10-mpv').textContent = '$' + prem.toFixed(2);

      $('c10-k2tot').textContent = '$' + Math.round(cur.total).toLocaleString();
      $('c10-k2rule').textContent = cur.hitFloor ? (isCall ? '10%S 保底生效' : '10%K 保底生效') : '20%S − 虚值主导';
      $('c10-k2rule').className = 'nm ' + (cur.hitFloor ? 'g' : 'b');
      $('c10-k2net').textContent = '$' + Math.round(cur.netCash).toLocaleString();

      const st = $('c10-story2');
      if (cur.hitFloor) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 触发 10% 最低保底规则：</b>期权已处于深度虚值（虚值额 <b>$${cur.otm.toFixed(1)}</b>），规则①（$${Math.round(cur.rule1).toLocaleString()}）低于保底线，故按 <code>权利金 + ${isCall ? '10%S' : '10%K'}</code> 收取总保证金 <b>$${Math.round(cur.total).toLocaleString()}</b>。`;
      } else if ((isCall && S > K + 8) || (!isCall && S < K - 8)) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 危险！深度实值引发追保风暴：</b>当前期权市价已飙至 <b>$${cur.optPrice.toFixed(2)}</b>/股，总保证金暴增至 <b>$${Math.round(cur.total).toLocaleString()}</b>！裸卖期权“赚的是有限权利金，扛的是无限/巨额追保压力”。`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⚖️ 常规 20% 档生效（当前市价 $${cur.optPrice.toFixed(2)}/股）：</b>${N * 100} 股 × ($${cur.optPrice.toFixed(2)} + 20%×$${S} − 虚值 $${cur.otm.toFixed(1)}) = <b>$${Math.round(cur.total).toLocaleString()}</b>（规则②保底为 $${Math.round(cur.rule2).toLocaleString()}）。卖出所收权利金 $${Math.round(cur.optPrice * N * 100).toLocaleString()} 可直接抵扣保证金！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c10-cv2');
      const P = { l: 58, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = 15, sMax = 75;
      let yMax = 1000;
      for (let s = sMin; s <= sMax; s += 2) {
        yMax = Math.max(yMax, calcMargin(s, K, N, prem, isCall).total);
      }
      yMax *= 1.12;
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax * (1 - i / 4);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right';
        x.fillText('$' + (v >= 1000 ? (v / 1000).toFixed(1) + 'k' : v.toFixed(0)), P.l - 6, yy + 4);
      }
      [15, 30, 45, 60, 75].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v, X(v), H - P.b + 16);
      });

      // Strike guide
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('K=$' + K, X(K), P.t + 10);

      // Sub-rule 1 dashed blue
      x.strokeStyle = 'rgba(26,115,232,.55)'; x.lineWidth = 1.6; x.setLineDash([5, 4]);
      x.beginPath();
      for (let s = sMin; s <= sMax; s++) {
        const m = calcMargin(s, K, N, prem, isCall);
        s === sMin ? x.moveTo(X(s), Y(Math.max(0, m.rule1))) : x.lineTo(X(s), Y(Math.max(0, m.rule1)));
      }
      x.stroke();

      // Sub-rule 2 dashed green
      x.strokeStyle = 'rgba(19,115,51,.55)'; x.lineWidth = 1.6;
      x.beginPath();
      for (let s = sMin; s <= sMax; s++) {
        const m = calcMargin(s, K, N, prem, isCall);
        s === sMin ? x.moveTo(X(s), Y(m.rule2)) : x.lineTo(X(s), Y(m.rule2));
      }
      x.stroke(); x.setLineDash([]);

      // Shaded margin pressure fill
      const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
      grad.addColorStop(0, 'rgba(197,34,31,.18)'); grad.addColorStop(1, 'rgba(197,34,31,.02)');
      x.fillStyle = grad; x.beginPath();
      for (let s = sMin; s <= sMax; s++) {
        const m = calcMargin(s, K, N, prem, isCall);
        s === sMin ? x.moveTo(X(s), Y(m.total)) : x.lineTo(X(s), Y(m.total));
      }
      x.lineTo(X(sMax), H - P.b); x.lineTo(X(sMin), H - P.b); x.closePath(); x.fill();

      // Effective total margin bold red line
      x.strokeStyle = '#c5221f'; x.lineWidth = 3;
      x.beginPath();
      for (let s = sMin; s <= sMax; s++) {
        const m = calcMargin(s, K, N, prem, isCall);
        s === sMin ? x.moveTo(X(s), Y(m.total)) : x.lineTo(X(s), Y(m.total));
      }
      x.stroke();

      // Current marker
      const cx = X(S), cy = Y(cur.total);
      x.strokeStyle = 'rgba(197,34,31,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(197,34,31,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `S=$${S} → 保证金 $${Math.round(cur.total).toLocaleString()}`, w, P.l, P.r, '#c5221f');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c10t1]').forEach(b => b.onclick = () => {
      type1 = b.dataset.c10t1;
      document.querySelectorAll('[data-c10t1]').forEach(x => x.classList.toggle('on', x === b));
      drawTab1();
    });
    $('c10-p1atm').onclick = () => { $('c10-s').value = $('c10-k').value; $('c10-t').value = 0.50; drawTab1(); };
    $('c10-p1itm').onclick = () => { const k = +$('c10-k').value; $('c10-s').value = type1 === 'call' ? Math.min(140, k + 25) : Math.max(60, k - 25); $('c10-t').value = 0.50; drawTab1(); };
    $('c10-p1otm').onclick = () => { const k = +$('c10-k').value; $('c10-s').value = type1 === 'call' ? Math.max(60, k - 15) : Math.min(140, k + 15); $('c10-t').value = 0.50; drawTab1(); };
    $('c10-p1exp').onclick = () => { $('c10-t').value = 0.01; drawTab1(); };
    ['c10-s', 'c10-k', 'c10-t', 'c10-sig'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2
    document.querySelectorAll('[data-c10t2]').forEach(b => b.onclick = () => {
      type2 = b.dataset.c10t2;
      document.querySelectorAll('[data-c10t2]').forEach(x => x.classList.toggle('on', x === b));
      drawTab2();
    });
    $('c10-m-ex').onclick = () => { $('c10-ms').value = 38; $('c10-mk').value = 40; $('c10-mn').value = 4; $('c10-mp').value = 5; drawTab2(); };
    $('c10-m-squeeze').onclick = () => { $('c10-ms').value = type2 === 'call' ? 62 : 20; drawTab2(); };
    $('c10-m-otm').onclick = () => { $('c10-ms').value = type2 === 'call' ? 28 : 56; drawTab2(); };
    ['c10-ms', 'c10-mk', 'c10-mn', 'c10-mp'].forEach(id => $(id).oninput = drawTab2);

    bindChartScrub('c10-cv1', () => ({ padL: 50, padR: 16, min: 60, max: 140, step: 1 }), v => { $('c10-s').value = v; drawTab1(); });
    bindChartScrub('c10-cv2', () => ({ padL: 58, padR: 16, min: 15, max: 75, step: 1 }), v => { $('c10-ms').value = v; drawTab2(); });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
