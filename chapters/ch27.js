// 第27章：模型与数值算法（Heston 随机波动率微笑生成器 + Merton 跳跃扩散路径模拟器）
window.LAB_CHAPTERS.ch27 = {
  badge: "2个实验",
  shortTitle: "第27章 · 模型与数值算法",
  html: `
  <div class="ch-banner">
    <h2>第27章 · 模型与数值算法</h2>
    <p>拉动相关性 ρ 与波动率的波动率 ξ 亲手捏出股票左偏斜坡，再把平滑布朗运动和突发跳空崩盘放在一张图上硬碰硬</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c27-p1">① Heston 随机波动率微笑生成器</button>
    <button class="tab" data-t="c27-p2">② Merton 跳跃扩散路径模拟器</button>
  </div>

  <!-- TAB 1: HESTON SMILE & SKEW GENERATOR -->
  <section id="c27-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>Heston 隐含波动率曲线（S₀=100 · 长期均值 σ=20%）</h3>
          <span class="scrub-chip">👆 左右滑动查看各执行价 IV</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前检查执行价 K</div><div class="nm b" id="c27-kk">$85 (虚值看跌)</div></div>
          <div class="metric"><div class="lb">Heston 隐含波动率</div><div class="nm r" id="c27-kiv">25.8%</div></div>
          <div class="metric"><div class="lb">左偏斜率 (IV80−IV120)</div><div class="nm a" id="c27-kskew">+9.4%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c27-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#7627bb"></i>Heston 模型隐含波动率曲线</span>
          <span><i class="dot" style="background:#9aa0a6"></i>经典 BSM 恒定波动率（20% 水平线）</span>
        </div>
        <div class="insight" id="c27-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ Heston 随机波动率控制台</h3></div>
        <div class="chips">
          <button class="chip play" id="c27-prestock">📉 股市左偏斜坡 (ρ=-0.75)</button>
          <button class="chip" id="c27-prefx">😊 外汇对称微笑 (ρ=0.0)</button>
          <button class="chip" id="c27-precom">📈 商品右偏斜坡 (ρ=+0.45)</button>
          <button class="chip" id="c27-prebsm">📏 退化回 BSM (ξ=0.05)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 股价-波动率相关性 ρ（决定往哪歪！）</span><span class="val-pill" id="c27-rhov">-0.75</span></div><input type="range" id="c27-rho" min="-0.90" max="0.50" step="0.05" value="-0.75"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 波动率的波动率 ξ（决定微笑有多弯！）</span><span class="val-pill" id="c27-xiv">0.60</span></div><input type="range" id="c27-xi" min="0.05" max="0.90" step="0.05" value="0.60"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 期权剩余期限 T（年）</span><span class="val-pill" id="c27-tv">0.50 年</span></div><input type="range" id="c27-t" min="0.25" max="2.00" step="0.05" value="0.50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 检查执行价 K（现价 S₀ = 100）</span><span class="val-pill" id="c27-kv">$85</span></div><input type="range" id="c27-k" min="75" max="125" step="1" value="85"></div>
        <div class="step-card">
          <div class="step-badge">!</div>
          <div><b>核心机理：</b><b>ξ</b> 越大 → 尾部越肥，曲线越向上弯（微笑）；<b>ρ &lt; 0</b> → 股跌恐慌飙升，左端翘起、右端压低，变成陡峭的<b>股市左偏斜坡</b>！</div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: MERTON JUMP-DIFFUSION SIMULATOR -->
  <section id="c27-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>纯布朗运动 vs Merton 跳跃扩散（同源随机路径对比）</h3>
          <span class="scrub-chip">👆 左右滑动定位交易日</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">累计触发跳跃次数</div><div class="nm r" id="c27-kjcnt">2 次</div></div>
          <div class="metric"><div class="lb">纯布朗股价 (连续)</div><div class="nm" id="c27-kgbm">$106.2</div></div>
          <div class="metric"><div class="lb">跳跃扩散股价</div><div class="nm b" id="c27-kjmp">$79.4</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c27-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>纯 BSM 连续布朗运动（无跳空）</span>
          <span><i class="dot" style="background:#1a73e8"></i>Merton 跳跃扩散路径</span>
          <span><i class="dot" style="background:#c5221f"></i>突发跳跃瞬间（黑天鹅跳空）</span>
        </div>
        <div class="insight r" id="c27-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚡ 跳跃扩散发生器（S₀=100 · T=1年 · 252交易日）</h3></div>
        <div class="chips">
          <button class="chip play" id="c27-reseed">🎲 换一批随机路径</button>
          <button class="chip" id="c27-crash">💥 突发崩盘模式 (λ=2, -18%)</button>
          <button class="chip" id="c27-calm">🌊 关闭跳跃对比 (λ=0)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 年均跳跃频率 λ（次/年）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c27-lamv">2.0 次/年</span></div><input type="range" id="c27-lam" min="0" max="5.0" step="0.2" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📉 平均单次跳跃幅度 μ_J</span><span class="val-pill" id="c27-mujv">-16%</span></div><input type="range" id="c27-muj" min="-30" max="15" step="1" value="-16"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 平时连续扩散波动率 σ</span><span class="val-pill" id="c27-sigv">18%</span></div><input type="range" id="c27-sig" min="8" max="40" step="1" value="18"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 查看第几个交易日（0–252）</span><span class="val-pill" id="c27-dayv">第 252 日</span></div><input type="range" id="c27-day" min="0" max="252" step="1" value="252"></div>
        <div class="step-card">
          <div class="step-badge">J</div>
          <div><b>漂移补偿项 (−λk)：</b>为了维持风险中性，没发生跳跃的平时日子里，跳跃路径反而会比纯布朗运动<b>稍微多涨一点点</b>（补偿潜在暴跌风险），一旦黑天鹅落地瞬间断崖！</div>
        </div>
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

    function bsmCall(S, K, r, sig, T) {
      const sqT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqT);
      const d2 = d1 - sig * sqT;
      return S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
    }

    function impliedVolCall(price, S, K, r, T) {
      const intrinsic = Math.max(0, S - K * Math.exp(-r * T));
      if (price <= intrinsic + 1e-7) return 0.02;
      let lo = 0.02, hi = 1.5;
      for (let i = 0; i < 42; i++) {
        const mid = 0.5 * (lo + hi);
        if (bsmCall(S, K, r, mid, T) > price) hi = mid; else lo = mid;
      }
      return 0.5 * (lo + hi);
    }

    // Complex arithmetic helpers for Heston (1993) Lewis / Little-Trap characteristic function
    const cAdd = (a, b) => [a[0] + b[0], a[1] + b[1]];
    const cSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
    const cMul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
    const cDiv = (a, b) => {
      const d = b[0] * b[0] + b[1] * b[1] + 1e-30;
      return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
    };
    const cExp = a => { const e = Math.exp(Math.max(-60, Math.min(60, a[0]))); return [e * Math.cos(a[1]), e * Math.sin(a[1])]; };
    const cLog = a => [0.5 * Math.log(Math.max(1e-30, a[0] * a[0] + a[1] * a[1])), Math.atan2(a[1], a[0])];
    const cSqrt = a => {
      const r = Math.hypot(a[0], a[1]);
      const th = Math.atan2(a[1], a[0]) / 2;
      return [Math.sqrt(r) * Math.cos(th), Math.sqrt(r) * Math.sin(th)];
    };

    // Heston characteristic function of X = ln(S_T / F) using Albrecher "Little Heston Trap" formulation
    function hestonCF_X(z, T, kappa, theta, xi, rho, v0) {
      const iz = [-z[1], z[0]];
      const z2 = cMul(z, z);
      const b = cSub([kappa, 0], cMul([rho * xi, 0], iz));
      const d = cSqrt(cAdd(cMul(b, b), cMul([xi * xi, 0], cAdd(z2, iz))));
      const g = cDiv(cSub(b, d), cAdd(b, d));
      const expDT = cExp(cMul([-T, 0], d));
      const oneMinusGExp = cSub([1, 0], cMul(g, expDT));
      const oneMinusG = cSub([1, 0], g);
      const C = cMul([(kappa * theta) / (xi * xi), 0], cSub(cMul(cSub(b, d), [T, 0]), cMul([2, 0], cLog(cDiv(oneMinusGExp, oneMinusG)))));
      const D = cMul(cDiv(cSub(b, d), [xi * xi, 0]), cDiv(cSub([1, 0], expDT), oneMinusGExp));
      return cExp(cAdd(C, cMul(D, [v0, 0])));
    }

    // Lewis (2001) single-integral Heston curve with composite Simpson quadrature (CF precomputed once!)
    function makeHestonCurve(S, strikes, r, T, kappa, theta, xi, rho, v0) {
      const F = S * Math.exp(r * T);
      const segs = [[0, 2, 40], [2, 12, 60], [12, 60, 80]];
      const nodes = [];
      for (let s = 0; s < segs.length; s++) {
        const [a, b, N] = segs[s], h = (b - a) / N;
        for (let j = 0; j <= N; j++) {
          const u = a + j * h;
          const w = (h / 3) * (j === 0 || j === N ? 1 : (j % 2 === 1 ? 4 : 2));
          const phi = hestonCF_X([u, -0.5], T, kappa, theta, xi, rho, v0);
          nodes.push([u, w / (u * u + 0.25), phi[0], phi[1]]);
        }
      }
      const disc = Math.exp(-r * T);
      return strikes.map(K => {
        const logFK = Math.log(F / K);
        let integral = 0;
        for (let i = 0; i < nodes.length; i++) {
          const [u, wt, pr, pi] = nodes[i];
          const ang = u * logFK;
          integral += wt * (Math.cos(ang) * pr - Math.sin(ang) * pi);
        }
        const call = Math.max(Math.max(0, S - K * disc), disc * (F - (Math.sqrt(F * K) / Math.PI) * integral));
        return { K, iv: impliedVolCall(call, S, K, r, T) * 100 };
      });
    }

    // ===== TAB 1: HESTON SMILE =====
    function drawHeston() {
      const rho = +$('c27-rho').value, xi = +$('c27-xi').value, T = +$('c27-t').value, Kcur = +$('c27-k').value;
      ['c27-rho', 'c27-xi', 'c27-t', 'c27-k'].forEach(id => paintRange($(id)));

      $('c27-rhov').textContent = (rho >= 0 ? '+' : '') + rho.toFixed(2);
      $('c27-xiv').textContent = xi.toFixed(2);
      $('c27-tv').textContent = T.toFixed(2) + ' 年';
      $('c27-kv').textContent = '$' + Kcur;

      const S0 = 100, r = 0.03, kappa = 2.0, theta = 0.04, v0 = 0.04; // base vol = 20%
      const strikes = [];
      for (let K = 75; K <= 125; K += 2) strikes.push(K);
      const queryStrikes = strikes.concat([Kcur, 80, 120]);
      const allPts = makeHestonCurve(S0, queryStrikes, r, T, kappa, theta, xi, rho, v0);
      const pts = allPts.slice(0, strikes.length);
      const curIV = allPts[strikes.length].iv;
      const iv80 = allPts[strikes.length + 1].iv;
      const iv120 = allPts[strikes.length + 2].iv;
      const skew = iv80 - iv120;

      const labelK = Kcur < 98 ? '虚值看跌区' : (Kcur > 102 ? '虚值看涨区' : '平值区');
      $('c27-kk').textContent = `$${Kcur} (${labelK})`;
      $('c27-kiv').textContent = curIV.toFixed(1) + '%';
      $('c27-kiv').className = 'nm ' + (curIV > 22.5 ? 'r' : (curIV < 18 ? 'g' : 'b'));
      $('c27-kskew').textContent = (skew >= 0 ? '+' : '') + skew.toFixed(1) + '%';
      $('c27-kskew').className = 'nm ' + (skew > 2 ? 'r' : (skew < -2 ? 'a' : 'g'));

      const st = $('c27-story1');
      if (xi <= 0.1) {
        st.className = 'insight g';
        st.innerHTML = `<b>📏 退化为 BSM 平线：</b>波动率的波动率 ξ 接近 0，方差不再随机晃动，整条隐含波动率曲线被熨平在 <b>20.0%</b> 附近！`;
      } else if (rho <= -0.35) {
        st.className = 'insight r';
        st.innerHTML = `<b>📉 典型股票左偏斜坡（ρ = ${rho.toFixed(2)}）：</b>股跌时恐慌暴涨，左侧低执行价（防止崩盘的虚值看跌）隐含波动率飙升，左右斜率差高达 <b>+${skew.toFixed(1)}%</b>！`;
      } else if (rho >= 0.2) {
        st.className = 'insight a';
        st.innerHTML = `<b>📈 反向右偏斜坡（ρ = +${rho.toFixed(2)}）：</b>涨得越猛波动越疯（常见于暴涨大宗商品或逼空行情），右侧高执行价看涨期权隐含波动率反超左侧！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>😊 经典对称 U 型微笑（ρ ≈ 0）：</b>股价与波动率几乎无关，纯靠 ξ = ${xi.toFixed(2)} 制造对称肥尾——左右两端深度虚值期权的隐含波动率同步翘起！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c27-cv1'), P = { l: 50, r: 18, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 75, xMax = 125;
      const ivVals = pts.map(p => p.iv).concat([20]);
      const yMin = Math.max(5, Math.floor((Math.min(...ivVals) - 2.5) / 2) * 2);
      const yMax = Math.ceil((Math.max(...ivVals) + 3) / 2) * 2;
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0) + '%', P.l - 6, yy + 4);
      }
      [75, 85, 100, 115, 125].forEach(k => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + k + (k === 100 ? '(平值)' : ''), X(k), H - P.b + 16);
      });

      // Vertical ATM line
      x.strokeStyle = '#e0e4ea'; x.setLineDash([3, 3]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(X(100), P.t); x.lineTo(X(100), H - P.b); x.stroke(); x.setLineDash([]);

      // BSM flat 20% line
      x.strokeStyle = '#9aa0a6'; x.setLineDash([5, 4]); x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(P.l, Y(20)); x.lineTo(w - P.r, Y(20)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('BSM 恒定 20%', w - P.r - 4, Y(20) - 5);

      // Area under Heston curve
      const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
      grad.addColorStop(0, 'rgba(118,39,187,.18)'); grad.addColorStop(1, 'rgba(118,39,187,.01)');
      x.fillStyle = grad; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.K), Y(p.iv)) : x.moveTo(X(p.K), Y(p.iv)));
      x.lineTo(X(xMax), H - P.b); x.lineTo(X(xMin), H - P.b); x.closePath(); x.fill();

      // Heston smile curve
      x.strokeStyle = '#7627bb'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.K), Y(p.iv)) : x.moveTo(X(p.K), Y(p.iv)));
      x.stroke();

      // Current K cursor
      const cx = X(Kcur), cy = Y(curIV);
      x.strokeStyle = 'rgba(118,39,187,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(118,39,187,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#7627bb'; x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      const diff = curIV - 20;
      drawPill(x, cx, cy, `K=$${Kcur} · IV ${curIV.toFixed(1)}% (${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%)`, w, P.l, P.r, '#7627bb');
    }

    // ===== TAB 2: MERTON JUMP-DIFFUSION =====
    function makePRNG(seed) {
      let a = seed >>> 0;
      return () => {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    const DAYS = 252;
    let seedJ = 2702;
    let normZ = [], unifJ = [], sizeZ = [];
    function regenJumpShocks() {
      const rnd = makePRNG(seedJ);
      const nrm = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, rnd()))) * Math.cos(2 * Math.PI * rnd());
      normZ = Array.from({ length: DAYS }, () => nrm());
      unifJ = Array.from({ length: DAYS }, () => rnd());
      sizeZ = Array.from({ length: DAYS }, () => nrm());
    }
    regenJumpShocks();

    function drawJump() {
      const lam = +$('c27-lam').value, muJ = +$('c27-muj').value / 100, sig = +$('c27-sig').value / 100, day = +$('c27-day').value;
      ['c27-lam', 'c27-muj', 'c27-sig', 'c27-day'].forEach(id => paintRange($(id)));

      $('c27-lamv').textContent = lam.toFixed(1) + ' 次/年';
      $('c27-mujv').textContent = (muJ >= 0 ? '+' : '') + (muJ * 100).toFixed(0) + '%';
      $('c27-sigv').textContent = (sig * 100).toFixed(0) + '%';
      $('c27-dayv').textContent = `第 ${day} 日`;

      const S0 = 100, r = 0.04, dt = 1 / DAYS, sigJ = 0.07;
      // k = E[Y - 1] = exp(muJ + 0.5*sigJ^2) - 1
      const kMean = Math.exp(muJ + 0.5 * sigJ * sigJ) - 1;
      const gbm = [S0], jmp = [S0], jumps = [];

      for (let i = 0; i < DAYS; i++) {
        const dW = Math.sqrt(dt) * normZ[i];
        gbm.push(gbm[i] * Math.exp((r - 0.5 * sig * sig) * dt + sig * dW));
        let jMult = 1;
        // Poisson event probability lam*dt
        if (unifJ[i] < lam * dt) {
          const logJ = muJ + sigJ * sizeZ[i];
          jMult = Math.exp(logJ);
          jumps.push({ day: i + 1, before: jmp[i], after: jmp[i] * Math.exp((r - lam * kMean - 0.5 * sig * sig) * dt + sig * dW) * jMult, pct: (jMult - 1) * 100 });
        }
        jmp.push(jmp[i] * Math.exp((r - lam * kMean - 0.5 * sig * sig) * dt + sig * dW) * jMult);
      }

      const jumpsSoFar = jumps.filter(j => j.day <= day);
      $('c27-kjcnt').textContent = `${jumpsSoFar.length} 次`;
      $('c27-kgbm').textContent = '$' + gbm[day].toFixed(1);
      $('c27-kjmp').textContent = '$' + jmp[day].toFixed(1);
      $('c27-kjmp').className = 'nm ' + (jmp[day] < gbm[day] * 0.92 ? 'r' : 'b');

      const st = $('c27-story2');
      if (lam === 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>🌊 纯布朗运动（λ = 0）：</b>关闭跳跃后，蓝线与灰线 100% 重合——每天走势连续丝滑，永远不会出现突发跳空缺口。`;
      } else if (jumpsSoFar.length === 0) {
        st.className = 'insight';
        st.innerHTML = `<b>⏳ 暴风雨前的宁静（第 ${day} 日尚未触发跳跃）：</b>注意看蓝线反而在灰线上方！因为模型加入了风险中性漂移补偿 −λk，平时必须涨得更欢来抵消潜在崩盘。`;
      } else {
        const lastJ = jumpsSoFar[jumpsSoFar.length - 1];
        st.className = lastJ.pct < 0 ? 'insight r' : 'insight a';
        st.innerHTML = `<b>⚡ 截至第 ${day} 日已突发 ${jumpsSoFar.length} 次跳空！</b>最近一次在第 ${lastJ.day} 日瞬间跳幅 <b>${lastJ.pct >= 0 ? '+' : ''}${lastJ.pct.toFixed(1)}%</b>。这种一夜断崖让 Delta 对冲彻底来不及调仓，也是短期深虚值看跌期权昂贵的根源！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c27-cv2'), P = { l: 48, r: 18, t: 22, b: 30 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const allV = gbm.concat(jmp);
      const yMin = Math.max(15, Math.floor(Math.min(...allV) * 0.88 / 10) * 10);
      const yMax = Math.ceil(Math.max(...allV) * 1.12 / 10) * 10;
      const X = d => P.l + (d / DAYS) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 63, 126, 189, 252].forEach(d => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(d + '日', X(d), H - P.b + 16);
      });

      // Pale future preview
      x.strokeStyle = 'rgba(154,160,166,.28)'; x.lineWidth = 1.5; x.setLineDash([4, 4]); x.beginPath();
      gbm.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v))); x.stroke(); x.setLineDash([]);
      x.strokeStyle = 'rgba(26,115,232,.22)'; x.lineWidth = 1.8; x.beginPath();
      jmp.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v))); x.stroke();

      // Active GBM
      x.strokeStyle = '#747775'; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath();
      for (let i = 0; i <= day; i++) i ? x.lineTo(X(i), Y(gbm[i])) : x.moveTo(X(i), Y(gbm[i]));
      x.stroke(); x.setLineDash([]);

      // Active Jump-Diffusion
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6; x.beginPath();
      for (let i = 0; i <= day; i++) i ? x.lineTo(X(i), Y(jmp[i])) : x.moveTo(X(i), Y(jmp[i]));
      x.stroke();

      // Highlight jump vertical bars & markers
      jumpsSoFar.forEach(j => {
        const jx = X(j.day);
        x.strokeStyle = '#c5221f'; x.lineWidth = 3;
        x.beginPath(); x.moveTo(jx, Y(j.before)); x.lineTo(jx, Y(j.after)); x.stroke();
        x.fillStyle = '#c5221f'; x.beginPath(); x.arc(jx, Y(j.after), 4.5, 0, Math.PI * 2); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.stroke();
      });

      // Current day cursor
      const cx = X(day);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, Y(jmp[day]), 6, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Y(jmp[day]), `第${day}日 · 跳跃价 $${jmp[day].toFixed(1)} (纯布朗 $${gbm[day].toFixed(1)})`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    $('c27-prestock').onclick = () => { $('c27-rho').value = -0.75; $('c27-xi').value = 0.60; $('c27-t').value = 0.50; $('c27-k').value = 85; drawHeston(); };
    $('c27-prefx').onclick = () => { $('c27-rho').value = 0.00; $('c27-xi').value = 0.65; $('c27-t').value = 0.50; $('c27-k').value = 85; drawHeston(); };
    $('c27-precom').onclick = () => { $('c27-rho').value = 0.45; $('c27-xi').value = 0.60; $('c27-t').value = 0.50; $('c27-k').value = 115; drawHeston(); };
    $('c27-prebsm').onclick = () => { $('c27-rho').value = 0.00; $('c27-xi').value = 0.05; $('c27-t').value = 0.50; $('c27-k').value = 100; drawHeston(); };
    ['c27-rho', 'c27-xi', 'c27-t', 'c27-k'].forEach(id => $(id).oninput = drawHeston);

    // Bind Tab 2
    $('c27-reseed').onclick = () => { seedJ = (seedJ * 1664525 + 1013904223) >>> 0; regenJumpShocks(); drawJump(); };
    $('c27-crash').onclick = () => { $('c27-lam').value = 2.0; $('c27-muj').value = -18; $('c27-sig').value = 18; $('c27-day').value = 252; drawJump(); };
    $('c27-calm').onclick = () => { $('c27-lam').value = 0.0; $('c27-day').value = 252; drawJump(); };
    ['c27-lam', 'c27-muj', 'c27-sig', 'c27-day'].forEach(id => $(id).oninput = drawJump);

    // Scrubbing
    bindChartScrub('c27-cv1', () => ({ padL: 50, padR: 18, min: 75, max: 125, step: 1 }), v => { $('c27-k').value = v; drawHeston(); });
    bindChartScrub('c27-cv2', () => ({ padL: 48, padR: 18, min: 0, max: 252, step: 1 }), v => { $('c27-day').value = v; drawJump(); });

    this.onResize = () => { drawHeston(); drawJump(); };
    this.onResize();
  }
};
