// 第31章：均衡利率模型（Vasicek vs CIR 短期利率均值回归模拟器 + Vasicek 收益率曲线实验室）
window.LAB_CHAPTERS.ch31 = {
  badge: "2个实验",
  shortTitle: "第31章 · 均衡利率模型",
  html: `
  <div class="ch-banner">
    <h2>第31章 · 短期利率均衡模型（Vasicek & CIR）</h2>
    <p>把 Vasicek 和 CIR 放在同一张图上感受橡皮筋均值回归与负利率边界，再亲手把收益率曲线拉成正常、驼峰与倒挂</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c31-p1">① Vasicek vs CIR 均值回归与负利率</button>
    <button class="tab" data-t="c31-p2">② Vasicek 收益率曲线形状实验室</button>
  </div>

  <!-- TAB 1: VASICEK VS CIR PATH SIMULATOR -->
  <section id="c31-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>同源随机冲击下：Vasicek（可破零）vs CIR（防负利率）</h3>
          <span class="scrub-chip">👆 左右滑动查看年份 t</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">Vasicek 当前利率</div><div class="nm b" id="c31-kvas">1.42%</div></div>
          <div class="metric"><div class="lb">CIR 当前利率</div><div class="nm g" id="c31-kcir">1.68%</div></div>
          <div class="metric"><div class="lb">Vasicek 触及负利率</div><div class="nm r" id="c31-kneg">是 (最低 -0.8%)</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c31-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>Vasicek 路径（恒定 σ，可能跌穿 0%）</span>
          <span><i class="dot" style="background:#137333"></i>CIR 路径（σ√r 刹车，死守 0% 红线）</span>
          <span><i class="dot" style="background:#b06000"></i>长期均衡水平 b</span>
        </div>
        <div class="insight" id="c31-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🧲 短期利率动力学控制台（10年期 · 期初 r₀=1.5%）</h3></div>
        <div class="chips">
          <button class="chip play" id="c31-reseed">🎲 换一批随机路径</button>
          <button class="chip" id="c31-negtest">❄️ 极限低利率撞击零界</button>
          <button class="chip" id="c31-stronga">🧲 强力橡皮筋 (a=0.90)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 均值回归速度 a（橡皮筋松紧度）</span><span class="val-pill" id="c31-av">0.25</span></div><input type="range" id="c31-a" min="0.05" max="1.20" step="0.05" value="0.25"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 长期均衡利率 b</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c31-bv">3.0%</span></div><input type="range" id="c31-b" min="1.0" max="7.0" step="0.2" value="3.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 均衡处绝对波动率 σ（年化）</span><span class="val-pill" id="c31-sigv">2.4%</span></div><input type="range" id="c31-sig" min="0.4" max="4.0" step="0.1" value="2.4"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 检查第几年（0 – 10 年）</span><span class="val-pill" id="c31-tv">6.0 年</span></div><input type="range" id="c31-t" min="0" max="10" step="0.1" value="6.0"></div>
        <div class="step-card">
          <div class="step-badge">√r</div>
          <div><b>Feller 非负检验（2ab vs σ_CIR²）：</b>当前 <b id="c31-feller">2ab = 0.0150 vs σ_CIR² = 0.0192</b>。当利率逼近 0 时，CIR 的 √r 因子会自动关小噪音，防止利率坠入红色负利率区！</div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: VASICEK YIELD CURVE LAB -->
  <section id="c31-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>Vasicek 推导出的零息收益率曲线 R(0, T)（0–30年）</h3>
          <span class="scrub-chip">👆 左右滑动检查各期限利率</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">检查期限 T · 零息利率</div><div class="nm b" id="c31-kyt">4年 · 3.45%</div></div>
          <div class="metric"><div class="lb">Vasicek 有效久期 B(0,T)</div><div class="nm g" id="c31-kdur">3.30年 (vs 4.0)</div></div>
          <div class="metric"><div class="lb">曲线形态诊断</div><div class="nm a" id="c31-kshape">📈 正常向上</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c31-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>Vasicek 理论零息曲线 R(0, T)</span>
          <span><i class="dot" style="background:#b06000"></i>长期均衡水平 b</span>
          <span><i class="dot" style="background:#7627bb"></i>超长端渐近线 R_∞ = b − σ²/(2a²)</span>
        </div>
        <div class="insight" id="c31-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📊 收益率曲线形态雕琢台（含书例 31-1 久期验证）</h3></div>
        <div class="chips">
          <button class="chip play" id="c31-yc-up">📈 正常向上 (r₀ &lt; b)</button>
          <button class="chip" id="c31-yc-hump">🐪 驼峰曲线 (高σ凸性下拽)</button>
          <button class="chip" id="c31-yc-inv">📉 经济衰退倒挂 (r₀ &gt; b)</button>
          <button class="chip" id="c31-yc-311">📖 书例 31-1 (a=0.1, T=4年)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📍 当前瞬时短期利率 r₀（决定曲线左端起点！）</span><span class="val-pill" id="c31-r0v">2.0%</span></div><input type="range" id="c31-r0" min="0.5" max="9.5" step="0.1" value="2.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 长期均衡利率 b</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c31-b2v">5.5%</span></div><input type="range" id="c31-b2" min="2.0" max="8.0" step="0.1" value="5.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 均值回归速度 a</span><span class="val-pill" id="c31-a2v">0.15</span></div><input type="range" id="c31-a2" min="0.05" max="0.80" step="0.05" value="0.15"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 短期利率波动率 σ（越大长端被凸性拉越低！）</span><span class="val-pill" id="c31-s2v">1.5%</span></div><input type="range" id="c31-s2" min="0.4" max="3.5" step="0.1" value="1.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 检查债券期限 T（1 – 30 年）</span><span class="val-pill" id="c31-matv">4.0 年</span></div><input type="range" id="c31-mat" min="0.5" max="30" step="0.5" value="4.0"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    function makePRNG(seed) {
      let a = seed >>> 0;
      return () => {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    const STEPS = 200; // 10 years, dt = 0.05
    let seed1 = 3107, zs = [];
    function regenZ() {
      const rnd = makePRNG(seed1);
      const nrm = () => Math.sqrt(-2 * Math.log(Math.max(1e-9, rnd()))) * Math.cos(2 * Math.PI * rnd());
      zs = Array.from({ length: STEPS }, () => nrm());
    }
    regenZ();

    // ===== TAB 1: VASICEK VS CIR =====
    function drawPaths() {
      const a = +$('c31-a').value, b = +$('c31-b').value / 100, sig = +$('c31-sig').value / 100, tCur = +$('c31-t').value;
      ['c31-a', 'c31-b', 'c31-sig', 'c31-t'].forEach(id => paintRange($(id)));

      $('c31-av').textContent = a.toFixed(2);
      $('c31-bv').textContent = (b * 100).toFixed(1) + '%';
      $('c31-sigv').textContent = (sig * 100).toFixed(1) + '%';
      $('c31-tv').textContent = tCur.toFixed(1) + ' 年';

      const T = 10.0, dt = T / STEPS, sqDt = Math.sqrt(dt);
      const r0 = 0.015;
      // Match local volatility at r = b so comparison is apples-to-apples: sigCIR * sqrt(b) = sig
      const sigCIR = sig / Math.sqrt(Math.max(0.005, b));

      const vas = [r0], cir = [r0];
      let minVas = r0;
      for (let i = 0; i < STEPS; i++) {
        const z = zs[i];
        const vNext = vas[i] + a * (b - vas[i]) * dt + sig * sqDt * z;
        vas.push(vNext);
        if (vNext < minVas) minVas = vNext;

        const rPos = Math.max(0, cir[i]);
        // Full truncation Euler scheme for CIR
        const cNext = Math.max(0, cir[i] + a * (b - rPos) * dt + sigCIR * Math.sqrt(rPos) * sqDt * z);
        cir.push(cNext);
      }

      const idx = Math.max(0, Math.min(STEPS, Math.round(tCur / T * STEPS)));
      const curV = vas[idx] * 100, curC = cir[idx] * 100;
      const fellerLHS = 2 * a * b, fellerRHS = sigCIR * sigCIR;

      $('c31-kvas').textContent = curV.toFixed(2) + '%';
      $('c31-kvas').className = 'nm ' + (curV < 0 ? 'r' : 'b');
      $('c31-kcir').textContent = curC.toFixed(2) + '%';
      $('c31-kneg').textContent = minVas < 0 ? `是 (最低 ${(minVas * 100).toFixed(2)}%)` : '否 (全程正值)';
      $('c31-kneg').className = 'nm ' + (minVas < 0 ? 'r' : 'g');
      $('c31-feller').textContent = `2ab = ${fellerLHS.toFixed(4)} ${fellerLHS >= fellerRHS ? '≥' : '<'} σ_CIR² = ${fellerRHS.toFixed(4)} (${fellerLHS >= fellerRHS ? '严格正值!' : '可触零反弹'})`;

      const st = $('c31-story1');
      if (minVas < 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>❄️ Vasicek 跌穿了 0% 红线（最低 ${(minVas * 100).toFixed(2)}%）！</b>面对完全相同的随机冲击，蓝线一头扎进红色负利率区，而绿线（CIR）靠 <b>σ√r 自动刹车</b>在 0% 上方稳稳弹起！`;
      } else if (a >= 0.7) {
        st.className = 'insight g';
        st.innerHTML = `<b>🧲 超紧橡皮筋（a = ${a.toFixed(2)}）：</b>无论短期噪音把利率推多远，极强的均值回归力都迅速把蓝线与绿线死死拽回均衡线 <b>b = ${(b * 100).toFixed(1)}%</b> 附近！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>📊 双模型同场竞技（第 ${tCur.toFixed(1)} 年）：</b>Vasicek 为 <b>${curV.toFixed(2)}%</b>，CIR 为 <b>${curC.toFixed(2)}%</b>。试着把波动率 σ 调高或点“极限低利率撞击零界”，观察两者的边界分化！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c31-cv1'), P = { l: 48, r: 18, t: 22, b: 30 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const allPct = vas.concat(cir).map(v => v * 100).concat([b * 100, -1, 0]);
      const yMin = Math.min(-1.5, Math.floor(Math.min(...allPct) - 0.8));
      const yMax = Math.max(6, Math.ceil(Math.max(...allPct) + 0.8));
      const X = i => P.l + (i / STEPS) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [0, 2, 4, 6, 8, 10].forEach(yr => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(yr + '年', X(yr / T * STEPS), H - P.b + 16);
      });

      // Red shaded negative interest rate zone (y < 0)
      if (yMin < 0) {
        x.fillStyle = 'rgba(197,34,31,.08)';
        x.fillRect(P.l, Y(0), pw, Math.max(0, (H - P.b) - Y(0)));
        x.strokeStyle = '#c5221f'; x.setLineDash([4, 3]); x.lineWidth = 1.5;
        x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#c5221f'; x.textAlign = 'left'; x.fillText('0% 负利率警戒线', P.l + 5, Y(0) + 13);
      }

      // Equilibrium b line
      x.strokeStyle = '#e37400'; x.setLineDash([5, 4]); x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(P.l, Y(b * 100)); x.lineTo(w - P.r, Y(b * 100)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b06000'; x.textAlign = 'right'; x.fillText(`长期均衡 b=${(b * 100).toFixed(1)}%`, w - P.r - 4, Y(b * 100) - 5);

      // Vasicek path
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.2; x.beginPath();
      vas.forEach((v, i) => i ? x.lineTo(X(i), Y(v * 100)) : x.moveTo(X(i), Y(v * 100))); x.stroke();

      // CIR path
      x.strokeStyle = '#137333'; x.lineWidth = 2.4; x.beginPath();
      cir.forEach((v, i) => i ? x.lineTo(X(i), Y(v * 100)) : x.moveTo(X(i), Y(v * 100))); x.stroke();

      // Cursor
      const cx = X(idx);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, Y(curC), 5.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      x.fillStyle = curV < 0 ? '#c5221f' : '#1a73e8'; x.beginPath(); x.arc(cx, Y(curV), 6, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Y(curV), `第${tCur.toFixed(1)}年 · Vasicek ${curV.toFixed(2)}% vs CIR ${curC.toFixed(2)}%`, w, P.l, P.r, curV < 0 ? '#c5221f' : '#1a73e8');
    }

    // ===== TAB 2: VASICEK YIELD CURVE LAB =====
    function vasicekYield(r0, a, b, sig, T) {
      if (T < 1e-5) return { R: r0, B: 0 };
      const B = (1 - Math.exp(-a * T)) / a;
      const lnA = ((B - T) * (a * a * b - 0.5 * sig * sig)) / (a * a) - (sig * sig * B * B) / (4 * a);
      const R = (-lnA + B * r0) / T;
      return { R, B };
    }

    function drawYieldCurve() {
      const r0 = +$('c31-r0').value / 100, b = +$('c31-b2').value / 100, a = +$('c31-a2').value, sig = +$('c31-s2').value / 100, mat = +$('c31-mat').value;
      ['c31-r0', 'c31-b2', 'c31-a2', 'c31-s2', 'c31-mat'].forEach(id => paintRange($(id)));

      $('c31-r0v').textContent = (r0 * 100).toFixed(1) + '%';
      $('c31-b2v').textContent = (b * 100).toFixed(1) + '%';
      $('c31-a2v').textContent = a.toFixed(2);
      $('c31-s2v').textContent = (sig * 100).toFixed(1) + '%';
      $('c31-matv').textContent = mat.toFixed(1) + ' 年';

      const Rinf = b - (sig * sig) / (2 * a * a);
      const pts = [];
      let peakR = -999, peakT = 0;
      for (let i = 0; i <= 120; i++) {
        const T = 0.05 + 29.95 * i / 120;
        const { R } = vasicekYield(r0, a, b, sig, T);
        pts.push({ T, R: R * 100 });
        if (R > peakR) { peakR = R; peakT = T; }
      }

      const cur = vasicekYield(r0, a, b, sig, mat);
      const rShort = pts[0].R, rLong = pts[pts.length - 1].R;
      let shapeTxt = '⚖️ 相对平缓';
      if (peakR * 100 > rShort + 0.15 && peakR * 100 > rLong + 0.15) shapeTxt = '🐪 驼峰形 (Humped)';
      else if (rLong > rShort + 0.25) shapeTxt = '📈 正常向上';
      else if (rLong < rShort - 0.25) shapeTxt = '📉 倒挂向下';

      $('c31-kyt').textContent = `${mat.toFixed(1)}年 · ${(cur.R * 100).toFixed(2)}%`;
      $('c31-kdur').textContent = `${cur.B.toFixed(2)}年 (vs ${mat.toFixed(1)})`;
      $('c31-kshape').textContent = shapeTxt;
      $('c31-kshape').className = 'nm ' + (shapeTxt.includes('倒挂') ? 'r' : (shapeTxt.includes('向上') ? 'g' : 'a'));

      const st = $('c31-story2');
      if (shapeTxt.includes('倒挂')) {
        st.className = 'insight r';
        st.innerHTML = `<b>📉 倒挂曲线（r₀ = ${(r0 * 100).toFixed(1)}% &gt; b = ${(b * 100).toFixed(1)}%）：</b>当下短端利率过高，市场预期橡皮筋未来会把它拉回低位，因此长端利率低于短端！同时 <b>${mat.toFixed(1)} 年期债的有效短端久期仅 ${cur.B.toFixed(2)} 年</b>（均值回归缓冲了冲击）。`;
      } else if (shapeTxt.includes('驼峰')) {
        st.className = 'insight a';
        st.innerHTML = `<b>🐪 经典的驼峰形收益率曲线！</b>短端因 r₀ &lt; b 先被均值回归拉升，但到了长端，由于波动率 σ = ${(sig * 100).toFixed(1)}% 带来的强大债券凸性红利，超长端渐近利率被硬生生压低至 <b>R_∞ = ${(Rinf * 100).toFixed(2)}%</b>！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>📈 正常向上曲线（r₀ = ${(r0 * 100).toFixed(1)}% &lt; b = ${(b * 100).toFixed(1)}%）：</b>市场预期短期利率逐步回升向 b 靠拢。记住均衡模型的硬伤：它只能生成平滑单调/驼峰曲线，<b>无法精确咬合今天市场真实的零息曲线</b>！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c31-cv2'), P = { l: 48, r: 18, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const allY = pts.map(p => p.R).concat([b * 100, Math.max(-2, Rinf * 100)]);
      const yMin = Math.floor(Math.min(...allY) - 0.6);
      const yMax = Math.ceil(Math.max(...allY) + 0.8);
      const X = t => P.l + (t / 30) * pw;
      const Y = v => P.t + (yMax - v) / Math.max(1, yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(1) + '%', P.l - 6, yy + 4);
      }
      [0, 5, 10, 15, 20, 25, 30].forEach(t => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t + '年', X(t), H - P.b + 16);
      });

      // Equilibrium b line
      x.strokeStyle = '#e37400'; x.setLineDash([5, 4]); x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(P.l, Y(b * 100)); x.lineTo(w - P.r, Y(b * 100)); x.stroke();
      x.fillStyle = '#b06000'; x.textAlign = 'right'; x.fillText(`b = ${(b * 100).toFixed(1)}%`, w - P.r - 4, Y(b * 100) - 5);

      // R_inf asymptote line
      if (Rinf * 100 >= yMin && Rinf * 100 <= yMax) {
        x.strokeStyle = '#7627bb'; x.setLineDash([3, 3]); x.lineWidth = 1.5;
        x.beginPath(); x.moveTo(P.l, Y(Rinf * 100)); x.lineTo(w - P.r, Y(Rinf * 100)); x.stroke();
        x.fillStyle = '#7627bb'; x.textAlign = 'left'; x.fillText(`R_∞ = ${(Rinf * 100).toFixed(2)}%`, P.l + 6, Y(Rinf * 100) + 13);
      }
      x.setLineDash([]);

      // Shaded area under yield curve
      const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
      grad.addColorStop(0, 'rgba(26,115,232,.16)'); grad.addColorStop(1, 'rgba(26,115,232,.01)');
      x.fillStyle = grad; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.T), Y(p.R)) : x.moveTo(X(p.T), Y(p.R)));
      x.lineTo(X(30), H - P.b); x.lineTo(X(0), H - P.b); x.closePath(); x.fill();

      // Yield curve line
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.T), Y(p.R)) : x.moveTo(X(p.T), Y(p.R))); x.stroke();

      // Current maturity marker
      const cx = X(mat), cy = Y(cur.R * 100);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, Math.PI * 2); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6.5, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `${mat.toFixed(1)}年期 · 利率 ${(cur.R * 100).toFixed(2)}% · 有效久期 ${cur.B.toFixed(2)}`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    $('c31-reseed').onclick = () => { seed1 = (seed1 * 1664525 + 1013904223) >>> 0; regenZ(); drawPaths(); };
    $('c31-negtest').onclick = () => { $('c31-a').value = 0.20; $('c31-b').value = 2.0; $('c31-sig').value = 3.2; drawPaths(); };
    $('c31-stronga').onclick = () => { $('c31-a').value = 0.90; $('c31-b').value = 4.0; $('c31-sig').value = 1.8; drawPaths(); };
    ['c31-a', 'c31-b', 'c31-sig', 'c31-t'].forEach(id => $(id).oninput = drawPaths);

    // Bind Tab 2
    $('c31-yc-up').onclick = () => { $('c31-r0').value = 2.0; $('c31-b2').value = 5.5; $('c31-a2').value = 0.15; $('c31-s2').value = 1.2; drawYieldCurve(); };
    $('c31-yc-hump').onclick = () => { $('c31-r0').value = 4.2; $('c31-b2').value = 6.2; $('c31-a2').value = 0.15; $('c31-s2').value = 3.0; drawYieldCurve(); };
    $('c31-yc-inv').onclick = () => { $('c31-r0').value = 7.8; $('c31-b2').value = 4.0; $('c31-a2').value = 0.20; $('c31-s2').value = 1.4; drawYieldCurve(); };
    $('c31-yc-311').onclick = () => { $('c31-r0').value = 3.0; $('c31-b2').value = 5.0; $('c31-a2').value = 0.10; $('c31-s2').value = 1.2; $('c31-mat').value = 4.0; drawYieldCurve(); };
    ['c31-r0', 'c31-b2', 'c31-a2', 'c31-s2', 'c31-mat'].forEach(id => $(id).oninput = drawYieldCurve);

    // Scrubbing
    bindChartScrub('c31-cv1', () => ({ padL: 48, padR: 18, min: 0, max: 10, step: 0.1 }), v => { $('c31-t').value = v; drawPaths(); });
    bindChartScrub('c31-cv2', () => ({ padL: 48, padR: 18, min: 0.5, max: 30, step: 0.5 }), v => { $('c31-mat').value = v; drawYieldCurve(); });

    this.onResize = () => { drawPaths(); drawYieldCurve(); };
    this.onResize();
  }
};
