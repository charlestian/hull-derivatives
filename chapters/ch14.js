// 第14章：维纳过程与伊藤引理（GBM 随机游走与 ±1σ/±2σ 锥形包络 + 波动率拖曳 -½σ² 演示器）
window.LAB_CHAPTERS.ch14 = {
  badge: "2个实验",
  shortTitle: "第14章 · 维纳过程与伊藤引理",
  html: `
  <div class="ch-banner">
    <h2>第14章 · 维纳过程与伊藤引理</h2>
    <p>直观感受股价几何布朗运动（GBM）的 √t 扩散锥，并亲眼看见伊藤引理 −½σ²“波动率拖曳”如何吃掉复利</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c14-p1">① 股价随机游走 (GBM) 路径模拟器</button>
    <button class="tab" data-t="c14-p2">② 波动率拖曳 −½σ² 直观演示器</button>
  </div>

  <!-- TAB 1: GBM PATH SIMULATOR -->
  <section id="c14-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>几何布朗运动 dS = μSdt + σSdz：蒙特卡洛路径 + ±1σ/±2σ 锥</h3>
          <span class="scrub-chip">👆 左右滑动时间点 t</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">t 时刻理论均值 E[S_t]</div><div class="nm g" id="c14-k1mean">$116.2</div></div>
          <div class="metric"><div class="lb">复利中位数 (含 −½σ²)</div><div class="nm b" id="c14-k1med">$111.1</div></div>
          <div class="metric"><div class="lb">±2σ 95% 覆盖区间</div><div class="nm a" id="c14-k1rng">$61 ~ $202</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c14-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>15 条随机抽样路径（主路径加粗）</span>
          <span><i class="dot" style="background:#137333"></i>算术均值 S₀e^(μt)</span>
          <span><i class="dot" style="background:#e37400"></i>复利中位数 S₀e^((μ−½σ²)t)</span>
        </div>
        <div class="insight" id="c14-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎲 GBM 随机过程控制台（起点 S₀ = $100）</h3></div>
        <div class="chips">
          <button class="chip play" id="c14-resample">🎲 重新抽样路径</button>
          <button class="chip" id="c14-play">▶ 播放时间推进</button>
          <button class="chip" id="c14-pre-book">📘 书例 14-3 (μ=15%, σ=30%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏱️ 观察时间点 t（年）</span><span class="val-pill" id="c14-tv">1.00 年</span></div><input type="range" id="c14-t" min="0.04" max="2.00" step="0.04" value="1.00"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 年化漂移率 μ（预期收益率）</span><span class="val-pill" id="c14-muv">+15%</span></div><input type="range" id="c14-mu" min="-10" max="30" step="1" value="15"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 年化波动率 σ（布朗噪音强度）</span><span class="val-pill" id="c14-sigv">30%</span></div><input type="range" id="c14-sig" min="5" max="60" step="1" value="30"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>注意看锥形喇叭口！</b>不确定性区间按 <b>√t</b> 向右上方不对称扩张（下方被 0 锁死、上方无限延展），这就是著名的<b>对数正态分布右偏</b>！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: VOLATILITY DRAG -1/2 σ^2 -->
  <section id="c14-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>为什么涨 50% 再跌 50% 会实亏 25%？伊藤引理 −½σ² 拖曳曲线</h3>
          <span class="scrub-chip">👆 左右滑动波动率 σ 看财富缩水</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">算术期望 vs 复利中位数年化</div><div class="nm b" id="c14-k2rate">10% vs -2.5%</div></div>
          <div class="metric"><div class="lb">T年后算术平均财富</div><div class="nm g" id="c14-k2arith">$271.8</div></div>
          <div class="metric"><div class="lb">T年后真实中位数财富</div><div class="nm r" id="c14-k2geom">$77.9</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c14-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>算术平均财富 $100·e^(μT)（不受波动影响）</span>
          <span><i class="dot" style="background:#c5221f"></i>几何复利中位数 $100·e^((μ−½σ²)T)（被波动狠狠拖垮！）</span>
        </div>
        <div class="insight r" id="c14-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 算术收益 vs 几何复利对比（本金 $100）</h3></div>
        <div class="chips">
          <button class="chip play" id="c14-d-50">💥 涨50%再跌50% (σ=50%)</button>
          <button class="chip" id="c14-d-calm">🛡️ 稳健蓝筹 (μ=10%, σ=15%)</button>
          <button class="chip" id="c14-d-wild">🎢 高波杠杆股 (μ=10%, σ=65%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 年化波动率 σ（主控）</span><span class="val-pill" id="c14-dsigv">50%</span></div><input type="range" id="c14-dsig" min="0" max="80" step="1" value="50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 算术预期年化收益率 μ</span><span class="val-pill" id="c14-dmuv">10%</span></div><input type="range" id="c14-dmu" min="0" max="25" step="1" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 复利投资年限 T</span><span class="val-pill" id="c14-dtv">10 年</span></div><input type="range" id="c14-dt" min="1" max="20" step="1" value="10"></div>
        <div class="trap-box" style="margin-top:8px;margin-bottom:0" id="c14-updown-box"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let seed = 42, playTimer = null;
    const STEPS = 100, NPATHS = 15, TMAX = 2.0;

    // Deterministic Mulberry32 PRNG + Box-Muller normal shocks
    function makeShocks(sd) {
      let a = sd >>> 0;
      const rand = () => {
        a = (a + 0x6D2B79F5) >>> 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      const paths = [];
      for (let p = 0; p < NPATHS; p++) {
        const z = new Float64Array(STEPS);
        for (let i = 0; i < STEPS; i += 2) {
          const u1 = Math.max(1e-7, rand()), u2 = rand();
          const r = Math.sqrt(-2 * Math.log(u1));
          z[i] = r * Math.cos(2 * Math.PI * u2);
          if (i + 1 < STEPS) z[i + 1] = r * Math.sin(2 * Math.PI * u2);
        }
        paths.push(z);
      }
      return paths;
    }

    let shocks = makeShocks(seed);

    // ===== TAB 1: GBM SIMULATOR =====
    function drawGBM() {
      const tCur = +$('c14-t').value, mu = +$('c14-mu').value / 100, sig = +$('c14-sig').value / 100;
      ['c14-t', 'c14-mu', 'c14-sig'].forEach(id => paintRange($(id)));

      const S0 = 100, dt = TMAX / STEPS, sqDt = Math.sqrt(dt);
      const drift = (mu - 0.5 * sig * sig);

      // Build price paths
      const prices = shocks.map(z => {
        const arr = new Float64Array(STEPS + 1);
        arr[0] = S0;
        for (let i = 0; i < STEPS; i++) {
          arr[i + 1] = arr[i] * Math.exp(drift * dt + sig * sqDt * z[i]);
        }
        return arr;
      });

      const idxCur = Math.min(STEPS, Math.max(1, Math.round(tCur / dt)));
      const meanT = S0 * Math.exp(mu * tCur);
      const medT = S0 * Math.exp(drift * tCur);
      const lo2T = S0 * Math.exp(drift * tCur - 2 * sig * Math.sqrt(tCur));
      const hi2T = S0 * Math.exp(drift * tCur + 2 * sig * Math.sqrt(tCur));

      $('c14-tv').textContent = tCur.toFixed(2) + ' 年';
      $('c14-muv').textContent = (mu >= 0 ? '+' : '') + Math.round(mu * 100) + '%';
      $('c14-sigv').textContent = Math.round(sig * 100) + '%';

      $('c14-k1mean').textContent = '$' + meanT.toFixed(1);
      $('c14-k1med').textContent = '$' + medT.toFixed(1);
      $('c14-k1rng').textContent = `$${lo2T.toFixed(0)} ~ $${hi2T.toFixed(0)}`;

      const heroPrice = prices[0][idxCur];
      const st = $('c14-story1');
      st.className = 'insight ' + (heroPrice >= S0 ? 'g' : 'a');
      st.innerHTML = `<b>🧭 t = ${tCur.toFixed(2)} 年剖面：</b>理论均值 <b>$${meanT.toFixed(1)}</b> 已高于复利中位数 <b>$${medT.toFixed(1)}</b>（差出 <b>$${(meanT - medT).toFixed(1)}</b>，全因少数暴涨路径拉高平均值！）；蓝粗主路径此刻位于 <b>$${heroPrice.toFixed(1)}</b>，95% 路径落在 [$${lo2T.toFixed(0)}, $${hi2T.toFixed(0)}] 锥内。`;

      const { ctx: x, w, h: H } = prepCanvas('c14-cv1');
      const P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const hiMax = Math.min(480, Math.max(180, S0 * Math.exp(drift * TMAX + 2.1 * sig * Math.sqrt(TMAX))));
      const yMin = 0, yMax = hiMax;
      const X = t => P.l + (t / TMAX) * pw;
      const Y = v => P.t + (yMax - Math.min(yMax, Math.max(0, v))) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax * (1 - i / 4), yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 0.5, 1.0, 1.5, 2.0].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t.toFixed(1) + '年', X(t), H - P.b + 16);
      });

      // ±2σ and ±1σ cones
      const drawBand = (k, fill) => {
        x.fillStyle = fill; x.beginPath();
        for (let i = 0; i <= STEPS; i++) {
          const t = i * dt, up = S0 * Math.exp(drift * t + k * sig * Math.sqrt(t));
          i ? x.lineTo(X(t), Y(up)) : x.moveTo(X(t), Y(up));
        }
        for (let i = STEPS; i >= 0; i--) {
          const t = i * dt, lo = S0 * Math.exp(drift * t - k * sig * Math.sqrt(t));
          x.lineTo(X(t), Y(lo));
        }
        x.closePath(); x.fill();
      };
      drawBand(2, 'rgba(26,115,232,.07)');
      drawBand(1, 'rgba(26,115,232,.11)');

      // S0 baseline
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(S0)); x.lineTo(w - P.r, Y(S0)); x.stroke(); x.setLineDash([]);

      // Monte Carlo paths (14 pale + 1 hero bold blue)
      for (let p = NPATHS - 1; p >= 0; p--) {
        const arr = prices[p];
        x.strokeStyle = p === 0 ? '#1a73e8' : 'rgba(26,115,232,.26)';
        x.lineWidth = p === 0 ? 2.4 : 1.1;
        x.beginPath();
        for (let i = 0; i <= idxCur; i++) {
          i ? x.lineTo(X(i * dt), Y(arr[i])) : x.moveTo(X(i * dt), Y(arr[i]));
        }
        x.stroke();
      }

      // Analytical Mean (dashed green) & Median (solid amber)
      x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const t = i * dt;
        i ? x.lineTo(X(t), Y(S0 * Math.exp(mu * t))) : x.moveTo(X(t), Y(S0 * Math.exp(mu * t)));
      }
      x.stroke(); x.setLineDash([]);

      x.strokeStyle = '#e37400'; x.lineWidth = 2;
      x.beginPath();
      for (let i = 0; i <= STEPS; i++) {
        const t = i * dt;
        i ? x.lineTo(X(t), Y(S0 * Math.exp(drift * t))) : x.moveTo(X(t), Y(S0 * Math.exp(drift * t)));
      }
      x.stroke();

      // Current time vertical cursor & hero dot
      const cx = X(tCur), cy = Y(heroPrice);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, Y(meanT), 4.5, 0, 6.29); x.fill();
      x.fillStyle = '#e37400'; x.beginPath(); x.arc(cx, Y(medT), 4.5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(26,115,232,.22)'; x.beginPath(); x.arc(cx, cy, 11, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 5.5, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `t=${tCur.toFixed(2)}年 · 路径 $${heroPrice.toFixed(1)} | 中位 $${medT.toFixed(1)}`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: VOLATILITY DRAG -1/2 σ^2 =====
    function drawDrag() {
      const sig = +$('c14-dsig').value / 100, mu = +$('c14-dmu').value / 100, T = +$('c14-dt').value;
      ['c14-dsig', 'c14-dmu', 'c14-dt'].forEach(id => paintRange($(id)));

      const dragRate = 0.5 * sig * sig;
      const geomRate = mu - dragRate;
      const arithW = 100 * Math.exp(mu * T);
      const geomW = 100 * Math.exp(geomRate * T);
      const lostW = arithW - geomW;

      $('c14-dsigv').textContent = Math.round(sig * 100) + '%';
      $('c14-dmuv').textContent = Math.round(mu * 100) + '%';
      $('c14-dtv').textContent = T + ' 年';

      $('c14-k2rate').textContent = `${(mu * 100).toFixed(0)}% vs ${(geomRate * 100).toFixed(1)}%`;
      $('c14-k2rate').className = 'nm ' + (geomRate >= 0 ? 'b' : 'r');
      $('c14-k2arith').textContent = '$' + arithW.toFixed(1);
      $('c14-k2geom').textContent = '$' + geomW.toFixed(1);
      $('c14-k2geom').className = 'nm ' + (geomW >= 100 ? 'g' : 'r');

      // Concrete "+x% then -x% = -x²%" coin-flip intuition box
      const pct = Math.round(sig * 100);
      const after2 = 100 * (1 + sig) * (1 - sig);
      const loss2 = 100 - after2;
      $('c14-updown-box').innerHTML = `<b>🎲 涨跌对称直觉（波动率 = ${pct}%）：</b><br>$100 先涨 <b>+${pct}%</b>（变 $${(100 * (1 + sig)).toFixed(0)}），再跌 <b>−${pct}%</b> → 仅剩 <b>$${after2.toFixed(1)}</b>！<br>算术平均收益 = <b>0%</b>，实际却凭空蒸发了 <b>−${loss2.toFixed(1)}%</b>（恰好 ≈ σ² = ${(sig * sig * 100).toFixed(1)}%，折合每年拖曳 <b>−½σ² = −${(dragRate * 100).toFixed(1)}%</b>）！`;

      const critSig = Math.sqrt(2 * mu) * 100;
      const st = $('c14-story2');
      if (geomRate < 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 波动率拖曳翻车（σ = ${pct}% &gt; 临界值 ${critSig.toFixed(1)}%）！</b>尽管每年算术期望高达 <b>+${(mu * 100).toFixed(0)}%</b>，但伊藤引理的 <b>−½σ² = −${(dragRate * 100).toFixed(1)}%</b> 已经彻底吞没收益！${T} 年后算术均值是 $${arithW.toFixed(0)}，可超过一半的投资者本金反而缩水到 <b>$${geomW.toFixed(1)}</b> 以下！`;
      } else if (sig < 0.18) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 低波动复利奇迹（σ = ${pct}%）：</b>−½σ² 损耗仅 <b>−${(dragRate * 100).toFixed(2)}%/年</b>，复利中位数 <b>$${geomW.toFixed(1)}</b> 紧跟算术均值 $${arithW.toFixed(1)}！这正是“低波稳健资产长期跑赢高波妖股”的数学根源。`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⚠️ 波动率正在悄悄抽血（−½σ² = −${(dragRate * 100).toFixed(1)}%/年）：</b>${T} 年下来，震荡吃掉了你 <b>$${lostW.toFixed(1)}</b> 的复利财富！如果波动率继续涨破 <b>${critSig.toFixed(1)}%</b>，复利中位数甚至会跌破 $100 本金！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c14-cv2');
      const P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = 0, sMax = 0.80;
      const yMax = Math.max(150, arithW * 1.18);
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax * (1 - i / 4), yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [0, 20, 40, 60, 80].forEach(p => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('σ=' + p + '%', X(p / 100), H - P.b + 16);
      });

      // $100 initial principal reference line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(100)); x.lineTo(w - P.r, Y(100)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText('初始本金 $100', P.l + 5, Y(100) - 5);

      // Shaded volatility drag loss area between arithmetic mean & geometric median
      x.fillStyle = 'rgba(197,34,31,.11)';
      x.beginPath();
      x.moveTo(X(sMin), Y(arithW)); x.lineTo(X(sMax), Y(arithW));
      for (let i = 80; i >= 0; i--) {
        const sv = i / 100;
        x.lineTo(X(sv), Y(100 * Math.exp((mu - 0.5 * sv * sv) * T)));
      }
      x.closePath(); x.fill();

      // Flat arithmetic mean line (green dashed)
      x.strokeStyle = '#137333'; x.lineWidth = 2.2; x.setLineDash([6, 4]);
      x.beginPath(); x.moveTo(X(sMin), Y(arithW)); x.lineTo(X(sMax), Y(arithW)); x.stroke(); x.setLineDash([]);

      // Drooping geometric median curve (blue above $100, red below $100)
      for (let i = 0; i < 80; i++) {
        const s1 = i / 100, s2 = (i + 1) / 100;
        const w1 = 100 * Math.exp((mu - 0.5 * s1 * s1) * T);
        const w2 = 100 * Math.exp((mu - 0.5 * s2 * s2) * T);
        x.strokeStyle = (w1 + w2) / 2 >= 100 ? '#1a73e8' : '#c5221f';
        x.lineWidth = 3;
        x.beginPath(); x.moveTo(X(s1), Y(w1)); x.lineTo(X(s2), Y(w2)); x.stroke();
      }

      // Vertical drag bar at current σ
      const cx = X(sig), yA = Y(arithW), yG = Y(geomW);
      const dotCol = geomW >= 100 ? '#1a73e8' : '#c5221f';
      x.strokeStyle = 'rgba(197,34,31,.65)'; x.lineWidth = 3.5;
      x.beginPath(); x.moveTo(cx, yA); x.lineTo(cx, yG); x.stroke();

      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yA, 4.5, 0, 6.29); x.fill();
      x.fillStyle = geomW >= 100 ? 'rgba(26,115,232,.2)' : 'rgba(197,34,31,.22)';
      x.beginPath(); x.arc(cx, yG, 12, 0, 6.29); x.fill();
      x.fillStyle = dotCol; x.beginPath(); x.arc(cx, yG, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, yG, `σ=${pct}% → 中位 $${geomW.toFixed(1)} (拖曳 -$${lostW.toFixed(0)})`, w, P.l, P.r, dotCol);
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = $('c14-play'); if (b) b.textContent = '▶ 播放时间推进';
    }

    // Bind Tab 1
    $('c14-resample').onclick = () => { seed += 17; shocks = makeShocks(seed); drawGBM(); };
    $('c14-play').onclick = () => {
      if (playTimer) { stopPlay(); return; }
      $('c14-t').value = 0.04; drawGBM();
      $('c14-play').textContent = '⏸ 暂停推进';
      playTimer = setInterval(() => {
        const nxt = +(+$('c14-t').value + 0.04).toFixed(2);
        if (nxt > 2.0) { stopPlay(); return; }
        $('c14-t').value = nxt; drawGBM();
      }, 65);
    };
    $('c14-pre-book').onclick = () => { stopPlay(); $('c14-mu').value = 15; $('c14-sig').value = 30; $('c14-t').value = 1.00; drawGBM(); };
    ['c14-t', 'c14-mu', 'c14-sig'].forEach(id => $(id).oninput = () => { stopPlay(); drawGBM(); });

    // Bind Tab 2
    $('c14-d-50').onclick = () => { $('c14-dsig').value = 50; $('c14-dmu').value = 10; $('c14-dt').value = 10; drawDrag(); };
    $('c14-d-calm').onclick = () => { $('c14-dsig').value = 15; $('c14-dmu').value = 10; $('c14-dt').value = 10; drawDrag(); };
    $('c14-d-wild').onclick = () => { $('c14-dsig').value = 65; $('c14-dmu').value = 10; $('c14-dt').value = 10; drawDrag(); };
    ['c14-dsig', 'c14-dmu', 'c14-dt'].forEach(id => $(id).oninput = drawDrag);

    bindChartScrub('c14-cv1', () => ({ padL: 54, padR: 16, min: 0.04, max: 2.00, step: 0.04 }), v => { stopPlay(); $('c14-t').value = v; drawGBM(); });
    bindChartScrub('c14-cv2', () => ({ padL: 56, padR: 16, min: 0, max: 80, step: 1 }), v => { $('c14-dsig').value = v; drawDrag(); });

    this.cleanup = stopPlay;
    this.onResize = () => { drawGBM(); drawDrag(); };
    this.onResize();
  }
};
