// 第4章：利率基础（连续复利极限 e^RT + 零息曲线与久期/凸性敏感度）
window.LAB_CHAPTERS.ch04 = {
  badge: "2个实验",
  shortTitle: "第4章 · 利率基础",
  html: `
  <div class="ch-banner">
    <h2>第4章 · 利率基础</h2>
    <p>直观看见复利频率逼近自然常数 e^{RT} 的极限，并动手测试利率剧烈冲击下债券的久期直线误差与凸性红利</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c04-p1">① 连续复利 vs 离散复利（4.4）</button>
    <button class="tab" data-t="c04-p2">② 零息曲线与久期/凸性敏感度（4.7–4.11）</button>
  </div>

  <!-- TAB 1: CONTINUOUS VS DISCRETE COMPOUNDING -->
  <section id="c04-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c04-t1title">复利频率 m 逼近连续复利 e^{RT} 极限（表4-1）</h3>
          <span class="scrub-chip" id="c04-t1chip">👆 滑动图表体验 m→∞</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">离散复利终值</div><div class="nm b" id="c04-kdisc">110.25 美元</div></div>
          <div class="metric"><div class="lb">连续复利极限 e^{RT}</div><div class="nm g" id="c04-kcont">110.52 美元</div></div>
          <div class="metric"><div class="lb">等价连续利率 R_c</div><div class="nm" id="c04-krc">9.758%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c04-cv1"></canvas></div>
        <div class="legend" id="c04-leg1">
          <span><i class="dot" style="background:#1a73e8"></i>离散复利 A(1+R/m)^{mT}</span>
          <span><i class="dot" style="background:#137333"></i>连续复利天花板 A·e^{RT}</span>
        </div>
        <div class="insight g" id="c04-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎓 自然常数 e 与复利频率调参</h3></div>
        <div class="seg">
          <button class="sb on" data-c04v1="limit">📈 逼近 e^{RT} 极限曲线</button>
          <button class="sb" data-c04v1="growth">💰 资金随时间增长轨迹</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c04-m1">年复利 m=1</button>
          <button class="chip" id="c04-m2">半年 m=2</button>
          <button class="chip" id="c04-m4">季复利 m=4</button>
          <button class="chip" id="c04-m12">月复利 m=12</button>
          <button class="chip" id="c04-m365">日复利 m=365</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔄 每年复利次数 m（对数刻度）</span><span class="val-pill" id="c04-mv">m = 2（每半年）</span></div><input type="range" id="c04-m" min="0" max="100" step="1" value="12"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📊 名义年利率 R</span><span class="val-pill" id="c04-rv">10.0%</span></div><input type="range" id="c04-r" min="2" max="20" step="0.5" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 投资年限 T（初始本金 100 美元）</span><span class="val-pill" id="c04-tv">1 年</span></div><input type="range" id="c04-t" min="1" max="20" step="1" value="1"></div>
        <div class="step-card"><div class="step-badge">e</div><div><b>表4-1 书例验证：</b>100 美元 @ 10% 存 1 年，年复利 110.00，半年 110.25，季 110.38，月 110.47，日 110.52 —— <b>日复利已与连续复利极限 110.517 几乎重合！</b></div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: ZERO CURVE & DURATION / CONVEXITY -->
  <section id="c04-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c04-t2title">债券真实价格曲线 vs 久期切线误差（表4-6）</h3>
          <span class="scrub-chip" id="c04-t2chip">👆 左右滑动利率冲击 Δy</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb" id="c04-m2l1">真实重算债价</div><div class="nm b" id="c04-kreal">94.21</div></div>
          <div class="metric"><div class="lb" id="c04-m2l2">久期直线预测</div><div class="nm r" id="c04-kdur">94.21</div></div>
          <div class="metric"><div class="lb" id="c04-m2l3">凸性保护误差</div><div class="nm g" id="c04-kerr">+0.00</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c04-cv2"></canvas></div>
        <div class="legend" id="c04-leg2">
          <span><i class="dot" style="background:#1a73e8"></i>真实债券价格曲线（向上弯曲）</span>
          <span><i class="dot" style="background:#c5221f"></i>久期切线（仅一阶近似）</span>
          <span><i class="dot" style="background:#137333"></i>久期+凸性二阶近似</span>
        </div>
        <div class="insight" id="c04-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 利率敏感度与零息曲线切换</h3></div>
        <div class="seg">
          <button class="sb on" data-c04v2="dur">📉 久期切线 vs 凸性曲线</button>
          <button class="sb" data-c04v2="zero">🌱 零息曲线 vs 远期利率</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c04-pre46">📘 还原表4-6（3年期 10%票息）</button>
          <button class="chip" id="c04-prelong">🎢 15年超长债（巨大凸性）</button>
          <button class="chip" id="c04-preshock">💥 暴力加息 +300bp</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 利率平行变动 Δy（基点 / 百分点）</span><span class="val-pill" id="c04-dyv">+1.50% (+150bp)</span></div><input type="range" id="c04-dy" min="-4" max="4" step="0.1" value="1.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 债券期限 T（每半年付息）</span><span class="val-pill" id="c04-matv">3 年</span></div><input type="range" id="c04-mat" min="2" max="15" step="1" value="3"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎟️ 票面年利率 c（当前基准 y₀ = 12% 或 6%）</span><span class="val-pill" id="c04-cpnv">10.0%</span></div><input type="range" id="c04-cpn" min="0" max="12" step="1" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📐 零息曲线斜率（供“零息曲线”视图调节）</span><span class="val-pill" id="c04-slpv">+0.60%/年（正常向上）</span></div><input type="range" id="c04-slp" min="-0.8" max="1.2" step="0.1" value="0.6"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let view1 = 'limit', view2 = 'dur', zeroT = 2.0;

    // Map slider 0..100 logarithmically to m in [1, 365]
    const sliderToM = s => Math.max(1, Math.round(Math.pow(365, s / 100)));
    const mToSlider = m => Math.round((Math.log(Math.max(1, m)) / Math.log(365)) * 100);
    const mLabel = m => {
      if (m === 1) return 'm = 1（每年）';
      if (m === 2) return 'm = 2（每半年）';
      if (m === 4) return 'm = 4（每季度）';
      if (m === 12) return 'm = 12（每月）';
      if (m === 52) return 'm = 52（每周）';
      if (m >= 365) return 'm = 365（每日）';
      return `m = ${m} 次/年`;
    };

    // ===== TAB 1: COMPOUNDING =====
    function drawComp() {
      const m = sliderToM(+$('c04-m').value);
      const R = +$('c04-r').value / 100;
      const T = +$('c04-t').value;
      ['c04-m', 'c04-r', 'c04-t'].forEach(id => paintRange($(id)));

      const A = 100;
      const vDisc = A * Math.pow(1 + R / m, m * T);
      const vCont = A * Math.exp(R * T);
      const Rc = m * Math.log(1 + R / m);
      const gap = vCont - vDisc;

      $('c04-mv').textContent = mLabel(m);
      $('c04-rv').textContent = (R * 100).toFixed(1) + '%';
      $('c04-tv').textContent = `${T} 年`;
      $('c04-kdisc').textContent = vDisc.toFixed(2) + ' 美元';
      $('c04-kcont').textContent = vCont.toFixed(2) + ' 美元';
      $('c04-krc').textContent = (Rc * 100).toFixed(3) + '%';

      const st = $('c04-story1');
      if (m >= 200) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎯 已触碰自然极限 e^{RT}！</b>当每年复利 <b>${m} 次</b> 时，${T} 年后终值 <b>${vDisc.toFixed(2)} 美元</b> 与连续复利极限 <b>${vCont.toFixed(2)} 美元</b> 仅差 <b>${gap.toFixed(3)} 美元</b>！说明再怎么拆分时间，利滚利也不会爆炸，而是稳稳封顶在 e^{RT}。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>💡 复利拆得越细，利滚利越多但增速递减：</b>当前 m = ${m}，等价连续复利 <b>${(Rc * 100).toFixed(3)}%</b>（低于名义利率 ${(R * 100).toFixed(1)}%）。相比连续复利极限还差 <b>${gap.toFixed(2)} 美元</b>，把年限 T 拉长到 10–20 年，差距会指数级放大！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c04-cv1'), P = { l: 58, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      if (view1 === 'limit') {
        $('c04-t1title').textContent = `复利频率 m 逼近连续复利天花板（R=${(R * 100).toFixed(1)}%, T=${T}年）`;
        $('c04-t1chip').textContent = '👆 左右滑动 m 看逼近 e^{RT}';
        $('c04-leg1').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>离散复利终值 A(1+R/m)^{mT}</span><span><i class="dot" style="background:#137333"></i>连续复利极限 A·e^{RT} = ${vCont.toFixed(2)}</span>`;

        const v1 = A * Math.pow(1 + R, T);
        const yMin = v1 - Math.max((vCont - v1) * 0.28, 0.25);
        const yMax = vCont + Math.max((vCont - v1) * 0.35, 0.35);
        const X = s => P.l + (s / 100) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) {
          const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(1), P.l - 6, yy + 4);
        }
        [1, 2, 4, 12, 52, 365].forEach(mk => {
          const xx = X(mToSlider(mk));
          x.strokeStyle = '#f1f3f4'; x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, H - P.b); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('m=' + mk, xx, H - P.b + 16);
        });

        // Continuous asymptote
        x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([6, 4]);
        x.beginPath(); x.moveTo(P.l, Y(vCont)); x.lineTo(w - P.r, Y(vCont)); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#137333'; x.textAlign = 'left'; x.fillText(`天花板 A·e^{RT} = ${vCont.toFixed(2)} 美元`, P.l + 6, Y(vCont) - 6);

        // Area under curve
        const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
        grad.addColorStop(0, 'rgba(26,115,232,.16)'); grad.addColorStop(1, 'rgba(26,115,232,.01)');
        x.fillStyle = grad; x.beginPath();
        for (let s = 0; s <= 100; s++) {
          const mk = Math.pow(365, s / 100), vv = A * Math.pow(1 + R / mk, mk * T);
          s ? x.lineTo(X(s), Y(vv)) : x.moveTo(X(s), Y(vv));
        }
        x.lineTo(X(100), H - P.b); x.lineTo(X(0), H - P.b); x.closePath(); x.fill();

        // Curve
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
        for (let s = 0; s <= 100; s++) {
          const mk = Math.pow(365, s / 100), vv = A * Math.pow(1 + R / mk, mk * T);
          s ? x.lineTo(X(s), Y(vv)) : x.moveTo(X(s), Y(vv));
        }
        x.stroke();

        // Key benchmark dots
        [1, 2, 4, 12, 52, 365].forEach(mk => {
          const vv = A * Math.pow(1 + R / mk, mk * T);
          x.fillStyle = '#fff'; x.strokeStyle = '#1a73e8'; x.lineWidth = 1.8;
          x.beginPath(); x.arc(X(mToSlider(mk)), Y(vv), 3.6, 0, 6.29); x.fill(); x.stroke();
        });

        const curS = +$('c04-m').value, cx = X(curS), cy = Y(vDisc);
        x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
        x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
        x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cy, `m=${m} → ${vDisc.toFixed(2)} 美元`, w, P.l, P.r, '#1a73e8');
      } else {
        $('c04-t1title').textContent = `100 美元在 0–20 年内的复利滚雪球对比（R=${(R * 100).toFixed(1)}%）`;
        $('c04-t1chip').textContent = '👆 左右滑动年份 T 看复利差距';
        $('c04-leg1').innerHTML = `<span><i class="dot" style="background:#137333"></i>连续复利 100·e^{Rt}</span><span><i class="dot" style="background:#1a73e8"></i>离散复利 m=${m}</span><span><i class="dot" style="background:#9aa0a6"></i>单利 100(1+Rt)</span>`;

        const tMax = 20;
        const yMax = A * Math.exp(R * tMax) * 1.06, yMin = 80;
        const X = tt => P.l + (tt / tMax) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) {
          const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(Math.round(v), P.l - 6, yy + 4);
        }
        [0, 5, 10, 15, 20].forEach(tt => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(tt + '年', X(tt), H - P.b + 16); });

        // Simple interest
        x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.8; x.setLineDash([4, 4]); x.beginPath();
        x.moveTo(X(0), Y(A)); x.lineTo(X(tMax), Y(A * (1 + R * tMax))); x.stroke(); x.setLineDash([]);

        // Continuous
        x.strokeStyle = '#137333'; x.lineWidth = 2.6; x.beginPath();
        for (let i = 0; i <= 80; i++) { const tt = tMax * i / 80; i ? x.lineTo(X(tt), Y(A * Math.exp(R * tt))) : x.moveTo(X(tt), Y(A * Math.exp(R * tt))); }
        x.stroke();

        // Discrete
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.4; x.beginPath();
        for (let i = 0; i <= 80; i++) { const tt = tMax * i / 80; i ? x.lineTo(X(tt), Y(A * Math.pow(1 + R / m, m * tt))) : x.moveTo(X(tt), Y(A * Math.pow(1 + R / m, m * tt))); }
        x.stroke();

        const cx = X(T), cyC = Y(vCont), cyD = Y(vDisc);
        x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
        x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cyC, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cyD, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cyC, `${T}年: 连续 ${vCont.toFixed(1)} vs 离散 ${vDisc.toFixed(1)}`, w, P.l, P.r, '#137333');
      }
    }

    // ===== TAB 2: DURATION / CONVEXITY & ZERO CURVE =====
    function bondStats(T, cpnRate, y0) {
      const n = T * 2, c = 100 * cpnRate / 2;
      const price = y => {
        let s = 0;
        for (let i = 1; i <= n; i++) {
          const t = i * 0.5, cf = i === n ? 100 + c : c;
          s += cf * Math.exp(-y * t);
        }
        return s;
      };
      const B0 = price(y0);
      let dSum = 0, cSum = 0;
      for (let i = 1; i <= n; i++) {
        const t = i * 0.5, cf = i === n ? 100 + c : c;
        const pv = cf * Math.exp(-y0 * t);
        dSum += t * pv;
        cSum += t * t * pv;
      }
      return { B0, D: dSum / B0, C: cSum / B0, price };
    }

    function drawDurZero() {
      const dyPct = +$('c04-dy').value, dy = dyPct / 100;
      const T = +$('c04-mat').value, cpn = +$('c04-cpn').value / 100;
      const slp = +$('c04-slp').value;
      ['c04-dy', 'c04-mat', 'c04-cpn', 'c04-slp'].forEach(id => paintRange($(id)));

      $('c04-dyv').textContent = `${dyPct >= 0 ? '+' : ''}${dyPct.toFixed(2)}% (${dyPct >= 0 ? '+' : ''}${Math.round(dyPct * 100)}bp)`;
      $('c04-matv').textContent = `${T} 年`;
      $('c04-cpnv').textContent = `${(cpn * 100).toFixed(1)}%`;
      $('c04-slpv').textContent = `${slp >= 0 ? '+' : ''}${slp.toFixed(1)}%/年（${slp > 0.05 ? '正常向上' : (slp < -0.05 ? '倒挂向下' : '水平平坦')}）`;

      const { ctx: x, w, h: H } = prepCanvas('c04-cv2'), P = { l: 54, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      if (view2 === 'dur') {
        const y0 = (T === 3 && Math.abs(cpn - 0.10) < 0.001) ? 0.12 : 0.06;
        const { B0, D, C, price } = bondStats(T, cpn, y0);
        const pReal = price(y0 + dy);
        const pDur = B0 * (1 - D * dy);
        const pConv = B0 * (1 - D * dy + 0.5 * C * dy * dy);
        const bonus = pReal - pDur;

        $('c04-t2title').textContent = `债券真实价格 vs 久期直线（B₀=${B0.toFixed(2)}, D=${D.toFixed(2)}年, C=${C.toFixed(1)}）`;
        $('c04-t2chip').textContent = '👆 左右滑动利率冲击 Δy';
        $('c04-m2l1').textContent = '真实重算债价';
        $('c04-m2l2').textContent = '久期直线预测';
        $('c04-m2l3').textContent = '凸性保护红利';
        $('c04-kreal').textContent = pReal.toFixed(2) + ' 美元';
        $('c04-kdur').textContent = pDur.toFixed(2) + ' 美元';
        $('c04-kerr').textContent = `+${bonus.toFixed(2)} 美元`;
        $('c04-kerr').className = 'nm g';
        $('c04-leg2').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>真实债券价格（曲线）</span><span><i class="dot" style="background:#c5221f"></i>久期切线（低估价格）</span><span><i class="dot" style="background:#137333"></i>久期+凸性二阶近似</span>`;

        const st = $('c04-story2');
        if (Math.abs(dyPct) <= 0.3) {
          st.className = 'insight g';
          st.innerHTML = `<b>🎯 小幅变动区间（|Δy| ≤ 30bp）：</b>久期直线（<b>${pDur.toFixed(2)}</b>）与真实债价（<b>${pReal.toFixed(2)}</b>）几乎严丝合缝，误差仅 <b>${bonus.toFixed(3)} 美元</b>。久期 D = <b>${D.toFixed(3)} 年</b>（表4-6书例为 2.653 年）！`;
        } else {
          st.className = 'insight a';
          st.innerHTML = `<b>🎢 大幅利率冲击 Δy = ${dyPct > 0 ? '+' : ''}${dyPct.toFixed(1)}%：</b>久期切线预测价格为 <b>${pDur.toFixed(2)}</b>，但真实价格高达 <b>${pReal.toFixed(2)}</b>！多出来的 <b>+${bonus.toFixed(2)} 美元</b> 就是“凸性红利”——加入凸性 C=${C.toFixed(1)} 后二阶预测 <b>${pConv.toFixed(2)}</b>，瞬间贴合真实曲线！`;
        }

        const xMin = -4, xMax = 4;
        const pLeft = price(y0 + xMin / 100), pRight = price(y0 + xMax / 100);
        const dRight = B0 * (1 - D * (xMax / 100));
        const yMin = Math.min(pRight, dRight) * 0.94, yMax = pLeft * 1.05;
        const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) {
          const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(0), P.l - 6, yy + 4);
        }
        [-4, -2, 0, 2, 4].forEach(v => {
          x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v > 0 ? '+' : '') + v + '%', X(v), H - P.b + 16);
        });

        // Vertical zero shock line
        x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(X(0), P.t); x.lineTo(X(0), H - P.b); x.stroke(); x.setLineDash([]);

        // Shaded convexity bonus region between real curve and duration tangent
        x.fillStyle = 'rgba(19,115,51,.10)'; x.beginPath();
        for (let i = 0; i <= 80; i++) { const v = xMin + (xMax - xMin) * i / 80; i ? x.lineTo(X(v), Y(price(y0 + v / 100))) : x.moveTo(X(v), Y(price(y0 + v / 100))); }
        for (let i = 80; i >= 0; i--) { const v = xMin + (xMax - xMin) * i / 80; x.lineTo(X(v), Y(B0 * (1 - D * v / 100))); }
        x.closePath(); x.fill();

        // Duration tangent line
        x.strokeStyle = '#c5221f'; x.lineWidth = 2; x.setLineDash([6, 4]); x.beginPath();
        x.moveTo(X(xMin), Y(B0 * (1 - D * xMin / 100))); x.lineTo(X(xMax), Y(B0 * (1 - D * xMax / 100))); x.stroke(); x.setLineDash([]);

        // Duration + convexity quadratic
        x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([3, 3]); x.beginPath();
        for (let i = 0; i <= 80; i++) {
          const v = xMin + (xMax - xMin) * i / 80, vv = B0 * (1 - D * v / 100 + 0.5 * C * (v / 100) * (v / 100));
          i ? x.lineTo(X(v), Y(vv)) : x.moveTo(X(v), Y(vv));
        }
        x.stroke(); x.setLineDash([]);

        // Exact price curve
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
        for (let i = 0; i <= 80; i++) {
          const v = xMin + (xMax - xMin) * i / 80;
          i ? x.lineTo(X(v), Y(price(y0 + v / 100))) : x.moveTo(X(v), Y(price(y0 + v / 100)));
        }
        x.stroke();

        // Current point + error bar
        const cx = X(dyPct), cyR = Y(pReal), cyD = Y(pDur);
        x.strokeStyle = '#f29900'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx, cyD); x.lineTo(cx, cyR); x.stroke();
        x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cyD, 4.5, 0, 6.29); x.fill();
        x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cyR, 12, 0, 6.29); x.fill();
        x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cyR, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cyR, `真实 ${pReal.toFixed(2)} vs 直线 ${pDur.toFixed(2)} (+${bonus.toFixed(2)})`, w, P.l, P.r, '#1a73e8');
      } else {
        // Zero curve & implied forward rate curve (Table 4-5 style parametric curve)
        const baseR = 3.0;
        const rZero = t => baseR + slp * Math.pow(t, 0.72) * 1.45;
        // Instantaneous forward rate f(t) = d(t * R(t))/dt = baseR + slp * 1.45 * 1.72 * t^0.72
        const rFwd = t => baseR + slp * 1.45 * 1.72 * Math.pow(Math.max(0.05, t), 0.72);
        const zCur = rZero(zeroT), fCur = rFwd(zeroT), spread = fCur - zCur;

        $('c04-t2title').textContent = '拔靴零息利率曲线 R(T) vs 隐含远期利率 R_F(T)（4.7–4.8）';
        $('c04-t2chip').textContent = '👆 左右滑动期限 T 对比零息与远期';
        $('c04-m2l1').textContent = `${zeroT.toFixed(1)}年零息利率`;
        $('c04-m2l2').textContent = `${zeroT.toFixed(1)}年远期利率`;
        $('c04-m2l3').textContent = '远期 − 零息差值';
        $('c04-kreal').textContent = zCur.toFixed(2) + '%';
        $('c04-kdur').textContent = fCur.toFixed(2) + '%';
        $('c04-kerr').textContent = (spread >= 0 ? '+' : '') + spread.toFixed(2) + '%';
        $('c04-kerr').className = 'nm ' + (spread >= 0 ? 'g' : 'r');
        $('c04-leg2').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>零息利率曲线 R(T)</span><span><i class="dot" style="background:#137333"></i>隐含远期利率 R_F = (R₂T₂−R₁T₁)/(T₂−T₁)</span>`;

        const st = $('c04-story2');
        if (slp > 0.05) {
          st.className = 'insight g';
          st.innerHTML = `<b>📈 正常向上曲线（流动性偏好）：</b>就像书例表 4-5（1年3%、2年4% ⇒ 第2年远期5%），只要零息曲线向上爬，<b>远期利率绿线必定高高骑在零息蓝线之上</b>（此处高出 +${spread.toFixed(2)}%）！`;
        } else if (slp < -0.05) {
          st.className = 'insight r';
          st.innerHTML = `<b>📉 收益率曲线倒挂（衰退预警）：</b>当长端零息利率低于短端时，市场预期未来降息，<b>远期利率会跌破零息利率下方</b>（低 ${Math.abs(spread).toFixed(2)}%）！`;
        } else {
          st.className = 'insight';
          st.innerHTML = `<b>➖ 水平利率曲线：</b>当所有期限零息利率完全相等时，远期利率与零息利率完全重合。`;
        }

        const tMin = 0.25, tMax = 5.0;
        const vals = [];
        for (let i = 0; i <= 40; i++) { const t = tMin + (tMax - tMin) * i / 40; vals.push(rZero(t), rFwd(t)); }
        const yMin = Math.min(...vals) - 0.6, yMax = Math.max(...vals) + 0.6;
        const X = t => P.l + (t - tMin) / (tMax - tMin) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) {
          const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(1) + '%', P.l - 6, yy + 4);
        }
        [0.5, 1, 2, 3, 4, 5].forEach(t => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(t + '年', X(t), H - P.b + 16); });

        // Forward curve
        x.strokeStyle = '#137333'; x.lineWidth = 2.6; x.setLineDash([5, 4]); x.beginPath();
        for (let i = 0; i <= 60; i++) { const t = tMin + (tMax - tMin) * i / 60; i ? x.lineTo(X(t), Y(rFwd(t))) : x.moveTo(X(t), Y(rFwd(t))); }
        x.stroke(); x.setLineDash([]);

        // Zero curve
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
        for (let i = 0; i <= 60; i++) { const t = tMin + (tMax - tMin) * i / 60; i ? x.lineTo(X(t), Y(rZero(t))) : x.moveTo(X(t), Y(rZero(t))); }
        x.stroke();

        const cx = X(zeroT), cyZ = Y(zCur), cyF = Y(fCur);
        x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
        x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cyF, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cyZ, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cyF, `T=${zeroT.toFixed(1)}年: 零息 ${zCur.toFixed(2)}% · 远期 ${fCur.toFixed(2)}%`, w, P.l, P.r, '#137333');
      }
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c04v1]').forEach(b => b.onclick = () => {
      view1 = b.dataset.c04v1;
      document.querySelectorAll('[data-c04v1]').forEach(el => el.classList.toggle('on', el === b));
      drawComp();
    });
    [['c04-m1', 1], ['c04-m2', 2], ['c04-m4', 4], ['c04-m12', 12], ['c04-m365', 365]].forEach(([id, mk]) => {
      $(id).onclick = () => { $('c04-m').value = mToSlider(mk); drawComp(); };
    });
    ['c04-m', 'c04-r', 'c04-t'].forEach(id => $(id).oninput = drawComp);

    // Bind Tab 2
    document.querySelectorAll('[data-c04v2]').forEach(b => b.onclick = () => {
      view2 = b.dataset.c04v2;
      document.querySelectorAll('[data-c04v2]').forEach(el => el.classList.toggle('on', el === b));
      drawDurZero();
    });
    $('c04-pre46').onclick = () => { view2 = 'dur'; document.querySelectorAll('[data-c04v2]').forEach(el => el.classList.toggle('on', el.dataset.c04v2 === 'dur')); $('c04-mat').value = 3; $('c04-cpn').value = 10; $('c04-dy').value = 0.1; drawDurZero(); };
    $('c04-prelong').onclick = () => { view2 = 'dur'; document.querySelectorAll('[data-c04v2]').forEach(el => el.classList.toggle('on', el.dataset.c04v2 === 'dur')); $('c04-mat').value = 15; $('c04-cpn').value = 4; $('c04-dy').value = -2.5; drawDurZero(); };
    $('c04-preshock').onclick = () => { view2 = 'dur'; document.querySelectorAll('[data-c04v2]').forEach(el => el.classList.toggle('on', el.dataset.c04v2 === 'dur')); $('c04-mat').value = 10; $('c04-cpn').value = 5; $('c04-dy').value = 3.0; drawDurZero(); };
    ['c04-dy', 'c04-mat', 'c04-cpn', 'c04-slp'].forEach(id => $(id).oninput = drawDurZero);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c04-cv1', () => view1 === 'limit'
      ? { padL: 58, padR: 18, min: 0, max: 100, step: 1 }
      : { padL: 58, padR: 18, min: 1, max: 20, step: 1 },
      v => {
        if (view1 === 'limit') $('c04-m').value = v;
        else $('c04-t').value = v;
        drawComp();
      });

    bindChartScrub('c04-cv2', () => view2 === 'dur'
      ? { padL: 54, padR: 18, min: -4, max: 4, step: 0.1 }
      : { padL: 54, padR: 18, min: 0.25, max: 5.0, step: 0.1 },
      v => {
        if (view2 === 'dur') $('c04-dy').value = v;
        else zeroT = v;
        drawDurZero();
      });

    this.onResize = () => { drawComp(); drawDurZero(); };
    this.onResize();
  }
};
