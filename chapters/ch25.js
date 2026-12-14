// 第25章：信用衍生产品（CDS 现金流与定价实验室 + 高斯 Copula 违约相关性对 CDO 分层影响模拟器）
window.LAB_CHAPTERS.ch25 = {
  badge: "2个实验",
  shortTitle: "第25章 · CDS 与合成 CDO",
  html: `
  <div class="ch-banner">
    <h2>第25章 · 信用衍生产品（CDS 与合成 CDO）</h2>
    <p>精确复现 Hull 5 年期 CDS 估值与“安然到期 vs 违约暴赔”现金流；用高斯 Copula 亲眼见证相关性 ρ 飙升如何救活股权级却捅穿 AAA 优先级！</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c25-p1">① CDS 现金流与定价实验室（25.1–25.2）</button>
    <button class="tab" data-t="c25-p2">② 高斯 Copula 对 CDO 分层影响（25.8–25.10）</button>
  </div>

  <!-- TAB 1: CDS PRICING & CASHFLOW LAB -->
  <section id="c25-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>买方逐年现金流（名义本金 1 亿美元 · 公平利差自动定价）</h3>
          <span class="scrub-chip">👆 左右滑动切换违约年份 / 安然到期</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">公平年化 CDS 利差</div><div class="nm b" id="c25-mspr">123 bps</div></div>
          <div class="metric"><div class="lb">买方累计实交保费</div><div class="nm a" id="c25-mpay">-307 万</div></div>
          <div class="metric"><div class="lb">当前情景买方净盈亏</div><div class="nm g" id="c25-mnet">+5693 万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c25-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>每年支付保费（含违约年半年应计保费）</span>
          <span><i class="dot" style="background:#137333"></i>违约触发赔付 (1−R) × 1 亿美元</span>
          <span><i class="dot" style="background:#dadce0"></i>违约后自动终止的剩余年份</span>
        </div>
        <div class="insight" id="c25-st1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛡️ CDS 合约参数与违约情景切换（r = 5%）</h3></div>
        <div class="chips">
          <button class="chip play" id="c25-p-book">📘 还原书例表25-1 (123bps)</button>
          <button class="chip" id="c25-p-surv">✅ 安然到期无违约</button>
          <button class="chip" id="c25-p-def3">💥 第 3 年年中违约</button>
          <button class="chip" id="c25-p-hy">🚨 高风险垃圾债 (λ=6%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 参考实体年化违约强度 λ</span><span class="val-pill" id="c25-lv">2.0%/年</span></div><input type="range" id="c25-l" min="0.5" max="8.0" step="0.1" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛟 违约后回收率 R（赔付 = 1 − R）</span><span class="val-pill" id="c25-rv">40% (赔付 60%)</span></div><input type="range" id="c25-r" min="10" max="70" step="5" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 合约期限 T（年）</span><span class="val-pill" id="c25-tv">5 年</span></div><input type="range" id="c25-t" min="2" max="10" step="1" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎭 模拟情景：第 k 年违约（最右 = 安然到期）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c25-kv">第 3 年违约</span></div><input type="range" id="c25-k" min="1" max="6" step="1" value="3"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>定价铁律：</b>在 r = 5%、λ = 2%、R = 40%、T = 5 年的书例下，买方预期保费腿现值 4.1150s = 预期赔付腿现值 0.0506，精确解出公平利差 <b>s = 123 bps</b>（快捷估算 λ(1−R) = 120 bps）！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: GAUSSIAN COPULA CDO TRANCHE CORRELATION -->
  <section id="c25-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>合成 CDO 三大份额预期损失率 vs 违约相关性 ρ（高斯 Copula）</h3>
          <span class="scrub-chip">👆 左右滑动违约相关性 ρ</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">股权级 [0–5%] 损失率</div><div class="nm r" id="c25-meq">65.4%</div></div>
          <div class="metric"><div class="lb">夹层级 [5–20%] 损失率</div><div class="nm a" id="c25-mmez">9.8%</div></div>
          <div class="metric"><div class="lb">AAA 优先 [20–100%] 损失率</div><div class="nm b" id="c25-msen">0.08%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c25-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>股权级 Equity [0–5%]（ρ↑ 损失反而大降！）</span>
          <span><i class="dot" style="background:#e37400"></i>夹层级 Mezzanine [5–20%]</span>
          <span><i class="dot" style="background:#1a73e8"></i>AAA 优先级 Senior [20–100%]（为便于观察已按 5× 放大显示，真实值见上方指标！）</span>
        </div>
        <div class="insight r" id="c25-st2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🧩 单因子高斯 Copula 调参（2008 危机核心机制）</h3></div>
        <div class="chips">
          <button class="chip play" id="c25-c-low">🎲 独立违约 (ρ=0.05 · AAA 铁板)</button>
          <button class="chip" id="c25-c-mid">⚖️ 温和相关 (ρ=0.30)</button>
          <button class="chip" id="c25-c-hi">💥 危机共振 (ρ=0.78 · AAA 穿仓!)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔗 违约相关性 ρ（0.00 = 独立，0.90 = 同生共死）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c25-rhov">0.30</span></div><input type="range" id="c25-rho" min="0" max="0.90" step="0.02" value="0.30"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📉 单家公司 5 年累计违约概率 Q</span><span class="val-pill" id="c25-qv">8.0%</span></div><input type="range" id="c25-q" min="2" max="18" step="1" value="8"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛟 违约回收率 R（全池总预期损失 = (1−R)Q 恒定！）</span><span class="val-pill" id="c25-crv">40%</span></div><input type="range" id="c25-cr" min="20" max="60" step="5" value="40"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>反直觉神反转：</b>全池总预期损失 <b>(1−R)·Q</b> 对任何 ρ 都<b>一分不变</b>！相关性 ρ 升高只是把损失从“稳稳吃光股权级”变成了“要么 0 违约救活股权级，要么大崩盘直接打穿 AAA 优先级”！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // Self-contained Normal PDF, CDF, and Inverse CDF (Acklam's rational approximation)
    const nPdf = z => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
    function nCdf(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const ax = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * ax);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
      return 0.5 * (1 + sign * y);
    }
    function nInv(p) {
      if (p <= 1e-12) return -7;
      if (p >= 1 - 1e-12) return 7;
      const a = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.383577518672690e2, -3.066479806614716e1, 2.506628277459239];
      const b = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
      const c = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
      const d = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
      const pLo = 0.02425, pHi = 1 - pLo;
      let q, r;
      if (p < pLo) {
        q = Math.sqrt(-2 * Math.log(p));
        return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
      } else if (p <= pHi) {
        q = p - 0.5; r = q * q;
        return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
      } else {
        q = Math.sqrt(-2 * Math.log(1 - p));
        return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
      }
    }

    // ===== TAB 1: CDS PRICING & CASHFLOWS (Hull Table 25-1 to 25-4) =====
    function priceCDS(lam, R, T, r = 0.05) {
      let pvPrem = 0, pvAccr = 0, pvPay = 0;
      for (let t = 1; t <= T; t++) {
        const sPrev = Math.exp(-lam * (t - 1));
        const sCurr = Math.exp(-lam * t);
        const qDef = sPrev - sCurr; // unconditional default prob in year t
        const dfEnd = Math.exp(-r * t);
        const dfMid = Math.exp(-r * (t - 0.5));
        pvPrem += sCurr * dfEnd;
        pvAccr += qDef * 0.5 * dfMid;
        pvPay += qDef * (1 - R) * dfMid;
      }
      const pvUnit = pvPrem + pvAccr;
      const spread = pvPay / pvUnit;
      return { spread, bps: spread * 10000, pvUnit, pvPay };
    }

    function drawTab1() {
      const lamPct = +$('c25-l').value;
      const R = +$('c25-r').value / 100;
      const T = Math.round(+$('c25-t').value);
      const kSlider = $('c25-k');
      kSlider.max = T + 1;
      const kScen = Math.max(1, Math.min(T + 1, Math.round(+kSlider.value)));
      kSlider.value = kScen; // 1..T = default in mid-year k; T+1 = survives all T years
      ['c25-l', 'c25-r', 'c25-t', 'c25-k'].forEach(id => paintRange($(id)));

      const lam = lamPct / 100;
      const { spread, bps, pvUnit, pvPay } = priceCDS(lam, R, T, 0.05);
      const notional = 10000; // 1 亿美元 = 10,000 万美元
      const annPrem = notional * spread; // 万美元/年
      const survived = (kScen > T);

      const flows = [];
      let totalPremPaid = 0, payout = 0;
      for (let yr = 1; yr <= T; yr++) {
        if (survived || yr < kScen) {
          flows.push({ yr, prem: -annPrem, pay: 0, state: 'active' });
          totalPremPaid += annPrem;
        } else if (yr === kScen) {
          const accr = 0.5 * annPrem; // mid-year default accrual
          const pOut = notional * (1 - R);
          flows.push({ yr, prem: -accr, pay: pOut, state: 'default' });
          totalPremPaid += accr;
          payout = pOut;
        } else {
          flows.push({ yr, prem: 0, pay: 0, state: 'terminated' });
        }
      }
      const netBuyer = payout - totalPremPaid;

      $('c25-lv').textContent = lamPct.toFixed(1) + '%/年';
      $('c25-rv').textContent = `${Math.round(R * 100)}% (赔付 ${Math.round((1 - R) * 100)}%)`;
      $('c25-tv').textContent = T + ' 年';
      $('c25-kv').textContent = survived ? '✅ 安然到期 (无违约)' : `💥 第 ${kScen} 年年中违约`;
      $('c25-mspr').textContent = `${bps.toFixed(0)} bps`;
      $('c25-mpay').textContent = `-${totalPremPaid.toFixed(0)} 万`;
      $('c25-mnet').textContent = `${netBuyer >= 0 ? '+' : '-'}${Math.abs(netBuyer).toFixed(0)} 万`;
      $('c25-mnet').className = 'nm ' + (netBuyer >= 0 ? 'g' : 'r');

      const st = $('c25-st1');
      if (survived) {
        st.className = 'insight a';
        st.innerHTML = `<b>✅ 安然到期情景：</b>按公平利差 <b>${bps.toFixed(1)} bps</b>（每年保费 <b>${annPrem.toFixed(1)} 万美元</b>），${T} 年下来买方平安无事，累计掏出 <b>${totalPremPaid.toFixed(0)} 万美元</b>保费（就像给房子买火险没着火），卖方稳赚保费！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>💥 第 ${kScen} 年年中突发违约！</b>买方累计只交了 <b>${totalPremPaid.toFixed(0)} 万美元</b>保费（含第 ${kScen} 年半年应计 ${(0.5 * annPrem).toFixed(0)} 万），立刻触发卖方赔付 <b>+${payout.toFixed(0)} 万美元</b>（1 亿 × ${Math.round((1 - R) * 100)}%），买方净获赔 <b>+${netBuyer.toFixed(0)} 万美元</b>，后续第 ${kScen + 1}–${T} 年保费全部终止！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c25-cv1');
      const P = { l: 56, r: 16, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMax = survived ? Math.max(800, annPrem * 2.5) : Math.max(notional * (1 - R) * 1.18, 2500);
      const yMin = -Math.max(annPrem * 1.65, yMax * 0.26);
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;
      const slotW = pw / T;
      const barW = Math.min(36, slotW * 0.56);

      // Grid
      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '10.5px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const val = yMax - (yMax - yMin) * i / 4;
        const yy = Y(val);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right';
        x.fillText((val >= 0 ? '+' : '') + val.toFixed(0) + '万', P.l - 6, yy + 3.5);
      }

      // Zero baseline
      const y0 = Y(0);
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();

      // Bars for each year
      flows.forEach((f, idx) => {
        const cx = P.l + (idx + 0.5) * slotW;
        x.fillStyle = f.state === 'default' ? '#c5221f' : '#747775';
        x.textAlign = 'center';
        x.fillText(`第${f.yr}年`, cx, H - P.b + 16);

        if (f.state === 'terminated') {
          x.fillStyle = '#e8ecf1';
          x.fillRect(cx - barW / 2, y0 - 4, barW, 8);
          x.fillStyle = '#9aa0a6'; x.font = '10px -apple-system, sans-serif';
          x.fillText('已终止', cx, y0 - 8);
          x.font = '10.5px -apple-system, sans-serif';
          return;
        }
        // Negative premium bar
        const yPrem = Y(f.prem);
        x.fillStyle = f.state === 'default' ? '#e37400' : '#c5221f';
        x.fillRect(cx - barW / 2, y0, barW, Math.max(4, yPrem - y0));

        // Positive default payout bar
        if (f.pay > 0) {
          const yPay = Y(f.pay);
          x.fillStyle = '#137333';
          x.fillRect(cx - barW / 2, yPay, barW, y0 - yPay);
          drawPill(x, cx, yPay + 6, `违约暴赔 +${f.pay.toFixed(0)} 万!`, w, P.l, P.r, '#137333');
        }
      });

      if (survived) {
        drawPill(x, P.l + pw * 0.5, P.t + 36, `安然到期 · 累计交保费 ${totalPremPaid.toFixed(0)} 万 (利差 ${bps.toFixed(0)} bps)`, w, P.l, P.r, '#e37400');
      }
    }

    // ===== TAB 2: GAUSSIAN COPULA CDO TRANCHE LOSSES =====
    // Precompute 101-point quadrature grid over M in [-5.2, 5.2]
    const QN = 100, M_MIN = -5.2, M_MAX = 5.2, DM = (M_MAX - M_MIN) / QN;
    const M_GRID = [], W_GRID = [];
    for (let i = 0; i <= QN; i++) {
      const m = M_MIN + i * DM;
      const w = (i === 0 || i === QN ? 0.5 : 1) * DM * nPdf(m);
      M_GRID.push(m); W_GRID.push(w);
    }

    // Compute Expected Loss Fraction of [0,0.05], [0.05,0.20], [0.20,1.00] given rho, Q, R
    function copulaLosses(rho, Q, R) {
      const lgd = 1 - R;
      if (rho <= 1e-4) {
        // Large homogeneous portfolio deterministic limit L = lgd * Q
        const L = lgd * Q;
        const tr = (a, d) => Math.max(0, Math.min(L, d) - a) / (d - a);
        return { eq: tr(0, 0.05), mez: tr(0.05, 0.20), sen: tr(0.20, 1.00), total: L };
      }
      const thresh = nInv(Q);
      const sr = Math.sqrt(rho), s1r = Math.sqrt(1 - rho);
      let eq = 0, mez = 0, sen = 0;
      for (let i = 0; i <= QN; i++) {
        const condP = nCdf((thresh - sr * M_GRID[i]) / s1r);
        const L = lgd * condP;
        const w = W_GRID[i];
        eq += w * (Math.max(0, Math.min(L, 0.05)) / 0.05);
        mez += w * (Math.max(0, Math.min(L, 0.20) - 0.05) / 0.15);
        sen += w * (Math.max(0, L - 0.20) / 0.80);
      }
      return { eq, mez, sen, total: lgd * Q };
    }

    function drawTab2() {
      const rho = +$('c25-rho').value;
      const Q = +$('c25-q').value / 100;
      const R = +$('c25-cr').value / 100;
      ['c25-rho', 'c25-q', 'c25-cr'].forEach(id => paintRange($(id)));

      const cur = copulaLosses(rho, Q, R);
      const base0 = copulaLosses(0.02, Q, R);

      $('c25-rhov').textContent = rho.toFixed(2);
      $('c25-qv').textContent = Math.round(Q * 100) + '%';
      $('c25-crv').textContent = Math.round(R * 100) + '%';
      $('c25-meq').textContent = (cur.eq * 100).toFixed(1) + '%';
      $('c25-mmez').textContent = (cur.mez * 100).toFixed(1) + '%';
      $('c25-msen').textContent = (cur.sen * 100).toFixed(2) + '%';
      $('c25-msen').className = 'nm ' + (cur.sen > 0.01 ? 'r' : cur.sen > 0.002 ? 'a' : 'g');

      const st = $('c25-st2');
      if (rho < 0.15) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎲 低相关性世界（ρ = ${rho.toFixed(2)}）：</b>125 家公司各自独立，全池损失几乎稳稳钉在 <b>${(cur.total * 100).toFixed(1)}%</b> 附近——结果<b>股权级 [0–5%] 预期损失高达 ${(cur.eq * 100).toFixed(1)}%</b>（几乎全军覆没），而 <b>AAA 优先级 [20–100%] 损失仅 ${(cur.sen * 100).toFixed(2)}%</b>（稳如泰山）！`;
      } else if (rho < 0.50) {
        st.className = 'insight a';
        st.innerHTML = `<b>⚖️ 相关性爬升中（ρ = ${rho.toFixed(2)}）：</b>全池总预期损失依然纹丝不动停在 <b>${(cur.total * 100).toFixed(1)}%</b>，但风险正在大搬家！股权级预期损失已从 ${(base0.eq * 100).toFixed(0)}% 降至 <b>${(cur.eq * 100).toFixed(1)}%</b>，而原本 0 损失的 AAA 优先级开始出现 <b>${(cur.sen * 100).toFixed(2)}%</b> 的穿仓风险！`;
      } else {
        st.className = 'insight r';
        st.innerHTML = `<b>💥 2008 危机高相关性共振（ρ = ${rho.toFixed(2)}）！</b>“要死一起死”让总损失极端两极分化：<b>股权级预期损失暴跌至 ${(cur.eq * 100).toFixed(1)}%</b>（很多时候居然 0 违约安全脱身！），而号称绝不会亏的 <b>AAA 优先级预期损失飙升至 ${(cur.sen * 100).toFixed(2)}%</b>（20% 厚垫底被系统性违约潮直接捅穿）！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c25-cv2');
      const P = { l: 48, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const X = r => P.l + (r / 0.90) * pw;
      const Y = pct => P.t + (100 - Math.min(100, pct)) / 100 * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      [0, 25, 50, 75, 100].forEach(p => {
        const yy = Y(p); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(p + '%', P.l - 6, yy + 4);
      });
      [0, 0.2, 0.4, 0.6, 0.8, 0.9].forEach(r => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('ρ=' + r.toFixed(1), X(r), H - P.b + 16);
      });

      // Sample 46 points across rho in [0, 0.90]
      const pts = [];
      for (let i = 0; i <= 45; i++) {
        const rr = 0.90 * i / 45;
        pts.push({ r: rr, ...copulaLosses(rr, Q, R) });
      }

      // Draw Equity [0-5%] (red, real %)
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.8; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.r), Y(p.eq * 100)) : x.moveTo(X(p.r), Y(p.eq * 100)));
      x.stroke();

      // Draw Mezzanine [5-20%] (amber, real %)
      x.strokeStyle = '#e37400'; x.lineWidth = 2.4; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.r), Y(p.mez * 100)) : x.moveTo(X(p.r), Y(p.mez * 100)));
      x.stroke();

      // Draw Senior AAA [20-100%] (blue, magnified 5x visually so rise from 0% -> 5%+ pops clearly!)
      const senScale = 5;
      x.fillStyle = 'rgba(26,115,232,.14)';
      x.beginPath(); x.moveTo(X(0), Y(0));
      pts.forEach(p => x.lineTo(X(p.r), Y(p.sen * 100 * senScale)));
      x.lineTo(X(0.90), Y(0)); x.closePath(); x.fill();

      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.r), Y(p.sen * 100 * senScale)) : x.moveTo(X(p.r), Y(p.sen * 100 * senScale)));
      x.stroke();

      // Vertical cursor at current rho
      const cx = X(rho);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      [
        [Y(cur.eq * 100), '#c5221f'],
        [Y(cur.mez * 100), '#e37400'],
        [Y(cur.sen * 100 * senScale), '#1a73e8']
      ].forEach(([yy, col]) => {
        x.fillStyle = col; x.beginPath(); x.arc(cx, yy, 5.5, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      });

      drawPill(x, cx, Y(cur.eq * 100), `ρ=${rho.toFixed(2)} · 股权 ${(cur.eq * 100).toFixed(0)}% ↓ | AAA ${(cur.sen * 100).toFixed(2)}% ↑`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1 controls
    $('c25-p-book').onclick = () => { $('c25-l').value = 2.0; $('c25-r').value = 40; $('c25-t').value = 5; $('c25-k').value = 3; drawTab1(); };
    $('c25-p-surv').onclick = () => { $('c25-k').value = +$('c25-t').value + 1; drawTab1(); };
    $('c25-p-def3').onclick = () => { $('c25-k').value = Math.min(3, +$('c25-t').value); drawTab1(); };
    $('c25-p-hy').onclick = () => { $('c25-l').value = 6.0; $('c25-r').value = 25; $('c25-t').value = 5; $('c25-k').value = 2; drawTab1(); };
    ['c25-l', 'c25-r', 'c25-t', 'c25-k'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2 controls
    $('c25-c-low').onclick = () => { $('c25-rho').value = 0.05; $('c25-q').value = 8; $('c25-cr').value = 40; drawTab2(); };
    $('c25-c-mid').onclick = () => { $('c25-rho').value = 0.30; $('c25-q').value = 8; $('c25-cr').value = 40; drawTab2(); };
    $('c25-c-hi').onclick = () => { $('c25-rho').value = 0.78; $('c25-q').value = 8; $('c25-cr').value = 40; drawTab2(); };
    ['c25-rho', 'c25-q', 'c25-cr'].forEach(id => $(id).oninput = drawTab2);

    // Bind touch scrubbing on both canvases
    bindChartScrub('c25-cv1', () => ({ padL: 56, padR: 16, min: 1, max: +$('c25-t').value + 1, step: 1 }), v => { $('c25-k').value = v; drawTab1(); });
    bindChartScrub('c25-cv2', () => ({ padL: 48, padR: 16, min: 0, max: 0.90, step: 0.02 }), v => { $('c25-rho').value = v; drawTab2(); });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
