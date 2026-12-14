// 第9章：价值调节量 XVA（CVA计算实验室与错向风险 + 净额结算与CSA抵押品削减对比）
window.LAB_CHAPTERS.ch09 = {
  badge: "2个实验",
  shortTitle: "第9章 · 价值调节量 XVA",
  html: `
  <div class="ch-banner">
    <h2>第9章 · 价值调节量 XVA</h2>
    <p>直观测算交易对手违约风险如何啃噬衍生品真实价值（CVA 与错向风险），并见证净额结算与 CSA 抵押品如何把 CVA 削去九成</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c09-p1">① CVA 计算实验室与错向风险（9.1）</button>
    <button class="tab" data-t="c09-p2">② 净额结算与 CSA 抵押品削减对比（9.1）</button>
  </div>

  <!-- TAB 1: CVA LAB & WRONG-WAY RISK -->
  <section id="c09-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c09-t1title">无违约估值 f_nd vs 扣除 CVA 后的真实估值（5年期互换）</h3>
          <span class="scrub-chip" id="c09-t1chip">👆 左右滑动对手信用利差 s</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">无违约价值 f_nd</div><div class="nm b" id="c09-kfnd">300 万美元</div></div>
          <div class="metric"><div class="lb">信用价值调节 CVA</div><div class="nm r" id="c09-kcva">-72.4 万</div></div>
          <div class="metric"><div class="lb">扣 CVA 后真实价值</div><div class="nm g" id="c09-knet">227.6 万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c09-cv1"></canvas></div>
        <div class="legend" id="c09-leg1">
          <span><i class="dot" style="background:#9aa0a6"></i>理想无违约估值 f_nd（忽略违约）</span>
          <span><i class="dot" style="background:#1a73e8"></i>真实估值 f_nd − CVA（随信用恶化下滑）</span>
          <span><i class="dot" style="background:#c5221f"></i>CVA 违约风险折价带</span>
        </div>
        <div class="insight" id="c09-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🧮 CVA = Σ q_i · (1−R) · EE_i · DF_i 调参台</h3></div>
        <div class="seg">
          <button class="sb on" data-c09v1="spread">📉 真实估值 vs 信用利差</button>
          <button class="sb" data-c09v1="profile">📊 分期正敞口 EE(t) 驼峰图</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c09-aaa">🛡️ 优质对手 (s=50bp)</button>
          <button class="chip" id="c09-bbb">⚠️ 次投资级 (s=250bp)</button>
          <button class="chip" id="c09-wwr">💥 触发严重错向风险 (2.0×)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔥 对手信用利差 s（隐含年违约率 λ）</span><span class="val-pill" id="c09-sv">150 bp（λ=2.50%/年）</span></div><input type="range" id="c09-s" min="20" max="600" step="10" value="150"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>♻️ 违约回收率 R（LGD = 1 − R）</span><span class="val-pill" id="c09-rv">40%（损失率 60%）</span></div><input type="range" id="c09-r" min="10" max="80" step="5" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 峰值预期正敞口 Peak EE</span><span class="val-pill" id="c09-eev">1200 万美元</span></div><input type="range" id="c09-ee" min="300" max="2500" step="50" value="1200"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 错向风险放大系数 WWR（敞口与违约正相关）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c09-wv">1.0×（无错向）</span></div><input type="range" id="c09-w" min="1.0" max="2.5" step="0.1" value="1.0"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: NETTING & COLLATERAL CSA REDUCTION -->
  <section id="c09-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>三层风控护盾：无净额 vs 净额结算 vs CSA 抵押品（CVA 对比）</h3>
          <span class="scrub-chip">👆 左右滑动抵押品免缴阈值 Threshold</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">无净额裸奔 CVA</div><div class="nm r" id="c09-kgross">180.0 万</div></div>
          <div class="metric"><div class="lb">ISDA 净额后 CVA</div><div class="nm a" id="c09-knet2">79.2 万</div></div>
          <div class="metric"><div class="lb">净额 + CSA 后 CVA</div><div class="nm g" id="c09-kcsa">19.8 万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c09-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#c5221f"></i>无净额结算（逐笔加总正敞口）</span>
          <span><i class="dot" style="background:#e37400"></i>ISDA 净额结算（正负交易互抵）</span>
          <span><i class="dot" style="background:#137333"></i>净额 + CSA 每日抵押（仅剩阈值+补救期风险）</span>
        </div>
        <div class="insight g" id="c09-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛡️ ISDA 主协议与 CSA 抵押品参数</h3></div>
        <div class="chips">
          <button class="chip play" id="c09-csa0">💎 零阈值严格 CSA（削减90%+）</button>
          <button class="chip" id="c09-csa5">⚠️ 高阈值宽松 CSA（阈值500万）</button>
          <button class="chip" id="c09-mpor20">⏳ 极端流动性冻结（补救期25天）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🚪 CSA 抵押品免缴阈值 Threshold（万美元）</span><span class="val-pill" id="c09-thv">100 万美元</span></div><input type="range" id="c09-th" min="0" max="1000" step="25" value="100"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 补救期 / 风险边缘期 MPOR（天）</span><span class="val-pill" id="c09-mpv">10 天（行业标准）</span></div><input type="range" id="c09-mp" min="5" max="30" step="1" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔄 组合正负头寸对冲比例（净额效率）</span><span class="val-pill" id="c09-ntv">56% 互抵</span></div><input type="range" id="c09-nt" min="0" max="85" step="2" value="56"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔥 交易对手信用利差 s</span><span class="val-pill" id="c09-s2v">200 bp</span></div><input type="range" id="c09-s2" min="50" max="500" step="10" value="200"></div>
        <div class="step-card"><div class="step-badge">C</div><div><b>什么是补救期（MPOR）？</b>交易对手违约前通常有约 <b>10 天</b>停止补交抵押品、同时市场仍在剧烈波动——因此即便零阈值每日追保，CSA 后的 CVA 也不会绝对归零，而是与 √MPOR 成正比！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let view1 = 'spread', inspectIdx = 4;

    // 10 semi-annual buckets over 5 years: hump-shaped EE profile typical of an IRS
    const TIMES = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0];
    const HUMP = TIMES.map(t => {
      // Peaks around t=2.0..2.5 years: proportional to sqrt(t) * (5 - t)
      const raw = Math.sqrt(t) * (5.2 - t);
      return raw;
    });
    const MAX_HUMP = Math.max(...HUMP);
    const SHAPE = HUMP.map(v => v / MAX_HUMP);

    function computeCVA(spreadBp, R, peakEE, wwr) {
      const s = spreadBp / 10000;
      const lgd = Math.max(0.05, 1 - R);
      const lambda = s / lgd; // hazard rate
      const rf = 0.03;
      let total = 0;
      const buckets = TIMES.map((t, i) => {
        const tPrev = i === 0 ? 0 : TIMES[i - 1];
        const qi = Math.exp(-lambda * tPrev) - Math.exp(-lambda * t); // marginal default prob
        const ee = peakEE * SHAPE[i] * wwr;
        const df = Math.exp(-rf * t);
        const cva_i = qi * lgd * ee * df;
        total += cva_i;
        return { t, qi, ee, cva_i };
      });
      return { total, lambda, cumPD: 1 - Math.exp(-lambda * 5), buckets };
    }

    // ===== TAB 1: CVA LAB =====
    function drawCVA() {
      const sBp = +$('c09-s').value, R = +$('c09-r').value / 100;
      const peakEE = +$('c09-ee').value, wwr = +$('c09-w').value;
      ['c09-s', 'c09-r', 'c09-ee', 'c09-w'].forEach(id => paintRange($(id)));

      const fnd = 300; // 300万美元无违约价值
      const res = computeCVA(sBp, R, peakEE, wwr);
      const netVal = fnd - res.total;

      $('c09-sv').textContent = `${sBp} bp（λ=${(res.lambda * 100).toFixed(2)}%/年）`;
      $('c09-rv').textContent = `${Math.round(R * 100)}%（损失率 ${Math.round((1 - R) * 100)}%）`;
      $('c09-eev').textContent = `${peakEE} 万美元`;
      $('c09-wv').textContent = `${wwr.toFixed(1)}×（${wwr <= 1.05 ? '无错向' : (wwr < 1.6 ? '中度错向' : '严重错向!')}）`;

      $('c09-kfnd').textContent = `${fnd.toFixed(0)} 万美元`;
      $('c09-kcva').textContent = `-${res.total.toFixed(1)} 万`;
      $('c09-knet').textContent = `${netVal.toFixed(1)} 万`;
      $('c09-knet').className = 'nm ' + (netVal > 100 ? 'g' : (netVal > 0 ? 'a' : 'r'));

      const st = $('c09-story1');
      if (netVal <= 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 真实估值已被 CVA 吞成负数（${netVal.toFixed(1)} 万美元）！</b>虽然理想模型说这笔单子值 +300 万，但对手 5 年累计违约率高达 <b>${(res.cumPD * 100).toFixed(1)}%</b>（叠加 ${wwr.toFixed(1)}× 错向风险），预期违约损失 <b>${res.total.toFixed(1)} 万</b> 彻底吞没了全部账面利润！`;
      } else if (wwr > 1.2) {
        st.className = 'insight a';
        st.innerHTML = `<b>🌪️ 错向风险警告（WWR = ${wwr.toFixed(1)}×）：</b>因为你赚钱的时刻恰好是对手快破产的时刻，有效敞口被成倍放大，CVA 飙升至 <b>${res.total.toFixed(1)} 万美元</b>，吃掉了无违约价值的 <b>${(res.total / fnd * 100).toFixed(1)}%</b>！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>💡 CVA 精准拆解：</b>信用利差 ${sBp}bp 隐含 5 年累计违约概率 <b>${(res.cumPD * 100).toFixed(1)}%</b>。逐期加总 10 个半年度区间的 q_i·(1−R)·EE_i·DF_i 得到 <b>CVA = ${res.total.toFixed(1)} 万美元</b>，真实估值修正为 <b>${netVal.toFixed(1)} 万</b>。注意：改变回收率 R 时，若信用利差 s 保持不变，λ=s/(1−R) 会自动反向调整，CVA 几乎对 R 不敏感！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c09-cv1'), P = { l: 56, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      if (view1 === 'spread') {
        $('c09-t1title').textContent = '无违约估值 f_nd vs 扣除 CVA 后真实估值（随信用利差 s 变化）';
        $('c09-t1chip').textContent = '👆 左右滑动对手信用利差 s';
        $('c09-leg1').innerHTML = `<span><i class="dot" style="background:#9aa0a6"></i>无违约估值 f_nd = 300万</span><span><i class="dot" style="background:#1a73e8"></i>真实估值 f_nd − CVA(s)</span><span><i class="dot" style="background:#c5221f"></i>CVA 信用风险折价</span>`;

        const sMin = 20, sMax = 600;
        const vMinCurve = fnd - computeCVA(sMax, R, peakEE, wwr).total;
        const yMin = Math.min(-100, vMinCurve - 30), yMax = 360;
        const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) {
          const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.round(v) + '万', P.l - 6, yy + 4);
        }
        [50, 150, 300, 450, 600].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + 'bp', X(v), H - P.b + 16); });

        // Zero value line
        if (yMin < 0) {
          x.strokeStyle = '#dadce0'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();
        }

        // Shaded CVA loss region between fnd and fnd - CVA(s)
        x.fillStyle = 'rgba(197,34,31,.12)'; x.beginPath();
        x.moveTo(X(sMin), Y(fnd)); x.lineTo(X(sMax), Y(fnd));
        for (let i = 60; i >= 0; i--) {
          const sv = sMin + (sMax - sMin) * i / 60;
          const nv = fnd - computeCVA(sv, R, peakEE, wwr).total;
          x.lineTo(X(sv), Y(Math.max(yMin, nv)));
        }
        x.closePath(); x.fill();

        // f_nd reference line
        x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
        x.beginPath(); x.moveTo(P.l, Y(fnd)); x.lineTo(w - P.r, Y(fnd)); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#5f6368'; x.textAlign = 'left'; x.fillText('无违约估值 f_nd = 300万', P.l + 6, Y(fnd) - 6);

        // Risky value curve
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
        for (let i = 0; i <= 60; i++) {
          const sv = sMin + (sMax - sMin) * i / 60;
          const nv = fnd - computeCVA(sv, R, peakEE, wwr).total;
          i ? x.lineTo(X(sv), Y(Math.max(yMin, nv))) : x.moveTo(X(sv), Y(Math.max(yMin, nv)));
        }
        x.stroke();

        // Current s marker + vertical CVA bar
        const cx = X(sBp), cyF = Y(fnd), cyN = Y(Math.max(yMin, netVal));
        x.strokeStyle = '#c5221f'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, cyF); x.lineTo(cx, cyN); x.stroke();
        const col = netVal > 0 ? '#1a73e8' : '#c5221f';
        x.fillStyle = col + '30'; x.beginPath(); x.arc(cx, cyN, 12, 0, 6.29); x.fill();
        x.fillStyle = col; x.beginPath(); x.arc(cx, cyN, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cyN, `s=${sBp}bp → 真实 ${netVal.toFixed(1)}万 (CVA -${res.total.toFixed(1)}万)`, w, P.l, P.r, col);
      } else {
        $('c09-t1title').textContent = '5年期互换分期预期正敞口 EE(t) 驼峰剖面与各期 CVA 贡献';
        $('c09-t1chip').textContent = '👆 左右滑动查看各时间桶 t_i';
        $('c09-leg1').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>各期预期正敞口 EE(t_i)（先扩散上升、后临近到期回落）</span><span><i class="dot" style="background:#c5221f"></i>该期贡献的边际 CVA</span>`;

        const maxEE = Math.max(...res.buckets.map(b => b.ee)) * 1.18;
        const X = i => P.l + ((i + 0.5) / TIMES.length) * pw;
        const Y = v => P.t + (maxEE - v) / maxEE * ph;
        const bw = (pw / TIMES.length) * 0.56;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) {
          const yy = P.t + ph * i / 4, v = maxEE * (1 - i / 4);
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.round(v) + '万', P.l - 6, yy + 4);
        }
        res.buckets.forEach((b, i) => {
          const cx = X(i), isSel = i === inspectIdx;
          x.fillStyle = isSel ? 'rgba(26,115,232,.35)' : 'rgba(26,115,232,.16)';
          x.fillRect(cx - bw / 2, Y(b.ee), bw, H - P.b - Y(b.ee));
          // Scaled CVA bar inside bottom of EE bar (×12 visual emphasis capped at EE)
          const cvaH = Math.min(H - P.b - Y(b.ee), (b.cva_i * 10 / maxEE) * ph);
          x.fillStyle = isSel ? '#c5221f' : 'rgba(197,34,31,.65)';
          x.fillRect(cx - bw / 2, H - P.b - cvaH, bw, cvaH);
          x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(b.t.toFixed(1) + '年', cx, H - P.b + 16);
        });

        // Smooth EE hump curve
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6; x.beginPath();
        res.buckets.forEach((b, i) => i ? x.lineTo(X(i), Y(b.ee)) : x.moveTo(X(i), Y(b.ee)));
        x.stroke();

        const sel = res.buckets[inspectIdx];
        const cx = X(inspectIdx), cy = Y(sel.ee);
        x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cy, `t=${sel.t}年: EE=${sel.ee.toFixed(0)}万 · 本期CVA=${sel.cva_i.toFixed(1)}万`, w, P.l, P.r, '#1a73e8');
      }
    }

    // ===== TAB 2: NETTING & CSA COLLATERAL =====
    function drawMitigation() {
      const th = +$('c09-th').value, mpor = +$('c09-mp').value;
      const netPct = +$('c09-nt').value / 100, sBp = +$('c09-s2').value;
      ['c09-th', 'c09-mp', 'c09-nt', 'c09-s2'].forEach(id => paintRange($(id)));

      const grossEE = 2000; // 2000万美元（未净额加总正敞口）
      const s = sBp / 10000;
      const horizonFactor = 4.5; // approx discounted 5y horizon factor
      const cvaGross = grossEE * s * horizonFactor;
      const netEE = grossEE * (1 - netPct);
      const cvaNet = netEE * s * horizonFactor;

      // With CSA: exposure capped at Threshold + MPOR diffusion buffer (sigma_annual * sqrt(mpor/250))
      const calcCsa = (thVal) => {
        const mporBuffer = netEE * 0.42 * Math.sqrt(mpor / 250);
        const effEE = Math.min(netEE, Math.min(netEE, thVal) * 0.72 + mporBuffer);
        return effEE * s * horizonFactor;
      };
      const cvaCsa = calcCsa(th);
      const totalCut = (1 - cvaCsa / cvaGross) * 100;

      $('c09-thv').textContent = `${th} 万美元`;
      $('c09-mpv').textContent = `${mpor} 天${mpor === 10 ? '（行业标准）' : ''}`;
      $('c09-ntv').textContent = `${Math.round(netPct * 100)}% 互抵`;
      $('c09-s2v').textContent = `${sBp} bp`;

      $('c09-kgross').textContent = `${cvaGross.toFixed(1)} 万`;
      $('c09-knet2').textContent = `${cvaNet.toFixed(1)} 万`;
      $('c09-kcsa').textContent = `${cvaCsa.toFixed(1)} 万`;

      const st = $('c09-story2');
      st.className = totalCut >= 70 ? 'insight g' : 'insight a';
      st.innerHTML = `<b>🛡️ 净额结算 + CSA 合计削减了 ${totalCut.toFixed(1)}% 的 CVA！</b><br>① 仅靠 ISDA <b>净额结算</b>，就把 CVA 从 <b>${cvaGross.toFixed(1)} 万</b> 砍到 <b>${cvaNet.toFixed(1)} 万</b>；② 再叠加上免缴阈值 <b>${th} 万</b>、补救期 <b>${mpor} 天</b> 的 <b>CSA 每日抵押</b>，CVA 进一步骤降至 <b>${cvaCsa.toFixed(1)} 万美元</b>！`;

      const { ctx: x, w, h: H } = prepCanvas('c09-cv2'), P = { l: 56, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const thMin = 0, thMax = 1000;
      const yMin = 0, yMax = cvaGross * 1.15;
      const X = v => P.l + (v - thMin) / (thMax - thMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax * (1 - i / 4);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.round(v) + '万', P.l - 6, yy + 4);
      }
      [0, 250, 500, 750, 1000].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '万', X(v), H - P.b + 16); });

      // Shaded Netting saving (between Gross and Netting)
      x.fillStyle = 'rgba(227,116,0,.09)';
      x.fillRect(P.l, Y(cvaGross), pw, Y(cvaNet) - Y(cvaGross));

      // Shaded CSA saving (between Netting and CSA curve)
      x.fillStyle = 'rgba(19,115,51,.14)'; x.beginPath();
      x.moveTo(X(thMin), Y(cvaNet)); x.lineTo(X(thMax), Y(cvaNet));
      for (let i = 60; i >= 0; i--) { const tv = thMin + (thMax - thMin) * i / 60; x.lineTo(X(tv), Y(calcCsa(tv))); }
      x.closePath(); x.fill();

      // Gross horizontal line
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.2; x.setLineDash([6, 4]);
      x.beginPath(); x.moveTo(P.l, Y(cvaGross)); x.lineTo(w - P.r, Y(cvaGross)); x.stroke();
      x.fillStyle = '#c5221f'; x.textAlign = 'left'; x.fillText(`无净额裸奔 CVA = ${cvaGross.toFixed(0)}万`, P.l + 6, Y(cvaGross) - 5);

      // Netting horizontal line
      x.strokeStyle = '#e37400'; x.lineWidth = 2.2; x.setLineDash([4, 3]);
      x.beginPath(); x.moveTo(P.l, Y(cvaNet)); x.lineTo(w - P.r, Y(cvaNet)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b06000'; x.textAlign = 'left'; x.fillText(`仅净额结算 CVA = ${cvaNet.toFixed(0)}万`, P.l + 6, Y(cvaNet) - 5);

      // Netting + CSA curve vs Threshold
      x.strokeStyle = '#137333'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= 60; i++) {
        const tv = thMin + (thMax - thMin) * i / 60;
        i ? x.lineTo(X(tv), Y(calcCsa(tv))) : x.moveTo(X(tv), Y(calcCsa(tv)));
      }
      x.stroke();

      // Current threshold marker
      const cx = X(th), cy = Y(cvaCsa);
      x.strokeStyle = 'rgba(19,115,51,.5)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, Y(cvaGross)); x.lineTo(cx, cy); x.stroke();
      x.fillStyle = 'rgba(19,115,51,.22)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `阈值 ${th}万 → CSA后仅 ${cvaCsa.toFixed(1)}万 (-${totalCut.toFixed(0)}%)`, w, P.l, P.r, '#137333');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c09v1]').forEach(b => b.onclick = () => {
      view1 = b.dataset.c09v1;
      document.querySelectorAll('[data-c09v1]').forEach(el => el.classList.toggle('on', el === b));
      drawCVA();
    });
    $('c09-aaa').onclick = () => { $('c09-s').value = 50; $('c09-r').value = 40; $('c09-ee').value = 1200; $('c09-w').value = 1.0; drawCVA(); };
    $('c09-bbb').onclick = () => { $('c09-s').value = 250; $('c09-r').value = 40; $('c09-ee').value = 1200; $('c09-w').value = 1.0; drawCVA(); };
    $('c09-wwr').onclick = () => { $('c09-s').value = 250; $('c09-r').value = 40; $('c09-ee').value = 1400; $('c09-w').value = 2.0; drawCVA(); };
    ['c09-s', 'c09-r', 'c09-ee', 'c09-w'].forEach(id => $(id).oninput = drawCVA);

    // Bind Tab 2
    $('c09-csa0').onclick = () => { $('c09-th').value = 0; $('c09-mp').value = 10; $('c09-nt').value = 60; $('c09-s2').value = 200; drawMitigation(); };
    $('c09-csa5').onclick = () => { $('c09-th').value = 500; $('c09-mp').value = 10; $('c09-nt').value = 56; $('c09-s2').value = 200; drawMitigation(); };
    $('c09-mpor20').onclick = () => { $('c09-th').value = 100; $('c09-mp').value = 25; $('c09-nt').value = 56; $('c09-s2').value = 250; drawMitigation(); };
    ['c09-th', 'c09-mp', 'c09-nt', 'c09-s2'].forEach(id => $(id).oninput = drawMitigation);

    // Direct touch scrubbing
    bindChartScrub('c09-cv1', () => view1 === 'spread'
      ? { padL: 56, padR: 18, min: 20, max: 600, step: 10 }
      : { padL: 56, padR: 18, min: 0, max: 9, step: 1 },
      v => {
        if (view1 === 'spread') $('c09-s').value = v;
        else inspectIdx = Math.round(v);
        drawCVA();
      });

    bindChartScrub('c09-cv2', () => ({ padL: 56, padR: 18, min: 0, max: 1000, step: 25 }), v => { $('c09-th').value = v; drawMitigation(); });

    this.onResize = () => { drawCVA(); drawMitigation(); };
    this.onResize();
  }
};
