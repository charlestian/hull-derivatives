// 第2章：期货市场与中央交易对手（Gemini 风格 Chart-First + 逐日动画播放）
window.LAB_CHAPTERS.ch02 = {
  badge: "2个实验",
  shortTitle: "第2章 · 期货与清算机制（2.1–2.4）",
  html: `
  <div class="ch-banner">
    <h2>第2章 · 期货与清算机制</h2>
    <p>亲手播放或滑动 16 天黄金期货保证金水位，体验每日盯市、追保红线与到期收敛</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c2-p1">① 每日盯市与追保（表2-1）</button>
    <button class="tab" data-t="c2-p2">② 到期收敛与套利（图2-1）</button>
  </div>

  <!-- TAB 1: MARGIN CALL -->
  <section id="c2-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>保证金账户水位（红点 = 触发追保）</h3>
          <span class="scrub-chip">👆 左右滑动天数</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">结算价 / 日盈亏</div><div class="nm" id="c2-k1" style="font-size:14px">-</div></div>
          <div class="metric"><div class="lb">收盘保证金余额</div><div class="nm" id="c2-k2">-</div></div>
          <div class="metric"><div class="lb">追保通知</div><div class="nm" id="c2-k3" style="font-size:14px">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c2-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>初始保证金线（补钱目标）</span>
          <span><i class="dot" style="background:#c5221f"></i>维持警戒线</span>
          <span><i class="dot" style="background:#1a73e8"></i>每日收盘余额</span>
        </div>
        <div class="insight" id="c2-story"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏦 行情演练 & 参数</h3></div>
        <div class="chips">
          <button class="chip play" id="c2-play">▶ 逐日播放</button>
          <button class="chip" id="c2-pre-book">书例 表2-1</button>
          <button class="chip" id="c2-pre-crash">暴跌连环追保</button>
          <button class="chip" id="c2-pre-rally">先跌后涨</button>
          <button class="chip" id="c2-pre-rand">🎲 随机行情</button>
        </div>
        <div class="seg">
          <button class="sb on" data-c2side="long">多头 Long（看涨）</button>
          <button class="sb" data-c2side="short">空头 Short（看跌）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>当前查看：交易日</span><span class="val-pill" id="c2-dayv">第 7 天</span></div><input type="range" id="c2-day" min="0" max="16" step="1" value="7"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>合约手数（100oz/手）</span><span class="val-pill" id="c2-lotsv">2 手 (200oz)</span></div><input type="range" id="c2-lots" min="1" max="5" step="1" value="2"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>每手初始保证金</span><span class="val-pill" id="c2-imv">$6,000</span></div><input type="range" id="c2-im" min="3000" max="10000" step="500" value="6000"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>维持保证金比例</span><span class="val-pill" id="c2-mmv">75%</span></div><input type="range" id="c2-mm" min="50" max="90" step="5" value="75"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: CONVERGENCE -->
  <section id="c2-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>期货向即期价格收敛（图 2-1）</h3>
          <span class="scrub-chip">👆 左右滑动时间轴</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当日现货 S_t</div><div class="nm g" id="c2-ks">-</div></div>
          <div class="metric"><div class="lb">当日期货 F_t</div><div class="nm b" id="c2-kf">-</div></div>
          <div class="metric"><div class="lb">期现价差 (F-S)</div><div class="nm a" id="c2-kd">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c2-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>期货价格 F_t</span>
          <span><i class="dot" style="background:#137333"></i>现货价格 S_t</span>
          <span><i class="dot" style="background:#f29900"></i>基差（到期必归零）</span>
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🧲 动画演示 & 交割期套利检验</h3></div>
        <div class="chips">
          <button class="chip play" id="c2-play2">▶ 播放到期收敛</button>
        </div>
        <div class="seg">
          <button class="sb on" data-c2mode="contango">正向市场（期货 &gt; 现货）</button>
          <button class="sb" data-c2mode="backward">反向市场（期货 &lt; 现货）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>时间推进</span><span class="val-pill" id="c2-tv">距交割 15 天</span></div><input type="range" id="c2-t" min="0" max="60" step="1" value="45"></div>
        <div class="trap-box">
          <div class="ctrl-hd"><span>🧪 假如交割期仍偏离（F - S）</span><span class="val-pill" style="background:#fff;color:#b06000" id="c2-devv">+$30</span></div>
          <input type="range" id="c2-dev" min="-50" max="50" step="5" value="30">
        </div>
        <div id="c2-arbsteps"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    const BOOK_PRICES = [1750.0, 1741.0, 1738.3, 1744.6, 1741.3, 1740.1, 1736.2, 1729.9, 1730.8, 1725.4, 1728.1, 1711.0, 1711.0, 1714.3, 1716.1, 1723.0, 1726.9];
    const CRASH_PRICES = [1750.0, 1742.0, 1734.0, 1728.0, 1721.0, 1715.0, 1708.0, 1704.0, 1696.0, 1690.0, 1685.0, 1688.0, 1679.0, 1672.0, 1675.0, 1668.0, 1665.0];
    const RALLY_PRICES = [1750.0, 1740.0, 1732.0, 1728.5, 1733.0, 1741.0, 1748.0, 1756.0, 1762.0, 1769.0, 1775.0, 1781.0, 1778.0, 1786.0, 1794.0, 1802.0, 1810.0];

    let prices = BOOK_PRICES.slice(), side = 'long', convMode = 'contango';
    let timer1 = null, timer2 = null;

    const stopPlay1 = () => { if (timer1) { clearInterval(timer1); timer1 = null; $('c2-play').textContent = '▶ 逐日播放'; } };
    const stopPlay2 = () => { if (timer2) { clearInterval(timer2); timer2 = null; $('c2-play2').textContent = '▶ 播放到期收敛'; } };
    this.cleanup = () => { stopPlay1(); stopPlay2(); };

    function simMargin() {
      const lots = +$('c2-lots').value, oz = lots * 100, im = +$('c2-im').value * lots, mm = Math.round(im * (+$('c2-mm').value / 100)), sign = side === 'long' ? 1 : -1;
      const rows = []; let bal = im, cum = 0, totalCalls = 0, callCount = 0;
      rows.push({ day: 0, price: prices[0], daily: 0, cum: 0, bal, call: 0, totalCalls: 0 });
      for (let d = 1; d < prices.length; d++) {
        if (rows[d - 1].call > 0) bal = im;
        const daily = sign * oz * (prices[d] - prices[d - 1]);
        cum += daily; bal += daily;
        let call = 0;
        if (bal < mm) { call = im - bal; totalCalls += call; callCount++; }
        rows.push({ day: d, price: prices[d], daily, cum, bal, call, totalCalls });
      }
      return { rows, im, mm, oz, lots, callCount };
    }

    function drawMargin() {
      const { rows, im, mm, oz, lots, callCount } = simMargin();
      const day = +$('c2-day').value, cur = rows[day];
      ['c2-day', 'c2-lots', 'c2-im', 'c2-mm'].forEach(id => paintRange($(id)));

      $('c2-lotsv').textContent = `${lots} 手 (${oz}oz)`;
      $('c2-imv').textContent = '$' + (+$('c2-im').value).toLocaleString();
      $('c2-mmv').textContent = `${$('c2-mm').value}% ($${Math.round(mm / lots).toLocaleString()}/手)`;
      $('c2-dayv').textContent = day === 0 ? '第 0 天（开仓）' : `第 ${day} 天`;

      $('c2-k1').textContent = `$${cur.price.toFixed(1)} (${cur.daily >= 0 ? '+' : '-'}$${Math.abs(Math.round(cur.daily)).toLocaleString()})`;
      $('c2-k1').className = 'nm ' + (cur.daily >= 0 ? 'g' : 'r');
      $('c2-k2').textContent = '$' + Math.round(cur.bal).toLocaleString();
      $('c2-k2').className = 'nm ' + (cur.bal < mm ? 'r' : (cur.bal >= im ? 'g' : 'a'));
      $('c2-k3').textContent = cur.call > 0 ? `🚨 补 $${Math.round(cur.call).toLocaleString()}` : `无需补 (累补$${Math.round(cur.totalCalls).toLocaleString()})`;
      $('c2-k3').className = 'nm ' + (cur.call > 0 ? 'r' : '');

      const st = $('c2-story');
      if (day === 0) {
        st.className = 'insight';
        st.innerHTML = `<b>📌 第 0 天开仓：</b>按 <b>$${cur.price.toFixed(1)}</b> 建立 ${lots} 手黄金${side === 'long' ? '多头' : '空头'}，初始保证金 <b>$${im.toLocaleString()}</b>，维持警戒线 <b>$${mm.toLocaleString()}</b>。点“▶ 逐日播放”或直接滑动上方图表体验！`;
      } else if (cur.call > 0) {
        const below = mm - cur.bal;
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 第 ${day} 天触发 Margin Call！</b>余额跌到 <b>$${Math.round(cur.bal).toLocaleString()}</b>（低于维持线 $${Math.round(below).toLocaleString()}）。<b>记住铁律</b>：必须补足 <b>$${Math.round(cur.call).toLocaleString()}</b> 回到<b>初始保证金 $${im.toLocaleString()}</b>（而不是只补 $${Math.round(below).toLocaleString()}）！`;
      } else if (cur.bal > im) {
        st.className = 'insight g';
        st.innerHTML = `<b>💰 余额充裕：</b>第 ${day} 天余额 $${Math.round(cur.bal).toLocaleString()}，高出初始保证金的 <b>$${Math.round(cur.bal - im).toLocaleString()}</b> 可随时提现。（16天共追保 ${callCount} 次）`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>🟡 缓冲安全区：</b>余额 $${Math.round(cur.bal).toLocaleString()} 仍高于维持线 $${mm.toLocaleString()}（安全垫还剩 <b>$${Math.round(cur.bal - mm).toLocaleString()}</b>），暂不追保。`;
      }

      const { ctx: x, w, h } = prepCanvas('c2-cv1'), P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      const allBals = rows.map(r => r.bal).concat([im, mm]);
      const yMin = Math.min(...allBals) - im * 0.18, yMax = Math.max(...allBals) + im * 0.24;
      const X = d => P.l + (d / 16) * pw, Y = v => P.t + ((yMax - v) / (yMax - yMin)) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + (v / 1000).toFixed(1) + 'k', P.l - 6, yy + 4); }
      for (let d = 0; d <= 16; d += 4) { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('D' + d, X(d), h - P.b + 16); }

      const yMM = Y(mm), yIM = Y(im);
      x.fillStyle = 'rgba(197,34,31,.07)'; x.fillRect(P.l, yMM, pw, (h - P.b) - yMM);
      x.strokeStyle = '#137333'; x.lineWidth = 1.6; x.setLineDash([5, 4]); x.beginPath(); x.moveTo(P.l, yIM); x.lineTo(w - P.r, yIM); x.stroke();
      x.fillStyle = '#137333'; x.textAlign = 'left'; x.fillText('初始线 $' + (im / 1000).toFixed(1) + 'k', P.l + 5, yIM - 5);
      x.strokeStyle = '#c5221f'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(P.l, yMM); x.lineTo(w - P.r, yMM); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#c5221f'; x.fillText('维持线 $' + (mm / 1000).toFixed(1) + 'k', P.l + 5, yMM + 13);

      // Soft gradient area under balance curve
      const grad = x.createLinearGradient(0, P.t, 0, h - P.b);
      grad.addColorStop(0, 'rgba(26,115,232,.18)');
      grad.addColorStop(1, 'rgba(26,115,232,.01)');
      x.fillStyle = grad; x.beginPath();
      rows.forEach((r, i) => i ? x.lineTo(X(r.day), Y(r.bal)) : x.moveTo(X(r.day), Y(r.bal)));
      x.lineTo(X(16), h - P.b); x.lineTo(X(0), h - P.b); x.closePath(); x.fill();

      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6; x.lineJoin = 'round'; x.beginPath();
      rows.forEach((r, i) => i ? x.lineTo(X(r.day), Y(r.bal)) : x.moveTo(X(r.day), Y(r.bal)));
      x.stroke();

      rows.forEach(r => {
        if (r.call > 0) {
          x.fillStyle = '#c5221f'; x.beginPath(); x.arc(X(r.day), Y(r.bal), 5, 0, 6.29); x.fill();
          x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
        }
      });

      const cx = X(day), cy = Y(cur.bal), col = cur.call > 0 ? '#c5221f' : (cur.bal >= im ? '#137333' : '#1a73e8');
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.lineWidth = 1.3; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = cur.call > 0 ? 'rgba(197,34,31,.2)' : 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      const tag = cur.call > 0 ? `D${day} 余额$${Math.round(cur.bal).toLocaleString()} · 补$${Math.round(cur.call).toLocaleString()}` : `D${day} 余额$${Math.round(cur.bal).toLocaleString()} · 金价$${cur.price.toFixed(1)}`;
      drawPill(x, cx, cy, tag, w, P.l, P.r, col);
    }

    const SPOT_PATH = Array.from({ length: 61 }, (_, i) => 1720 + Math.sin(i * 0.22) * 14 + Math.cos(i * 0.11) * 10 + i * 0.25);

    function drawConv() {
      const t = +$('c2-t').value, dev = +$('c2-dev').value, left = 60 - t;
      ['c2-t', 'c2-dev'].forEach(id => paintRange($(id)));
      $('c2-tv').textContent = left === 0 ? '交割日当天（T）' : `距交割 ${left} 天`;
      $('c2-devv').textContent = (dev > 0 ? '+$' : (dev < 0 ? '-$' : '$')) + Math.abs(dev);
      const basisAt = i => (convMode === 'contango' ? 42 : -42) * Math.pow((60 - i) / 60, 0.85);
      const spot = SPOT_PATH[t], fut = spot + basisAt(t), diff = fut - spot;
      $('c2-ks').textContent = '$' + spot.toFixed(1); $('c2-kf').textContent = '$' + fut.toFixed(1); $('c2-kd').textContent = (diff >= 0 ? '+$' : '-$') + Math.abs(diff).toFixed(1);

      if (dev === 0) {
        $('c2-arbsteps').innerHTML = `<div class="insight g" style="margin-top:0"><b>✅ 交割期 F = S：</b>无套利空间，市场均衡。</div>`;
      } else if (dev > 0) {
        $('c2-arbsteps').innerHTML = `<div class="insight a" style="margin-top:0"><b>🚨 交割期期货贵了 $${dev} → 无风险套利！</b></div>
          <div class="step-card"><div class="step-badge">1</div><div><b>卖期货</b>：高价卖出期货合约。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>买现货</b>：立刻低价买进实物资产。</div></div>
          <div class="step-card"><div class="step-badge">3</div><div><b>直接交割</b>：白赚 <b>+$${dev}</b>，套利盘瞬间把期货价砸回现货价！</div></div>`;
      } else {
        $('c2-arbsteps').innerHTML = `<div class="insight a" style="margin-top:0"><b>🚨 交割期期货便宜 $${-dev} → 买期货更划算！</b></div>
          <div class="step-card"><div class="step-badge">1</div><div><b>放弃现货</b>：需要现货的企业转买便宜的期货多头。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>坐等交割</b>：直接按低价拿到实物，省下 <b>$${-dev}</b>。</div></div>
          <div class="step-card"><div class="step-badge">3</div><div><b>瞬间拉平</b>：买盘迅速把期货价推高到和现货一样！</div></div>`;
      }

      const { ctx: x, w, h } = prepCanvas('c2-cv2'), P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = h - P.t - P.b, yMin = 1660, yMax = 1800;
      const X = i => P.l + (i / 60) * pw, Y = v => P.t + ((yMax - v) / (yMax - yMin)) * ph;
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + Math.round(v), P.l - 6, yy + 4); }
      [0, 20, 40, 60].forEach(i => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(i === 60 ? '交割日T' : `T-${60 - i}天`, X(i), h - P.b + 16); });

      x.fillStyle = 'rgba(242,153,0,.13)'; x.beginPath();
      for (let i = 0; i <= 60; i++) i ? x.lineTo(X(i), Y(SPOT_PATH[i] + basisAt(i))) : x.moveTo(X(i), Y(SPOT_PATH[i] + basisAt(i)));
      for (let i = 60; i >= 0; i--) x.lineTo(X(i), Y(SPOT_PATH[i]));
      x.closePath(); x.fill();

      x.strokeStyle = '#137333'; x.lineWidth = 2.4; x.beginPath(); SPOT_PATH.forEach((s, i) => i ? x.lineTo(X(i), Y(s)) : x.moveTo(X(i), Y(s))); x.stroke();
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.6; x.beginPath(); SPOT_PATH.forEach((s, i) => { const f = s + basisAt(i); i ? x.lineTo(X(i), Y(f)) : x.moveTo(X(i), Y(f)); }); x.stroke();

      const cx = X(t), ys = Y(spot), yf = Y(fut);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.lineWidth = 1.3; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
      x.strokeStyle = '#f29900'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, ys); x.lineTo(cx, yf); x.stroke();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, ys, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, yf, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Math.min(ys, yf), left === 0 ? '交割日 · F = S 价差归零' : `剩${left}天 · 价差 ${diff >= 0 ? '+$' : '-$'}${Math.abs(diff).toFixed(1)}`, w, P.l, P.r, '#1a73e8');
    }

    $('c2-play').onclick = () => {
      if (timer1) { stopPlay1(); return; }
      if (+$('c2-day').value >= 16) $('c2-day').value = 0;
      $('c2-play').textContent = '⏸ 暂停播放';
      timer1 = setInterval(() => {
        const cur = +$('c2-day').value;
        if (cur >= 16) { stopPlay1(); return; }
        $('c2-day').value = cur + 1;
        drawMargin();
      }, 650);
    };
    $('c2-play2').onclick = () => {
      if (timer2) { stopPlay2(); return; }
      if (+$('c2-t').value >= 60) $('c2-t').value = 0;
      $('c2-play2').textContent = '⏸ 暂停';
      timer2 = setInterval(() => {
        const cur = +$('c2-t').value;
        if (cur >= 60) { stopPlay2(); return; }
        $('c2-t').value = cur + 2;
        drawConv();
      }, 90);
    };

    $('c2-pre-book').onclick = () => { stopPlay1(); prices = BOOK_PRICES.slice(); side = 'long'; document.querySelectorAll('[data-c2side]').forEach(b => b.classList.toggle('on', b.dataset.c2side === 'long')); $('c2-lots').value = 2; $('c2-im').value = 6000; $('c2-mm').value = 75; $('c2-day').value = 7; drawMargin(); };
    $('c2-pre-crash').onclick = () => { stopPlay1(); prices = CRASH_PRICES.slice(); $('c2-day').value = 8; drawMargin(); };
    $('c2-pre-rally').onclick = () => { stopPlay1(); prices = RALLY_PRICES.slice(); $('c2-day').value = 14; drawMargin(); };
    $('c2-pre-rand').onclick = () => { stopPlay1(); prices = [1750]; for (let i = 1; i <= 16; i++) prices.push(Math.round((prices[i - 1] + (Math.random() - 0.52) * 28) * 10) / 10); drawMargin(); };
    document.querySelectorAll('[data-c2side]').forEach(b => b.onclick = () => { side = b.dataset.c2side; document.querySelectorAll('[data-c2side]').forEach(x => x.classList.toggle('on', x === b)); drawMargin(); });
    ['c2-lots', 'c2-im', 'c2-mm', 'c2-day'].forEach(id => $(id).oninput = () => { if (id === 'c2-day') stopPlay1(); drawMargin(); });

    document.querySelectorAll('[data-c2mode]').forEach(b => b.onclick = () => { convMode = b.dataset.c2mode; document.querySelectorAll('[data-c2mode]').forEach(x => x.classList.toggle('on', x === b)); drawConv(); });
    ['c2-t', 'c2-dev'].forEach(id => $(id).oninput = () => { if (id === 'c2-t') stopPlay2(); drawConv(); });

    bindChartScrub('c2-cv1', () => ({ padL: 54, padR: 16, min: 0, max: 16, step: 1 }), v => { stopPlay1(); $('c2-day').value = v; drawMargin(); });
    bindChartScrub('c2-cv2', () => ({ padL: 54, padR: 16, min: 0, max: 60, step: 1 }), v => { stopPlay2(); $('c2-t').value = v; drawConv(); });

    this.onResize = () => { drawMargin(); drawConv(); };
    this.onResize();
  }
};
