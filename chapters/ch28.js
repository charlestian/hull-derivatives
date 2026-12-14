// 第28章：鞅与测度（换尺子计价单位变换器 + T-远期测度消解随机利率演示）
window.LAB_CHAPTERS.ch28 = {
  badge: "2个实验",
  shortTitle: "第28章 · 鞅与测度",
  html: `
  <div class="ch-banner">
    <h2>第28章 · 鞅与测度（Martingales & Measures）</h2>
    <p>亲手切换“美元现金 / 零息债券 / 标的股票”三把尺子看资产漂移如何被熨平为鞅，再体验 T-远期测度一键消解随机利率的魔法</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c28-p1">① 换尺子看世界：计价单位变换器</button>
    <button class="tab" data-t="c28-p2">② T-远期测度消解随机利率演示</button>
  </div>

  <!-- TAB 1: NUMERAIRE TRANSFORMER -->
  <section id="c28-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c28-t1title">相对价格路径 f(t)/g(t) 与期望均值线</h3>
          <span class="scrub-chip">👆 左右滑动查看时刻 t</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前尺子（计价单位）</div><div class="nm b" id="c28-knum">美元现金 $1</div></div>
          <div class="metric"><div class="lb">相对价格漂移率</div><div class="nm r" id="c28-kdrift">+12.0%/年</div></div>
          <div class="metric"><div class="lb">是否为鞅（零漂移）</div><div class="nm r" id="c28-kmart">✕ 向上飘</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c28-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>8 条相对价格随机路径 f(t)/g(t)</span>
          <span><i class="dot" style="background:#1a73e8"></i>理论期望均值 E[f(t)/g(t)]</span>
          <span><i class="dot" style="background:#137333"></i>水平鞅基准线 f(0)/g(0)</span>
        </div>
        <div class="insight" id="c28-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📏 选择你的尺子（Numeraire）与测度</h3></div>
        <div class="chips">
          <button class="chip play" data-c28mode="real">💵 美元现金（现实世界 P）</button>
          <button class="chip" data-c28mode="rn">🏦 货币账户 B(t)（风险中性 Q）</button>
          <button class="chip" data-c28mode="fwd">📜 零息债 P(t,T)（T-远期测度）</button>
          <button class="chip" data-c28mode="stock">📈 标的股票 S(t)（股票测度）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 现实世界股票预期回报率 μ</span><span class="val-pill" id="c28-muv">12.0%</span></div><input type="range" id="c28-mu" min="4" max="20" step="0.5" value="12"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 无风险利率 r</span><span class="val-pill" id="c28-rv">5.0%</span></div><input type="range" id="c28-r" min="1" max="10" step="0.5" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 股票年化波动率 σ</span><span class="val-pill" id="c28-sigv">22%</span></div><input type="range" id="c28-sig" min="10" max="45" step="1" value="22"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 检查时间 t（0 – 2 年）</span><span class="val-pill" id="c28-tv">1.50 年</span></div><input type="range" id="c28-t" min="0" max="2.0" step="0.05" value="1.50"></div>
        <div class="step-card">
          <div class="step-badge">Q</div>
          <div><b>一键顿悟：</b>在现实世界里股票均值一路飙升（不是鞅）；一旦切换到<b>对应的等价鞅测度</b>并用尺子 g(t) 标价，蓝色期望均值线瞬间被<b>拉平与绿线重合</b>——这就是 <b>f₀/g₀ = E_g[f_T/g_T]</b>！</div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: T-FORWARD MEASURE VS STOCHASTIC RATES -->
  <section id="c28-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>随机利率下的看涨期权价 vs 股利相关性 ρ(S, r)</h3>
          <span class="scrub-chip">👆 左右滑动股-利相关性 ρ</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">传统恒定利率 BSM 价</div><div class="nm" id="c28-kbsm">$23.16</div></div>
          <div class="metric"><div class="lb">T-远期测度精确价</div><div class="nm b" id="c28-kfwd">$24.38</div></div>
          <div class="metric"><div class="lb">远期有效波动率 σ_F</div><div class="nm g" id="c28-ksigf">24.2%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c28-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>T-远期测度精确价（完美处理随机折现与相关性）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>忽略随机利率的朴素 BSM 价（水平虚线）</span>
        </div>
        <div class="insight g" id="c28-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🔬 T-远期测度消解随机利率（S₀=100 · K=100）</h3></div>
        <div class="chips">
          <button class="chip play" id="c28-pneg">📉 股涨债跌/利率升 (ρ=+0.5)</button>
          <button class="chip" id="c28-pzero">⚖️ 股利独立 (ρ=0.0)</button>
          <button class="chip" id="c28-ppos">🔄 股跌利率升 (ρ=-0.6)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 股价 S 与短期利率 r 的相关性 ρ(S,r)</span><span class="val-pill" id="c28-rhov">+0.50</span></div><input type="range" id="c28-rho" min="-0.85" max="0.85" step="0.05" value="0.50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📊 零息债价格波动率 σ_P（体现利率随机性）</span><span class="val-pill" id="c28-spv">8.0%</span></div><input type="range" id="c28-sp" min="0" max="18" step="0.5" value="8.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 股票波动率 σ_S</span><span class="val-pill" id="c28-ssv">20%</span></div><input type="range" id="c28-ss" min="10" max="40" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 期权到期期限 T（长端利率效应更猛！）</span><span class="val-pill" id="c28-t2v">5.0 年</span></div><input type="range" id="c28-t2" min="1" max="10" step="0.5" value="5.0"></div>
        <div class="step-card">
          <div class="step-badge">T</div>
          <div><b>为什么 T-远期测度是神技？</b><br>在 Q 测度下，E_Q[e^(-∫r dt)·(S_T−K)⁺] 因折现与赔付相关而算不动；换成 P(0,T) 作尺子后，公式瞬间变成 P(0,T)·E_T[(F_T−K)⁺]，所有利率波动与相关性直接浓缩进一句 <b>σ_F = √(σ_S² + σ_P² + 2ρ·σ_S·σ_P)</b>！</div>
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

    function blackCall(F, K, P0T, sig, T) {
      if (sig <= 1e-8 || T <= 1e-8) return P0T * Math.max(0, F - K);
      const sqT = Math.sqrt(T);
      const d1 = (Math.log(F / K) + 0.5 * sig * sig * T) / (sig * sqT);
      const d2 = d1 - sig * sqT;
      return P0T * (F * normCDF(d1) - K * normCDF(d2));
    }

    // Seeded shocks for Tab 1 (8 paths x 80 steps)
    function makePRNG(seed) {
      let a = seed >>> 0;
      return () => {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }
    const rnd = makePRNG(2801);
    const nrm = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, rnd()))) * Math.cos(2 * Math.PI * rnd());
    const STEPS = 80, NPATHS = 8;
    const shocks = Array.from({ length: NPATHS }, () => Array.from({ length: STEPS }, () => nrm()));

    let mode = 'real'; // 'real', 'rn', 'fwd', 'stock'

    function drawNumeraire() {
      const mu = +$('c28-mu').value / 100, r = +$('c28-r').value / 100, sig = +$('c28-sig').value / 100, tCur = +$('c28-t').value;
      ['c28-mu', 'c28-r', 'c28-sig', 'c28-t'].forEach(id => paintRange($(id)));

      $('c28-muv').textContent = (mu * 100).toFixed(1) + '%';
      $('c28-rv').textContent = (r * 100).toFixed(1) + '%';
      $('c28-sigv').textContent = (sig * 100).toFixed(0) + '%';
      $('c28-tv').textContent = tCur.toFixed(2) + ' 年';

      const T = 2.0, dt = T / STEPS;
      let drift = 0, vol = sig, x0 = 1.0, title = '', numName = '', isMart = true, story = '', storyCls = 'insight g';

      if (mode === 'real') {
        // S(t) / $1 in Real World P: drift = mu
        drift = mu; vol = sig; x0 = 100; isMart = false;
        title = '现实世界 P：美元现金量股票 S(t) / $1（明显向上漂移）';
        numName = '美元现金 $1';
        storyCls = 'insight r';
        story = `<b>✕ 不是鞅！</b>在现实世界里拿美元现金量股票，股票每年以 <b>μ = ${(mu * 100).toFixed(1)}%</b> 向上漂移（包含 ${((mu - r) * 100).toFixed(1)}% 风险溢价），t = ${tCur.toFixed(2)} 年期望值已飘到 <b>$${(100 * Math.exp(mu * tCur)).toFixed(1)}</b>，不能直接拿来折现定价！`;
      } else if (mode === 'rn') {
        // S(t) / B(t) in Risk-Neutral Q: drift = 0!
        drift = 0; vol = sig; x0 = 100; isMart = true;
        title = '风险中性测度 Q：货币账户量股票 S(t) / B(t)（被拉平为鞅！）';
        numName = '货币账户 B(t)';
        storyCls = 'insight g';
        story = `<b>✓ 完美零漂移鞅！</b>把风险溢价抹掉换成 Q 测度，再除以持续滚利息的货币账户 B(t) = e^(rt)，折现后股价的期望均值线死死贴在 <b>100.0</b> 水平线上——明天的期望永远等于今天！`;
      } else if (mode === 'fwd') {
        // F(t,T) = S(t) / P(t,T) in T-Forward measure: initial F0 = S0 * e^{rT}, drift = 0!
        drift = 0; vol = sig; x0 = 100 * Math.exp(r * T); isMart = true;
        title = 'T-远期测度 Q^T：零息债量股票 F(t,T) = S(t)/P(t,T)（远期价即鞅！）';
        numName = '零息债 P(t,T)';
        storyCls = 'insight g';
        story = `<b>✓ 远期价格就是鞅！</b>用 2 年期零息债券 P(t,T) 当尺子，资产相对价格正好就是远期价 <b>F₀ = $${x0.toFixed(1)}</b>。在 T-远期测度下它的漂移率为 <b>0%</b>，所以 Black 公式才能直接对远期价定价！`;
      } else {
        // Stock numeraire: measure Zero-Coupon Bond P(t,T) in units of Stock S(t) -> P(t,T)/S(t) is a martingale under Stock measure Q^S!
        // Note: initial value = P(0,T)/S(0) * 100 = 100 * e^{-rT} (bond value per 100$ of stock)
        drift = 0; vol = -sig; x0 = 100 * Math.exp(-r * T); isMart = true;
        title = '股票测度 Q^S：拿股票当尺子量零息债 P(t,T)/S(t)（依然是鞅！）';
        numName = '标的股票 S(t)';
        storyCls = 'insight';
        story = `<b>✓ 万物皆可当尺子！</b>把标的股票 S(t) 设为尺子（记为 1），反向去量零息债券的相对价值 P(t,T)/S(t)。在股票测度下，经 Girsanov 漂移补偿 +σ² 后，相对债价的期望也精准拉平在 <b>${x0.toFixed(1)}</b>！`;
      }

      $('c28-t1title').textContent = title;
      $('c28-knum').textContent = numName;
      $('c28-kdrift').textContent = (drift > 0 ? '+' : '') + (drift * 100).toFixed(1) + '%/年';
      $('c28-kdrift').className = 'nm ' + (isMart ? 'g' : 'r');
      $('c28-kmart').textContent = isMart ? '✓ 是鞅 (平线)' : '✕ 非鞅 (上飘)';
      $('c28-kmart').className = 'nm ' + (isMart ? 'g' : 'r');
      const st = $('c28-story1'); st.className = storyCls; st.innerHTML = story;

      // Simulate paths
      const paths = shocks.map(zs => {
        const arr = [x0];
        for (let i = 0; i < STEPS; i++) {
          arr.push(arr[i] * Math.exp((drift - 0.5 * vol * vol) * dt + vol * Math.sqrt(dt) * zs[i]));
        }
        return arr;
      });
      const meanCurve = Array.from({ length: STEPS + 1 }, (_, i) => x0 * Math.exp(drift * (i * dt)));

      const { ctx: x, w, h: H } = prepCanvas('c28-cv1'), P = { l: 50, r: 18, t: 22, b: 30 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMin = x0 * 0.38, yMax = x0 * 1.95;
      const X = i => P.l + (i / STEPS) * pw;
      const Y = v => P.t + (yMax - Math.max(yMin, Math.min(yMax, v))) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 0.5, 1.0, 1.5, 2.0].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t.toFixed(1) + '年', X(t / T * STEPS), H - P.b + 16);
      });

      // Sample paths
      paths.forEach(pts => {
        x.strokeStyle = 'rgba(116,119,117,.28)'; x.lineWidth = 1.4; x.beginPath();
        pts.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v)));
        x.stroke();
      });

      // Martingale horizontal reference line at x0
      x.strokeStyle = '#137333'; x.setLineDash([6, 4]); x.lineWidth = 2;
      x.beginPath(); x.moveTo(P.l, Y(x0)); x.lineTo(w - P.r, Y(x0)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.textAlign = 'left'; x.fillText(`鞅水平基准 = ${x0.toFixed(1)}`, P.l + 6, Y(x0) + 14);

      // Theoretical E[X(t)] curve
      const lineCol = isMart ? '#137333' : '#c5221f';
      x.strokeStyle = lineCol; x.lineWidth = 3.2; x.beginPath();
      meanCurve.forEach((v, i) => i ? x.lineTo(X(i), Y(v)) : x.moveTo(X(i), Y(v)));
      x.stroke();

      // Current t cursor
      const idx = Math.round((tCur / T) * STEPS);
      const curMean = meanCurve[idx];
      const cx = X(idx), cy = Y(curMean);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = lineCol; x.beginPath(); x.arc(cx, cy, 6, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `t=${tCur.toFixed(2)}年 · 期望均值 ${curMean.toFixed(1)} (${isMart ? '零漂移!' : '上飘+' + ((curMean / x0 - 1) * 100).toFixed(0) + '%'})`, w, P.l, P.r, lineCol);
    }

    // ===== TAB 2: T-FORWARD MEASURE & STOCHASTIC RATES =====
    function drawFwdMeasure() {
      const rhoSr = +$('c28-rho').value, sigP = +$('c28-sp').value / 100, sigS = +$('c28-ss').value / 100, T = +$('c28-t2').value;
      ['c28-rho', 'c28-sp', 'c28-ss', 'c28-t2'].forEach(id => paintRange($(id)));

      $('c28-rhov').textContent = (rhoSr >= 0 ? '+' : '') + rhoSr.toFixed(2);
      $('c28-spv').textContent = (sigP * 100).toFixed(1) + '%';
      $('c28-ssv').textContent = (sigS * 100).toFixed(0) + '%';
      $('c28-t2v').textContent = T.toFixed(1) + ' 年';

      const S0 = 100, K = 100, r0 = 0.04;
      const P0T = Math.exp(-r0 * T);
      const F0 = S0 / P0T;

      // Bond price P moves opposite to interest rate r -> corr(S, P) = -rhoSr
      // Forward F = S / P -> sigF^2 = sigS^2 + sigP^2 - 2*corr(S,P)*sigS*sigP = sigS^2 + sigP^2 + 2*rhoSr*sigS*sigP
      const calcAt = rho => {
        const sigF = Math.sqrt(Math.max(1e-6, sigS * sigS + sigP * sigP + 2 * rho * sigS * sigP));
        const price = blackCall(F0, K, P0T, sigF, T);
        return { sigF, price };
      };

      const naiveBSM = blackCall(F0, K, P0T, sigS, T);
      const cur = calcAt(rhoSr);
      const diff = cur.price - naiveBSM;

      $('c28-kbsm').textContent = '$' + naiveBSM.toFixed(2);
      $('c28-kfwd').textContent = '$' + cur.price.toFixed(2);
      $('c28-ksigf').textContent = (cur.sigF * 100).toFixed(1) + '%';
      $('c28-ksigf').className = 'nm ' + (cur.sigF > sigS + 0.005 ? 'r' : (cur.sigF < sigS - 0.005 ? 'g' : 'b'));

      const st = $('c28-story2');
      if (sigP < 0.005) {
        st.className = 'insight g';
        st.innerHTML = `<b>📏 零利率波动（σ_P = 0%）：</b>利率变回常数，T-远期测度价与传统 BSM 价 <b>$${naiveBSM.toFixed(2)}</b> 完全重合！试着把债券波动率 σ_P 拉大看看差异！`;
      } else if (diff >= 0.05) {
        st.className = 'insight a';
        st.innerHTML = `<b>🔥 随机利率抬高了期权价 (+$${diff.toFixed(2)})！</b>当股价上涨伴随利率上升（债价跌），远期价格 F = S/P 被双重放大，有效波动率从 <b>${(sigS * 100).toFixed(0)}%</b> 升至 <b>${(cur.sigF * 100).toFixed(1)}%</b>，忽略随机利率会严重低估期权！`;
      } else if (diff <= -0.05) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 随机利率反而降低了期权价 ($${diff.toFixed(2)})！</b>股价涨时利率降（债价涨），分子 S 与分母 P 同向抵消，远期波动率被压低到 <b>${(cur.sigF * 100).toFixed(1)}%</b>！用 T-远期测度一行公式就能精准捕捉这种协方差效应。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 相关性接近抵消点：</b>T-远期测度价 <b>$${cur.price.toFixed(2)}</b> 与朴素 BSM 价 <b>$${naiveBSM.toFixed(2)}</b> 几乎相等。左右滑动 ρ 看看正负相关如何把价格掰弯！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c28-cv2'), P = { l: 50, r: 18, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const rMin = -0.85, rMax = 0.85;
      const pts = [];
      for (let i = 0; i <= 68; i++) {
        const rh = rMin + (rMax - rMin) * i / 68;
        pts.push({ rh, val: calcAt(rh).price });
      }
      const allY = pts.map(p => p.val).concat([naiveBSM]);
      const yMin = Math.max(0, Math.floor((Math.min(...allY) - 2) / 2) * 2);
      const yMax = Math.ceil((Math.max(...allY) + 2.5) / 2) * 2;
      const X = v => P.l + (v - rMin) / (rMax - rMin) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [-0.8, -0.4, 0, 0.4, 0.8].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v > 0 ? '+' : '') + v.toFixed(1), X(v), H - P.b + 16);
      });

      // Shaded wedge between T-Forward price and Naive BSM
      x.fillStyle = 'rgba(26,115,232,.11)'; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.rh), Y(p.val)) : x.moveTo(X(p.rh), Y(p.val)));
      x.lineTo(X(rMax), Y(naiveBSM)); x.lineTo(X(rMin), Y(naiveBSM)); x.closePath(); x.fill();

      // Naive BSM horizontal line
      x.strokeStyle = '#9aa0a6'; x.setLineDash([5, 4]); x.lineWidth = 2;
      x.beginPath(); x.moveTo(P.l, Y(naiveBSM)); x.lineTo(w - P.r, Y(naiveBSM)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`恒定利率 BSM = $${naiveBSM.toFixed(2)}`, P.l + 6, Y(naiveBSM) - 6);

      // T-Forward exact curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.rh), Y(p.val)) : x.moveTo(X(p.rh), Y(p.val)));
      x.stroke();

      // Current rho marker
      const cx = X(rhoSr), cy = Y(cur.price), yB = Y(naiveBSM);
      x.strokeStyle = '#f29900'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, yB); x.lineTo(cx, cy); x.stroke();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `ρ=${rhoSr >= 0 ? '+' : ''}${rhoSr.toFixed(2)} · 精确价 $${cur.price.toFixed(2)} (${diff >= 0 ? '+' : ''}$${diff.toFixed(2)})`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c28mode]').forEach(b => b.onclick = () => {
      mode = b.dataset.c28mode;
      document.querySelectorAll('[data-c28mode]').forEach(x => x.classList.toggle('play', x === b));
      drawNumeraire();
    });
    ['c28-mu', 'c28-r', 'c28-sig', 'c28-t'].forEach(id => $(id).oninput = drawNumeraire);

    // Bind Tab 2
    $('c28-pneg').onclick = () => { $('c28-rho').value = 0.50; $('c28-sp').value = 8.0; drawFwdMeasure(); };
    $('c28-pzero').onclick = () => { $('c28-rho').value = 0.00; $('c28-sp').value = 8.0; drawFwdMeasure(); };
    $('c28-ppos').onclick = () => { $('c28-rho').value = -0.60; $('c28-sp').value = 8.0; drawFwdMeasure(); };
    ['c28-rho', 'c28-sp', 'c28-ss', 'c28-t2'].forEach(id => $(id).oninput = drawFwdMeasure);

    // Scrubbing
    bindChartScrub('c28-cv1', () => ({ padL: 50, padR: 18, min: 0, max: 2.0, step: 0.05 }), v => { $('c28-t').value = v; drawNumeraire(); });
    bindChartScrub('c28-cv2', () => ({ padL: 50, padR: 18, min: -0.85, max: 0.85, step: 0.05 }), v => { $('c28-rho').value = v; drawFwdMeasure(); });

    this.onResize = () => { drawNumeraire(); drawFwdMeasure(); };
    this.onResize();
  }
};
