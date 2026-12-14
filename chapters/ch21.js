// 第21章：基本数值方法（蒙特卡洛收敛与对偶变量法 + 二叉树/三叉树/有限差分网格直观对比）
window.LAB_CHAPTERS.ch21 = {
  badge: "2个实验",
  shortTitle: "第21章 · 数值定价方法",
  html: `
  <div class="ch-banner">
    <h2>第21章 · 基本数值方法</h2>
    <p>亲眼见证蒙特卡洛 O(1/√M) 收敛与对偶变量法方差缩减威力，直观对比二叉树、三叉树与有限差分 PDE 网格</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c21-p1">① 蒙特卡洛收敛实验室（21.6–21.7）</button>
    <button class="tab" data-t="c21-p2">② 二叉树 vs 三叉树 vs 有限差分网格（21.1–21.8）</button>
  </div>

  <!-- TAB 1: MONTE CARLO CONVERGENCE & ANTITHETIC VARIATES -->
  <section id="c21-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>估计价收敛曲线 &amp; 95% 置信带（普通抽样 vs 对偶变量法）</h3>
          <span class="scrub-chip">👆 滑动路径数 M 看收敛</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">精确 BSM 理论价</div><div class="nm b" id="c21-mbsm">$14.23</div></div>
          <div class="metric"><div class="lb">普通 MC (±95%CI)</div><div class="nm r" id="c21-mstd">$14.51 ±0.82</div></div>
          <div class="metric"><div class="lb">对偶变量法 (±95%CI)</div><div class="nm g" id="c21-mant">$14.26 ±0.41</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c21-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1f1f1f"></i>精确 BSM 理论价</span>
          <span><i class="dot" style="background:#c5221f"></i>普通随机抽样（含浅红 95% 置信带）</span>
          <span><i class="dot" style="background:#137333"></i>对偶变量法 (ε, −ε)（更窄绿带）</span>
        </div>
        <div class="insight g" id="c21-st1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎲 欧式看涨期权蒙特卡洛调参（S₀=100, r=5%, T=1年）</h3></div>
        <div class="seg">
          <button class="sb on" data-c21mc="both">⚔️ 双线同屏对比</button>
          <button class="sb" data-c21mc="std">🔴 仅看普通抽样</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c21-reseed">🎲 换一批随机路径</button>
          <button class="chip" id="c21-m200">M = 200（粗糙）</button>
          <button class="chip" id="c21-m1000">M = 1000</button>
          <button class="chip" id="c21-m5000">M = 5000（精细）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 模拟路径数 M（对偶法用 M/2 对，算力相同！）</span><span class="val-pill" id="c21-mv">1000 条</span></div><input type="range" id="c21-m" min="50" max="5000" step="50" value="1000"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价 K（平值 = 100）</span><span class="val-pill" id="c21-kv">100 美元</span></div><input type="range" id="c21-k" min="80" max="125" step="5" value="100"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 标的年波动率 σ</span><span class="val-pill" id="c21-sv">30%</span></div><input type="range" id="c21-s" min="10" max="60" step="5" value="30"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>O(1/√M) 规律：</b>把 M 从 200 翻 4 倍到 800，误差只减半；但开启<b>对偶变量法</b>（每个 ε 配对 −ε）在不增加模拟路径总数的前提下，直接砍掉一大半方差！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: BINOMIAL VS TRINOMIAL VS FINITE DIFFERENCE -->
  <section id="c21-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c21-t2">书例 21-1 美式看跌期权：树形与 PDE 网格可视化</h3>
          <span class="scrub-chip">👆 左右拖动高亮倒推时间层</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前方法估值</div><div class="nm b" id="c21-gval">$4.49</div></div>
          <div class="metric"><div class="lb">基准精确价 (N=200)</div><div class="nm g" id="c21-gref">$4.28</div></div>
          <div class="metric"><div class="lb">提前行权节点 / 总节点</div><div class="nm a" id="c21-gnodes">3 / 21</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c21-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>继续持有节点（等待更有价值）</span>
          <span><i class="dot" style="background:#e37400"></i>提前行权最优节点（美式专属红利）</span>
          <span><i class="dot" style="background:#137333"></i>当前观察时间层（倒推连接线）</span>
        </div>
        <div class="insight" id="c21-st2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛠️ 三大网格武器对比（书例 21-1：S₀=K=50, r=10%, σ=40%, 5个月）</h3></div>
        <div class="chips">
          <button class="chip play" data-c21g="bin">🌳 CRR 二叉树</button>
          <button class="chip" data-c21g="tri">🌲 三叉树</button>
          <button class="chip" data-c21g="fd">🕸️ 隐式有限差分网格</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔢 时间步数 N（步数越多越逼近精确值 $4.28）</span><span class="val-pill" id="c21-nv">5 步（书例）</span></div><input type="range" id="c21-n" min="3" max="12" step="1" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔍 倒推透视时间层 i（从到期 N 往回看至 0）</span><span class="val-pill" id="c21-iv">第 2 步</span></div><input type="range" id="c21-i" min="0" max="5" step="1" value="2"></div>
        <div class="step-card"><div class="step-badge">1</div><div><b>二叉树：</b>每点 2 分支，共 (N+1)(N+2)/2 个节点；经典直观，偶有奇偶步数锯齿振荡。</div></div>
        <div class="step-card"><div class="step-badge">2</div><div><b>三叉树：</b>每点 3 分支（上/平/下），收敛更平滑，数学上等价于显式有限差分法。</div></div>
        <div class="step-card"><div class="step-badge">3</div><div><b>有限差分网格：</b>固定矩形 (t, S) 网格，直接离散化 BSM 偏微分方程，隐式法无条件稳定且一步求出全股价区间的价格与希腊值！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    // Self-contained Normal CDF & BSM Call
    function normCdf(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const ax = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * ax);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
      return 0.5 * (1 + sign * y);
    }
    function bsmCall(S, K, r, sig, T) {
      const st = sig * Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / st;
      const d2 = d1 - st;
      return S * normCdf(d1) - K * Math.exp(-r * T) * normCdf(d2);
    }

    // Seedable PRNG (Mulberry32) + Box-Muller standard normals
    let seed = 202604;
    let normals = [];
    function genNormals(s) {
      let a = s >>> 0;
      const rand = () => {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      normals = new Float64Array(5000);
      for (let i = 0; i < 5000; i += 2) {
        const u1 = Math.max(1e-12, rand()), u2 = rand();
        const r = Math.sqrt(-2 * Math.log(u1));
        normals[i] = r * Math.cos(2 * Math.PI * u2);
        normals[i + 1] = r * Math.sin(2 * Math.PI * u2);
      }
    }
    genNormals(seed);

    let mcMode = 'both'; // 'both' | 'std'

    function drawTab1() {
      const M = Math.max(50, Math.min(5000, Math.round(+$('c21-m').value / 50) * 50));
      $('c21-m').value = M;
      const K = +$('c21-k').value;
      const sig = +$('c21-s').value / 100;
      ['c21-m', 'c21-k', 'c21-s'].forEach(id => paintRange($(id)));

      const S0 = 100, r = 0.05, T = 1.0, disc = Math.exp(-r * T);
      const exact = bsmCall(S0, K, r, sig, T);
      const drift = (r - 0.5 * sig * sig) * T;
      const volT = sig * Math.sqrt(T);

      // Compute running series at checkpoints up to 5000
      const pts = [];
      let sumS = 0, sqS = 0;
      let sumA = 0, sqA = 0;
      let curStd = { mean: exact, ci: 0 }, curAnt = { mean: exact, ci: 0 };

      for (let i = 1; i <= 5000; i++) {
        const z = normals[i - 1];
        const p1 = disc * Math.max(S0 * Math.exp(drift + volT * z) - K, 0);
        sumS += p1; sqS += p1 * p1;

        // Antithetic uses pairs (z_k, -z_k): at i = 2k, we have k pairs = i total evaluations
        if (i % 2 === 0) {
          const k = i / 2;
          const zk = normals[k - 1];
          const pa = disc * Math.max(S0 * Math.exp(drift + volT * zk) - K, 0);
          const pb = disc * Math.max(S0 * Math.exp(drift - volT * zk) - K, 0);
          const avg = 0.5 * (pa + pb);
          sumA += avg; sqA += avg * avg;

          if (i % 50 === 0) {
            const mS = sumS / i;
            const vS = Math.max(0, sqS / i - mS * mS);
            const ciS = 1.96 * Math.sqrt(vS / i);

            const mA = sumA / k;
            const vA = Math.max(0, sqA / k - mA * mA);
            const ciA = 1.96 * Math.sqrt(vA / k);
            pts.push({ m: i, mS, ciS, mA, ciA });
            if (i === M) {
              curStd = { mean: mS, ci: ciS, varOne: vS };
              curAnt = { mean: mA, ci: ciA, varPair: vA };
            }
          }
        }
      }

      const vrRatio = curAnt.ci > 1e-6 ? Math.pow(curStd.ci / curAnt.ci, 2) : 1;

      $('c21-mv').textContent = M + ' 条';
      $('c21-kv').textContent = K + ' 美元';
      $('c21-sv').textContent = Math.round(sig * 100) + '%';
      $('c21-mbsm').textContent = '$' + exact.toFixed(2);
      $('c21-mstd').textContent = `$${curStd.mean.toFixed(2)} ±${curStd.ci.toFixed(2)}`;
      $('c21-mant').textContent = `$${curAnt.mean.toFixed(2)} ±${curAnt.ci.toFixed(2)}`;

      const st = $('c21-st1');
      st.className = 'insight g';
      st.innerHTML = `<b>📊 在 M = ${M} 条模拟路径下：</b>精确 BSM 理论价为 <b>$${exact.toFixed(2)}</b>。普通蒙特卡洛估计 <b>$${curStd.mean.toFixed(2)}</b>（95% 置信半宽 ±$${curStd.ci.toFixed(2)}）；而同样算力的<b>对偶变量法</b>估计 <b>$${curAnt.mean.toFixed(2)}</b>（半宽仅 ±$${curAnt.ci.toFixed(2)}），<b>方差缩减约 ${vrRatio.toFixed(1)} 倍</b>（相当于白赚 ${vrRatio.toFixed(1)} 倍的算力）！`;

      const { ctx: x, w, h: H } = prepCanvas('c21-cv1');
      const P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const mMin = 50, mMax = 5000;
      let span = Math.max(1.8, exact * 0.22);
      for (const p of pts) {
        if (p.m >= 150) span = Math.max(span, Math.abs(p.mS - exact) + p.ciS * 1.05);
      }
      span = Math.min(span, Math.max(4, exact * 0.55));
      const yMin = Math.max(0, exact - span), yMax = exact + span;
      const X = v => P.l + (v - mMin) / (mMax - mMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, val = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + val.toFixed(1), P.l - 6, yy + 4);
      }
      [50, 1000, 2000, 3000, 4000, 5000].forEach(m => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(String(m), X(m), H - P.b + 16);
      });

      // Helper to draw CI ribbon
      const drawBand = (getMean, getCi, fill) => {
        x.fillStyle = fill; x.beginPath();
        pts.forEach((p, idx) => {
          const yy = Math.max(P.t, Math.min(H - P.b, Y(getMean(p) + getCi(p))));
          idx ? x.lineTo(X(p.m), yy) : x.moveTo(X(p.m), yy);
        });
        for (let idx = pts.length - 1; idx >= 0; idx--) {
          const p = pts[idx];
          const yy = Math.max(P.t, Math.min(H - P.b, Y(getMean(p) - getCi(p))));
          x.lineTo(X(p.m), yy);
        }
        x.closePath(); x.fill();
      };

      drawBand(p => p.mS, p => p.ciS, 'rgba(197,34,31,.11)');
      if (mcMode === 'both') drawBand(p => p.mA, p => p.ciA, 'rgba(19,115,51,.16)');

      // Exact BSM line
      x.strokeStyle = '#1f1f1f'; x.setLineDash([5, 4]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(P.l, Y(exact)); x.lineTo(w - P.r, Y(exact)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#1f1f1f'; x.textAlign = 'right'; x.fillText(`BSM 精确解 $${exact.toFixed(2)}`, w - P.r - 4, Y(exact) - 5);

      // Standard MC line
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.0; x.beginPath();
      pts.forEach((p, idx) => {
        const yy = Math.max(P.t, Math.min(H - P.b, Y(p.mS)));
        idx ? x.lineTo(X(p.m), yy) : x.moveTo(X(p.m), yy);
      });
      x.stroke();

      // Antithetic MC line
      if (mcMode === 'both') {
        x.strokeStyle = '#137333'; x.lineWidth = 2.6; x.beginPath();
        pts.forEach((p, idx) => {
          const yy = Math.max(P.t, Math.min(H - P.b, Y(p.mA)));
          idx ? x.lineTo(X(p.m), yy) : x.moveTo(X(p.m), yy);
        });
        x.stroke();
      }

      // Active cursor at M
      const cx = X(M);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      const yS = Math.max(P.t, Math.min(H - P.b, Y(curStd.mean)));
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, yS, 5.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();

      if (mcMode === 'both') {
        const yA = Math.max(P.t, Math.min(H - P.b, Y(curAnt.mean)));
        x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yA, 6, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, yA, `M=${M} · 对偶 $${curAnt.mean.toFixed(2)} vs 普通 $${curStd.mean.toFixed(2)}`, w, P.l, P.r, '#137333');
      } else {
        drawPill(x, cx, yS, `M=${M} · 普通 MC $${curStd.mean.toFixed(2)} (±${curStd.ci.toFixed(2)})`, w, P.l, P.r, '#c5221f');
      }
    }

    // ===== TAB 2: BINOMIAL vs TRINOMIAL vs FINITE DIFFERENCE (Hull Example 21-1) =====
    // Example 21-1: S0=50, K=50, r=0.10, sig=0.40, T=5/12, American Put
    const EX = { S0: 50, K: 50, r: 0.10, sig: 0.40, T: 5 / 12 };
    let gridType = 'bin'; // 'bin' | 'tri' | 'fd'

    function solveBinomial(N) {
      const dt = EX.T / N, u = Math.exp(EX.sig * Math.sqrt(dt)), d = 1 / u;
      const a = Math.exp(EX.r * dt), p = (a - d) / (u - d), disc = Math.exp(-EX.r * dt);
      const cols = [];
      for (let i = 0; i <= N; i++) {
        const col = [];
        for (let j = 0; j <= i; j++) {
          col.push({ S: EX.S0 * Math.pow(u, j) * Math.pow(d, i - j), val: 0, early: false });
        }
        cols.push(col);
      }
      for (let j = 0; j <= N; j++) cols[N][j].val = Math.max(EX.K - cols[N][j].S, 0);
      let earlyCnt = 0;
      for (let i = N - 1; i >= 0; i--) {
        for (let j = 0; j <= i; j++) {
          const cont = disc * (p * cols[i + 1][j + 1].val + (1 - p) * cols[i + 1][j].val);
          const intr = Math.max(EX.K - cols[i][j].S, 0);
          cols[i][j].val = Math.max(cont, intr);
          cols[i][j].early = intr > cont + 1e-6;
          if (cols[i][j].early) earlyCnt++;
        }
      }
      return { cols, price: cols[0][0].val, earlyCnt, totalNodes: (N + 1) * (N + 2) / 2, u, d, p };
    }

    function solveTrinomial(N) {
      const dt = EX.T / N, dx = EX.sig * Math.sqrt(3 * dt), u = Math.exp(dx), d = 1 / u;
      const nu = EX.r - 0.5 * EX.sig * EX.sig;
      const pu = 0.5 * ((EX.sig * EX.sig * dt + nu * nu * dt * dt) / (dx * dx) + (nu * dt) / dx);
      const pd = 0.5 * ((EX.sig * EX.sig * dt + nu * nu * dt * dt) / (dx * dx) - (nu * dt) / dx);
      const pm = 1 - pu - pd;
      const disc = Math.exp(-EX.r * dt);
      const cols = [];
      for (let i = 0; i <= N; i++) {
        const col = [];
        for (let j = -i; j <= i; j++) {
          col.push({ S: EX.S0 * Math.exp(j * dx), val: 0, early: false, j });
        }
        cols.push(col);
      }
      cols[N].forEach(nd => { nd.val = Math.max(EX.K - nd.S, 0); });
      let earlyCnt = 0;
      for (let i = N - 1; i >= 0; i--) {
        for (let k = 0; k < cols[i].length; k++) {
          const cont = disc * (pd * cols[i + 1][k].val + pm * cols[i + 1][k + 1].val + pu * cols[i + 1][k + 2].val);
          const intr = Math.max(EX.K - cols[i][k].S, 0);
          cols[i][k].val = Math.max(cont, intr);
          cols[i][k].early = intr > cont + 1e-6;
          if (cols[i][k].early) earlyCnt++;
        }
      }
      return { cols, price: cols[0][0].val, earlyCnt, totalNodes: (N + 1) * (N + 1), pu, pm, pd };
    }

    // Implicit Finite Difference on uniform S grid [0, 100] with M_S = 20 steps (dS = $5, matches Hull 21.8.1)
    function solveFD(N) {
      const M = 20, Smax = 100, dS = Smax / M, dt = EX.T / N;
      const cols = [];
      for (let i = 0; i <= N; i++) {
        const col = [];
        for (let j = 0; j <= M; j++) col.push({ S: j * dS, val: 0, early: false });
        cols.push(col);
      }
      for (let j = 0; j <= M; j++) cols[N][j].val = Math.max(EX.K - j * dS, 0);

      // Precompute tridiagonal coefficients for interior j = 1..M-1
      const a = new Array(M + 1), b = new Array(M + 1), c = new Array(M + 1);
      for (let j = 1; j < M; j++) {
        a[j] = 0.5 * EX.r * j * dt - 0.5 * EX.sig * EX.sig * j * j * dt;
        b[j] = 1 + EX.sig * EX.sig * j * j * dt + EX.r * dt;
        c[j] = -0.5 * EX.r * j * dt - 0.5 * EX.sig * EX.sig * j * j * dt;
      }

      let earlyCnt = 0;
      for (let i = N - 1; i >= 0; i--) {
        // Thomas algorithm for (M-1) interior unknowns
        const nInt = M - 1;
        const cp = new Array(nInt), dp = new Array(nInt);
        const rhs = new Array(nInt);
        for (let k = 0; k < nInt; k++) rhs[k] = cols[i + 1][k + 1].val;
        rhs[0] -= a[1] * EX.K; // lower boundary S=0 => Put = K
        rhs[nInt - 1] -= c[M - 1] * 0; // upper boundary S=Smax => Put = 0

        cp[0] = c[1] / b[1];
        dp[0] = rhs[0] / b[1];
        for (let k = 1; k < nInt; k++) {
          const j = k + 1;
          const denom = b[j] - a[j] * cp[k - 1];
          cp[k] = c[j] / denom;
          dp[k] = (rhs[k] - a[j] * dp[k - 1]) / denom;
        }
        const sol = new Array(nInt);
        sol[nInt - 1] = dp[nInt - 1];
        for (let k = nInt - 2; k >= 0; k--) sol[k] = dp[k] - cp[k] * sol[k + 1];

        cols[i][0].val = EX.K; cols[i][0].early = true;
        cols[i][M].val = 0;
        for (let j = 1; j < M; j++) {
          const cont = sol[j - 1];
          const intr = Math.max(EX.K - j * dS, 0);
          cols[i][j].val = Math.max(cont, intr);
          cols[i][j].early = intr > cont + 1e-6;
          if (cols[i][j].early) earlyCnt++;
        }
      }
      // S0 = 50 is exact index j = M / 2 = 10
      return { cols, price: cols[0][M / 2].val, earlyCnt, totalNodes: (N + 1) * (M + 1), M };
    }

    const REF_PRICE = solveBinomial(200).price; // ~4.28

    function drawTab2() {
      const N = Math.round(+$('c21-n').value);
      const iSlider = $('c21-i');
      iSlider.max = N;
      const curI = Math.max(0, Math.min(N, Math.round(+iSlider.value)));
      iSlider.value = curI;
      ['c21-n', 'c21-i'].forEach(id => paintRange($(id)));

      const res = gridType === 'bin' ? solveBinomial(N) : (gridType === 'tri' ? solveTrinomial(N) : solveFD(N));
      const err = res.price - REF_PRICE;

      $('c21-nv').textContent = N + (N === 5 ? ' 步（书例）' : ' 步');
      $('c21-iv').textContent = `第 ${curI} 层 (t=${(curI * EX.T / N * 12).toFixed(1)}月)`;
      $('c21-gval').textContent = '$' + res.price.toFixed(2);
      $('c21-gref').textContent = '$' + REF_PRICE.toFixed(2);
      $('c21-gnodes').textContent = `${res.earlyCnt} / ${res.totalNodes}`;

      const st = $('c21-st2');
      if (gridType === 'bin') {
        $('c21-t2').textContent = `CRR 二叉树（N=${N}步 · u=${res.u.toFixed(3)}, p=${res.p.toFixed(3)}）`;
        st.className = 'insight';
        st.innerHTML = `<b>🌳 CRR 二叉树：</b>N = ${N} 步算出美式看跌期权 <b>$${res.price.toFixed(2)}</b>（与精确基准 $${REF_PRICE.toFixed(2)} 偏差 ${err >= 0 ? '+' : ''}${err.toFixed(2)}）。图中橙色圆点就是<b>“立刻行权比继续持有更划算”</b>的节点（美式期权专属红利），共出现 <b>${res.earlyCnt}</b> 处！`;
      } else if (gridType === 'tri') {
        $('c21-t2').textContent = `三叉树（N=${N}步 · 上/平/下概率 ${res.pu.toFixed(2)}/${res.pm.toFixed(2)}/${res.pd.toFixed(2)}）`;
        st.className = 'insight g';
        st.innerHTML = `<b>🌲 三叉树（等价显式有限差分）：</b>每个节点连出 3 条分支，同样 N = ${N} 步时估值 <b>$${res.price.toFixed(2)}</b>（误差仅 ${err >= 0 ? '+' : ''}${err.toFixed(2)}），比同 N 二叉树收敛更快更稳！`;
      } else {
        $('c21-t2').textContent = `隐式有限差分矩形网格（时间 ${N} 步 × 股价 20 格，ΔS=$5）`;
        st.className = 'insight a';
        st.innerHTML = `<b>🕸️ 隐式有限差分（PDE 矩形网格）：</b>不再呈扇形展开，而是固定在 <b>S ∈ [0, 100]</b> 的矩形网格上逐层解三对角方程倒推！一次运行即可同时算出所有初始股价（$0 到 $100）对应的期权价与 Delta/Gamma，S₀=$50 处得 <b>$${res.price.toFixed(2)}</b>（且无条件稳定，永不发散）。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c21-cv2');
      const P = { l: 44, r: 18, t: 22, b: 30 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const X = i => P.l + (i / N) * pw;

      // Determine Y scale from S range in the grid
      let sMin = 1e9, sMax = 0;
      res.cols.forEach(c => c.forEach(nd => { sMin = Math.min(sMin, nd.S); sMax = Math.max(sMax, nd.S); }));
      sMin = Math.max(0, sMin * 0.92); sMax = sMax * 1.06;
      const Y = s => P.t + (sMax - s) / Math.max(1e-6, sMax - sMin) * ph;

      // Subtle Y-axis grid
      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '10.5px -apple-system, sans-serif';
      for (let k = 0; k <= 4; k++) {
        const sVal = sMax - (sMax - sMin) * k / 4;
        const yy = Y(sVal);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + sVal.toFixed(0), P.l - 5, yy + 3.5);
      }
      // Strike K=50 dashed line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(50)); x.lineTo(w - P.r, Y(50)); x.stroke(); x.setLineDash([]);

      // Time axis labels
      for (let i = 0; i <= N; i++) {
        if (N <= 8 || i % 2 === 0 || i === N) {
          x.fillStyle = i === curI ? '#137333' : '#747775';
          x.textAlign = 'center';
          x.fillText('t' + i, X(i), H - P.b + 15);
        }
      }

      // Draw edges
      for (let i = 0; i < N; i++) {
        const isHi = (i === curI);
        x.strokeStyle = isHi ? 'rgba(19,115,51,.55)' : '#d6dee8';
        x.lineWidth = isHi ? 1.8 : 1.0;
        const colA = res.cols[i], colB = res.cols[i + 1];
        if (gridType === 'bin') {
          for (let j = 0; j < colA.length; j++) {
            const x1 = X(i), y1 = Y(colA[j].S);
            x.beginPath();
            x.moveTo(x1, y1); x.lineTo(X(i + 1), Y(colB[j].S));
            x.moveTo(x1, y1); x.lineTo(X(i + 1), Y(colB[j + 1].S));
            x.stroke();
          }
        } else if (gridType === 'tri') {
          for (let k = 0; k < colA.length; k++) {
            const x1 = X(i), y1 = Y(colA[k].S);
            x.beginPath();
            x.moveTo(x1, y1); x.lineTo(X(i + 1), Y(colB[k].S));
            x.moveTo(x1, y1); x.lineTo(X(i + 1), Y(colB[k + 1].S));
            x.moveTo(x1, y1); x.lineTo(X(i + 1), Y(colB[k + 2].S));
            x.stroke();
          }
        } else {
          // FD rectangular grid lines + implicit stencil highlight on curI
          for (let j = 0; j < colA.length; j++) {
            x.beginPath(); x.moveTo(X(i), Y(colA[j].S)); x.lineTo(X(i + 1), Y(colB[j].S)); x.stroke();
          }
          x.beginPath(); x.moveTo(X(i), Y(colA[0].S)); x.lineTo(X(i), Y(colA[colA.length - 1].S)); x.stroke();
          if (i === N - 1) { x.beginPath(); x.moveTo(X(N), Y(colB[0].S)); x.lineTo(X(N), Y(colB[colB.length - 1].S)); x.stroke(); }
        }
      }

      // Vertical highlight strip for active time layer curI
      x.strokeStyle = 'rgba(19,115,51,.32)'; x.setLineDash([3, 3]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(X(curI), P.t); x.lineTo(X(curI), H - P.b); x.stroke(); x.setLineDash([]);

      // Draw nodes
      const showLabels = (N <= 6 && gridType === 'bin') || (N <= 4 && gridType === 'tri');
      const rDot = N <= 6 ? 5.0 : (N <= 9 ? 3.8 : 2.8);
      for (let i = 0; i <= N; i++) {
        res.cols[i].forEach(nd => {
          const cx = X(i), cy = Y(nd.S);
          const col = nd.early ? '#e37400' : (i === curI ? '#137333' : '#1a73e8');
          x.fillStyle = col;
          x.beginPath(); x.arc(cx, cy, i === curI ? rDot + 1.2 : rDot, 0, 6.29); x.fill();
          if (i === curI || nd.early) { x.strokeStyle = '#fff'; x.lineWidth = 1.4; x.stroke(); }
          if (showLabels) {
            x.fillStyle = nd.early ? '#b06000' : '#3c4043';
            x.font = '600 9.5px -apple-system, sans-serif';
            x.textAlign = 'center';
            x.fillText('$' + nd.val.toFixed(1), cx, cy - 8);
          }
        });
      }

      // Summary pill at curI
      const activeCol = res.cols[curI];
      const earlyHere = activeCol.filter(d => d.early).length;
      const midNode = activeCol[Math.floor(activeCol.length / 2)];
      drawPill(x, X(curI), Y(midNode.S), `第${curI}层 · ${activeCol.length}节点 (${earlyHere}个提前行权)`, w, P.l, P.r, '#137333');
    }

    // Bind Tab 1 controls
    document.querySelectorAll('[data-c21mc]').forEach(b => b.onclick = () => {
      mcMode = b.dataset.c21mc;
      document.querySelectorAll('[data-c21mc]').forEach(el => el.classList.toggle('on', el === b));
      drawTab1();
    });
    $('c21-reseed').onclick = () => { seed = (seed * 1664525 + 1013904223) >>> 0; genNormals(seed); drawTab1(); };
    $('c21-m200').onclick = () => { $('c21-m').value = 200; drawTab1(); };
    $('c21-m1000').onclick = () => { $('c21-m').value = 1000; drawTab1(); };
    $('c21-m5000').onclick = () => { $('c21-m').value = 5000; drawTab1(); };
    ['c21-m', 'c21-k', 'c21-s'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2 controls
    document.querySelectorAll('[data-c21g]').forEach(b => b.onclick = () => {
      gridType = b.dataset.c21g;
      document.querySelectorAll('[data-c21g]').forEach(el => el.classList.toggle('play', el === b));
      drawTab2();
    });
    ['c21-n', 'c21-i'].forEach(id => $(id).oninput = drawTab2);

    // Bind touch scrubbing on both canvases
    bindChartScrub('c21-cv1', () => ({ padL: 52, padR: 16, min: 50, max: 5000, step: 50 }), v => { $('c21-m').value = v; drawTab1(); });
    bindChartScrub('c21-cv2', () => ({ padL: 44, padR: 18, min: 0, max: +$('c21-n').value, step: 1 }), v => { $('c21-i').value = v; drawTab2(); });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
