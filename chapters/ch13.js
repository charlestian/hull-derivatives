// 第13章：二叉树定价（可交互单步/两步二叉树倒推与美式提前行权高亮 + CRR N=1..60 收敛到 BSM）
window.LAB_CHAPTERS.ch13 = {
  badge: "2个实验",
  shortTitle: "第13章 · 二叉树定价",
  html: `
  <div class="ch-banner">
    <h2>第13章 · 二叉树定价</h2>
    <p>亲手倒推单步/两步二叉树（高亮美式看跌提前行权节点），并亲眼看多步 CRR 锯齿收敛到 BSM</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c13-p1">① 可交互单步/两步二叉树定价图</button>
    <button class="tab" data-t="c13-p2">② 多步 CRR 收敛到 BSM 演示</button>
  </div>

  <!-- TAB 1: INTERACTIVE 1-STEP / 2-STEP BINOMIAL TREE -->
  <section id="c13-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c13-t1hd">两步 CRR 二叉树倒推（美式看跌：橙红节点 = 最优提前行权！）</h3>
          <span class="scrub-chip">👆 左右滑动图表调波动率 σ</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">今日期权理论价 f₀</div><div class="nm b" id="c13-k1f0">$5.09</div></div>
          <div class="metric"><div class="lb">风险中性概率 p</div><div class="nm g" id="c13-k1p">51.0%</div></div>
          <div class="metric"><div class="lb">期初对冲比率 Δ</div><div class="nm a" id="c13-k1d">-0.49</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c13-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>普通节点（继续持有更值钱）</span>
          <span><i class="dot" style="background:#c5221f"></i>⚡ 提前行权节点（行权收益 &gt; 继续持有现值！）</span>
          <span><i class="dot" style="background:#137333"></i>期末实值行权节点</span>
        </div>
        <div class="insight" id="c13-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌳 二叉树结构与参数调节</h3></div>
        <div class="seg">
          <button class="sb" data-c13ex="eur">欧式 (European)</button>
          <button class="sb on" data-c13ex="amer">美式 (American)</button>
        </div>
        <div class="seg">
          <button class="sb" data-c13tp="call">看涨 (Call)</button>
          <button class="sb on" data-c13tp="put">看跌 (Put)</button>
        </div>
        <div class="seg">
          <button class="sb" data-c13st="1">单步二叉树 (N=1)</button>
          <button class="sb on" data-c13st="2">两步二叉树 (N=2)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c13-pre-am">⚡ 书例图13-10 美式看跌</button>
          <button class="chip" id="c13-pre-1s">📘 书例13.1 单步看涨 ($20→$21)</button>
          <button class="chip" id="c13-pre-2c">📘 书例13.3 两步看涨 ($20→$21)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 年化波动率 σ (决定 u=e^(σ√Δt))</span><span class="val-pill" id="c13-sigv">30%</span></div><input type="range" id="c13-sig" min="10" max="60" step="1" value="30"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K</span><span class="val-pill" id="c13-kv">$52</span></div><input type="range" id="c13-k" min="15" max="70" step="1" value="52"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 初始股价 S₀</span><span class="val-pill" id="c13-s0v">$50</span></div><input type="range" id="c13-s0" min="15" max="70" step="1" value="50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 总期限 T（年）· 无风险利率 r</span><span class="val-pill" id="c13-tv">2.00 年 · r=5%</span></div><input type="range" id="c13-t" min="0.25" max="2.50" step="0.25" value="2.00"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: CRR CONVERGENCE TO BSM -->
  <section id="c13-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>多步 CRR 二叉树价格 (N=1..60) 锯齿收敛到 BSM 精确解</h3>
          <span class="scrub-chip">👆 左右滑动步数 N</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb" id="c13-k2nlb">CRR (N=10步)</div><div class="nm b" id="c13-k2crr">$0.000</div></div>
          <div class="metric"><div class="lb">BSM 连续理论价</div><div class="nm g" id="c13-k2bsm">$0.000</div></div>
          <div class="metric"><div class="lb">当前离散误差 |差值|</div><div class="nm a" id="c13-k2err">$0.000</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c13-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>N 步 CRR 二叉树定价（奇偶锯齿收敛）</span>
          <span><i class="dot" style="background:#137333"></i>Black-Scholes-Merton 精确解析价</span>
        </div>
        <div class="insight g" id="c13-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🔬 收敛实验控制台（S₀=$50, T=1年, r=5%）</h3></div>
        <div class="seg">
          <button class="sb on" data-c13t2="call">欧式看涨 (Call)</button>
          <button class="sb" data-c13t2="put">欧式看跌 (Put)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c13-c-play">▶ 播放 N=1→60 收敛动画</button>
          <button class="chip" id="c13-c-n2">N=2 粗糙步数</button>
          <button class="chip" id="c13-c-n50">N=50 精准收敛</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🪜 二叉树步数 N（主控）</span><span class="val-pill" id="c13-nv">10 步</span></div><input type="range" id="c13-n" min="1" max="60" step="1" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行价格 K</span><span class="val-pill" id="c13-ckv">$50</span></div><input type="range" id="c13-ck" min="35" max="65" step="1" value="50"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 标的波动率 σ</span><span class="val-pill" id="c13-csigv">30%</span></div><input type="range" id="c13-csig" min="15" max="50" step="1" value="30"></div>
        <div class="step-card"><div class="step-badge">i</div><div><b>为何呈现奇偶锯齿？</b>偶数步时中心节点恰好落在 $S_0$（如果 $K=S_0$ 则刚好踩在折角上），奇数步时中心节点偏离 $K$。步数 $N \ge 30$ 后锯齿振幅已小到可忽略！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let style1 = 'amer', type1 = 'put', steps1 = 2, r1 = 0.05;
    let type2 = 'call', playTimer = null;

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1, z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + p * z);
      return 0.5 * (1 + sign * (1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z)));
    }

    function bsm(S, K, T, r, sig, isCall) {
      const sq = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sq);
      const d2 = d1 - sig * sq;
      return isCall ? S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2)
                    : K * Math.exp(-r * T) * normCDF(-d2) - S * normCDF(-d1);
    }

    function crrEuro(S, K, T, r, sig, N, isCall) {
      const dt = T / N, u = Math.exp(sig * Math.sqrt(dt)), d = 1 / u;
      const disc = Math.exp(-r * dt), p = (Math.exp(r * dt) - d) / (u - d);
      const v = new Float64Array(N + 1);
      for (let i = 0; i <= N; i++) {
        const st = S * Math.pow(u, N - i) * Math.pow(d, i);
        v[i] = isCall ? Math.max(st - K, 0) : Math.max(K - st, 0);
      }
      for (let s = N - 1; s >= 0; s--) {
        for (let i = 0; i <= s; i++) v[i] = disc * (p * v[i] + (1 - p) * v[i + 1]);
      }
      return v[0];
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    // ===== TAB 1: 1-STEP / 2-STEP TREE DIAGRAM =====
    function drawTree() {
      const sig = +$('c13-sig').value / 100, K = +$('c13-k').value, S0 = +$('c13-s0').value, T = +$('c13-t').value;
      ['c13-sig', 'c13-k', 'c13-s0', 'c13-t'].forEach(id => paintRange($(id)));

      const N = steps1, dt = T / N, isCall = type1 === 'call', isAmer = style1 === 'amer';
      const u = Math.exp(sig * Math.sqrt(dt)), d = 1 / u;
      const disc = Math.exp(-r1 * dt);
      const p = Math.max(0.001, Math.min(0.999, (Math.exp(r1 * dt) - d) / (u - d)));
      const payoff = s => isCall ? Math.max(s - K, 0) : Math.max(K - s, 0);

      // Build nodes: nodes[col][row] where row=0 is top (all ups)
      const nodes = [];
      for (let c = 0; c <= N; c++) {
        nodes[c] = [];
        for (let r = 0; r <= c; r++) {
          const S = S0 * Math.pow(u, c - r) * Math.pow(d, r);
          nodes[c][r] = { S, f: 0, hold: 0, ex: payoff(S), early: false };
        }
      }
      // Terminal payoffs
      for (let r = 0; r <= N; r++) nodes[N][r].f = nodes[N][r].ex;
      // Backward induction
      let earlyCount = 0;
      for (let c = N - 1; c >= 0; c--) {
        for (let r = 0; r <= c; r++) {
          const hold = disc * (p * nodes[c + 1][r].f + (1 - p) * nodes[c + 1][r + 1].f);
          nodes[c][r].hold = hold;
          if (isAmer && nodes[c][r].ex > hold + 1e-4) {
            nodes[c][r].f = nodes[c][r].ex;
            nodes[c][r].early = true;
            earlyCount++;
          } else {
            nodes[c][r].f = hold;
          }
        }
      }

      const f0 = nodes[0][0].f;
      const delta0 = (nodes[1][0].f - nodes[1][1].f) / (nodes[1][0].S - nodes[1][1].S);

      $('c13-sigv').textContent = Math.round(sig * 100) + '%';
      $('c13-kv').textContent = '$' + K;
      $('c13-s0v').textContent = '$' + S0;
      $('c13-tv').textContent = `${T.toFixed(2)} 年 · r=${(r1 * 100).toFixed(0)}%`;

      $('c13-k1f0').textContent = '$' + f0.toFixed(3);
      $('c13-k1p').textContent = (p * 100).toFixed(1) + '%';
      $('c13-k1d').textContent = delta0.toFixed(3);

      $('c13-t1hd').textContent = `${N === 1 ? '单步' : '两步'} CRR 二叉树（${isAmer ? '美式' : '欧式'}${isCall ? '看涨' : '看跌'} · u=${u.toFixed(3)}, d=${d.toFixed(3)}）`;

      const st = $('c13-story1');
      if (earlyCount > 0) {
        const hitNode = N === 2 && nodes[1][1].early ? nodes[1][1] : nodes[0][0];
        st.className = 'insight r';
        st.innerHTML = `<b>⚡ 捕捉到 ${earlyCount} 个提前行权最优节点！</b>例如在节点 S=$${hitNode.S.toFixed(2)} 处，继续持有倒推现值仅 <b>$${hitNode.hold.toFixed(2)}</b>，而立刻行权能直接拿回 <b>$${hitNode.ex.toFixed(2)}</b>！切换到“欧式”对比一下，你会看到期权价格立刻下跌！`;
      } else if (isAmer && isCall) {
        st.className = 'insight g';
        st.innerHTML = `<b>💎 无股息美式看涨：零提前行权节点！</b>无论你怎么拖动波动率 σ 或执行价 K，每个节点的继续持有价值都严格高于立刻行权收益（验证了第11章铁律：C = c），期初复制对冲比例 Δ = <b>${delta0.toFixed(3)}</b>。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>🌳 风险中性倒推完成：</b>u = e^(σ√Δt) = <b>${u.toFixed(3)}</b>，d = <b>${d.toFixed(3)}</b>，风险中性上涨概率 p = <b>${(p * 100).toFixed(1)}%</b>（完全不需要真实预期收益率 μ！），倒推得今日理论价 <b>$${f0.toFixed(3)}</b>。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c13-cv1');
      const padX = Math.max(54, Math.min(72, w * 0.14)), padY = 40;
      const colX = c => N === 1 ? (c === 0 ? padX + 20 : w - padX - 20) : padX + (w - 2 * padX) * (c / N);
      const nodeY = (c, r) => {
        if (c === 0) return H / 2;
        const span = (H - 2 * padY) * (c / N);
        const top = H / 2 - span / 2;
        return top + (c === 0 ? 0 : (span * r / c));
      };

      // Draw connecting branches first
      for (let c = 0; c < N; c++) {
        for (let r = 0; r <= c; r++) {
          const x1 = colX(c), y1 = nodeY(c, r);
          const x2 = colX(c + 1), yu = nodeY(c + 1, r), yd = nodeY(c + 1, r + 1);
          x.strokeStyle = '#cbd5e1'; x.lineWidth = 2;
          x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, yu); x.stroke();
          x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, yd); x.stroke();

          if (c === 0) {
            x.font = '600 10.5px -apple-system, sans-serif';
            x.fillStyle = '#137333'; x.textAlign = 'center';
            x.fillText(`u=${u.toFixed(2)} (p=${(p * 100).toFixed(0)}%)`, (x1 + x2) / 2, (y1 + yu) / 2 - 7);
            x.fillStyle = '#c5221f';
            x.fillText(`d=${d.toFixed(2)} (${((1 - p) * 100).toFixed(0)}%)`, (x1 + x2) / 2, (y1 + yd) / 2 + 15);
          }
        }
      }

      // Draw node cards
      const bw = w < 440 ? 84 : 106, bh = 48;
      for (let c = 0; c <= N; c++) {
        for (let r = 0; r <= c; r++) {
          const nd = nodes[c][r];
          const cx = colX(c), cy = nodeY(c, r);
          const bx = cx - bw / 2, by = cy - bh / 2;

          let bg = '#ffffff', border = '#1a73e8', fCol = '#0b57d0';
          if (nd.early) { bg = '#fce8e6'; border = '#c5221f'; fCol = '#c5221f'; }
          else if (c === N && nd.f > 0) { bg = '#e6f4ea'; border = '#137333'; fCol = '#137333'; }
          else if (c === N) { bg = '#f8f9fa'; border = '#cbd5e1'; fCol = '#747775'; }

          x.save();
          x.shadowColor = nd.early ? 'rgba(197,34,31,.22)' : 'rgba(15,23,42,.08)';
          x.shadowBlur = nd.early ? 12 : 6; x.shadowOffsetY = 2;
          roundRect(x, bx, by, bw, bh, 11);
          x.fillStyle = bg; x.fill();
          x.shadowColor = 'transparent';
          x.strokeStyle = border; x.lineWidth = nd.early ? 2.4 : 1.6; x.stroke();
          x.restore();

          x.textAlign = 'center';
          x.font = '600 11px -apple-system, sans-serif'; x.fillStyle = '#444746';
          x.fillText(`S = $${nd.S.toFixed(2)}`, cx, by + 18);
          x.font = '700 12.5px -apple-system, sans-serif'; x.fillStyle = fCol;
          x.fillText(`f = $${nd.f.toFixed(2)}`, cx, by + 37);

          if (nd.early) {
            x.font = '700 10px -apple-system, sans-serif'; x.fillStyle = '#c5221f';
            x.fillText(`⚡行权$${nd.ex.toFixed(1)} > 持$${nd.hold.toFixed(1)}`, cx, by - 6);
          }
        }
      }
    }

    // ===== TAB 2: CRR CONVERGENCE TO BSM =====
    function drawConv() {
      const N = Math.max(1, Math.min(60, Math.round(+$('c13-n').value))), K = +$('c13-ck').value, sig = +$('c13-csig').value / 100;
      const S0 = 50, T = 1.0, r = 0.05, isCall = type2 === 'call';
      ['c13-n', 'c13-ck', 'c13-csig'].forEach(id => paintRange($(id)));

      const exact = bsm(S0, K, T, r, sig, isCall);
      const pts = [];
      for (let n = 1; n <= 60; n++) pts.push({ n, val: crrEuro(S0, K, T, r, sig, n, isCall) });
      const curVal = pts[N - 1].val;
      const err = Math.abs(curVal - exact);

      $('c13-nv').textContent = N + ' 步';
      $('c13-ckv').textContent = '$' + K;
      $('c13-csigv').textContent = Math.round(sig * 100) + '%';

      $('c13-k2nlb').textContent = `CRR (N=${N}步)`;
      $('c13-k2crr').textContent = '$' + curVal.toFixed(4);
      $('c13-k2bsm').textContent = '$' + exact.toFixed(4);
      $('c13-k2err').textContent = '$' + err.toFixed(4);
      $('c13-k2err').className = 'nm ' + (err < 0.03 ? 'g' : (err < 0.12 ? 'a' : 'r'));

      const st = $('c13-story2');
      if (N <= 5) {
        st.className = 'insight a';
        st.innerHTML = `<b>🪜 步数太少（N = ${N} 步）：</b>离散时间网格很粗糙，二叉树定价 <b>$${curVal.toFixed(4)}</b> 与 BSM 精确解 <b>$${exact.toFixed(4)}</b> 还有 <b>$${err.toFixed(4)}</b> 的锯齿偏差。点击“▶ 播放收敛动画”看它如何收窄！`;
      } else if (N >= 30) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎯 精准收敛（N = ${N} 步）！</b>CRR 二叉树报价 <b>$${curVal.toFixed(4)}</b> 与 BSM 精确公式 <b>$${exact.toFixed(4)}</b> 误差已压缩到仅 <b>$${err.toFixed(4)}</b>（误差 &lt; ${(err / Math.max(exact, 0.01) * 100).toFixed(2)}%）！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>📉 正在快速收窄（N = ${N} 步）：</b>可以看到奇偶步数像弹簧一样在绿色 BSM 水平线上下交替逼近，当前误差 <b>$${err.toFixed(4)}</b>。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c13-cv2');
      const P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      let yMin = exact, yMax = exact;
      pts.forEach(pt => { if (pt.val < yMin) yMin = pt.val; if (pt.val > yMax) yMax = pt.val; });
      const span = Math.max(0.35, (yMax - yMin) * 1.35);
      const mid = exact;
      yMin = mid - span / 2; yMax = mid + span / 2;
      const X = n => P.l + (n - 1) / 59 * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(2), P.l - 6, yy + 4);
      }
      [1, 15, 30, 45, 60].forEach(n => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('N=' + n, X(n), H - P.b + 16);
      });

      // BSM exact reference line
      x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([6, 4]);
      x.beginPath(); x.moveTo(P.l, Y(exact)); x.lineTo(w - P.r, Y(exact)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.textAlign = 'right'; x.fillText(`BSM = $${exact.toFixed(3)}`, w - P.r - 4, Y(exact) - 6);

      // Pale full path preview
      x.strokeStyle = 'rgba(26,115,232,.25)'; x.lineWidth = 1.6;
      x.beginPath();
      pts.forEach((pt, i) => i ? x.lineTo(X(pt.n), Y(pt.val)) : x.moveTo(X(pt.n), Y(pt.val)));
      x.stroke();

      // Active path up to N
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6;
      x.beginPath();
      for (let i = 0; i < N; i++) {
        i ? x.lineTo(X(pts[i].n), Y(pts[i].val)) : x.moveTo(X(pts[i].n), Y(pts[i].val));
      }
      x.stroke();

      // Current N point
      const cx = X(N), cy = Y(curVal);
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `N=${N} → $${curVal.toFixed(3)} (差$${err.toFixed(3)})`, w, P.l, P.r, '#1a73e8');
    }

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const b = $('c13-c-play'); if (b) b.textContent = '▶ 播放 N=1→60 收敛动画';
    }

    function syncSegs1() {
      document.querySelectorAll('[data-c13ex]').forEach(x => x.classList.toggle('on', x.dataset.c13ex === style1));
      document.querySelectorAll('[data-c13tp]').forEach(x => x.classList.toggle('on', x.dataset.c13tp === type1));
      document.querySelectorAll('[data-c13st]').forEach(x => x.classList.toggle('on', +x.dataset.c13st === steps1));
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c13ex]').forEach(b => b.onclick = () => { style1 = b.dataset.c13ex; syncSegs1(); drawTree(); });
    document.querySelectorAll('[data-c13tp]').forEach(b => b.onclick = () => { type1 = b.dataset.c13tp; syncSegs1(); drawTree(); });
    document.querySelectorAll('[data-c13st]').forEach(b => b.onclick = () => { steps1 = +b.dataset.c13st; syncSegs1(); drawTree(); });

    $('c13-pre-am').onclick = () => {
      style1 = 'amer'; type1 = 'put'; steps1 = 2; r1 = 0.05; syncSegs1();
      $('c13-s0').value = 50; $('c13-k').value = 52; $('c13-sig').value = 30; $('c13-t').value = 2.00; drawTree();
    };
    $('c13-pre-1s').onclick = () => {
      style1 = 'eur'; type1 = 'call'; steps1 = 1; r1 = 0.04; syncSegs1();
      $('c13-s0').value = 20; $('c13-k').value = 21; $('c13-sig').value = 19; $('c13-t').value = 0.25; drawTree();
    };
    $('c13-pre-2c').onclick = () => {
      style1 = 'eur'; type1 = 'call'; steps1 = 2; r1 = 0.04; syncSegs1();
      $('c13-s0').value = 20; $('c13-k').value = 21; $('c13-sig').value = 19; $('c13-t').value = 0.50; drawTree();
    };
    ['c13-sig', 'c13-k', 'c13-s0', 'c13-t'].forEach(id => $(id).oninput = drawTree);

    // Bind Tab 2
    document.querySelectorAll('[data-c13t2]').forEach(b => b.onclick = () => {
      type2 = b.dataset.c13t2;
      document.querySelectorAll('[data-c13t2]').forEach(x => x.classList.toggle('on', x === b));
      drawConv();
    });
    $('c13-c-play').onclick = () => {
      if (playTimer) { stopPlay(); return; }
      $('c13-n').value = 1; drawConv();
      $('c13-c-play').textContent = '⏸ 暂停收敛';
      playTimer = setInterval(() => {
        const nxt = +$('c13-n').value + 1;
        if (nxt > 60) { stopPlay(); return; }
        $('c13-n').value = nxt; drawConv();
      }, 95);
    };
    $('c13-c-n2').onclick = () => { stopPlay(); $('c13-n').value = 2; drawConv(); };
    $('c13-c-n50').onclick = () => { stopPlay(); $('c13-n').value = 50; drawConv(); };
    ['c13-n', 'c13-ck', 'c13-csig'].forEach(id => $(id).oninput = () => { stopPlay(); drawConv(); });

    bindChartScrub('c13-cv1', () => ({ padL: 54, padR: 54, min: 10, max: 60, step: 1 }), v => { $('c13-sig').value = v; drawTree(); });
    bindChartScrub('c13-cv2', () => ({ padL: 54, padR: 16, min: 1, max: 60, step: 1 }), v => { stopPlay(); $('c13-n').value = v; drawConv(); });

    this.cleanup = stopPlay;
    this.onResize = () => { drawTree(); drawConv(); };
    this.onResize();
  }
};
