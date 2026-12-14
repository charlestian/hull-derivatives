// 第36章：实物期权（放弃期权拯救“负 NPV 项目”模拟器 + 延迟投资等待观望期权估值器）
window.LAB_CHAPTERS.ch36 = {
  badge: "2个实验",
  shortTitle: "第36章 · 实物期权",
  html: `
  <div class="ch-banner">
    <h2>第36章 · 实物期权（把管理灵活性算成真金白银）</h2>
    <p>打破传统 NPV 的僵化盲区：亲眼见证“波动率越大、放弃期权反而越值钱”，并掌握最优等待投资的临界触发价</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c36-p1">① 放弃期权拯救“负 NPV 项目”（36.5）</button>
    <button class="tab" data-t="c36-p2">② 延迟投资（等待观望）期权估值器（36.1）</button>
  </div>

  <!-- TAB 1: ABANDONMENT OPTION SAVES NEGATIVE NPV PROJECT -->
  <section id="c36-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>传统僵化 NPV vs 含放弃期权的扩展 NPV（波动越大反而越值钱！）</h3>
          <span class="scrub-chip">👆 左右滑动项目波动率 σ</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">传统僵化 NPV（书例36.5）</div><div class="nm r" id="c36-m1">-$54 万</div></div>
          <div class="metric"><div class="lb">放弃期权价值（美式看跌）</div><div class="nm b" id="c36-m2">+$247 万</div></div>
          <div class="metric"><div class="lb">扩展 NPV（最终决策）</div><div class="nm g" id="c36-m3">+$193 万 ✅</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c36-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>含放弃期权的扩展 NPV（随波动率 σ 上升而暴涨！）</span>
          <span><i class="dot" style="background:#c5221f"></i>传统僵化 NPV（死扛不关停，永远卡在 -$54 万）</span>
        </div>
        <div class="insight g" id="c36-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⛏️ 3年期矿场项目二叉树调参（初始投资 $1,500 万）</h3></div>
        <div class="chips">
          <button class="chip play" id="c36-ab-book">📖 还原书例 36.5 (σ=20%, 残值$0)</button>
          <button class="chip" id="c36-ab-vol">🌊 高不确定性矿场 (σ=45%)</button>
          <button class="chip" id="c36-ab-salv">🏭 设备可转卖残值 ($400万)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 商品/现金流波动率 σ（拖大看奇迹！）</span><span class="val-pill" id="c36-sv">20%</span></div><input type="range" id="c36-sig" min="5" max="60" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏷️ 中途放弃时的清算残值 L（卖设备回血）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c36-lv">$0 万</span></div><input type="range" id="c36-L" min="0" max="700" step="25" value="0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💵 初始建厂投资额 I（书例 $1,500 万）</span><span class="val-pill" id="c36-iv">$1,500 万</span></div><input type="range" id="c36-I" min="1200" max="1800" step="20" value="1500"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>书例参数（36.5 节）：</b>每年开采 200 万单位（可变成本 $17/单位，固定费 $600 万/年），1–3 年期货价为 $22/$23/$24，无风险利率 10%。不许止损时 <b>NPV = -$54 万</b>；加上随时关停放弃权后，立刻翻正狂赚！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: OPTION TO DEFER (WAIT & SEE) -->
  <section id="c36-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>延迟投资决策：“现在立刻开工” vs “手握采矿权再等等看”</h3>
          <span class="scrub-chip">👆 左右滑动当前油价/产品价 S</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">现在立刻开工 NPV</div><div class="nm" id="c36-d1">+$800 万</div></div>
          <div class="metric"><div class="lb">等待期权总价值</div><div class="nm b" id="c36-d2">+$1,390 万</div></div>
          <div class="metric"><div class="lb">最优决策建议</div><div class="nm a" id="c36-d3">⏳ 继续观望！</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c36-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>延迟投资期权总价值（美式看涨期权，含时间价值）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>现在立刻开工的内在 NPV = max(0, V(S) − I)</span>
          <span><i class="dot" style="background:#137333"></i>最优立刻开工临界价 S*</span>
        </div>
        <div class="insight a" id="c36-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛢️ 油田延迟开发决策台（开发成本 $5,000 万 · 储量 100 万桶）</h3></div>
        <div class="chips">
          <button class="chip play" id="c36-df-wait">⏳ 虽已赚钱但该再等等 (S=$60)</button>
          <button class="chip" id="c36-df-go">🚀 油价飙破临界点立刻开工 (S=$92)</button>
          <button class="chip" id="c36-df-low">🛑 低于成本耐心蛰伏 (S=$42)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛢️ 当前原油/产品市场价 S（每桶）</span><span class="val-pill" id="c36-s2v">$60/桶</span></div><input type="range" id="c36-s2" min="30" max="110" step="1" value="60"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 采矿权剩余可等待期限 T</span><span class="val-pill" id="c36-t2v">2.0 年</span></div><input type="range" id="c36-t2" min="0.5" max="4.0" step="0.25" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 价格年化波动率 σ</span><span class="val-pill" id="c36-sig2v">30%</span></div><input type="range" id="c36-sig2" min="10" max="55" step="1" value="30"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💧 延迟等待的机会成本 δ（便利收益/流失现金流）</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c36-dv">7.0%</span></div><input type="range" id="c36-d" min="2" max="14" step="0.5" value="7.0"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // ===== TAB 1: MULTI-STEP BINOMIAL TREE FOR HULL 36.5 MINING PROJECT =====
    // Exact Hull 36.5 cashflow baseline:
    // Year 1, 2, 3 expected risk-neutral prices = 22, 23, 24; annual prod = 2M units, var cost = $17, fixed = $6M, r = 10%
    // Rigid PV = 4*e^-0.1 + 6*e^-0.2 + 8*e^-0.3 = 14.4608M ($1446万). With I = $1500万, rigid NPV = -$53.9万 ≈ -$54万!
    function evaluateMine(sigPct, salvageWan, investWan) {
      const sig = sigPct / 100;
      const r = 0.10;
      const fwds = [20, 22, 23, 24]; // t=0,1,2,3
      // Use a 12-step binomial tree (4 substeps per year, dt = 0.25) anchored to forward prices at each step
      const stepsPerYr = 4, N = 12, dt = 1 / stepsPerYr;
      const u = Math.exp(sig * Math.sqrt(dt)), d = 1 / u;
      // Risk-neutral prob for mean-1 normalized factor X: p*u + (1-p)*d = 1 -> p = (1-d)/(u-d)
      const p = (1 - d) / (u - d);
      const disc = Math.exp(-r * dt);
      const fwdAt = step => {
        const t = step * dt;
        const y0 = Math.min(2, Math.floor(t));
        const frac = t - y0;
        return fwds[y0] * (1 - frac) + fwds[y0 + 1] * frac;
      };

      // Backward induction for both rigid project and flexible (with abandonment) project
      let flexV = new Array(N + 1).fill(0);
      let rigidV = new Array(N + 1).fill(0);
      const salvageM = salvageWan / 100; // in $M

      for (let step = N - 1; step >= 0; step--) {
        const nextFlex = new Array(step + 1);
        const nextRigid = new Array(step + 1);
        const fNext = fwdAt(step + 1);
        const isYearEnd = ((step + 1) % stepsPerYr === 0);

        for (let j = 0; j <= step; j++) {
          // Cashflow realized at step+1 if year end (2M * (S - 17) - 6M)
          const sUp = fNext * Math.pow(u, j + 1) * Math.pow(d, step - j);
          const sDn = fNext * Math.pow(u, j) * Math.pow(d, step + 1 - j);
          const cfUp = isYearEnd ? (2 * (sUp - 17) - 6) : 0;
          const cfDn = isYearEnd ? (2 * (sDn - 17) - 6) : 0;

          const contRigid = disc * (p * (rigidV[j + 1] + cfUp) + (1 - p) * (rigidV[j] + cfDn));
          const contFlex = disc * (p * (flexV[j + 1] + cfUp) + (1 - p) * (flexV[j] + cfDn));

          nextRigid[j] = contRigid;
          // At intermediate year-ends (step = 4 or 8), management can abandon for salvageM
          if (step > 0 && step % stepsPerYr === 0) {
            nextFlex[j] = Math.max(contFlex, salvageM);
          } else {
            nextFlex[j] = contFlex;
          }
        }
        rigidV = nextRigid;
        flexV = nextFlex;
      }

      const investM = investWan / 100;
      const rigidNPV = (rigidV[0] - investM) * 100; // in 万美元
      const flexNPV = (flexV[0] - investM) * 100;   // in 万美元
      const optVal = Math.max(0, flexNPV - rigidNPV);
      return { rigidNPV, flexNPV, optVal };
    }

    function drawAbandon() {
      const sig = +$('c36-sig').value;
      const L = +$('c36-L').value;
      const I = +$('c36-I').value;
      ['c36-sig', 'c36-L', 'c36-I'].forEach(id => paintRange($(id)));

      const res = evaluateMine(sig, L, I);

      $('c36-sv').textContent = sig + '%';
      $('c36-lv').textContent = `$${L} 万`;
      $('c36-iv').textContent = `$${I.toLocaleString()} 万`;

      const fmtW = v => `${v >= 0 ? '+' : '-'}$${Math.abs(v).toFixed(0)} 万`;
      $('c36-m1').textContent = fmtW(res.rigidNPV);
      $('c36-m1').className = 'nm ' + (res.rigidNPV >= 0 ? 'g' : 'r');
      $('c36-m2').textContent = `+$${res.optVal.toFixed(0)} 万`;
      $('c36-m3').textContent = `${fmtW(res.flexNPV)} ${res.flexNPV >= 0 ? '✅' : '❌'}`;
      $('c36-m3').className = 'nm ' + (res.flexNPV >= 0 ? 'g' : 'r');

      const st = $('c36-story1');
      if (res.rigidNPV < 0 && res.flexNPV > 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>✨ 放弃期权成功“起死回生”！</b>传统僵化 NPV 算出来亏损 <b>${fmtW(res.rigidNPV)}</b> 会直接枪毙项目；但一旦赋予管理层“商品大跌就关停拿走 $${L} 万残值”的放弃权，在波动率 <b>σ=${sig}%</b> 下这份美式看跌期权价值高达 <b>+$${res.optVal.toFixed(0)} 万</b>，把总价值硬生生翻正到 <b>${fmtW(res.flexNPV)}</b>！`;
      } else if (res.flexNPV <= 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>🛑 即使加上放弃权仍不划算：</b>当前波动率 σ=${sig}% 偏低或建厂投入 $${I} 万过高，放弃期权仅值 <b>+$${res.optVal.toFixed(0)} 万</b>，无法完全填平传统 NPV 的 <b>${fmtW(res.rigidNPV)}</b> 亏空。试着向右拉高波动率 σ 或提高设备残值 L！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>💎 锦上添花：</b>项目本身传统 NPV 已为正（${fmtW(res.rigidNPV)}），叠加价值 <b>+$${res.optVal.toFixed(0)} 万</b>的放弃止损权后，项目真实价值跃升至 <b>${fmtW(res.flexNPV)}</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c36-cv1');
      const P = { l: 58, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = 5, sMax = 60;
      const pts = [];
      for (let s = sMin; s <= sMax; s += 2.5) pts.push({ s, ...evaluateMine(s, L, I) });
      const yMin = Math.min(-250, res.rigidNPV - 80);
      const yMax = Math.max(650, pts[pts.length - 1].flexNPV * 1.15);
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 5; i++) {
        const v = yMax - (yMax - yMin) * i / 5, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v >= 0 ? '+$' : '-$') + Math.abs(v).toFixed(0) + '万', P.l - 6, yy + 4);
      }
      [10, 20, 30, 40, 50, 60].forEach(s => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('σ=' + s + '%', X(s), H - P.b + 16);
      });

      // Zero investment threshold line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();
      x.fillStyle = '#5f6368'; x.textAlign = 'left'; x.fillText('NPV = 0 投资及格线', P.l + 5, Y(0) - 5);

      // Option value shaded wedge between flexNPV and rigidNPV
      x.fillStyle = 'rgba(19,115,51,0.13)';
      x.beginPath();
      pts.forEach((o, i) => i ? x.lineTo(X(o.s), Y(o.flexNPV)) : x.moveTo(X(o.s), Y(o.flexNPV)));
      for (let i = pts.length - 1; i >= 0; i--) x.lineTo(X(pts[i].s), Y(pts[i].rigidNPV));
      x.closePath(); x.fill();

      // Rigid NPV horizontal dashed red line
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.2; x.setLineDash([6, 4]);
      x.beginPath(); x.moveTo(X(sMin), Y(res.rigidNPV)); x.lineTo(X(sMax), Y(res.rigidNPV)); x.stroke(); x.setLineDash([]);

      // Expanded NPV green solid curve
      x.strokeStyle = '#137333'; x.lineWidth = 3.2;
      x.beginPath();
      pts.forEach((o, i) => i ? x.lineTo(X(o.s), Y(o.flexNPV)) : x.moveTo(X(o.s), Y(o.flexNPV)));
      x.stroke();

      // Current sigma marker & vertical option value bar
      const cx = X(sig), yFlex = Y(res.flexNPV), yRig = Y(res.rigidNPV);
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3.2;
      x.beginPath(); x.moveTo(cx, yRig); x.lineTo(cx, yFlex); x.stroke();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, yRig, 4.5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(19,115,51,0.22)'; x.beginPath(); x.arc(cx, yFlex, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yFlex, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, yFlex, `σ=${sig}% → 扩展NPV ${fmtW(res.flexNPV)} (期权 +$${res.optVal.toFixed(0)}万)`, w, P.l, P.r, res.flexNPV >= 0 ? '#137333' : '#c5221f');
    }

    // ===== TAB 2: OPTION TO DEFER (AMERICAN CALL ON PROJECT VALUE) =====
    // Project: 1M barrels reserve, development cost I = $50M, r = 5%, convenience/cashflow leakage = delta
    function americanCallDefer(S, K, T, r, q, sig, steps = 40) {
      const dt = T / steps;
      const u = Math.exp(sig * Math.sqrt(dt)), d = 1 / u;
      const disc = Math.exp(-r * dt);
      const p = Math.max(0.001, Math.min(0.999, (Math.exp((r - q) * dt) - d) / (u - d)));
      let vals = new Array(steps + 1);
      for (let j = 0; j <= steps; j++) {
        const st = S * Math.pow(u, j) * Math.pow(d, steps - j);
        vals[j] = Math.max(0, st - K);
      }
      for (let i = steps - 1; i >= 0; i--) {
        for (let j = 0; j <= i; j++) {
          const st = S * Math.pow(u, j) * Math.pow(d, i - j);
          const hold = disc * (p * vals[j + 1] + (1 - p) * vals[j]);
          vals[j] = Math.max(hold, st - K);
        }
      }
      return vals[0];
    }

    function drawDefer() {
      const S = +$('c36-s2').value;
      const T = +$('c36-t2').value;
      const sig = +$('c36-sig2').value / 100;
      const delta = +$('c36-d').value / 100;
      ['c36-s2', 'c36-t2', 'c36-sig2', 'c36-d'].forEach(id => paintRange($(id)));

      const K = 50; // $50M investment for 1M barrels -> $50/bbl cost
      const r = 0.05;
      const immNPV = S - K; // in $M (1M barrels)
      const optVal = americanCallDefer(S, K, T, r, delta, sig, 36);
      const waitPrem = Math.max(0, optVal - Math.max(0, immNPV));

      // Find optimal exercise trigger price S* where option value ≈ immediate NPV
      let sStar = 115;
      for (let sv = 52; sv <= 130; sv += 1) {
        const ov = americanCallDefer(sv, K, T, r, delta, sig, 32);
        if (ov - (sv - K) <= 0.18) { sStar = sv; break; }
      }
      const shouldInvestNow = S >= sStar;

      $('c36-s2v').textContent = `$${S}/桶`;
      $('c36-t2v').textContent = T.toFixed(2) + ' 年';
      $('c36-sig2v').textContent = (sig * 100).toFixed(0) + '%';
      $('c36-dv').textContent = (delta * 100).toFixed(1) + '%';

      $('c36-d1').textContent = `${immNPV >= 0 ? '+' : '-'}$${Math.abs(immNPV * 100).toFixed(0)} 万`;
      $('c36-d1').className = 'nm ' + (immNPV > 0 ? 'g' : 'r');
      $('c36-d2').textContent = `+$${(optVal * 100).toFixed(0)} 万`;
      if (shouldInvestNow) {
        $('c36-d3').textContent = '🚀 立刻开工！'; $('c36-d3').className = 'nm g';
      } else if (immNPV > 0) {
        $('c36-d3').textContent = '⏳ 虽赚但再等！'; $('c36-d3').className = 'nm a';
      } else {
        $('c36-d3').textContent = '🛑 暂不开工'; $('c36-d3').className = 'nm r';
      }

      const st = $('c36-story2');
      if (shouldInvestNow) {
        st.className = 'insight g';
        st.innerHTML = `<b>🚀 油价已冲破最优触发线 S* ≈ $${sStar}/桶，立刻动工！</b>此刻继续等待所错失的现金流（年化 ${(delta * 100).toFixed(1)}%）已经大过等待期权的时间价值，立即开工拿走 <b>+$${(immNPV * 100).toFixed(0)} 万</b>净现值是理性最优解！`;
      } else if (immNPV > 0) {
        st.className = 'insight a';
        st.innerHTML = `<b>⏳ 经典实物期权反直觉：NPV 已经为正（+$${(immNPV * 100).toFixed(0)} 万），却依然不该立刻开工！</b>因为手里这份 ${T.toFixed(1)} 年期等待权总值 <b>+$${(optVal * 100).toFixed(0)} 万</b>，现在仓促动工会亲手撕毁价值 <b>$${(waitPrem * 100).toFixed(0)} 万</b>的观望时间价值！耐心等到油价突破 <b>$${sStar <= 110 ? sStar : '110+'}/桶</b> 再出手！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>🛡️ 低于开发成本（$50/桶），但采矿权依然值钱！</b>虽然现在开工亏钱，但你有权再观望 ${T.toFixed(1)} 年等油价暴涨，这张“延迟投资看涨期权”今天在市场上就值 <b>+$${(optVal * 100).toFixed(0)} 万美元</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c36-cv2');
      const P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 30, xMax = 110, yMin = 0, yMax = 65; // in $M
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 5; i++) {
        const v = yMax * (5 - i) / 5, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0) + 'M', P.l - 6, yy + 4);
      }
      [30, 50, 70, 90, 110].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v, X(v), H - P.b + 16);
      });

      // Shaded waiting premium region
      const curvePts = [];
      for (let sv = xMin; sv <= xMax; sv += 2) {
        curvePts.push({ sv, ov: americanCallDefer(sv, K, T, r, delta, sig, 28), iv: Math.max(0, sv - K) });
      }
      x.fillStyle = 'rgba(26,115,232,0.12)';
      x.beginPath();
      curvePts.forEach((o, i) => i ? x.lineTo(X(o.sv), Y(o.ov)) : x.moveTo(X(o.sv), Y(o.ov)));
      for (let i = curvePts.length - 1; i >= 0; i--) x.lineTo(X(curvePts[i].sv), Y(curvePts[i].iv));
      x.closePath(); x.fill();

      // Immediate NPV intrinsic line max(0, S - 50)
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2.2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(X(xMin), Y(0)); x.lineTo(X(K), Y(0)); x.lineTo(X(xMax), Y(xMax - K)); x.stroke(); x.setLineDash([]);

      // Deferral option value curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3;
      x.beginPath();
      curvePts.forEach((o, i) => i ? x.lineTo(X(o.sv), Y(o.ov)) : x.moveTo(X(o.sv), Y(o.ov)));
      x.stroke();

      // Optimal trigger S* vertical marker
      if (sStar <= xMax) {
        x.strokeStyle = '#137333'; x.setLineDash([4, 4]); x.lineWidth = 1.6;
        x.beginPath(); x.moveTo(X(sStar), P.t); x.lineTo(X(sStar), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#137333'; x.font = '600 10.5px -apple-system, sans-serif'; x.textAlign = 'center';
        x.fillText(`最优触发 S*=$${sStar}`, X(sStar), P.t + 13);
      }

      // Current S marker
      const cx = X(S), yOpt = Y(optVal), yImm = Y(Math.max(0, immNPV));
      x.strokeStyle = '#f29900'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(cx, yImm); x.lineTo(cx, yOpt); x.stroke();
      x.fillStyle = 'rgba(26,115,232,0.20)'; x.beginPath(); x.arc(cx, yOpt, 12, 0, 6.29); x.fill();
      const col = shouldInvestNow ? '#137333' : '#1a73e8';
      x.fillStyle = col; x.beginPath(); x.arc(cx, yOpt, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, yOpt, `S=$${S} · 期权 $${optVal.toFixed(1)}M (等待溢价 $${waitPrem.toFixed(1)}M)`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    $('c36-ab-book').onclick = () => { $('c36-sig').value = 20; $('c36-L').value = 0; $('c36-I').value = 1500; drawAbandon(); };
    $('c36-ab-vol').onclick = () => { $('c36-sig').value = 45; $('c36-L').value = 0; $('c36-I').value = 1500; drawAbandon(); };
    $('c36-ab-salv').onclick = () => { $('c36-sig').value = 20; $('c36-L').value = 400; $('c36-I').value = 1500; drawAbandon(); };
    ['c36-sig', 'c36-L', 'c36-I'].forEach(id => $(id).oninput = drawAbandon);

    // Bind Tab 2
    $('c36-df-wait').onclick = () => { $('c36-s2').value = 60; $('c36-t2').value = 2.0; $('c36-sig2').value = 30; $('c36-d').value = 7.0; drawDefer(); };
    $('c36-df-go').onclick = () => { $('c36-s2').value = 92; $('c36-t2').value = 2.0; $('c36-sig2').value = 30; $('c36-d').value = 7.0; drawDefer(); };
    $('c36-df-low').onclick = () => { $('c36-s2').value = 42; $('c36-t2').value = 2.0; $('c36-sig2').value = 30; $('c36-d').value = 7.0; drawDefer(); };
    ['c36-s2', 'c36-t2', 'c36-sig2', 'c36-d'].forEach(id => $(id).oninput = drawDefer);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c36-cv1', () => ({ padL: 58, padR: 16, min: 5, max: 60, step: 1 }), v => { $('c36-sig').value = v; drawAbandon(); });
    bindChartScrub('c36-cv2', () => ({ padL: 56, padR: 16, min: 30, max: 110, step: 1 }), v => { $('c36-s2').value = v; drawDefer(); });

    this.onResize = () => { drawAbandon(); drawDefer(); };
    this.onResize();
  }
};
