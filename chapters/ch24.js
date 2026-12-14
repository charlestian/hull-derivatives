// 第24章：信用风险（信用利差↔违约强度转换器 + 莫顿 Merton 结构模型透视仪）
window.LAB_CHAPTERS.ch24 = {
  badge: "2个实验",
  shortTitle: "第24章 · 信用风险与莫顿模型",
  html: `
  <div class="ch-banner">
    <h2>第24章 · 信用风险与莫顿（Merton）结构模型</h2>
    <p>从债券信用利差一键反推风险中性违约强度与 10 年生存曲线；用 BSM 看涨期权透视公司资本结构、违约距离 DD 与破产概率</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c24-p1">① 信用利差 ↔ 违约强度转换器（24.2–24.4）</button>
    <button class="tab" data-t="c24-p2">② 莫顿（Merton）结构模型透视仪（24.6）</button>
  </div>

  <!-- TAB 1: CREDIT SPREAD TO HAZARD RATE & SURVIVAL CURVE -->
  <section id="c24-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>1–10 年累计违约概率 Q(t) vs 生存概率 S(t)</h3>
          <span class="scrub-chip">👆 左右滑动查看期限 T</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">年化违约强度 λ̄ = s/(1−R)</div><div class="nm a" id="c24-mlam">3.00%/年</div></div>
          <div class="metric"><div class="lb">T 年累计违约概率</div><div class="nm r" id="c24-mq">13.9%</div></div>
          <div class="metric"><div class="lb">T 年安然生存概率</div><div class="nm g" id="c24-ms">86.1%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c24-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>累计违约概率 Q(t) = 1 − e^(−λ̄t)</span>
          <span><i class="dot" style="background:#137333"></i>安然生存概率 S(t) = e^(−λ̄t)</span>
        </div>
        <div class="insight" id="c24-st1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📡 信用利差与回收率调参（式 24-2）</h3></div>
        <div class="chips">
          <button class="chip play" id="c24-p-book">📘 书例 24-1 (180bps, R=40%)</button>
          <button class="chip" id="c24-p-ig">🏅 投资级 BBB (120bps)</button>
          <button class="chip" id="c24-p-hy">🔥 垃圾债 BB/B (480bps)</button>
          <button class="chip" id="c24-p-dist">🚨 违约潮低回收 (650bps, R=20%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 债券信用利差 s（基点 bps，100 bps = 1%）</span><span class="val-pill" id="c24-sv">180 bps (1.80%)</span></div><input type="range" id="c24-s" min="20" max="800" step="10" value="180"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛟 预期违约回收率 R（违约后能抢救回的比例）</span><span class="val-pill" id="c24-rv">40% (LGD 60%)</span></div><input type="range" id="c24-r" min="10" max="80" step="5" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 查看到期期限 T（1–10 年）</span><span class="val-pill" id="c24-tv">5.0 年</span></div><input type="range" id="c24-t" min="0.5" max="10" step="0.5" value="5"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>警惕风险中性 vs 真实违约率：</b>由利差反推的 λ̄ 是<b>风险中性违约率</b>（包含系统性危机溢价与流动性溢价），往往比评级机构表 24-1 的历史真实违约率高出 3–10 倍！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: MERTON STRUCTURAL MODEL -->
  <section id="c24-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>到期公司资产分布 V_T：破产债务红线 D vs 股东看涨收益</h3>
          <span class="scrub-chip">👆 左右拖动破产债务红线 D</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">股权 E₀ / 债券 B₀</div><div class="nm b" id="c24-meb">300万 / 940万</div></div>
          <div class="metric"><div class="lb">违约距离 DD (d₂)</div><div class="nm g" id="c24-mdd">1.14 σ</div></div>
          <div class="metric"><div class="lb">违约概率 N(−d₂)</div><div class="nm r" id="c24-mpd">12.7%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c24-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>破产违约区 V_T &lt; D（面积 = N(−d₂)，股东清零）</span>
          <span><i class="dot" style="background:#137333"></i>股东幸存区 V_T &gt; D（股权 = 资产上的看涨期权）</span>
          <span><i class="dot" style="background:#1a73e8"></i>当前总资产 V₀</span>
        </div>
        <div class="insight" id="c24-st2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏢 莫顿（Merton）资产负债拆解（默认书例 24-3，r=5%）</h3></div>
        <div class="chips">
          <button class="chip play" id="c24-m-book">📘 还原书例 24-3 (PD=12.7%)</button>
          <button class="chip" id="c24-m-safe">🏰 稳健蓝筹 (低杠杆)</button>
          <button class="chip" id="c24-m-boom">🔥 杠杆爆雷边缘</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏛️ 公司总资产当前价值 V₀（万美元）</span><span class="val-pill" id="c24-v0v">1240 万美元</span></div><input type="range" id="c24-v0" min="600" max="2000" step="20" value="1240"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧾 到期债务面值 D（破产红线，万美元）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c24-dv">1000 万美元</span></div><input type="range" id="c24-d" min="500" max="1500" step="20" value="1000"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 公司资产年波动率 σ_V</span><span class="val-pill" id="c24-sigv">21.2%</span></div><input type="range" id="c24-sig" min="8" max="60" step="0.4" value="21.2"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 债务到期期限 T（年）</span><span class="val-pill" id="c24-mtv">1.0 年</span></div><input type="range" id="c24-mt" min="0.5" max="5.0" step="0.5" value="1.0"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>核心洞见：</b>股东拿的是 Call(V₀, D)，债主拿的是「无风险国债 − Put(V₀, D)」。试着拉高 <b>资产波动率 σ_V</b>：你会发现<b>股权价值 E₀ 反而上升、债券价值 B₀ 暴跌</b>——这就是股东爱冒险、债主怕折腾的“资产替代冲突”！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    const nPdf = z => Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
    function nCdf(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const ax = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * ax);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-ax * ax);
      return 0.5 * (1 + sign * y);
    }

    // ===== TAB 1: SPREAD -> HAZARD RATE & SURVIVAL =====
    function drawTab1() {
      const sBps = +$('c24-s').value;
      const R = +$('c24-r').value / 100;
      const T = +$('c24-t').value;
      ['c24-s', 'c24-r', 'c24-t'].forEach(id => paintRange($(id)));

      const s = sBps / 10000;
      const lgd = 1 - R;
      const lam = s / lgd;
      const survT = Math.exp(-lam * T);
      const defT = 1 - survT;
      const def1 = 1 - Math.exp(-lam);

      $('c24-sv').textContent = `${sBps} bps (${(s * 100).toFixed(2)}%)`;
      $('c24-rv').textContent = `${Math.round(R * 100)}% (LGD ${Math.round(lgd * 100)}%)`;
      $('c24-tv').textContent = T.toFixed(1) + ' 年';
      $('c24-mlam').textContent = (lam * 100).toFixed(2) + '%/年';
      $('c24-mq').textContent = (defT * 100).toFixed(1) + '%';
      $('c24-ms').textContent = (survT * 100).toFixed(1) + '%';

      const st = $('c24-st1');
      st.className = defT > 0.30 ? 'insight r' : (defT > 0.12 ? 'insight a' : 'insight g');
      st.innerHTML = `<b>📡 信用利差反推结果：</b>信用利差 <b>${sBps} bps</b>、回收率 <b>${Math.round(R * 100)}%</b>（违约损失率 ${Math.round(lgd * 100)}%）对应年化风险中性违约强度 <b>λ̄ = ${(lam * 100).toFixed(2)}%</b>（单年违约概率 ${(def1 * 100).toFixed(2)}%）。拉长到 <b>${T.toFixed(1)} 年</b>，累计违约概率爬升至 <b>${(defT * 100).toFixed(1)}%</b>，安然撑到期的生存概率降至 <b>${(survT * 100).toFixed(1)}%</b>！`;

      const { ctx: x, w, h: H } = prepCanvas('c24-cv1');
      const P = { l: 48, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const X = t => P.l + (t / 10) * pw;
      const Y = p => P.t + (1 - p) * ph;

      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '11px -apple-system, sans-serif';
      [0, 0.25, 0.5, 0.75, 1.0].forEach(p => {
        const yy = Y(p); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.round(p * 100) + '%', P.l - 6, yy + 4);
      });
      [0, 2, 4, 6, 8, 10].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t + '年', X(t), H - P.b + 16);
      });

      // Shaded red default area under Q(t) up to T
      x.fillStyle = 'rgba(197,34,31,.14)';
      x.beginPath(); x.moveTo(X(0), Y(0));
      for (let i = 0; i <= 80; i++) {
        const tt = T * i / 80;
        x.lineTo(X(tt), Y(1 - Math.exp(-lam * tt)));
      }
      x.lineTo(X(T), Y(0)); x.closePath(); x.fill();

      // Survival curve (green)
      x.strokeStyle = '#137333'; x.lineWidth = 2.6; x.beginPath();
      for (let i = 0; i <= 100; i++) {
        const tt = 10 * i / 100;
        const yy = Y(Math.exp(-lam * tt));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke();

      // Cumulative default curve (red)
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= 100; i++) {
        const tt = 10 * i / 100;
        const yy = Y(1 - Math.exp(-lam * tt));
        i ? x.lineTo(X(tt), yy) : x.moveTo(X(tt), yy);
      }
      x.stroke();

      // Cursor at T
      const cx = X(T), yDef = Y(defT), ySur = Y(survT);
      x.strokeStyle = 'rgba(26,115,232,.4)'; x.setLineDash([3, 3]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, ySur, 5, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();

      x.fillStyle = 'rgba(197,34,31,.2)'; x.beginPath(); x.arc(cx, yDef, 11, 0, 6.29); x.fill();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, yDef, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, yDef, `${T.toFixed(1)}年 · 违约 ${(defT * 100).toFixed(1)}% / 生存 ${(survT * 100).toFixed(1)}%`, w, P.l, P.r, '#c5221f');
    }

    // ===== TAB 2: MERTON STRUCTURAL MODEL =====
    function drawTab2() {
      const V0 = +$('c24-v0').value; // 万美元
      const D = +$('c24-d').value;   // 万美元
      const sigV = +$('c24-sig').value / 100;
      const T = +$('c24-mt').value;
      const r = 0.05;
      ['c24-v0', 'c24-d', 'c24-sig', 'c24-mt'].forEach(id => paintRange($(id)));

      const stV = sigV * Math.sqrt(T);
      const d1 = (Math.log(V0 / D) + (r + 0.5 * sigV * sigV) * T) / stV;
      const d2 = d1 - stV; // Distance to Default (DD)
      const E0 = V0 * nCdf(d1) - D * Math.exp(-r * T) * nCdf(d2);
      const B0 = V0 - E0;
      const rfBond = D * Math.exp(-r * T);
      const putVal = Math.max(0, rfBond - B0);
      const pd = nCdf(-d2);
      const impliedSpreadBps = Math.max(0, (-Math.log(Math.max(1e-6, B0 / D)) / T - r) * 10000);
      const sigE = E0 > 1e-4 ? (nCdf(d1) * (V0 / E0) * sigV) : 0;

      $('c24-v0v').textContent = V0 + ' 万美元';
      $('c24-dv').textContent = D + ' 万美元';
      $('c24-sigv').textContent = (sigV * 100).toFixed(1) + '%';
      $('c24-mtv').textContent = T.toFixed(1) + ' 年';
      $('c24-meb').textContent = `${E0.toFixed(0)}万 / ${B0.toFixed(0)}万`;
      $('c24-mdd').textContent = `${d2.toFixed(2)} σ`;
      $('c24-mdd').className = 'nm ' + (d2 > 2 ? 'g' : d2 > 1 ? 'a' : 'r');
      $('c24-mpd').textContent = `${(pd * 100).toFixed(1)}%`;
      $('c24-mpd').className = 'nm ' + (pd > 0.20 ? 'r' : pd > 0.05 ? 'a' : 'g');

      const st = $('c24-st2');
      st.className = pd > 0.25 ? 'insight r' : (pd > 0.06 ? 'insight a' : 'insight g');
      st.innerHTML = `<b>🏢 莫顿期权透视：</b>总资产 <b>${V0} 万</b> 被 BSM 精准切分为：<b>股权看涨期权 E₀ = ${E0.toFixed(1)} 万</b>（杠杆放大后股票波动率 σ_E ≈ <b>${(sigE * 100).toFixed(0)}%</b>）+ <b>风险债券 B₀ = ${B0.toFixed(1)} 万</b>（比无风险债 ${rfBond.toFixed(1)} 万折价 <b>${putVal.toFixed(1)} 万</b>，即送给股东的破产看跌期权）。当前违约距离 DD = <b>${d2.toFixed(2)} σ</b>，风险中性违约概率 <b>${(pd * 100).toFixed(1)}%</b>，隐含债券信用利差 <b>${impliedSpreadBps.toFixed(0)} bps</b>！`;

      const { ctx: x, w, h: H } = prepCanvas('c24-cv2');
      const P = { l: 42, r: 16, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 300, xMax = 2500;
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;

      // Risk-neutral lognormal PDF of V_T
      const muLn = Math.log(V0) + (r - 0.5 * sigV * sigV) * T;
      const pdfVT = v => {
        if (v <= 1e-6) return 0;
        const z = (Math.log(v) - muLn) / stV;
        return nPdf(z) / (v * stV);
      };
      // Find peak for Y scaling
      const modeV = Math.exp(muLn - stV * stV);
      let yMax = Math.max(pdfVT(modeV), pdfVT(V0)) * 1.22;
      if (yMax < 1e-6) yMax = 0.002;
      const Y = p => P.t + (yMax - p) / yMax * ph;

      // Subtle grid
      x.strokeStyle = '#edf2f7'; x.lineWidth = 1; x.font = '10.5px -apple-system, sans-serif';
      for (let i = 0; i <= 3; i++) {
        const yy = P.t + ph * i / 3;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
      }
      [500, 1000, 1500, 2000, 2500].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '万', X(v), H - P.b + 16);
      });

      // Shade default zone V_T <= D (red)
      const dClamped = Math.max(xMin, Math.min(xMax, D));
      x.fillStyle = 'rgba(197,34,31,.26)';
      x.beginPath(); x.moveTo(X(xMin), H - P.b);
      for (let i = 0; i <= 90; i++) {
        const vv = xMin + (dClamped - xMin) * i / 90;
        x.lineTo(X(vv), Y(pdfVT(vv)));
      }
      x.lineTo(X(dClamped), H - P.b); x.closePath(); x.fill();

      // Shade survival/equity call zone V_T > D (green)
      x.fillStyle = 'rgba(19,115,51,.14)';
      x.beginPath(); x.moveTo(X(dClamped), H - P.b);
      for (let i = 0; i <= 110; i++) {
        const vv = dClamped + (xMax - dClamped) * i / 110;
        x.lineTo(X(vv), Y(pdfVT(vv)));
      }
      x.lineTo(X(xMax), H - P.b); x.closePath(); x.fill();

      // Full PDF curve
      x.strokeStyle = '#1f1f1f'; x.lineWidth = 2.2; x.beginPath();
      for (let i = 0; i <= 160; i++) {
        const vv = xMin + (xMax - xMin) * i / 160;
        i ? x.lineTo(X(vv), Y(pdfVT(vv))) : x.moveTo(X(vv), Y(pdfVT(vv)));
      }
      x.stroke();

      // Current asset V0 dashed blue line
      const xV0 = X(Math.max(xMin, Math.min(xMax, V0)));
      x.strokeStyle = '#1a73e8'; x.setLineDash([4, 4]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(xV0, P.t + 10); x.lineTo(xV0, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#1a73e8'; x.textAlign = 'center'; x.fillText(`V₀=${V0}万`, xV0, P.t + 8);

      // Debt bankruptcy red wall at D
      const xD = X(dClamped), yD = Y(pdfVT(dClamped));
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.8;
      x.beginPath(); x.moveTo(xD, P.t + 14); x.lineTo(xD, H - P.b); x.stroke();
      x.fillStyle = 'rgba(197,34,31,.2)'; x.beginPath(); x.arc(xD, yD, 11, 0, 6.29); x.fill();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(xD, yD, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, xD, Math.min(yD, H - P.b - 36), `债务红线 D=${D}万 · 破产概率 ${(pd * 100).toFixed(1)}%`, w, P.l, P.r, '#c5221f');
    }

    // Bind Tab 1 controls
    $('c24-p-book').onclick = () => { $('c24-s').value = 180; $('c24-r').value = 40; $('c24-t').value = 2; drawTab1(); };
    $('c24-p-ig').onclick = () => { $('c24-s').value = 120; $('c24-r').value = 40; $('c24-t').value = 5; drawTab1(); };
    $('c24-p-hy').onclick = () => { $('c24-s').value = 480; $('c24-r').value = 35; $('c24-t').value = 5; drawTab1(); };
    $('c24-p-dist').onclick = () => { $('c24-s').value = 650; $('c24-r').value = 20; $('c24-t').value = 5; drawTab1(); };
    ['c24-s', 'c24-r', 'c24-t'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2 controls
    $('c24-m-book').onclick = () => { $('c24-v0').value = 1240; $('c24-d').value = 1000; $('c24-sig').value = 21.2; $('c24-mt').value = 1.0; drawTab2(); };
    $('c24-m-safe').onclick = () => { $('c24-v0').value = 1800; $('c24-d').value = 900; $('c24-sig').value = 16.0; $('c24-mt').value = 1.0; drawTab2(); };
    $('c24-m-boom').onclick = () => { $('c24-v0').value = 1080; $('c24-d').value = 1000; $('c24-sig').value = 34.0; $('c24-mt').value = 1.0; drawTab2(); };
    ['c24-v0', 'c24-d', 'c24-sig', 'c24-mt'].forEach(id => $(id).oninput = drawTab2);

    // Bind touch scrubbing on both canvases
    bindChartScrub('c24-cv1', () => ({ padL: 48, padR: 16, min: 0.5, max: 10, step: 0.5 }), v => { $('c24-t').value = v; drawTab1(); });
    bindChartScrub('c24-cv2', () => ({ padL: 42, padR: 16, min: 300, max: 2500, step: 20 }), v => {
      $('c24-d').value = Math.max(500, Math.min(1500, v));
      drawTab2();
    });

    this.onResize = () => { drawTab1(); drawTab2(); };
    this.onResize();
  }
};
