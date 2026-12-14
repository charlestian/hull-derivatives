// 第17章：股指与货币期权（股指组合保险模拟器 + 外汇期权 Garman-Kohlhagen 定价器）
window.LAB_CHAPTERS.ch17 = {
  badge: "2个实验",
  shortTitle: "第17章 · 股指与货币期权",
  html: `
  <div class="ch-banner">
    <h2>第17章 · 股指与货币期权</h2>
    <p>用“连续收益率 q”统一股指与外汇定价：亲手给高 β 股票组合装上跌幅安全垫，再感受本外币利差如何撬动外汇期权</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c17-p1">① 股指组合保险模拟器（17.1）</button>
    <button class="tab" data-t="c17-p2">② 外汇期权 GK 定价器（17.5）</button>
  </div>

  <!-- TAB 1: PORTFOLIO INSURANCE SIMULATOR -->
  <section id="c17-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>组合期末价值 vs 标普500点位（底部锁死 · 上方敞开）</h3>
          <span class="scrub-chip">👆 左右滑动期末大盘点位</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">所需看跌期权方案</div><div class="nm b" id="c17-kplan">10份 · K=960</div></div>
          <div class="metric"><div class="lb">裸奔原组合价值</div><div class="nm r" id="c17-kun">$37.0万</div></div>
          <div class="metric"><div class="lb">买保险后总价值</div><div class="nm g" id="c17-kpro">$45.0万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c17-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>不买保险（高 β 组合暴跌直穿地板）</span>
          <span><i class="dot" style="background:#137333"></i>加保护性看跌期权后（底部锁死 · 上方保留收益）</span>
          <span><i class="dot" style="background:#e37400"></i>扣除期权保费后的净值线</span>
        </div>
        <div class="insight g" id="c17-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛡️ 股指看跌期权组合保险（默认表 17-2）</h3></div>
        <div class="chips">
          <button class="chip play" id="c17-pre1">📘 书例表 17-2 (β=2.0, 保底90%)</button>
          <button class="chip" id="c17-pre2">⚖️ 指数基金 β=1.0 (跌至850)</button>
          <button class="chip" id="c17-pre3">🚀 大盘暴涨到 1200 点</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 3个月后标普500点位（期初 1000 点）</span><span class="val-pill" id="c17-stv">880 点 (-12%)</span></div><input type="range" id="c17-st" min="750" max="1250" step="5" value="880"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💼 股票组合初始市值 V₀</span><span class="val-pill" id="c17-v0v">$50 万</span></div><input type="range" id="c17-v0" min="20" max="200" step="10" value="50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 组合贝塔系数 β（对大盘弹性）</span><span class="val-pill" id="c17-betav">2.0</span></div><input type="range" id="c17-beta" min="0.5" max="2.5" step="0.1" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧱 组合保底线（最低保留期初市值%）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c17-flrv">90% ($45万)</span></div><input type="range" id="c17-flr" min="80" max="98" step="1" value="90"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>为什么 β=2 时执行价是 960 而不是 900？</b>高 β 组合跌得比大盘猛 2 倍——大盘刚跌到 960 点，你的组合就已经亏掉 10% 触及底线了！所以必须买 <b>β 倍份数</b>、且<b>更高执行价</b>的看跌期权。</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: GARMAN-KOHLHAGEN FX OPTION PRICER -->
  <section id="c17-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>外币利率 r_f 对看涨/看跌期权的反向撬动（GK模型）</h3>
          <span class="scrub-chip">👆 左右滑动外币利率 r_f</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">外汇看涨价 Call</div><div class="nm b" id="c17-gkc">4.30¢</div></div>
          <div class="metric"><div class="lb">外汇看跌价 Put</div><div class="nm a" id="c17-gkp">5.84¢</div></div>
          <div class="metric"><div class="lb">远期汇率 F₀</div><div class="nm g" id="c17-gkf">1.5841</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c17-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>外汇欧式看涨期权 Call（随 r_f 上升而下跌）</span>
          <span><i class="dot" style="background:#e37400"></i>外汇欧式看跌期权 Put（随 r_f 上升而上涨）</span>
        </div>
        <div class="insight" id="c17-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>💱 Garman-Kohlhagen 外汇期权参数（4个月 · K=1.60）</h3></div>
        <div class="chips">
          <button class="chip play" id="c17-fpre1">📘 书例 17-2 (r=8%, r_f=11%)</button>
          <button class="chip" id="c17-fpre2">🇺🇸 美元加息 (r=6%, r_f=1%)</button>
          <button class="chip" id="c17-fpre3">⚖️ 利率持平 (r=r_f=5%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>💵 即期汇率 S₀（美元 / 外币，执行价 K=1.60）</span><span class="val-pill" id="c17-fxsv">1.600</span></div><input type="range" id="c17-fxs" min="1.35" max="1.85" step="0.01" value="1.60"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 本币无风险利率 r（如美元利率）</span><span class="val-pill" id="c17-fxrv">8.0%</span></div><input type="range" id="c17-fxr" min="0" max="15" step="0.5" value="8.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌍 外币无风险利率 r_f（如英镑利率 = q）</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c17-fxrfv">11.0%</span></div><input type="range" id="c17-fxrf" min="0" max="15" step="0.5" value="11.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 汇率年化波动率 σ</span><span class="val-pill" id="c17-fxsigv">14.1%</span></div><input type="range" id="c17-fxsig" min="5" max="35" step="0.1" value="14.1"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>外汇期权的“分红直觉”：</b>持有外币能白赚外币利率 r_f。当 r_f 比本币利率 r 更高时，远期汇率贴水（F₀ &lt; S₀），所以同样执行价下<b>看跌期权明显比看涨期权更贵</b>！</div></div>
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
    function mertonBSM(S, K, r, q, sig, T) {
      const sqrtT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r - q + 0.5 * sig * sig) * T) / (sig * sqrtT);
      const d2 = d1 - sig * sqrtT;
      const eq = Math.exp(-q * T), er = Math.exp(-r * T);
      const call = S * eq * normCDF(d1) - K * er * normCDF(d2);
      const put = K * er * normCDF(-d2) - S * eq * normCDF(-d1);
      return { call, put, d1, d2 };
    }

    // ===== TAB 1: PORTFOLIO INSURANCE =====
    function drawIns() {
      const ST = +$('c17-st').value, V0Wan = +$('c17-v0').value, beta = +$('c17-beta').value, flrPct = +$('c17-flr').value / 100;
      ['c17-st', 'c17-v0', 'c17-beta', 'c17-flr'].forEach(id => paintRange($(id)));

      const S0 = 1000, V0 = V0Wan * 10000;
      const r = 0.12, q = 0.04, T = 0.25, sig = 0.25;
      const r3 = 0.03, q3 = 0.01; // matches Hull Table 17-1 & 17-2 exactly
      const floorVal = V0 * flrPct;
      const nContracts = beta * (V0 / (100 * S0));
      const K = S0 * (1 + (r3 - q3) + (flrPct - 1 - (r3 - q3)) / beta);
      const putPremUnit = mertonBSM(S0, Math.max(100, K), r, q, sig, T).put;
      const totalPrem = nContracts * 100 * putPremUnit;

      const calcAt = s => {
        const exRet = (s - S0) / S0 + q3 - r3;
        const portVal = Math.max(0, V0 * (1 + r3 - q3 + beta * exRet));
        const putPayoff = nContracts * 100 * Math.max(0, K - s);
        const gross = portVal + putPayoff;
        const net = gross - totalPrem;
        return { portVal, putPayoff, gross, net };
      };
      const cur = calcAt(ST);

      $('c17-stv').textContent = `${ST} 点 (${ST >= 1000 ? '+' : ''}${((ST - 1000) / 10).toFixed(1)}%)`;
      $('c17-v0v').textContent = `$${V0Wan} 万`;
      $('c17-betav').textContent = beta.toFixed(1);
      $('c17-flrv').textContent = `${(flrPct * 100).toFixed(0)}% ($${(floorVal / 10000).toFixed(1)}万)`;

      $('c17-kplan').textContent = `${nContracts.toFixed(1).replace(/\.0$/, '')}份 · K=${K.toFixed(0)}`;
      $('c17-kun').textContent = `$${(cur.portVal / 10000).toFixed(1)}万`;
      $('c17-kun').className = 'nm ' + (cur.portVal < floorVal ? 'r' : 'g');
      $('c17-kpro').textContent = `$${(cur.gross / 10000).toFixed(1)}万`;

      const st = $('c17-story1');
      if (ST < K) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 保险触发，成功兜底！</b>大盘跌至 <b>${ST} 点</b>，裸奔组合暴跌至 <b>$${(cur.portVal / 1e4).toFixed(1)} 万</b>；但你持有的 <b>${nContracts.toFixed(1).replace(/\.0$/, '')} 份 K=${K.toFixed(0)} 看跌期权</b>立刻赔付 <b>+$${(cur.putPayoff / 1e4).toFixed(1)} 万</b>，硬生生把总价值托回保底线 <b>$${(cur.gross / 1e4).toFixed(1)} 万</b>！（期初买期权花费约 $${(totalPrem / 1e4).toFixed(2)} 万，扣保费净值 $${(cur.net / 1e4).toFixed(1)} 万）`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>🚀 大盘走强，尽享上涨收益！</b>标普 500 来到 <b>${ST} 点</b>（高于执行价 ${K.toFixed(0)}），看跌期权平和作废，你的股票组合畅享上涨至 <b>$${(cur.portVal / 1e4).toFixed(1)} 万</b>，仅付出期初保费 $${(totalPrem / 1e4).toFixed(2)} 万（扣保费净值 $${(cur.net / 1e4).toFixed(1)} 万）。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c17-cv1'), P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 750, xMax = 1250;
      const yMax = Math.max(calcAt(xMax).gross, V0 * 1.45) * 1.08 / 1e4;
      const yMin = Math.min(calcAt(xMin).portVal / 1e4 * 0.9, floorVal / 1e4 * 0.55);
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0) + '万', P.l - 6, yy + 4);
      }
      [750, 875, 1000, 1125, 1250].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v, X(v), H - P.b + 16);
      });

      // Floor reference line
      x.strokeStyle = 'rgba(19,115,51,.35)'; x.setLineDash([4, 4]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(P.l, Y(floorVal / 1e4)); x.lineTo(w - P.r, Y(floorVal / 1e4)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.textAlign = 'left'; x.fillText(`保底线 $${(floorVal / 1e4).toFixed(1)}万 (K=${K.toFixed(0)})`, P.l + 6, Y(floorVal / 1e4) - 5);

      const pts = [];
      for (let s = xMin; s <= xMax; s += 5) pts.push({ s, ...calcAt(s) });

      // Shaded insurance cushion below K
      x.fillStyle = 'rgba(19,115,51,.12)';
      x.beginPath();
      pts.filter(p => p.s <= K).forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.gross / 1e4)) : x.moveTo(X(p.s), Y(p.gross / 1e4)));
      pts.filter(p => p.s <= K).reverse().forEach(p => x.lineTo(X(p.s), Y(p.portVal / 1e4)));
      x.closePath(); x.fill();

      // Unhedged dashed gray line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.portVal / 1e4)) : x.moveTo(X(p.s), Y(p.portVal / 1e4)));
      x.stroke(); x.setLineDash([]);

      // Net-of-premium orange dashed line
      x.strokeStyle = '#e37400'; x.lineWidth = 1.8; x.setLineDash([3, 3]); x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.net / 1e4)) : x.moveTo(X(p.s), Y(p.net / 1e4)));
      x.stroke(); x.setLineDash([]);

      // Protected green hockey stick
      x.strokeStyle = '#137333'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.s), Y(p.gross / 1e4)) : x.moveTo(X(p.s), Y(p.gross / 1e4)));
      x.stroke();

      // Current ST highlight
      const cx = X(ST), yU = Y(cur.portVal / 1e4), yP = Y(cur.gross / 1e4);
      if (ST < K) {
        x.strokeStyle = '#137333'; x.lineWidth = 3;
        x.beginPath(); x.moveTo(cx, yU); x.lineTo(cx, yP); x.stroke();
        x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, yU, 4.5, 0, 6.29); x.fill();
      }
      x.fillStyle = 'rgba(19,115,51,.2)'; x.beginPath(); x.arc(cx, yP, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yP, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, yP, `标普 ${ST} → 护盘后 $${(cur.gross / 1e4).toFixed(1)}万`, w, P.l, P.r, '#137333');
    }

    // ===== TAB 2: GARMAN-KOHLHAGEN FX PRICER =====
    function drawFX() {
      const S0 = +$('c17-fxs').value, r = +$('c17-fxr').value / 100, rf = +$('c17-fxrf').value / 100, sig = +$('c17-fxsig').value / 100;
      const K = 1.60, T = 1 / 3;
      ['c17-fxs', 'c17-fxr', 'c17-fxrf', 'c17-fxsig'].forEach(id => paintRange($(id)));

      const res = mertonBSM(S0, K, r, rf, sig, T);
      const F0 = S0 * Math.exp((r - rf) * T);

      $('c17-fxsv').textContent = S0.toFixed(3);
      $('c17-fxrv').textContent = (r * 100).toFixed(1) + '%';
      $('c17-fxrfv').textContent = (rf * 100).toFixed(1) + '%';
      $('c17-fxsigv').textContent = (sig * 100).toFixed(1) + '%';

      $('c17-gkc').textContent = (res.call * 100).toFixed(2) + '¢';
      $('c17-gkp').textContent = (res.put * 100).toFixed(2) + '¢';
      $('c17-gkf').textContent = F0.toFixed(4);

      const diffPct = (r - rf) * 100;
      const st = $('c17-story2');
      st.className = 'insight ' + (diffPct < -0.1 ? 'a' : (diffPct > 0.1 ? 'g' : ''));
      st.innerHTML = `<b>本外币利差 (r − r_f) = ${diffPct >= 0 ? '+' : ''}${diffPct.toFixed(1)}%：</b>4 个月远期汇率 F₀ = <b>${F0.toFixed(4)}</b>（${F0 < S0 ? '远期贴水' : (F0 > S0 ? '远期升水' : '平水')}）。<br>外币看涨价 <b>${(res.call * 100).toFixed(2)} 美分</b> vs 看跌价 <b>${(res.put * 100).toFixed(2)} 美分</b>。左右拖动外币利率 r_f 就能清晰看到“剪刀叉”：外币息越高，看涨越便宜、看跌越值钱！`;

      const { ctx: x, w, h: H } = prepCanvas('c17-cv2'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const rfMin = 0, rfMax = 0.15;
      const pts = [];
      let maxCents = 8;
      for (let i = 0; i <= 60; i++) {
        const v = rfMin + (rfMax - rfMin) * i / 60;
        const m = mertonBSM(S0, K, r, v, sig, T);
        const cc = m.call * 100, pp = m.put * 100;
        if (cc > maxCents) maxCents = cc;
        if (pp > maxCents) maxCents = pp;
        pts.push({ v, cc, pp });
      }
      const yMin = 0, yMax = maxCents * 1.15;
      const X = v => P.l + (v - rfMin) / (rfMax - rfMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(1) + '¢', P.l - 6, yy + 4);
      }
      [0, 3, 6, 9, 12, 15].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '%', X(v / 100), H - P.b + 16);
      });

      // Vertical reference line where rf == r
      if (r >= rfMin && r <= rfMax) {
        x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
        x.beginPath(); x.moveTo(X(r), P.t); x.lineTo(X(r), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(`r_f=r(${(r * 100).toFixed(0)}%)`, X(r), P.t + 11);
      }

      // Call curve (blue)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.v), Y(p.cc)) : x.moveTo(X(p.v), Y(p.cc)));
      x.stroke();

      // Put curve (amber)
      x.strokeStyle = '#e37400'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.v), Y(p.pp)) : x.moveTo(X(p.v), Y(p.pp)));
      x.stroke();

      // Current rf vertical & dots
      const cx = X(rf), yC = Y(res.call * 100), yP = Y(res.put * 100);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#e37400'; x.beginPath(); x.arc(cx, yP, 5.8, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, yC, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, yC, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, Math.min(yC, yP), `r_f=${(rf * 100).toFixed(1)}% · Call ${(res.call * 100).toFixed(2)}¢ / Put ${(res.put * 100).toFixed(2)}¢`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    $('c17-pre1').onclick = () => { $('c17-st').value = 880; $('c17-v0').value = 50; $('c17-beta').value = 2.0; $('c17-flr').value = 90; drawIns(); };
    $('c17-pre2').onclick = () => { $('c17-st').value = 850; $('c17-v0').value = 50; $('c17-beta').value = 1.0; $('c17-flr').value = 90; drawIns(); };
    $('c17-pre3').onclick = () => { $('c17-st').value = 1200; $('c17-v0').value = 50; $('c17-beta').value = 2.0; $('c17-flr').value = 90; drawIns(); };
    ['c17-st', 'c17-v0', 'c17-beta', 'c17-flr'].forEach(id => $(id).oninput = drawIns);

    // Bind Tab 2
    $('c17-fpre1').onclick = () => { $('c17-fxs').value = 1.60; $('c17-fxr').value = 8.0; $('c17-fxrf').value = 11.0; $('c17-fxsig').value = 14.1; drawFX(); };
    $('c17-fpre2').onclick = () => { $('c17-fxs').value = 1.60; $('c17-fxr').value = 6.0; $('c17-fxrf').value = 1.0; $('c17-fxsig').value = 14.1; drawFX(); };
    $('c17-fpre3').onclick = () => { $('c17-fxs').value = 1.60; $('c17-fxr').value = 5.0; $('c17-fxrf').value = 5.0; $('c17-fxsig').value = 14.1; drawFX(); };
    ['c17-fxs', 'c17-fxr', 'c17-fxrf', 'c17-fxsig'].forEach(id => $(id).oninput = drawFX);

    // Direct touch scrubbing
    bindChartScrub('c17-cv1', () => ({ padL: 56, padR: 16, min: 750, max: 1250, step: 5 }), v => { $('c17-st').value = v; drawIns(); });
    bindChartScrub('c17-cv2', () => ({ padL: 52, padR: 16, min: 0, max: 15, step: 0.5 }), v => { $('c17-fxrf').value = v; drawFX(); });

    this.onResize = () => { drawIns(); drawFX(); };
    this.onResize();
  }
};
