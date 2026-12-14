// 第2章：期货市场与中央交易对手（上半场 2.1–2.4：每日盯市追保 + 到期收敛套利）
window.LAB_CHAPTERS.ch02 = {
  badge: "2个实验",
  html: `
  <div class="ch-head">
    <div>
      <h2>第2章 · 期货与清算机制（2.1 – 2.4 核心交互实验）</h2>
      <p>亲手滑过 16 天黄金期货走势，看清“每日盯市”与“跌破维持线必须补回初始线”的机制</p>
    </div>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c2-p1">① 每日盯市与追保模拟（表2-1黄金案例）</button>
    <button class="tab" data-t="c2-p2">② 期货到期收敛与套利（2.3节 图2-1）</button>
  </div>

  <!-- TAB 1: DAILY SETTLEMENT & MARGIN CALL -->
  <section id="c2-p1" class="pane on">
    <div class="grid">
      <div class="card">
        <h3>🏦 保证金账户参数（COMEX黄金 100oz/手）</h3>
        <div class="chips">
          <button class="chip" id="c2-pre-book">书例表2-1（原版16天）</button>
          <button class="chip" id="c2-pre-crash">暴跌连环追保</button>
          <button class="chip" id="c2-pre-rally">先跌后涨大反转</button>
          <button class="chip" id="c2-pre-rand">🎲 随机新行情</button>
        </div>
        <div class="seg">
          <button class="sb on" data-c2side="long">多头 Long（看涨买入）</button>
          <button class="sb" data-c2side="short">空头 Short（看跌卖出）</button>
        </div>
        <div class="row"><div class="rh"><span>合约手数（每手100盎司）</span><span class="val" id="c2-lotsv">2 手 (200oz)</span></div><input type="range" id="c2-lots" min="1" max="5" step="1" value="2"></div>
        <div class="row"><div class="rh"><span>每手初始保证金</span><span class="val" id="c2-imv">$6,000</span></div><input type="range" id="c2-im" min="3000" max="10000" step="500" value="6000"></div>
        <div class="row"><div class="rh"><span>维持保证金比例（通常75%）</span><span class="val" id="c2-mmv">75% ($4,500/手)</span></div><input type="range" id="c2-mm" min="50" max="90" step="5" value="75"></div>
        <div class="row"><div class="rh"><span>📅 当前查看：第几天</span><span class="val" id="c2-dayv">第 7 天</span></div><input type="range" id="c2-day" min="0" max="16" step="1" value="7"></div>
        <div class="tip" id="c2-story"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📊 保证金账户余额水位（红点 = 触发追保！）</h3><span class="scrub-hint">👆 可直接左右滑动天数</span></div>
        <canvas id="c2-cv1"></canvas>
        <div class="leg">
          <span><i class="dot" style="background:#0d9488"></i>初始保证金线（补钱目标）</span>
          <span><i class="dot" style="background:#dc2626"></i>维持保证金警戒线</span>
          <span><i class="dot" style="background:#2563eb"></i>收盘账户余额（次日补钱后跳回绿线）</span>
        </div>
        <div class="kpis">
          <div class="kpi"><div class="lb">当日结算价 / 日盈亏</div><div class="nm" id="c2-k1" style="font-size:14.5px">-</div></div>
          <div class="kpi"><div class="lb">收盘保证金余额</div><div class="nm" id="c2-k2">-</div></div>
          <div class="kpi"><div class="lb">当日追保金额 / 累计补缴</div><div class="nm" id="c2-k3" style="font-size:14.5px">-</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2: CONVERGENCE TO SPOT -->
  <section id="c2-p2" class="pane">
    <div class="grid">
      <div class="card">
        <h3>🧲 收敛路径与交割期套利检验</h3>
        <div class="seg">
          <button class="sb on" data-c2mode="contango">正向市场（期货 &gt; 现货）</button>
          <button class="sb" data-c2mode="backward">反向市场（期货 &lt; 现货）</button>
        </div>
        <div class="row"><div class="rh"><span>⏳ 时间推进（从开仓到交割日）</span><span class="val" id="c2-tv">交割前 15 天</span></div><input type="range" id="c2-t" min="0" max="60" step="1" value="45"></div>
        <div class="trap">
          <div class="rh"><span>🧪 假如交割期价格还偏离（期货 - 现货）</span><span class="val a" id="c2-devv">+$30</span></div>
          <input type="range" id="c2-dev" min="-50" max="50" step="5" value="30">
          <div style="font-size:11.5px;color:#854d0e">拖动看看：只要交割期不相等，套利者如何 3 步白捡钱！</div>
        </div>
        <div id="c2-arbsteps"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>📉 期货价格向即期价格收敛（图2-1）</h3><span class="scrub-hint">👆 可直接左右滑动时间</span></div>
        <canvas id="c2-cv2"></canvas>
        <div class="leg">
          <span><i class="dot" style="background:#2563eb"></i>期货价格 F_t</span>
          <span><i class="dot" style="background:#0d9488"></i>即期（现货）价格 S_t</span>
          <span><i class="dot" style="background:#f59e0b"></i>基差（F_t - S_t，到期必归零）</span>
        </div>
        <div class="kpis">
          <div class="kpi"><div class="lb">当日现货价 S_t</div><div class="nm g" id="c2-ks">-</div></div>
          <div class="kpi"><div class="lb">当日期货价 F_t</div><div class="nm" style="color:#2563eb" id="c2-kf">-</div></div>
          <div class="kpi"><div class="lb">期现价差 (F - S)</div><div class="nm a" id="c2-kd">-</div></div>
        </div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    // Exact 16-day gold futures settlement prices from Hull 11th ed Table 2-1 (Day 0 = entry 1750.00)
    const BOOK_PRICES = [1750.0, 1741.0, 1738.3, 1744.6, 1741.3, 1740.1, 1736.2, 1729.9, 1730.8, 1725.4, 1728.1, 1711.0, 1711.0, 1714.3, 1716.1, 1723.0, 1726.9];
    const CRASH_PRICES = [1750.0, 1742.0, 1734.0, 1728.0, 1721.0, 1715.0, 1708.0, 1704.0, 1696.0, 1690.0, 1685.0, 1688.0, 1679.0, 1672.0, 1675.0, 1668.0, 1665.0];
    const RALLY_PRICES = [1750.0, 1740.0, 1732.0, 1728.5, 1733.0, 1741.0, 1748.0, 1756.0, 1762.0, 1769.0, 1775.0, 1781.0, 1778.0, 1786.0, 1794.0, 1802.0, 1810.0];

    let prices = BOOK_PRICES.slice();
    let side = 'long';
    let convMode = 'contango';

    function simMargin() {
      const lots = +$('c2-lots').value;
      const oz = lots * 100;
      const im = +$('c2-im').value * lots;
      const mmPct = +$('c2-mm').value / 100;
      const mm = Math.round(im * mmPct);
      const sign = side === 'long' ? 1 : -1;

      const rows = [];
      let bal = im, cum = 0, totalCalls = 0, callCount = 0;
      rows.push({ day: 0, price: prices[0], daily: 0, cum: 0, bal, call: 0, totalCalls: 0, beforeTopup: bal });

      for (let d = 1; d < prices.length; d++) {
        // If previous day triggered a margin call, assume investor topped up to initial margin before today's close
        if (rows[d - 1].call > 0) bal = im;
        const daily = sign * oz * (prices[d] - prices[d - 1]);
        cum += daily;
        bal += daily;
        let call = 0;
        if (bal < mm) {
          call = im - bal;
          totalCalls += call;
          callCount++;
        }
        rows.push({ day: d, price: prices[d], daily, cum, bal, call, totalCalls, beforeTopup: bal });
      }
      return { rows, im, mm, oz, lots, callCount, totalCalls };
    }

    function drawMargin() {
      const { rows, im, mm, oz, lots, callCount } = simMargin();
      const day = +$('c2-day').value;
      const cur = rows[day];

      $('c2-lotsv').textContent = `${lots} 手 (${oz}oz)`;
      $('c2-imv').textContent = '$' + (+$('c2-im').value).toLocaleString();
      $('c2-mmv').textContent = `${$('c2-mm').value}% ($${Math.round(mm / lots).toLocaleString()}/手)`;
      $('c2-dayv').textContent = day === 0 ? '第 0 天（开仓日）' : `第 ${day} 天`;

      $('c2-k1').textContent = `$${cur.price.toFixed(1)} (${cur.daily >= 0 ? '+' : '-'}$${Math.abs(Math.round(cur.daily)).toLocaleString()})`;
      $('c2-k1').className = 'nm ' + (cur.daily >= 0 ? 'g' : 'r');
      $('c2-k2').textContent = '$' + Math.round(cur.bal).toLocaleString();
      $('c2-k2').className = 'nm ' + (cur.bal < mm ? 'r' : (cur.bal >= im ? 'g' : 'a'));
      $('c2-k3').textContent = cur.call > 0 ? `🚨 补 $${Math.round(cur.call).toLocaleString()}` : `本日 $0 (累补 $${Math.round(cur.totalCalls).toLocaleString()})`;
      $('c2-k3').className = 'nm ' + (cur.call > 0 ? 'r' : '');

      const st = $('c2-story');
      if (day === 0) {
        st.className = 'tip';
        st.innerHTML = `<b>📌 第 0 天开仓：</b>按 <b>$${cur.price.toFixed(1)}/盎司</b> 建立 ${lots} 手（${oz} 盎司）黄金期货${side === 'long' ? '多头' : '空头'}，存入初始保证金 <b>$${im.toLocaleString()}</b>，维持保证金警戒线为 <b>$${mm.toLocaleString()}</b>。`;
      } else if (cur.call > 0) {
        const belowMM = mm - cur.bal;
        st.className = 'tip r';
        st.innerHTML = `<b>🚨 第 ${day} 天触发追加保证金通知（Margin Call）！</b><br>
        结算价变动至 $${cur.price.toFixed(1)}，当日亏 $${Math.abs(Math.round(cur.daily)).toLocaleString()}，余额跌到 <b>$${Math.round(cur.bal).toLocaleString()}</b>（跌破维持线 $${Math.round(belowMM).toLocaleString()}）。<br>
        <b>⚠️ 关键铁律：</b>不是只补 $${Math.round(belowMM).toLocaleString()} 回到维持线，而是必须补足 <b>$${Math.round(cur.call).toLocaleString()}</b> 回到<b>初始保证金 $${im.toLocaleString()}</b>！`;
      } else if (cur.bal > im) {
        st.className = 'tip g';
        st.innerHTML = `<b>💰 账户充裕（高于初始线）！</b>第 ${day} 天余额 <b>$${Math.round(cur.bal).toLocaleString()}</b>，超出初始保证金的 <b>$${Math.round(cur.bal - im).toLocaleString()}</b> 可以随时提取现金。（16天共触发 ${callCount} 次追保）`;
      } else {
        st.className = 'tip a';
        st.innerHTML = `<b>🟡 处于缓冲安全区：</b>余额 $${Math.round(cur.bal).toLocaleString()} 低于初始线，但仍高于维持警戒线 $${mm.toLocaleString()}（还差 <b>$${Math.round(cur.bal - mm).toLocaleString()}</b> 才会触发追保），暂不需要补钱。`;
      }

      // Draw margin balance chart
      const { ctx: x, w, h } = prepCanvas('c2-cv1'), P = { l: 60, r: 18, t: 24, b: 36 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      const allBals = rows.map(r => r.bal).concat([im, mm]);
      const yMin = Math.min(...allBals) - im * 0.18;
      const yMax = Math.max(...allBals) + im * 0.22;
      const X = d => P.l + (d / 16) * pw;
      const Y = v => P.t + ((yMax - v) / (yMax - yMin)) * ph;

      // Grid
      x.strokeStyle = '#e2e8f0'; x.font = '11px sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#64748b'; x.textAlign = 'right'; x.fillText('$' + Math.round(v / 1000 * 10) / 10 + 'k', P.l - 6, yy + 4);
      }
      for (let d = 0; d <= 16; d += 2) {
        const xx = X(d);
        x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, h - P.b); x.stroke();
        x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText('D' + d, xx, h - P.b + 15);
      }

      // Danger zone below maintenance margin
      const yMM = Y(mm), yIM = Y(im);
      x.fillStyle = 'rgba(220,38,38,.08)';
      x.fillRect(P.l, yMM, pw, (h - P.b) - yMM);

      // Initial margin line (green)
      x.strokeStyle = '#0d9488'; x.lineWidth = 1.8; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(P.l, yIM); x.lineTo(w - P.r, yIM); x.stroke();
      x.fillStyle = '#0f766e'; x.textAlign = 'left'; x.fillText('初始线 $' + (im / 1000).toFixed(1) + 'k', P.l + 4, yIM - 5);

      // Maintenance margin line (red)
      x.strokeStyle = '#dc2626'; x.lineWidth = 1.8;
      x.beginPath(); x.moveTo(P.l, yMM); x.lineTo(w - P.r, yMM); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b91c1c'; x.fillText('维持警戒线 $' + (mm / 1000).toFixed(1) + 'k', P.l + 4, yMM + 13);

      // Balance curve (show top-up jump cleanly as dashed green vertical arrow if previous day had call)
      x.strokeStyle = '#2563eb'; x.lineWidth = 2.6;
      x.beginPath();
      rows.forEach((r, i) => {
        if (i === 0) x.moveTo(X(r.day), Y(r.bal));
        else x.lineTo(X(r.day), Y(r.bal));
      });
      x.stroke();

      // Highlight all Margin Call days with red dots
      rows.forEach(r => {
        if (r.call > 0) {
          x.fillStyle = '#dc2626';
          x.beginPath(); x.arc(X(r.day), Y(r.bal), 5.5, 0, 6.29); x.fill();
          x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.stroke();
        }
      });

      // Active day crosshair + glowing marker + floating pill
      const cx = X(day), cy = Y(cur.bal);
      x.strokeStyle = 'rgba(15,23,42,.35)'; x.lineWidth = 1.2; x.setLineDash([3, 3]);
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
      const col = cur.call > 0 ? '#dc2626' : (cur.bal >= im ? '#0d9488' : '#2563eb');
      x.fillStyle = cur.call > 0 ? 'rgba(220,38,38,.22)' : 'rgba(37,99,235,.22)';
      x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 7, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      const tag = cur.call > 0 ? `D${day}: 余额$${Math.round(cur.bal).toLocaleString()} 🚨补$${Math.round(cur.call).toLocaleString()}` : `D${day}: 余额$${Math.round(cur.bal).toLocaleString()} (金价$${cur.price.toFixed(1)})`;
      drawPill(x, cx, cy, tag, w, P.l, P.r, cur.call > 0 ? '#b91c1c' : '#0f172a');
    }

    // TAB 2: Convergence chart
    const SPOT_PATH = Array.from({ length: 61 }, (_, i) => {
      const wave = Math.sin(i * 0.22) * 14 + Math.cos(i * 0.11) * 10 + i * 0.25;
      return 1720 + wave;
    });

    function drawConv() {
      const t = +$('c2-t').value; // 0..60, 60 = maturity
      const dev = +$('c2-dev').value;
      const left = 60 - t;
      $('c2-tv').textContent = left === 0 ? '交割日当天（T）' : `距交割还剩 ${left} 天`;
      $('c2-devv').textContent = (dev > 0 ? '+$' : (dev < 0 ? '-$' : '$')) + Math.abs(dev);

      const basisAt = i => {
        const frac = Math.pow((60 - i) / 60, 0.85);
        return (convMode === 'contango' ? 42 : -42) * frac;
      };
      const spot = SPOT_PATH[t];
      const fut = spot + basisAt(t);
      const diff = fut - spot;

      $('c2-ks').textContent = '$' + spot.toFixed(1);
      $('c2-kf').textContent = '$' + fut.toFixed(1);
      $('c2-kd').textContent = (diff >= 0 ? '+$' : '-$') + Math.abs(diff).toFixed(1);

      // Arbitrage walkthrough for delivery period deviation
      if (dev === 0) {
        $('c2-arbsteps').innerHTML = `<div class="tip g" style="margin-top:0"><b>✅ 交割期 期货价 = 现货价！</b>没有任何白捡钱的套利空间，市场达到稳定均衡。</div>`;
      } else if (dev > 0) {
        $('c2-arbsteps').innerHTML = `
          <div class="tip a" style="margin-top:0"><b>🚨 交割期期货比现货贵 $${dev} → 无风险套利！</b></div>
          <div class="step"><div class="sn">1</div><div><b>卖期货</b>：在期货市场卖出 1 份高价合约（锁定高卖价）。</div></div>
          <div class="step"><div class="sn">2</div><div><b>买现货</b>：立刻在现货市场按低价买进实物资产。</div></div>
          <div class="step"><div class="sn">3</div><div><b>直接交割</b>：把现货交给交易所，零风险白赚 <b>+$${dev}</b>！套利者狂卖期货，瞬间把期货价砸到和现货一样。</div></div>`;
      } else {
        const gain = -dev;
        $('c2-arbsteps').innerHTML = `
          <div class="tip a" style="margin-top:0"><b>🚨 交割期期货比现货便宜 $${gain} → 买期货更划算！</b></div>
          <div class="step"><div class="sn">1</div><div><b>放弃现货直买</b>：原本打算买现货的企业，发现买期货能便宜 $${gain}。</div></div>
          <div class="step"><div class="sn">2</div><div><b>买入期货多头</b>：坐等空头方在交割期把现货交给自己。</div></div>
          <div class="step"><div class="sn">3</div><div><b>价格拉平</b>：大量买盘涌入期货，瞬间把期货价拉回现货价！</div></div>`;
      }

      const { ctx: x, w, h } = prepCanvas('c2-cv2'), P = { l: 58, r: 18, t: 24, b: 36 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      const yMin = 1660, yMax = 1800;
      const X = i => P.l + (i / 60) * pw;
      const Y = v => P.t + ((yMax - v) / (yMax - yMin)) * ph;

      x.strokeStyle = '#e2e8f0'; x.font = '11px sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#64748b'; x.textAlign = 'right'; x.fillText('$' + Math.round(v), P.l - 6, yy + 4);
      }
      [0, 15, 30, 45, 60].forEach(i => {
        const xx = X(i);
        x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, h - P.b); x.stroke();
        x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText(i === 60 ? '交割日T' : `T-${60 - i}天`, xx, h - P.b + 15);
      });

      // Shaded basis gap between futures & spot
      x.fillStyle = 'rgba(245,158,11,.13)';
      x.beginPath();
      for (let i = 0; i <= 60; i++) i === 0 ? x.moveTo(X(i), Y(SPOT_PATH[i] + basisAt(i))) : x.lineTo(X(i), Y(SPOT_PATH[i] + basisAt(i)));
      for (let i = 60; i >= 0; i--) x.lineTo(X(i), Y(SPOT_PATH[i]));
      x.closePath(); x.fill();

      // Spot curve
      x.strokeStyle = '#0d9488'; x.lineWidth = 2.5; x.beginPath();
      SPOT_PATH.forEach((s, i) => i ? x.lineTo(X(i), Y(s)) : x.moveTo(X(i), Y(s)));
      x.stroke();

      // Futures curve
      x.strokeStyle = '#2563eb'; x.lineWidth = 2.8; x.beginPath();
      SPOT_PATH.forEach((s, i) => { const f = s + basisAt(i); i ? x.lineTo(X(i), Y(f)) : x.moveTo(X(i), Y(f)); });
      x.stroke();

      // Active time scrub crosshair + gap bar
      const cx = X(t), ys = Y(spot), yf = Y(fut);
      x.strokeStyle = 'rgba(15,23,42,.35)'; x.lineWidth = 1.2; x.setLineDash([3, 3]);
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
      x.strokeStyle = '#d97706'; x.lineWidth = 4; x.beginPath(); x.moveTo(cx, ys); x.lineTo(cx, yf); x.stroke();
      x.fillStyle = '#0d9488'; x.beginPath(); x.arc(cx, ys, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      x.fillStyle = '#2563eb'; x.beginPath(); x.arc(cx, yf, 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Math.min(ys, yf), left === 0 ? '交割日：F = S（价差归零！）' : `还剩${left}天 · 价差 ${diff >= 0 ? '+$' : '-$'}${Math.abs(diff).toFixed(1)}`, w, P.l, P.r, '#0f172a');
    }

    // Bind events
    $('c2-pre-book').onclick = () => { prices = BOOK_PRICES.slice(); side = 'long'; document.querySelectorAll('[data-c2side]').forEach(b => b.classList.toggle('on', b.dataset.c2side === 'long')); $('c2-lots').value = 2; $('c2-im').value = 6000; $('c2-mm').value = 75; $('c2-day').value = 7; drawMargin(); };
    $('c2-pre-crash').onclick = () => { prices = CRASH_PRICES.slice(); $('c2-day').value = 8; drawMargin(); };
    $('c2-pre-rally').onclick = () => { prices = RALLY_PRICES.slice(); $('c2-day').value = 14; drawMargin(); };
    $('c2-pre-rand').onclick = () => {
      prices = [1750];
      for (let i = 1; i <= 16; i++) prices.push(Math.round((prices[i - 1] + (Math.random() - 0.52) * 28) * 10) / 10);
      drawMargin();
    };
    document.querySelectorAll('[data-c2side]').forEach(b => b.onclick = () => {
      side = b.dataset.c2side; document.querySelectorAll('[data-c2side]').forEach(x => x.classList.toggle('on', x === b)); drawMargin();
    });
    ['c2-lots', 'c2-im', 'c2-mm', 'c2-day'].forEach(id => $(id).oninput = drawMargin);

    document.querySelectorAll('[data-c2mode]').forEach(b => b.onclick = () => {
      convMode = b.dataset.c2mode; document.querySelectorAll('[data-c2mode]').forEach(x => x.classList.toggle('on', x === b)); drawConv();
    });
    ['c2-t', 'c2-dev'].forEach(id => $(id).oninput = drawConv);

    // Direct touch/mouse chart scrubbing
    bindChartScrub('c2-cv1', () => ({ padL: 60, padR: 18, min: 0, max: 16, step: 1 }), v => { $('c2-day').value = v; drawMargin(); });
    bindChartScrub('c2-cv2', () => ({ padL: 58, padR: 18, min: 0, max: 60, step: 1 }), v => { $('c2-t').value = v; drawConv(); });

    this.onResize = () => { drawMargin(); drawConv(); };
    this.onResize();
  }
};
