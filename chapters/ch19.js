// 第19章：希腊值风险指标（五大希腊值全景观测仪 + 20周动态 Delta 对冲模拟器）
window.LAB_CHAPTERS.ch19 = {
  badge: "2个实验",
  shortTitle: "第19章 · 希腊值风险指标",
  html: `
  <div class="ch-banner">
    <h2>第19章 · 希腊值风险指标（Greeks）</h2>
    <p>把 Delta 速度、Gamma 加速度、Theta 悬崖、Vega 波动率敏感度装进一台仪表盘，再亲历 20 周“买高卖低”的动态 Delta 对冲实战</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c19-p1">① 五大希腊值全景观测仪（19.4–19.9）</button>
    <button class="tab" data-t="c19-p2">② 20周动态 Delta 对冲模拟器（19.4.2）</button>
  </div>

  <!-- TAB 1: GREEKS PANORAMA -->
  <section id="c19-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c19-gtitle">Gamma (Γ) 曲线：临近到期时平值(ATM)惊现冲天尖刺！</h3>
          <span class="scrub-chip">👆 左右滑动股价 S₀</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb" id="c19-m1lb">当前 Gamma (Γ)</div><div class="nm b" id="c19-m1">0.066</div></div>
          <div class="metric"><div class="lb">Delta (Δ) · 速度</div><div class="nm g" id="c19-m2">0.522</div></div>
          <div class="metric"><div class="lb">Theta (Θ/日) · 损耗</div><div class="nm r" id="c19-m3">-$0.012</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c19-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8" id="c19-ldot"></i><span id="c19-lcur">当前剩余期限曲线</span></span>
          <span><i class="dot" style="background:#9aa0a6"></i>对照参考线（T = 26 周）</span>
        </div>
        <div class="insight" id="c19-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 切换希腊字母 & 拨动时间（K=$50, r=5%）</h3></div>
        <div class="seg">
          <button class="sb on" data-c19type="call">📈 欧式看涨 (Call)</button>
          <button class="sb" data-c19type="put">📉 欧式看跌 (Put)</button>
        </div>
        <div class="chips">
          <button class="chip" data-c19g="delta">Δ Delta</button>
          <button class="chip play" data-c19g="gamma">Γ Gamma</button>
          <button class="chip" data-c19g="theta">Θ Theta(日)</button>
          <button class="chip" data-c19g="vega">ν Vega(1%)</button>
          <button class="chip" data-c19g="rho">ρ Rho(1%)</button>
        </div>
        <div class="chips">
          <button class="chip" id="c19-pre1">📘 书例 19-1 (S=49, 20周)</button>
          <button class="chip" id="c19-pre2">⚡ 末日轮平值 (T=1周!)</button>
          <button class="chip" id="c19-pre3">🌊 长周期平值 (T=52周)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 标的股价 S₀（执行价 K=$50）</span><span class="val-pill" id="c19-sv">$49.0</span></div><input type="range" id="c19-s" min="25" max="75" step="0.5" value="49"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 剩余到期时间 T（周）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c19-tv">20 周 (0.38年)</span></div><input type="range" id="c19-t" min="1" max="52" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 年化波动率 σ</span><span class="val-pill" id="c19-sigv">20%</span></div><input type="range" id="c19-sig" min="10" max="50" step="1" value="20"></div>
        <div class="step-card"><div class="step-badge">⚖</div><div id="c19-tradeoff"></div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: DYNAMIC DELTA HEDGING SIMULATOR -->
  <section id="c19-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>20周动态 Delta 对冲轨迹（卖出10万份 K=$50 看涨 · 理论价$24万）</h3>
          <span class="scrub-chip">👆 左右滑动查看第几周</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前周 · 股价</div><div class="nm b" id="c19-dwk">第20周 · $57.25</div></div>
          <div class="metric"><div class="lb">当前对冲持股</div><div class="nm" id="c19-dsh">10.00 万股</div></div>
          <div class="metric"><div class="lb">折现对冲成本 (vs$24万)</div><div class="nm g" id="c19-dcost">$25.8万 (+7.6%)</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c19-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>20周股价路径（虚线 K=$50）</span>
          <span><i class="dot" style="background:#137333"></i>▲ 股价涨→补买股票</span>
          <span><i class="dot" style="background:#c5221f"></i>▼ 股价跌→减仓卖出</span>
          <span><i class="dot" style="background:rgba(26,115,232,.25)"></i>底部柱状 = 对冲持股数 (Δ×10万股)</span>
        </div>
        <div class="insight" id="c19-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🔄 动态对冲控制台（表 19-2 & 表 19-3 复现）</h3></div>
        <div class="chips">
          <button class="chip play" id="c19-dplay">▶ 播放 20 周对冲过程</button>
          <button class="chip" id="c19-p192">📘 表 19-2 实值路径</button>
          <button class="chip" id="c19-p193">📘 表 19-3 虚值路径</button>
          <button class="chip" id="c19-prnd">🎲 随机生成新路径</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 观察时间进度（第 0–20 周）</span><span class="val-pill" id="c19-wkv">第 20 周</span></div><input type="range" id="c19-wk" min="0" max="20" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 再平衡调仓频率（越密越接近理论价 $24.0万）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c19-freqv">每周调仓 (20次)</span></div><input type="range" id="c19-freq" min="1" max="4" step="1" value="3"></div>
        <div class="step-card"><div class="step-badge">$</div><div><b>对冲费用从哪来（19.4.3）？</b>看图里的红绿三角：每次股价上涨你都在高位补买，每次股价下跌你都在低位卖出——持续<b>“买高卖低”</b>产生的价差现值，正是 BSM 理论期权价 <b>$24.0 万</b>的物理来源！银行按 $30 万卖给客户，扣掉对冲成本稳赚约 $6 万利差。</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let optType = 'call', activeGreek = 'gamma';
    let playTimer = null;

    // Hull Table 19-2 (ITM) and Table 19-3 (OTM) exact 21-point weekly stock price paths
    const PATH_192 = [49.00, 48.12, 47.37, 50.25, 51.75, 53.12, 53.00, 51.87, 51.38, 53.00, 49.88, 48.50, 49.88, 50.37, 52.13, 51.88, 52.87, 54.87, 54.62, 55.87, 57.25];
    const PATH_193 = [49.00, 49.75, 52.00, 50.00, 48.38, 48.25, 48.75, 49.63, 48.25, 48.25, 51.12, 51.50, 49.88, 49.88, 48.75, 47.50, 48.00, 46.25, 48.13, 46.63, 48.12];

    // Build 101-step (5 trading days/week * 20 weeks) fine path via Brownian bridge interpolation between weekly anchors
    function buildFinePath(weeklyAnchors, seed = 42) {
      let s = seed >>> 0;
      const rand = () => { s = (1664525 * s + 1013904223) >>> 0; return s / 4294967296; };
      const randn = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, rand()))) * Math.cos(2 * Math.PI * rand());
      const fine = [weeklyAnchors[0]];
      const dtDay = (1 / 52) / 5;
      for (let w = 0; w < 20; w++) {
        const s0 = weeklyAnchors[w], s1 = weeklyAnchors[w + 1];
        const log0 = Math.log(s0), log1 = Math.log(s1);
        const bridge = [0];
        let acc = 0;
        for (let d = 1; d <= 5; d++) { acc += 0.20 * Math.sqrt(dtDay) * randn(); bridge.push(acc); }
        for (let d = 1; d <= 5; d++) {
          const frac = d / 5;
          const val = Math.exp(log0 + frac * (log1 - log0) + (bridge[d] - frac * bridge[5]));
          fine.push(d === 5 ? s1 : val);
        }
      }
      return fine;
    }
    function generateRandomWeekly() {
      const arr = [49.00];
      const dt = 1 / 52, r = 0.05, sig = 0.20;
      for (let w = 1; w <= 20; w++) {
        const u1 = Math.max(1e-9, Math.random()), u2 = Math.random();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        const next = arr[w - 1] * Math.exp((r - 0.5 * sig * sig) * dt + sig * Math.sqrt(dt) * z);
        arr.push(Math.round(next * 100) / 100);
      }
      return arr;
    }

    let currentPathName = '表 19-2 实值路径';
    let finePath = buildFinePath(PATH_192, 192);

    // Self-contained Normal PDF/CDF & BSM Greeks
    function normPDF(x) { return Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI); }
    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }
    function bsmGreeks(S, K, r, sig, T, type) {
      if (T <= 1e-6) {
        const itm = type === 'call' ? (S > K ? 1 : 0) : (S < K ? 1 : 0);
        const delta = type === 'call' ? itm : itm - 1;
        return { price: type === 'call' ? Math.max(0, S - K) : Math.max(0, K - S), delta, gamma: 0, thetaDay: 0, thetaYr: 0, vegaPct: 0, rhoPct: 0 };
      }
      const sqrtT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqrtT);
      const d2 = d1 - sig * sqrtT;
      const df = Math.exp(-r * T);
      const nd1 = normCDF(d1), nd2 = normCDF(d2), pdf1 = normPDF(d1);
      const price = type === 'call' ? S * nd1 - K * df * nd2 : K * df * normCDF(-d2) - S * normCDF(-d1);
      const delta = type === 'call' ? nd1 : nd1 - 1;
      const gamma = pdf1 / (S * sig * sqrtT);
      const thetaYr = type === 'call'
        ? -(S * pdf1 * sig) / (2 * sqrtT) - r * K * df * nd2
        : -(S * pdf1 * sig) / (2 * sqrtT) + r * K * df * normCDF(-d2);
      const thetaDay = thetaYr / 365;
      const vegaPct = S * sqrtT * pdf1 / 100; // per +1% volatility
      const rhoPct = (type === 'call' ? K * T * df * nd2 : -K * T * df * normCDF(-d2)) / 100; // per +1% rate
      return { price, delta, gamma, thetaDay, thetaYr, vegaPct, rhoPct };
    }

    // ===== TAB 1: GREEKS PANORAMA =====
    const GREEK_META = {
      delta: { name: 'Delta (Δ)', title: 'Delta (Δ) 曲线：股价动 $1，期权跟着动多少（速度 / 对冲比率）', color: '#137333', get: g => g.delta, fmt: v => v.toFixed(3), unit: '' },
      gamma: { name: 'Gamma (Γ)', title: 'Gamma (Γ) 曲线：临近到期时平值(ATM)惊现冲天尖刺（加速度）', color: '#1a73e8', get: g => g.gamma, fmt: v => v.toFixed(4), unit: '' },
      theta: { name: 'Theta (Θ/日)', title: 'Theta (Θ) 曲线：临近到期时平值(ATM)出现断崖式时间损耗！', color: '#c5221f', get: g => g.thetaDay, fmt: v => (v >= 0 ? '+$' : '-$') + Math.abs(v).toFixed(3), unit: '/天' },
      vega:  { name: 'Vega (ν/1%)', title: 'Vega (ν) 曲线：隐含波动率每涨 1%，期权涨多少（长周期更肥厚）', color: '#7627bb', get: g => g.vegaPct, fmt: v => '+$' + v.toFixed(3), unit: '/1%σ' },
      rho:   { name: 'Rho (ρ/1%)', title: 'Rho (ρ) 曲线：无风险利率每涨 1%，期权价变动多少', color: '#e37400', get: g => g.rhoPct, fmt: v => (v >= 0 ? '+$' : '-$') + Math.abs(v).toFixed(3), unit: '/1%r' }
    };

    function drawGreeks() {
      const S = +$('c19-s').value, weeks = +$('c19-t').value, sig = +$('c19-sig').value / 100;
      const K = 50, r = 0.05, T = weeks / 52;
      ['c19-s', 'c19-t', 'c19-sig'].forEach(id => paintRange($(id)));

      const cur = bsmGreeks(S, K, r, sig, T, optType);
      const meta = GREEK_META[activeGreek];
      const curVal = meta.get(cur);

      $('c19-sv').textContent = '$' + S.toFixed(1);
      $('c19-tv').textContent = `${weeks} 周 (${T.toFixed(2)}年)`;
      $('c19-sigv').textContent = (sig * 100).toFixed(0) + '%';

      $('c19-gtitle').textContent = meta.title;
      $('c19-ldot').style.background = meta.color;
      $('c19-lcur').textContent = `${meta.name}（剩余 ${weeks} 周）`;

      $('c19-m1lb').textContent = `当前 ${meta.name}`;
      $('c19-m1').textContent = meta.fmt(curVal);
      $('c19-m1').style.color = meta.color;
      $('c19-m2').textContent = cur.delta.toFixed(3);
      $('c19-m3').textContent = (cur.thetaDay >= 0 ? '+$' : '-$') + Math.abs(cur.thetaDay).toFixed(3);

      // Delta-Gamma-Theta PDE check: Θ_yr + r*S*Δ + 0.5*σ²*S²*Γ = r*f
      const gammaTerm = 0.5 * sig * sig * S * S * cur.gamma;
      $('c19-tradeoff').innerHTML = `<b>Delta-Gamma-Theta 宿命恒等式（式 19-4）：</b>年化 Θ (<b>${cur.thetaYr.toFixed(2)}</b>) + 曲率收益 ½σ²S²Γ (<b>+${gammaTerm.toFixed(2)}</b>) + rSΔ (<b>${(r * S * cur.delta).toFixed(2)}</b>) = r·f (<b>${(r * cur.price).toFixed(2)}</b>)。买期权赚正 Gamma，就必须交负 Theta 租金！`;

      const st = $('c19-story1');
      if (activeGreek === 'gamma') {
        st.className = 'insight ' + (weeks <= 4 && Math.abs(S - K) < 4 ? 'r' : '');
        st.innerHTML = weeks <= 4
          ? `<b>⚡ 末日 Gamma 尖刺警报（剩余 ${weeks} 周）！</b>平值附近 Gamma 暴冲至 <b>${cur.gamma.toFixed(4)}</b>（远高于 26 周参考灰线）！这意味着股价只要抖动 $1，Delta 就剧烈漂移，期权空头极易遭遇“Pin Risk（钉住风险）”爆仓！`
          : `<b>Gamma 全景解读：</b>当前 Gamma = <b>${cur.gamma.toFixed(4)}</b>。试着把剩余时间 T 往左拖到 <b>1–2 周</b>，亲眼看看平值 K=$50 处的蓝峰如何冲破天际！`;
      } else if (activeGreek === 'theta') {
        st.className = 'insight ' + (weeks <= 4 && Math.abs(S - K) < 4 ? 'r' : 'a');
        st.innerHTML = `<b>⏳ 时间融化警报：</b>当前每天磨损 <b>${(cur.thetaDay >= 0 ? '+$' : '-$')}${Math.abs(cur.thetaDay).toFixed(3)}</b>（年化 ${cur.thetaYr.toFixed(2)}）。把剩余时间拖到 <b>1 周</b>，平值 K=$50 处会出现断崖式暴跌——这就是期权买方最怕的“时间价值加速归零”！`;
      } else if (activeGreek === 'vega') {
        st.className = 'insight g';
        st.innerHTML = `<b>🌪️ 波动率敏感度 Vega：</b>隐含波动率每涨 1%，期权涨 <b>+$${cur.vegaPct.toFixed(3)}</b>（Vega=${(cur.vegaPct * 100).toFixed(2)}）。与 Gamma 恰好相反，把期限 T 拖长到 <b>52 周</b>，Vega 反而越肥厚！`;
      } else if (activeGreek === 'delta') {
        st.className = 'insight g';
        st.innerHTML = `<b>🏎️ Delta 速度计：</b>股价涨 $1，期权约动 <b>${cur.delta >= 0 ? '+' : ''}$${cur.delta.toFixed(3)}</b>。把时间 T 拖短到 1 周，Delta 曲线从平滑的 S 形急剧掰直成“0 到 1 的垂直阶梯”——斜率最陡处就是 Gamma 尖刺！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>🏦 利率敏感度 Rho：</b>无风险利率每涨 1%，${optType === 'call' ? '看涨' : '看跌'}期权约变 <b>${cur.rhoPct >= 0 ? '+$' : '-$'}${Math.abs(cur.rhoPct).toFixed(3)}</b>。期限越长，利率折现影响越明显。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c19-cv1'), P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 25, xMax = 75;
      const pts = [], refPts = [];
      let yMin = Infinity, yMax = -Infinity;
      for (let i = 0; i <= 100; i++) {
        const sv = xMin + (xMax - xMin) * i / 100;
        const v1 = meta.get(bsmGreeks(sv, K, r, sig, T, optType));
        const v2 = meta.get(bsmGreeks(sv, K, r, sig, 26 / 52, optType));
        pts.push({ sv, v: v1 });
        refPts.push({ sv, v: v2 });
        yMin = Math.min(yMin, v1, v2);
        yMax = Math.max(yMax, v1, v2);
      }
      if (activeGreek === 'delta') { yMin = optType === 'call' ? -0.05 : -1.05; yMax = optType === 'call' ? 1.05 : 0.05; }
      else {
        const pad = Math.max(0.005, (yMax - yMin) * 0.14);
        yMin = yMin < 0 ? yMin - pad : Math.min(0, yMin);
        yMax = yMax > 0 ? yMax + pad : Math.max(0, yMax);
      }
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.abs(v) < 1 ? v.toFixed(3) : v.toFixed(2), P.l - 6, yy + 4);
      }
      [25, 37.5, 50, 62.5, 75].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v.toFixed(0), X(v), H - P.b + 16);
      });

      // Zero line if in range
      if (yMin < 0 && yMax > 0) {
        x.strokeStyle = '#cbd5e1'; x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();
      }
      // Strike K=50 line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('ATM K=$50', X(K), P.t + 10);

      // Reference T=26w dashed line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.8; x.setLineDash([5, 4]); x.beginPath();
      refPts.forEach((p, i) => i ? x.lineTo(X(p.sv), Y(p.v)) : x.moveTo(X(p.sv), Y(p.v)));
      x.stroke(); x.setLineDash([]);

      // Active Greek curve
      x.strokeStyle = meta.color; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.sv), Y(p.v)) : x.moveTo(X(p.sv), Y(p.v)));
      x.stroke();

      // Current S highlight
      const cx = X(S), cy = Y(curVal);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = meta.color + '33'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = meta.color; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cy, `S=$${S.toFixed(1)} · ${meta.name}=${meta.fmt(curVal)}`, w, P.l, P.r, meta.color);
    }

    // ===== TAB 2: 20-WEEK DYNAMIC DELTA HEDGING =====
    const FREQ_CFG = {
      1: { step: 20, label: '每4周调仓 (5次)' },
      2: { step: 10, label: '每2周调仓 (10次)' },
      3: { step: 5,  label: '每周调仓 (20次·书例)' },
      4: { step: 1,  label: '每日调仓 (100次·高频)' }
    };

    function runDeltaHedge(stepDays) {
      const K = 50, r = 0.05, sig = 0.20, N = 100000, T0 = 20 / 52;
      const theoBSM = bsmGreeks(finePath[0], K, r, sig, T0, 'call').price * N; // ~$240,053
      const dtDay = (1 / 52) / 5;
      let shares = 0, cumCost = 0;
      const log = []; // one record per fine index 0..100
      for (let i = 0; i <= 100; i++) {
        const S = finePath[i];
        const Trem = Math.max(0, (100 - i) * dtDay);
        if (i > 0) cumCost *= Math.exp(r * dtDay);
        let trade = 0;
        if (i < 100 && (i % stepDays === 0)) {
          const targetDelta = bsmGreeks(S, K, r, sig, Trem, 'call').delta;
          const targetShares = Math.round(targetDelta * N);
          trade = targetShares - shares;
          cumCost += trade * S;
          shares = targetShares;
        } else if (i === 100) {
          // Expiration settlement
          const itm = S > K;
          if (itm) {
            const need = N - shares;
            if (need !== 0) { cumCost += need * S; trade = need; shares = N; }
            // Deliver 100,000 shares for K*N = $5,000,000 cash inflow
            cumCost -= K * N;
          } else {
            if (shares !== 0) { cumCost -= shares * S; trade = -shares; shares = 0; }
          }
        }
        log.push({ i, week: i / 5, S, shares, trade, cumCost });
      }
      const finalCostPV = log[100].cumCost * Math.exp(-r * T0);
      return { log, theoBSM, finalCostFV: log[100].cumCost, finalCostPV };
    }

    function drawHedgeSim() {
      const wk = +$('c19-wk').value, fKey = +$('c19-freq').value;
      ['c19-wk', 'c19-freq'].forEach(id => paintRange($(id)));

      const cfg = FREQ_CFG[fKey];
      const sim = runDeltaHedge(cfg.step);
      const idx = wk * 5;
      const cur = sim.log[idx];
      const errPct = ((sim.finalCostPV - sim.theoBSM) / sim.theoBSM) * 100;

      $('c19-wkv').textContent = `第 ${wk} 周`;
      $('c19-freqv').textContent = cfg.label;
      $('c19-dwk').textContent = `第${wk}周 · $${cur.S.toFixed(2)}`;
      $('c19-dsh').textContent = `${(cur.shares / 10000).toFixed(2)} 万股`;
      $('c19-dcost').textContent = `$${(sim.finalCostPV / 10000).toFixed(1)}万 (${errPct >= 0 ? '+' : ''}${errPct.toFixed(1)}%)`;
      $('c19-dcost').className = 'nm ' + (Math.abs(errPct) <= 6 ? 'g' : (Math.abs(errPct) <= 12 ? 'a' : 'r'));

      const st = $('c19-story2');
      const itmFinal = sim.log[100].S > 50;
      st.className = 'insight ' + (Math.abs(errPct) <= 8 ? 'g' : 'a');
      st.innerHTML = `<b>${currentPathName} · ${cfg.label}：</b>期末收于 <b>$${sim.log[100].S.toFixed(2)}</b>（${itmFinal ? '实值被行权，交割10万股收$500万' : '虚值作废，持股清零'}）。<br>累计对冲终值成本 <b>$${(sim.finalCostFV / 10000).toFixed(2)} 万</b>，折现回第 0 周 = <b>$${(sim.finalCostPV / 10000).toFixed(2)} 万</b>（对比 BSM 理论价 <b>$${(sim.theoBSM / 10000).toFixed(2)} 万</b>，误差 <b>${errPct >= 0 ? '+' : ''}${errPct.toFixed(1)}%</b>）。拉高调仓频率到“每日调仓”，看误差如何收窄！`;

      const { ctx: x, w, h: H } = prepCanvas('c19-cv2'), P = { l: 50, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const prices = finePath;
      const pMin = Math.min(...prices, 44) - 1.5, pMax = Math.max(...prices, 56) + 1.5;
      const X = wkVal => P.l + (wkVal / 20) * pw;
      const Y = p => P.t + (pMax - p) / (pMax - pMin) * (ph * 0.78); // top 78% for price, bottom 22% for shares bars

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + (ph * 0.78) * i / 4, v = pMax - (pMax - pMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 5, 10, 15, 20].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '周', X(v), H - P.b + 16);
      });

      // Bottom share position histogram (0 to 100k shares)
      const barBase = H - P.b, barMaxH = ph * 0.20;
      const barW = Math.max(2, pw / 22);
      for (let wIdx = 0; wIdx <= wk; wIdx++) {
        const rec = sim.log[wIdx * 5];
        const bh = (rec.shares / 100000) * barMaxH;
        x.fillStyle = 'rgba(26,115,232,.22)';
        x.fillRect(X(wIdx) - barW / 2, barBase - bh, barW, bh);
      }
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText('持股仓位 (0–10万股)', P.l + 4, barBase - barMaxH - 2);

      // Strike K=50 line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(P.l, Y(50)); x.lineTo(w - P.r, Y(50)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('执行价 K=$50', w - P.r - 4, Y(50) - 5);

      // Pale full path preview
      x.strokeStyle = 'rgba(26,115,232,.22)'; x.lineWidth = 1.8; x.beginPath();
      for (let i = 0; i <= 100; i++) i ? x.lineTo(X(i / 5), Y(prices[i])) : x.moveTo(X(0), Y(prices[0]));
      x.stroke();

      // Active path up to current week
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= idx; i++) i ? x.lineTo(X(i / 5), Y(prices[i])) : x.moveTo(X(0), Y(prices[0]));
      x.stroke();

      // Rebalance buy (green ▲) / sell (red ▼) markers up to current week
      for (let i = 0; i <= idx; i++) {
        const tr = sim.log[i].trade;
        if (Math.abs(tr) < 500 || (cfg.step === 1 && i % 5 !== 0 && i !== idx)) continue;
        const mx = X(i / 5), my = Y(prices[i]);
        x.fillStyle = tr > 0 ? '#137333' : '#c5221f';
        x.beginPath();
        if (tr > 0) { x.moveTo(mx, my - 8); x.lineTo(mx - 4.5, my - 1); x.lineTo(mx + 4.5, my - 1); }
        else { x.moveTo(mx, my + 8); x.lineTo(mx - 4.5, my + 1); x.lineTo(mx + 4.5, my + 1); }
        x.closePath(); x.fill();
      }

      // Current week dot & pill
      const cx = X(wk), cy = Y(cur.S);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cy, `第${wk}周 $${cur.S.toFixed(2)} · 持股${(cur.shares / 10000).toFixed(1)}万`, w, P.l, P.r, '#1a73e8');
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = $('c19-dplay'); if (b) b.textContent = '▶ 播放 20 周对冲过程';
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c19type]').forEach(b => b.onclick = () => {
      optType = b.dataset.c19type;
      document.querySelectorAll('[data-c19type]').forEach(el => el.classList.toggle('on', el === b));
      drawGreeks();
    });
    document.querySelectorAll('[data-c19g]').forEach(b => b.onclick = () => {
      activeGreek = b.dataset.c19g;
      document.querySelectorAll('[data-c19g]').forEach(el => el.classList.toggle('play', el === b));
      drawGreeks();
    });
    $('c19-pre1').onclick = () => { $('c19-s').value = 49; $('c19-t').value = 20; $('c19-sig').value = 20; drawGreeks(); };
    $('c19-pre2').onclick = () => { $('c19-s').value = 50; $('c19-t').value = 1; $('c19-sig').value = 20; drawGreeks(); };
    $('c19-pre3').onclick = () => { $('c19-s').value = 50; $('c19-t').value = 52; $('c19-sig').value = 20; drawGreeks(); };
    ['c19-s', 'c19-t', 'c19-sig'].forEach(id => $(id).oninput = drawGreeks);

    // Bind Tab 2
    $('c19-dplay').onclick = () => {
      if (playTimer) { stopPlay(); return; }
      $('c19-wk').value = 0; drawHedgeSim();
      $('c19-dplay').textContent = '⏸ 暂停播放';
      playTimer = setInterval(() => {
        let wVal = +$('c19-wk').value + 1;
        if (wVal > 20) { stopPlay(); return; }
        $('c19-wk').value = wVal; drawHedgeSim();
      }, 320);
    };
    $('c19-p192').onclick = () => { stopPlay(); currentPathName = '表 19-2 实值路径'; finePath = buildFinePath(PATH_192, 192); $('c19-wk').value = 20; drawHedgeSim(); };
    $('c19-p193').onclick = () => { stopPlay(); currentPathName = '表 19-3 虚值路径'; finePath = buildFinePath(PATH_193, 193); $('c19-wk').value = 20; drawHedgeSim(); };
    $('c19-prnd').onclick = () => { stopPlay(); currentPathName = '随机模拟路径'; finePath = buildFinePath(generateRandomWeekly(), Math.floor(Math.random() * 10000)); $('c19-wk').value = 20; drawHedgeSim(); };
    ['c19-wk', 'c19-freq'].forEach(id => $(id).oninput = () => { stopPlay(); drawHedgeSim(); });

    // Direct touch scrubbing
    bindChartScrub('c19-cv1', () => ({ padL: 56, padR: 16, min: 25, max: 75, step: 0.5 }), v => { $('c19-s').value = v; drawGreeks(); });
    bindChartScrub('c19-cv2', () => ({ padL: 50, padR: 16, min: 0, max: 20, step: 1 }), v => { stopPlay(); $('c19-wk').value = v; drawHedgeSim(); });

    this.cleanup = stopPlay;
    this.onResize = () => { drawGreeks(); drawHedgeSim(); };
    this.onResize();
  }
};
