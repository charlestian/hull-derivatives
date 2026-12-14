// 第20章：波动率微笑（外汇对称微笑 vs 股票左偏冷笑 + 波动率期限结构与曲面）
window.LAB_CHAPTERS.ch20 = {
  badge: "2个实验",
  shortTitle: "第20章 · 波动率微笑与曲面",
  html: `
  <div class="ch-banner">
    <h2>第20章 · 波动率微笑</h2>
    <p>拆穿 BSM 常数波动率假设：对比外汇对称肥尾微笑与 1987 后股票左偏冷笑，观察期限结构与微笑曲率随到期日衰减</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c20-p1">① 外汇微笑 vs 股票冷笑（20.2–20.3）</button>
    <button class="tab" data-t="c20-p2">② 波动率期限结构与曲面（20.5）</button>
  </div>

  <!-- TAB 1: FX SMILE VS EQUITY SKEW -->
  <section id="c20-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c20-t1">隐含波动率微笑曲线 &amp; 对应隐含概率分布（S₀ = 100）</h3>
          <span class="scrub-chip">👆 左右拖动执行价 K</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">执行价 K (K/S₀)</div><div class="nm b" id="c20-mk">85 (0.85)</div></div>
          <div class="metric"><div class="lb">隐含波动率 σ(K)</div><div class="nm r" id="c20-miv">25.4%</div></div>
          <div class="metric"><div class="lb">相对 BSM 溢价</div><div class="nm a" id="c20-mprem">+5.4%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c20-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>实盘隐含波动率 / 隐含分布</span>
          <span><i class="dot" style="background:#9aa0a6"></i>BSM 常数波动率 / 标准对数正态分布</span>
          <span><i class="dot" style="background:#c5221f"></i>肥尾超额概率区（崩盘 / 极端波动）</span>
        </div>
        <div class="insight" id="c20-st1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 微笑形态与市场模式切换</h3></div>
        <div class="seg">
          <button class="sb on" data-c20mode="fx">💱 外汇对称微笑（肥尾）</button>
          <button class="sb" data-c20mode="eq">📉 股票左偏冷笑（Skew）</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c20-p-fx">💱 经典外汇 U 形</button>
          <button class="chip" id="c20-p-eq">💥 1987 后美股冷笑</button>
          <button class="chip" id="c20-p-bsm">📏 理想 BSM 水平线</button>
          <button class="chip" id="c20-p-jump">💊 财报/药企双峰倒微笑</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价 K（标的现价 S₀ = 100）</span><span class="val-pill" id="c20-kv">85</span></div><input type="range" id="c20-k" min="70" max="130" step="1" value="85"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📊 平值波动率 σ_ATM（K = 100 处）</span><span class="val-pill" id="c20-atmv">20.0%</span></div><input type="range" id="c20-atm" min="10" max="40" step="0.5" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 微笑 / 偏度强度（市场极端恐惧感）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c20-curvv">100%</span></div><input type="range" id="c20-curv" min="0" max="180" step="5" value="100"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>核心直觉：</b>上图的曲线决定下图的分布！哪里执行价的隐含波动率被买高了，就说明市场认为<b>价格跌破（或冲破）那里的尾部概率比正态分布更高</b>。且由看跌–看涨平价保证，同 (K, T) 的看涨和看跌期权永远共享同一条曲线。</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: VOLATILITY TERM STRUCTURE & SURFACE -->
  <section id="c20-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>波动率期限结构：近月 vs 远月（含微笑曲率衰减）</h3>
          <span class="scrub-chip">👆 左右滑动到期期限 T</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">查看期限 T</div><div class="nm b" id="c20-mt">0.50 年</div></div>
          <div class="metric"><div class="lb">平值隐含波动率</div><div class="nm" id="c20-matm">23.5%</div></div>
          <div class="metric"><div class="lb">微笑偏度 (90%−110%)</div><div class="nm r" id="c20-mskew">+6.8%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c20-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>虚值看跌 K/S₀ = 0.90（左翼）</span>
          <span><i class="dot" style="background:#1a73e8"></i>平值期权 K/S₀ = 1.00（基准期限结构）</span>
          <span><i class="dot" style="background:#137333"></i>虚值看涨 K/S₀ = 1.10（右翼）</span>
        </div>
        <div class="insight" id="c20-st2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌡️ 市场恐慌度与期限结构调参</h3></div>
        <div class="chips">
          <button class="chip play" id="c20-t-calm">😌 平静牛市（近低远高）</button>
          <button class="chip" id="c20-t-panic">🔥 崩盘恐慌（近高远低倒挂）</button>
          <button class="chip" id="c20-t-tbl">📋 还原书例表20-2（汇率曲面）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔥 当前短期恐慌波动率（长期均衡 20%）</span><span class="val-pill" id="c20-panicv">34.0%</span></div><input type="range" id="c20-panic" min="10" max="55" step="0.5" value="34"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 查看期权到期期限 T（年）</span><span class="val-pill" id="c20-tv">0.50 年</span></div><input type="range" id="c20-t" min="0.1" max="5.0" step="0.05" value="0.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📐 股票左偏倾斜系数（0 = 对称外汇）</span><span class="val-pill" id="c20-tiltv">80%</span></div><input type="range" id="c20-tilt" min="0" max="140" step="5" value="80"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>两大曲面规律：</b>① 波动率有<b>均值回归</b>特性：恐慌时近月飙升导致期限结构倒挂，平静时近低远高；② 期限 T 越长，中心极限定理让多期跳跃互相抵消，三条线（0.90 / 1.00 / 1.10）不断收拢，<b>远月微笑明显变平</b>！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let mode = 'fx'; // 'fx' | 'eq' | 'jump'

    // Normal PDF & CDF helpers
    const nPdf = z => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
    const lognormPdf = (S, S0, sig) => {
      if (S <= 1e-6) return 0;
      const m = Math.log(S0) - 0.5 * sig * sig;
      const z = (Math.log(S) - m) / sig;
      return nPdf(z) / (S * sig);
    };

    // Implied volatility smile model as function of K (S0=100, T=1)
    function smileVol(K, atm, curvPct, m) {
      const x = Math.log(K / 100); // log-moneyness
      const c = curvPct / 100;
      if (m === 'fx') {
        // Symmetric U-shape FX smile
        return Math.max(4, atm + c * 62 * x * x);
      } else if (m === 'eq') {
        // Post-1987 equity volatility skew (smirk): high left, low right, slight convexity
        return Math.max(4, atm + c * (-28 * x + 36 * x * x));
      } else {
        // Bimodal expected jump (frown / inverted smile)
        return Math.max(4, atm + c * (7.5 * Math.exp(-16 * x * x) - 2.2));
      }
    }

    // Implied risk-neutral PDF corresponding to each smile mode (normalized, same mean S0=100)
    function impliedPdf(S, atmPct, curvPct, m) {
      const sig = atmPct / 100;
      const c = curvPct / 100;
      const base = lognormPdf(S, 100, sig);
      if (c < 0.01) return base;
      const w = Math.min(0.45, 0.24 * c);
      if (m === 'fx') {
        // Mixture of narrower body + wider fat-tail lognormal -> leptokurtic (peaked center + fat both tails)
        const sNarrow = sig * Math.max(0.55, 1 - 0.22 * c);
        const sWide = sig * (1 + 0.65 * c);
        return (1 - w) * lognormPdf(S, 100, sNarrow) + w * lognormPdf(S, 100, sWide);
      } else if (m === 'eq') {
        // Left-skewed crash component (mean-adjusted so E[S] ≈ 100)
        const crashW = Math.min(0.32, 0.16 * c);
        const sCrash = 100 * Math.max(0.68, 1 - 0.18 * c);
        const sMain = (100 - crashW * sCrash) / (1 - crashW);
        const sigMain = sig * Math.max(0.75, 1 - 0.12 * c);
        const sigCrash = sig * (1 + 0.55 * c);
        return (1 - crashW) * lognormPdf(S, sMain, sigMain) + crashW * lognormPdf(S, sCrash, sigCrash);
      } else {
        // Bimodal jump distribution (up jump or down jump)
        const sep = Math.min(0.24, 0.14 * c);
        const sigMode = sig * 0.55;
        return 0.5 * lognormPdf(S, 100 * (1 - sep), sigMode) + 0.5 * lognormPdf(S, 100 * (1 + sep), sigMode);
      }
    }

    function drawTab1() {
      const K = +$('c20-k').value;
      const atm = +$('c20-atm').value;
      const curv = +$('c20-curv').value;
      ['c20-k', 'c20-atm', 'c20-curv'].forEach(id => paintRange($(id)));

      const iv = smileVol(K, atm, curv, mode);
      const diff = iv - atm;
      const pImp = impliedPdf(K, atm, curv, mode);
      const pLog = lognormPdf(K, 100, atm / 100);
      const ratio = pLog > 1e-6 ? pImp / pLog : 1;

      $('c20-kv').textContent = `${K} (K/S₀=${(K / 100).toFixed(2)})`;
      $('c20-atmv').textContent = atm.toFixed(1) + '%';
      $('c20-curvv').textContent = curv + '%';
      $('c20-mk').textContent = `${K} (${(K / 100).toFixed(2)})`;
      $('c20-miv').textContent = iv.toFixed(1) + '%';
      $('c20-miv').className = 'nm ' + (diff > 1.5 ? 'r' : diff < -1.5 ? 'g' : 'b');
      $('c20-mprem').textContent = (diff >= 0 ? '+' : '') + diff.toFixed(1) + '%';
      $('c20-mprem').className = 'nm ' + (diff > 1 ? 'r' : diff < -1 ? 'g' : '');

      const st = $('c20-st1');
      if (curv === 0) {
        st.className = 'insight g';
        st.innerHTML = `<b>📏 理想 BSM 世界：</b>波动率对所有执行价恒为 <b>${atm.toFixed(1)}%</b>，上下两张图里蓝线与灰虚线完全重合——但在 1987 年之后的真实市场几乎从未出现过。`;
      } else if (mode === 'fx') {
        st.className = 'insight';
        st.innerHTML = `<b>💱 外汇对称微笑：</b>在执行价 <b>K = ${K}</b> 处，隐含波动率为 <b>${iv.toFixed(1)}%</b>（比平值高 <b>${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%</b>）。看下方概率分布图：实盘隐含分布呈现明显的<b>“中间更尖、左右双尾更肥”</b>——正如 Hull 表 20-1 证实的，汇率单日超过 3 倍标准差的天数是正态理论的近 5 倍！当前点密度是正态的 <b>${ratio.toFixed(2)} 倍</b>。`;
      } else if (mode === 'eq') {
        st.className = 'insight r';
        st.innerHTML = `<b>📉 股票左偏冷笑（Volatility Skew）：</b>在 <b>K = ${K}</b> 处，隐含波动率为 <b>${iv.toFixed(1)}%</b>（相对平值 ${diff >= 0 ? '+' : ''}${diff.toFixed(1)}%）。受 1987 股灾<b>暴跌恐惧症</b>与<b>杠杆效应</b>驱动，左侧低执行价（崩盘看跌保险）被疯抢，隐含分布呈现<b>左尾肥厚、右尾偏瘦</b>（当前点概率密度为正态的 <b>${ratio.toFixed(2)} 倍</b>）！`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>💊 预期重大双向跳跃（倒微笑/皱眉）：</b>当财报、并购或药企审批即将揭晓时，股价要么暴涨要么暴跌，下方隐含分布分裂成<b>双峰形态</b>！结果反而是中间平值期权最值钱，上方曲线拱起成“倒微笑”。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c20-cv1', window.innerWidth <= 900 ? 290 : 340);
      const P = { l: 48, r: 16, t: 18, b: 28 };
      const pw = w - P.l - P.r;
      const kMin = 70, kMax = 130;
      const X = v => P.l + (v - kMin) / (kMax - kMin) * pw;

      // Split canvas into top (IV smile) and bottom (PDF comparison)
      const gap = 22;
      const h1 = Math.floor((H - P.t - P.b - gap) * 0.50);
      const top1 = P.t, bot1 = top1 + h1;
      const top2 = bot1 + gap, bot2 = H - P.b, h2 = bot2 - top2;

      // --- TOP PANEL: IV SMILE ---
      let ivMin = 100, ivMax = 0;
      for (let kk = kMin; kk <= kMax; kk += 2) {
        const v = smileVol(kk, atm, curv, mode);
        ivMin = Math.min(ivMin, v, atm);
        ivMax = Math.max(ivMax, v, atm);
      }
      const padV = Math.max(4, (ivMax - ivMin) * 0.25);
      const y1Min = Math.max(0, ivMin - padV), y1Max = ivMax + padV;
      const Y1 = v => top1 + (y1Max - v) / Math.max(1e-6, y1Max - y1Min) * h1;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '10.5px -apple-system, sans-serif';
      for (let i = 0; i <= 3; i++) {
        const yy = top1 + h1 * i / 3;
        const val = y1Max - (y1Max - y1Min) * i / 3;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(val.toFixed(0) + '%', P.l - 5, yy + 3.5);
      }
      x.fillStyle = '#444746'; x.textAlign = 'left'; x.font = '600 11px -apple-system, sans-serif';
      x.fillText('▲ 隐含波动率 σ(K)', P.l + 4, top1 + 11);

      // Flat BSM dashed line
      x.strokeStyle = '#9aa0a6'; x.setLineDash([5, 4]); x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(P.l, Y1(atm)); x.lineTo(w - P.r, Y1(atm)); x.stroke(); x.setLineDash([]);

      // Smile curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= 120; i++) {
        const kk = kMin + (kMax - kMin) * i / 120;
        const yy = Y1(smileVol(kk, atm, curv, mode));
        i ? x.lineTo(X(kk), yy) : x.moveTo(X(kk), yy);
      }
      x.stroke();

      // --- BOTTOM PANEL: IMPLIED PDF vs LOGNORMAL PDF ---
      let pMax = 0;
      for (let kk = kMin; kk <= kMax; kk += 1) {
        pMax = Math.max(pMax, impliedPdf(kk, atm, curv, mode), lognormPdf(kk, 100, atm / 100));
      }
      pMax *= 1.15;
      const Y2 = v => bot2 - (v / Math.max(1e-6, pMax)) * h2;

      x.strokeStyle = '#e6ebf2'; x.lineWidth = 1;
      x.beginPath(); x.moveTo(P.l, bot2); x.lineTo(w - P.r, bot2); x.stroke();
      x.fillStyle = '#444746'; x.textAlign = 'left'; x.font = '600 11px -apple-system, sans-serif';
      x.fillText('▼ 隐含概率密度 vs 标准对数正态（红色=肥尾超额风险）', P.l + 4, top2 + 10);

      // Shade fat-tail excess regions (where impliedPdf > lognormPdf in the tails |K-100|>12)
      for (let i = 0; i < 120; i++) {
        const kA = kMin + (kMax - kMin) * i / 120;
        const kB = kMin + (kMax - kMin) * (i + 1) / 120;
        const kMid = 0.5 * (kA + kB);
        const iA = impliedPdf(kA, atm, curv, mode), lA = lognormPdf(kA, 100, atm / 100);
        const iB = impliedPdf(kB, atm, curv, mode), lB = lognormPdf(kB, 100, atm / 100);
        if (iA > lA && Math.abs(kMid - 100) > 10) {
          x.fillStyle = 'rgba(197,34,31,.24)';
          x.beginPath();
          x.moveTo(X(kA), Y2(iA)); x.lineTo(X(kB), Y2(iB));
          x.lineTo(X(kB), Y2(lB)); x.lineTo(X(kA), Y2(lA));
          x.closePath(); x.fill();
        }
      }

      // Lognormal PDF dashed
      x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.lineWidth = 1.8; x.beginPath();
      for (let i = 0; i <= 120; i++) {
        const kk = kMin + (kMax - kMin) * i / 120;
        i ? x.lineTo(X(kk), Y2(lognormPdf(kk, 100, atm / 100))) : x.moveTo(X(kk), Y2(lognormPdf(kk, 100, atm / 100)));
      }
      x.stroke(); x.setLineDash([]);

      // Implied PDF solid
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.4; x.beginPath();
      for (let i = 0; i <= 120; i++) {
        const kk = kMin + (kMax - kMin) * i / 120;
        i ? x.lineTo(X(kk), Y2(impliedPdf(kk, atm, curv, mode))) : x.moveTo(X(kk), Y2(impliedPdf(kk, atm, curv, mode)));
      }
      x.stroke();

      // Shared X-axis labels & S0=100 marker
      x.font = '10.5px -apple-system, sans-serif'; x.fillStyle = '#747775'; x.textAlign = 'center';
      [70, 85, 100, 115, 130].forEach(v => {
        x.fillText(v === 100 ? '100(平值)' : String(v), X(v), bot2 + 15);
      });
      x.strokeStyle = '#dadce0'; x.setLineDash([3, 3]); x.lineWidth = 1;
      x.beginPath(); x.moveTo(X(100), top1); x.lineTo(X(100), bot2); x.stroke(); x.setLineDash([]);

      // Active draggable vertical guide across both panels
      const cx = X(K), cy1 = Y1(iv), cy2 = Y2(pImp);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.lineWidth = 1.5; x.setLineDash([3, 3]);
      x.beginPath(); x.moveTo(cx, top1); x.lineTo(cx, bot2); x.stroke(); x.setLineDash([]);

      // Top dot + pill
      const col = diff > 1.5 ? '#c5221f' : (diff < -1.5 ? '#137333' : '#1a73e8');
      x.fillStyle = 'rgba(26,115,232,.18)'; x.beginPath(); x.arc(cx, cy1, 11, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy1, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy1, `K=${K} · σ=${iv.toFixed(1)}%`, w, P.l, P.r, col);

      // Bottom dot
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy2, 4.5, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 1.6; x.stroke();
    }

    // ===== TAB 2: VOLATILITY TERM STRUCTURE & SURFACE =====
    function surfaceVol(T, moneyness, shortVol, tiltPct) {
      const longVol = 20.0;
      const kappa = 0.85; // mean-reversion speed
      // ATM term structure: exponentially reverts from shortVol to longVol
      const atmT = longVol + (shortVol - longVol) * Math.exp(-kappa * T);
      // Smile & skew decay as 1 / sqrt(T) (central limit theorem)
      const decay = 1 / Math.sqrt(Math.max(0.15, T * 1.4));
      const x = Math.log(moneyness); // -0.105 for 0.90, 0 for 1.0, +0.095 for 1.10
      const tilt = tiltPct / 100;
      const symCurv = 26 * x * x * decay * (1 + (shortVol - 20) / 60);
      const skewPart = -24 * tilt * x * decay * (0.7 + shortVol / 45);
      return Math.max(5, atmT + symCurv + skewPart);
    }

    function drawTab2() {
      const panic = +$('c20-panic').value;
      const T = +$('c20-t').value;
      const tilt = +$('c20-tilt').value;
      ['c20-panic', 'c20-t', 'c20-tilt'].forEach(id => paintRange($(id)));

      const v90 = surfaceVol(T, 0.90, panic, tilt);
      const v100 = surfaceVol(T, 1.00, panic, tilt);
      const v110 = surfaceVol(T, 1.10, panic, tilt);
      const spread = v90 - v110;

      $('c20-panicv').textContent = panic.toFixed(1) + '%';
      $('c20-tv').textContent = T.toFixed(2) + ' 年';
      $('c20-tiltv').textContent = tilt + '%';
      $('c20-mt').textContent = T.toFixed(2) + ' 年';
      $('c20-matm').textContent = v100.toFixed(1) + '%';
      $('c20-mskew').textContent = (spread >= 0 ? '+' : '') + spread.toFixed(1) + '%';
      $('c20-mskew').className = 'nm ' + (Math.abs(spread) > 4 ? 'r' : 'g');

      const st = $('c20-st2');
      if (panic > 23) {
        st.className = 'insight r';
        st.innerHTML = `<b>🔥 恐慌倒挂期（近高远低）：</b>短期恐慌波高达 <b>${panic.toFixed(1)}%</b>，但市场相信风暴终会平息，5 年远月回归至 ~20%。在 <b>T = ${T.toFixed(2)} 年</b>处，平值波 <b>${v100.toFixed(1)}%</b>，左翼 0.90 虚值看跌高达 <b>${v90.toFixed(1)}%</b>（比右翼高 ${spread.toFixed(1)}%）；往右拖到 3–5 年，三条线明显收拢！`;
      } else if (panic < 17) {
        st.className = 'insight g';
        st.innerHTML = `<b>😌 平静牛市（近低远高 / 升水结构）：</b>当前短期波仅 <b>${panic.toFixed(1)}%</b>，市场预期长期波动率会向 20% 均值回升，因此远月期权波动率反而更高。在 <b>T = ${T.toFixed(2)} 年</b>处，平值波 <b>${v100.toFixed(1)}%</b>，偏度差 ${spread.toFixed(1)}%。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 均衡常态曲面：</b>短期波接近长期均值 20%，平值期限结构近乎平直；但近月端三条线间距仍远大于远月端——说明<b>无论平静还是恐慌，近月微笑总是比远月更陡峭</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c20-cv2');
      const P = { l: 48, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const tMin = 0.1, tMax = 5.0;
      const yMin = 8, yMax = Math.max(42, surfaceVol(0.1, 0.90, panic, tilt) + 5);
      const X = v => P.l + (v - tMin) / (tMax - tMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, val = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(val.toFixed(0) + '%', P.l - 6, yy + 4);
      }
      [0.1, 1, 2, 3, 4, 5].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center';
        x.fillText(t < 1 ? '1个月' : t + '年', X(t), H - P.b + 16);
      });

      // Long-term mean 20% dashed reference
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(20)); x.lineTo(w - P.r, Y(20)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('长期均值 20%', w - P.r - 4, Y(20) - 5);

      // Shaded smile envelope between K/S=0.90 and K/S=1.10
      x.fillStyle = 'rgba(26,115,232,.09)';
      x.beginPath();
      for (let i = 0; i <= 90; i++) {
        const tt = tMin + (tMax - tMin) * i / 90;
        const vv = Math.max(surfaceVol(tt, 0.90, panic, tilt), surfaceVol(tt, 1.10, panic, tilt));
        i ? x.lineTo(X(tt), Y(vv)) : x.moveTo(X(tt), Y(vv));
      }
      for (let i = 90; i >= 0; i--) {
        const tt = tMin + (tMax - tMin) * i / 90;
        const vv = Math.min(surfaceVol(tt, 0.90, panic, tilt), surfaceVol(tt, 1.10, panic, tilt), surfaceVol(tt, 1.00, panic, tilt));
        x.lineTo(X(tt), Y(vv));
      }
      x.closePath(); x.fill();

      // Draw 3 term structure curves
      const curves = [
        { m: 0.90, col: '#c5221f', lw: 2.3 },
        { m: 1.00, col: '#1a73e8', lw: 2.8 },
        { m: 1.10, col: '#137333', lw: 2.3 }
      ];
      curves.forEach(c => {
        x.strokeStyle = c.col; x.lineWidth = c.lw; x.beginPath();
        for (let i = 0; i <= 90; i++) {
          const tt = tMin + (tMax - tMin) * i / 90;
          const yy = Y(surfaceVol(tt, c.m, panic, tilt));
          i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
        }
        x.stroke();
      });

      // Vertical cursor at T
      const cx = X(T);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      [[v90, '#c5221f'], [v100, '#1a73e8'], [v110, '#137333']].forEach(([v, col]) => {
        x.fillStyle = col; x.beginPath(); x.arc(cx, Y(v), 5.2, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      });
      drawPill(x, cx, Y(v90), `T=${T.toFixed(2)}年 · 90%:${v90.toFixed(1)}% / 平值:${v100.toFixed(1)}%`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1 controls
    const syncModeBtns = () => {
      document.querySelectorAll('[data-c20mode]').forEach(b => b.classList.toggle('on', b.dataset.c20mode === mode));
    };
    document.querySelectorAll('[data-c20mode]').forEach(b => b.onclick = () => {
      mode = b.dataset.c20mode; syncModeBtns(); drawTab1();
    });
    $('c20-p-fx').onclick = () => { mode = 'fx'; $('c20-atm').value = 14; $('c20-curv').value = 110; $('c20-k').value = 85; syncModeBtns(); drawTab1(); };
    $('c20-p-eq').onclick = () => { mode = 'eq'; $('c20-atm').value = 20; $('c20-curv').value = 115; $('c20-k').value = 82; syncModeBtns(); drawTab1(); };
    $('c20-p-bsm').onclick = () => { $('c20-curv').value = 0; drawTab1(); };
    $('c20-p-jump').onclick = () => { mode = 'jump'; $('c20-atm').value = 22; $('c20-curv').value = 120; $('c20-k').value = 100; syncModeBtns(); drawTab1(); };
    ['c20-k', 'c20-atm', 'c20-curv'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2 controls
    $('c20-t-calm').onclick = () => { $('c20-panic').value = 12; $('c20-tilt').value = 80; $('c20-t').value = 0.5; drawTab2(); };
    $('c20-t-panic').onclick = () => { $('c20-panic').value = 42; $('c20-tilt').value = 100; $('c20-t').value = 0.3; drawTab2(); };
    $('c20-t-tbl').onclick = () => { $('c20-panic').value = 12; $('c20-tilt').value = 0; $('c20-t').value = 1.0; drawTab2(); };
    ['c20-panic', 'c20-t', 'c20-tilt'].forEach(id => $(id).oninput = drawTab2);

    // Bind touch scrubbing on both canvases
    bindChartScrub('c20-cv1', () => ({ padL: 48, padR: 16, min: 70, max: 130, step: 1 }), v => { $('c20-k').value = v; drawTab1(); });
    bindChartScrub('c20-cv2', () => ({ padL: 48, padR: 16, min: 0.1, max: 5.0, step: 0.05 }), v => { $('c20-t').value = v; drawTab2(); });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
