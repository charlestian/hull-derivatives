// 第35章：能源商品衍生品（能源季节性与均值回归价格模拟器 + 天气衍生品 HDD/CDD 赔付计算器）
window.LAB_CHAPTERS.ch35 = {
  badge: "2个实验",
  shortTitle: "第35章 · 能源商品衍生品",
  html: `
  <div class="ch-banner">
    <h2>第35章 · 能源、天气与巨灾衍生品</h2>
    <p>体验原油、天然气与电力截然不同的“均值回归 + 季节波峰 + 不可存储尖峰”，亲手计算 HDD/CDD 天气期权赔付</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c35-p1">① 能源季节性与均值回归模拟（35.3–35.4）</button>
    <button class="tab" data-t="c35-p2">② 天气衍生品 HDD/CDD 赔付计算器（35.5）</button>
  </div>

  <!-- TAB 1: ENERGY SEASONALITY, MEAN REVERSION & SPIKES -->
  <section id="c35-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c35-title1">24个月能源现货价格路径（均值回归 + 季节性 + 尖峰）</h3>
          <span class="scrub-chip">👆 左右滑动查看月份</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">观测月份 · 现货价</div><div class="nm b" id="c35-m1">第 14 月 · $4.82</div></div>
          <div class="metric"><div class="lb">季节均衡基线</div><div class="nm g" id="c35-m2">$3.95</div></div>
          <div class="metric"><div class="lb">24个月峰值 / 均价</div><div class="nm r" id="c35-m3">1.92×</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c35-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>模拟现货价格路径 S(t)</span>
          <span><i class="dot" style="background:#137333"></i>季节性长期均衡轨道 θ(t)</span>
          <span><i class="dot" style="background:#c5221f"></i>极端天气 / 不可存储价格尖峰</span>
        </div>
        <div class="insight" id="c35-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚡ 能源品种切换与脾气控制台</h3></div>
        <div class="seg" style="grid-template-columns:1fr 1fr 1fr">
          <button class="sb" data-c35cmd="oil">🛢️ 原油</button>
          <button class="sb on" data-c35cmd="gas">🔥 天然气</button>
          <button class="sb" data-c35cmd="power">⚡ 电力尖峰</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c35-reroll">🎲 换一条随机路径</button>
          <button class="chip" id="c35-reset1">恢复当前品种默认</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 观测月份（24 个月，从 1 月起）</span><span class="val-pill" id="c35-mv">第 13 月 (次年1月)</span></div><input type="range" id="c35-mon" min="1" max="24" step="1" value="13"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>❄️ 季节性振幅（冬暖气 / 夏空调）</span><span class="val-pill" id="c35-ampv">28%</span></div><input type="range" id="c35-amp" min="0" max="55" step="1" value="28"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧲 均值回归速度 a（越大拉回越快）</span><span class="val-pill" id="c35-av">2.5</span></div><input type="range" id="c35-a" min="0.3" max="8.0" step="0.1" value="2.5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚡ 极端尖峰冲击强度 J（不可存储溢价）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c35-spv">35%</span></div><input type="range" id="c35-sp" min="0" max="180" step="5" value="35"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: WEATHER DERIVATIVES HDD / CDD PAYOFF -->
  <section id="c35-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c35-wtitle">天气期权赔付曲线：用 HDD 对冲暖冬销量下滑</h3>
          <span class="scrub-chip">👆 左右滑动月均气温</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">月均气温（°F / °C）</div><div class="nm b" id="c35-w1">45°F (7.2°C)</div></div>
          <div class="metric"><div class="lb">当月累积度日值</div><div class="nm" id="c35-w2">560 HDD</div></div>
          <div class="metric"><div class="lb">天气期权最终赔付</div><div class="nm g" id="c35-w3">$140 万</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c35-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>期权实得赔付（含封顶上限 = 价差结构）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>无封顶理论线性赔付</span>
        </div>
        <div class="insight g" id="c35-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌡️ HDD / CDD 合约参数（基准 65°F ≈ 18.3°C）</h3></div>
        <div class="seg" style="grid-template-columns:1fr 1fr 1fr">
          <button class="sb on" data-c35w="hdd-put">🔥 暖冬对冲(HDD看跌)</button>
          <button class="sb" data-c35w="hdd-call">❄️ 书例寒冬(HDD看涨)</button>
          <button class="sb" data-c35w="cdd-call">☀️ 酷暑制冷(CDD看涨)</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c35-w-book">📖 还原芝加哥2月案例 (K=700, 顶$150万)</button>
          <button class="chip" id="c35-w-warm">🌤️ 模拟极端暖冬 (48°F)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌡️ 当月平均气温（华氏度 °F）</span><span class="val-pill" id="c35-tempv">45.0°F (7.2°C)</span></div><input type="range" id="c35-temp" min="20" max="90" step="0.5" value="45"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 执行度日值 K（28天/30天累积）</span><span class="val-pill" id="c35-kv">700 度日</span></div><input type="range" id="c35-k" min="150" max="1100" step="10" value="700"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛡️ 合同封顶赔付上限（每度日 $1 万）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c35-capv">$150 万</span></div><input type="range" id="c35-cap" min="50" max="300" step="10" value="150"></div>
        <div class="step-card"><div class="step-badge">✓</div><div><b>零 β 定价奇迹：</b>单日 HDD = max(0, 65−A)，CDD = max(0, A−65)。由于气温与大盘毫无相关性（系统风险 = 0），现实世界历史气象概率直接等于风险中性概率！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    const PRESETS = {
      oil:   { name: 'WTI 原油', unit: '美元/桶', base: 75, amp: 6,  a: 0.8, sp: 10, vol: 0.22, peakMonth: 7 },
      gas:   { name: 'Henry Hub 天然气', unit: '美元/MMBtu', base: 3.4, amp: 28, a: 2.5, sp: 35, vol: 0.32, peakMonth: 1 },
      power: { name: '现货峰值电力', unit: '美元/MWh', base: 52, amp: 38, a: 6.0, sp: 150, vol: 0.35, peakMonth: 7 }
    };
    let cmd = 'gas';
    let seed = 42;
    let wMode = 'hdd-put';

    // Deterministic seeded PRNG for smooth rerolling
    function mulberry32(a) {
      return function() {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
      };
    }

    function simEnergy() {
      const p = PRESETS[cmd];
      const amp = +$('c35-amp').value / 100;
      const a = +$('c35-a').value;
      const sp = +$('c35-sp').value / 100;
      const rng = mulberry32(seed + (cmd === 'oil' ? 11 : cmd === 'gas' ? 23 : 37));

      const pts = []; // 96 weekly points across 24 months (4 steps/month)
      const stepsPerMonth = 4, totalSteps = 24 * stepsPerMonth, dt = 1 / 48;
      let dev = 0; // log deviation from seasonal baseline
      for (let i = 0; i <= totalSteps; i++) {
        const m = 1 + i / stepsPerMonth; // 1..25
        // Seasonal baseline: gas peaks in winter (Jan) + mild summer bump; power peaks sharply in summer (Jul)
        let seas = 0;
        if (cmd === 'gas') {
          seas = amp * (0.85 * Math.cos(2 * Math.PI * (m - 1) / 12) + 0.25 * Math.cos(4 * Math.PI * (m - 1) / 12));
        } else if (cmd === 'power') {
          seas = amp * (0.9 * Math.cos(2 * Math.PI * (m - 7.2) / 12) + 0.3 * Math.cos(4 * Math.PI * (m - 7.2) / 12));
        } else {
          seas = amp * Math.cos(2 * Math.PI * (m - 7) / 12);
        }
        const eqPrice = p.base * Math.exp(seas);

        // Box-Muller normal
        const u1 = Math.max(1e-6, rng()), u2 = rng();
        const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
        // Mean-reverting Ornstein-Uhlenbeck step for log deviation
        dev = dev * Math.exp(-a * dt) + p.vol * Math.sqrt((1 - Math.exp(-2 * a * dt)) / (2 * a)) * z;

        // Occasional seasonal price spike (especially power in summer & gas in deep winter)
        let spiked = false;
        const mInYr = ((m - 1) % 12) + 1;
        const inPeak = (cmd === 'power' && (mInYr >= 6.5 && mInYr <= 8.8)) ||
                       (cmd === 'gas' && (mInYr <= 2.3 || mInYr >= 11.5)) ||
                       (cmd === 'oil' && mInYr >= 5 && mInYr <= 9);
        const spikeProb = cmd === 'power' ? (inPeak ? 0.14 : 0.025) : (inPeak ? 0.08 : 0.015);
        if (sp > 0.05 && i > 2 && rng() < spikeProb) {
          dev += Math.log(1 + sp * (0.65 + 0.7 * rng()));
          spiked = true;
        }
        const price = eqPrice * Math.exp(dev);
        pts.push({ m, price, eqPrice, spiked });
      }
      return pts;
    }

    function drawEnergy() {
      const p = PRESETS[cmd];
      const mon = +$('c35-mon').value;
      const amp = +$('c35-amp').value;
      const a = +$('c35-a').value;
      const sp = +$('c35-sp').value;
      ['c35-mon', 'c35-amp', 'c35-a', 'c35-sp'].forEach(id => paintRange($(id)));

      const pts = simEnergy();
      const idx = Math.min(pts.length - 1, (mon - 1) * 4);
      const cur = pts[idx];
      const maxP = Math.max(...pts.map(o => o.price));
      const avgP = pts.reduce((s, o) => s + o.price, 0) / pts.length;
      const calMon = ((mon - 1) % 12) + 1;
      const yrTxt = mon <= 12 ? '第1年' : '第2年';

      $('c35-title1').textContent = `${p.name} 24个月路径（单位：${p.unit}）`;
      $('c35-mv').textContent = `第 ${mon} 月 (${yrTxt}${calMon}月)`;
      $('c35-ampv').textContent = amp + '%';
      $('c35-av').textContent = a.toFixed(1);
      $('c35-spv').textContent = '+' + sp + '%';

      const fmtP = v => cmd === 'gas' ? '$' + v.toFixed(2) : '$' + v.toFixed(1);
      $('c35-m1').textContent = `${calMon}月 · ${fmtP(cur.price)}`;
      $('c35-m2').textContent = fmtP(cur.eqPrice);
      $('c35-m3').textContent = `${(maxP / avgP).toFixed(2)}× (${fmtP(maxP)})`;

      const st = $('c35-story1');
      if (cmd === 'power') {
        st.className = 'insight r';
        st.innerHTML = `<b>⚡ 电力“不可存储尖峰”警报！</b>由于发出来的电无法装进仓库，夏季空调高峰叠加电厂跳闸时，现货电价瞬间刺破 <b>${fmtP(maxP)}</b>（均价的 <b>${(maxP / avgP).toFixed(1)} 倍</b>），但因为均值回归速度极快（a=${a.toFixed(1)}），酷暑一退几天内就迅速摔回绿色均衡线！`;
      } else if (cmd === 'gas') {
        st.className = 'insight a';
        st.innerHTML = `<b>🔥 天然气冬季供暖双峰规律：</b>绿线清晰呈现每年 12–2 月冬季取暖高峰与 7–8 月燃气发电次峰；当前第 ${mon} 月（${calMon}月）现货价 <b>${fmtP(cur.price)}</b>，围绕季节基线 <b>${fmtP(cur.eqPrice)}</b> 弹性回归。`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>🛢️ 原油相对平缓的均值回归：</b>因为原油易于装入油轮与储油罐跨季存储，套利者抹平了大部分季节波峰（振幅仅 ${amp}%），价格围绕长期边际开采成本 <b>${fmtP(cur.eqPrice)}</b> 缓慢回归。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c35-cv1');
      const P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMin = Math.min(...pts.map(o => Math.min(o.price, o.eqPrice))) * 0.82;
      const yMax = Math.max(maxP * 1.12, p.base * 1.6);
      const X = m => P.l + (m - 1) / 24 * pw;
      const Y = v => P.t + (yMax - v) / Math.max(yMax - yMin, 0.1) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(fmtP(v), P.l - 6, yy + 4);
      }
      [1, 7, 13, 19, 25].forEach(m => {
        const lbl = m === 1 ? 'Y1·1月' : m === 7 ? 'Y1·7月' : m === 13 ? 'Y2·1月' : m === 19 ? 'Y2·7月' : 'Y3·1月';
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(lbl, X(m), H - P.b + 16);
      });

      // Seasonal baseline curve
      x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath();
      pts.forEach((o, i) => i ? x.lineTo(X(o.m), Y(o.eqPrice)) : x.moveTo(X(o.m), Y(o.eqPrice)));
      x.stroke(); x.setLineDash([]);

      // Price path
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.4;
      x.beginPath();
      pts.forEach((o, i) => i ? x.lineTo(X(o.m), Y(o.price)) : x.moveTo(X(o.m), Y(o.price)));
      x.stroke();

      // Highlight spike points
      pts.forEach(o => {
        if (o.spiked && o.price > o.eqPrice * 1.28) {
          x.fillStyle = '#c5221f'; x.beginPath(); x.arc(X(o.m), Y(o.price), 4.2, 0, 6.29); x.fill();
          x.strokeStyle = '#fff'; x.lineWidth = 1.4; x.stroke();
        }
      });

      // Current scrubbed month marker
      const cx = X(cur.m), cy = Y(cur.price);
      x.strokeStyle = 'rgba(26,115,232,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(26,115,232,0.20)'; x.beginPath(); x.arc(cx, cy, 11, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cy, 5.8, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, cy, `${yrTxt}${calMon}月 · ${fmtP(cur.price)} (基线 ${fmtP(cur.eqPrice)})`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: WEATHER DERIVATIVES HDD / CDD =====
    function drawWeather() {
      const tempF = +$('c35-temp').value;
      const K = +$('c35-k').value;
      const capWan = +$('c35-cap').value; // in 万美元, tick = $1万/度日
      ['c35-temp', 'c35-k', 'c35-cap'].forEach(id => paintRange($(id)));

      const days = wMode === 'cdd-call' ? 30 : 28; // Feb = 28 days (Hull Chicago Feb example), Jul = 30 days
      const tempC = (tempF - 32) / 1.8;
      const isCDD = wMode === 'cdd-call';

      const ddOf = tF => isCDD ? Math.max(0, tF - 65) * days : Math.max(0, 65 - tF) * days;
      const rawPay = dd => {
        if (wMode === 'hdd-put') return Math.max(0, K - dd); // $1万 per degree day
        return Math.max(0, dd - K);
      };
      const cappedPay = dd => Math.min(capWan, rawPay(dd));

      const curDD = ddOf(tempF);
      const curPay = cappedPay(curDD);
      const curRaw = rawPay(curDD);

      $('c35-tempv').textContent = `${tempF.toFixed(1)}°F (${tempC.toFixed(1)}°C)`;
      $('c35-kv').textContent = `${K} ${isCDD ? 'CDD' : 'HDD'}`;
      $('c35-capv').textContent = `$${capWan} 万`;
      $('c35-w1').textContent = `${tempF.toFixed(1)}°F (${tempC.toFixed(1)}°C)`;
      $('c35-w2').textContent = `${Math.round(curDD)} ${isCDD ? 'CDD' : 'HDD'}`;
      $('c35-w3').textContent = `$${curPay.toFixed(0)} 万`;
      $('c35-w3').className = 'nm ' + (curPay > 0 ? 'g' : '');

      const st = $('c35-story2');
      if (wMode === 'hdd-put') {
        $('c35-wtitle').textContent = '暖冬销量对冲：买入累积 HDD 看跌期权（每度日 $1 万）';
        st.className = curPay > 0 ? 'insight g' : 'insight';
        st.innerHTML = curPay > 0
          ? `<b>🔥 暖冬赔付触发！</b>月均气温升至 <b>${tempF.toFixed(1)}°F (${tempC.toFixed(1)}°C)</b>，当月累积供暖度日跌到 <b>${Math.round(curDD)} HDD</b>（低于执行线 ${K}）。燃气公司虽然少卖了暖气，但天气看跌期权立刻赔付 <b>$${curPay.toFixed(0)} 万美元</b>${curRaw > capWan ? `（已触及 $${capWan} 万封顶上限）` : ''}，精准填补利润缺口！`
          : `<b>❄️ 正常偏冷冬季（无需赔付）：</b>月均气温 ${tempF.toFixed(1)}°F，累积 <b>${Math.round(curDD)} HDD ≥ ${K}</b>，看跌期权赔付 $0，但能源公司靠旺盛的冬季供暖销量本身已经赚得盆满钵满！`;
      } else if (wMode === 'hdd-call') {
        $('c35-wtitle').textContent = '原书芝加哥 2 月案例：累积 HDD 看涨期权（含封顶 = 牛市价差）';
        st.className = curPay > 0 ? 'insight g' : 'insight';
        st.innerHTML = curPay > 0
          ? `<b>❄️ 严寒触发看涨赔付！</b>2 月累积供暖度日达 <b>${Math.round(curDD)} HDD</b>，超出执行线 ${K} 足足 ${Math.round(curDD - K)} 度日，实得赔付 <b>$${curPay.toFixed(0)} 万美元</b>${curRaw > capWan ? `（触及 $${capWan} 万封顶上限，等价于 K₁=${K} 与 K₂=${K + capWan} 的牛市看涨价差）` : ''}！`
          : `<b>🌤️ 气温未达严寒线：</b>当前累积 <b>${Math.round(curDD)} HDD ≤ ${K}</b>，看涨期权到期不赔付（$0）。试着向左拖动气温到 35°F 以下触发芝加哥寒潮赔付！`;
      } else {
        $('c35-wtitle').textContent = '夏季酷暑对冲：累积 CDD 看涨期权（空调负荷激增）';
        st.className = curPay > 0 ? 'insight g' : 'insight';
        st.innerHTML = curPay > 0
          ? `<b>☀️ 酷暑触发 CDD 赔付！</b>月均气温飙至 <b>${tempF.toFixed(1)}°F (${tempC.toFixed(1)}°C)</b>，30 天累积制冷度日达 <b>${Math.round(curDD)} CDD</b>（超出 ${K}），期权赔付 <b>$${curPay.toFixed(0)} 万美元</b>！`
          : `<b>🍃 凉爽夏季：</b>月均气温 ${tempF.toFixed(1)}°F，累积 <b>${Math.round(curDD)} CDD ≤ ${K}</b>，未触及行权线（$0）。向右拖过 75°F 体验热浪赔付！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c35-cv2');
      const P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const tMin = 20, tMax = 90;
      const yMax = Math.max(capWan * 1.25, 220);
      const X = v => P.l + (v - tMin) / (tMax - tMin) * pw;
      const Y = v => P.t + (yMax - v) / yMax * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax * (4 - i) / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0) + '万', P.l - 6, yy + 4);
      }
      [20, 35, 50, 65, 80, 90].forEach(t => {
        x.fillStyle = t === 65 ? '#b06000' : '#747775';
        x.textAlign = 'center';
        x.fillText(t + '°F', X(t), H - P.b + 16);
      });

      // 65°F baseline reference
      x.strokeStyle = '#f29900'; x.setLineDash([4, 4]); x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(X(65), P.t); x.lineTo(X(65), H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#b06000'; x.textAlign = 'left'; x.fillText('65°F 基准线', X(65) + 4, P.t + 13);

      // Uncapped dashed payoff
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.8; x.setLineDash([5, 4]);
      x.beginPath();
      for (let i = 0; i <= 140; i++) {
        const t = tMin + (tMax - tMin) * i / 140;
        const py = Math.min(yMax, rawPay(ddOf(t)));
        i ? x.lineTo(X(t), Y(py)) : x.moveTo(X(t), Y(py));
      }
      x.stroke(); x.setLineDash([]);

      // Capped payoff fill + solid line
      const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
      grad.addColorStop(0, 'rgba(19,115,51,0.22)'); grad.addColorStop(1, 'rgba(19,115,51,0.02)');
      x.fillStyle = grad;
      x.beginPath();
      for (let i = 0; i <= 140; i++) {
        const t = tMin + (tMax - tMin) * i / 140;
        const py = cappedPay(ddOf(t));
        i ? x.lineTo(X(t), Y(py)) : x.moveTo(X(t), Y(py));
      }
      x.lineTo(X(tMax), H - P.b); x.lineTo(X(tMin), H - P.b); x.closePath(); x.fill();

      x.strokeStyle = '#137333'; x.lineWidth = 3;
      x.beginPath();
      for (let i = 0; i <= 140; i++) {
        const t = tMin + (tMax - tMin) * i / 140;
        const py = cappedPay(ddOf(t));
        i ? x.lineTo(X(t), Y(py)) : x.moveTo(X(t), Y(py));
      }
      x.stroke();

      // Current temp dot
      const cx = X(tempF), cy = Y(curPay);
      x.strokeStyle = 'rgba(26,115,232,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = 'rgba(19,115,51,0.22)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

      drawPill(x, cx, cy, `${tempF.toFixed(0)}°F (${Math.round(curDD)}${isCDD ? 'CDD' : 'HDD'}) → 赔付 $${curPay.toFixed(0)}万`, w, P.l, P.r, '#137333');
    }

    function applyCmdPreset(c) {
      cmd = c;
      const p = PRESETS[c];
      $('c35-amp').value = p.amp;
      $('c35-a').value = p.a;
      $('c35-sp').value = p.sp;
      document.querySelectorAll('[data-c35cmd]').forEach(b => b.classList.toggle('on', b.dataset.c35cmd === c));
      drawEnergy();
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c35cmd]').forEach(btn => { btn.onclick = () => applyCmdPreset(btn.dataset.c35cmd); });
    $('c35-reroll').onclick = () => { seed += 17; drawEnergy(); };
    $('c35-reset1').onclick = () => { seed = 42; applyCmdPreset(cmd); };
    ['c35-mon', 'c35-amp', 'c35-a', 'c35-sp'].forEach(id => $(id).oninput = drawEnergy);

    // Bind Tab 2
    document.querySelectorAll('[data-c35w]').forEach(btn => {
      btn.onclick = () => {
        wMode = btn.dataset.c35w;
        document.querySelectorAll('[data-c35w]').forEach(b => b.classList.toggle('on', b === btn));
        if (wMode === 'hdd-put') { $('c35-temp').value = 45; $('c35-k').value = 700; $('c35-cap').value = 150; }
        else if (wMode === 'hdd-call') { $('c35-temp').value = 35.7; $('c35-k').value = 700; $('c35-cap').value = 150; }
        else { $('c35-temp').value = 79; $('c35-k').value = 320; $('c35-cap').value = 150; }
        drawWeather();
      };
    });
    $('c35-w-book').onclick = () => {
      wMode = 'hdd-call';
      document.querySelectorAll('[data-c35w]').forEach(b => b.classList.toggle('on', b.dataset.c35w === 'hdd-call'));
      $('c35-temp').value = 35.5; $('c35-k').value = 700; $('c35-cap').value = 150; drawWeather();
    };
    $('c35-w-warm').onclick = () => {
      wMode = 'hdd-put';
      document.querySelectorAll('[data-c35w]').forEach(b => b.classList.toggle('on', b.dataset.c35w === 'hdd-put'));
      $('c35-temp').value = 48; $('c35-k').value = 700; $('c35-cap').value = 150; drawWeather();
    };
    ['c35-temp', 'c35-k', 'c35-cap'].forEach(id => $(id).oninput = drawWeather);

    // Direct touch scrubbing on both canvases
    bindChartScrub('c35-cv1', () => ({ padL: 54, padR: 16, min: 1, max: 24, step: 1 }), v => { $('c35-mon').value = v; drawEnergy(); });
    bindChartScrub('c35-cv2', () => ({ padL: 56, padR: 16, min: 20, max: 90, step: 0.5 }), v => { $('c35-temp').value = v; drawWeather(); });

    this.onResize = () => { drawEnergy(); drawWeather(); };
    this.onResize();
  }
};
