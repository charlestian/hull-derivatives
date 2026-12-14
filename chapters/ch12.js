// 第12章：期权交易策略（组合策略盈亏实验室 + 跨式 vs 宽跨式波动率盈亏对比）
window.LAB_CHAPTERS.ch12 = {
  badge: "2个实验",
  shortTitle: "第12章 · 期权交易策略",
  html: `
  <div class="ch-banner">
    <h2>第12章 · 期权交易策略</h2>
    <p>把不同执行价的 Call 和 Put 像乐高一样拼装：拆解单腿虚线如何合成你想要的任何盈亏曲线</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c12-p1">① 组合策略盈亏实验室</button>
    <button class="tab" data-t="c12-p2">② 跨式 vs 宽跨式波动率对比</button>
  </div>

  <!-- TAB 1: STRATEGY PAYOFF LAB -->
  <section id="c12-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c12-t1hd">牛市价差（Bull Spread）：虚线单腿 → 实线净盈亏</h3>
          <span class="scrub-chip">👆 滑动到期股价 S_T</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">到期净盈亏 (S_T)</div><div class="nm g" id="c12-k1pnl">+$0.00</div></div>
          <div class="metric"><div class="lb">建仓初始净现金流</div><div class="nm b" id="c12-k1cost">-$0.00</div></div>
          <div class="metric"><div class="lb">最大盈 / 最大亏</div><div class="nm" id="c12-k1ext">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c12-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>合成净盈亏（盈利区绿 / 亏损区红）</span>
          <span><i class="dot" style="background:#9aa0a6"></i>各条单腿虚线（拆开看结构）</span>
        </div>
        <div class="insight" id="c12-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🧩 一键切换经典期权组合（现价 S₀ = $60）</h3></div>
        <div class="chips">
          <button class="chip play" data-c12st="bull">🐂 牛市价差</button>
          <button class="chip" data-c12st="bear">🐻 熊市价差</button>
          <button class="chip" data-c12st="fly">🦋 蝶式价差</button>
          <button class="chip" data-c12st="straddle">⚡ 底部跨式</button>
          <button class="chip" data-c12st="strangle">🌊 宽跨式</button>
          <button class="chip" data-c12st="covcall">🏠 备兑看涨</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 到期日标的股价 S_T</span><span class="val-pill" id="c12-stv">$68</span></div><input type="range" id="c12-st" min="25" max="95" step="1" value="68"></div>
        <div class="ctrl"><div class="ctrl-hd"><span id="c12-k1lb">📉 低执行价 K₁</span><span class="val-pill" id="c12-k1v">$55</span></div><input type="range" id="c12-k1" min="40" max="62" step="1" value="55"></div>
        <div class="ctrl" id="c12-k2wrap"><div class="ctrl-hd"><span id="c12-k2lb">📈 高执行价 K₂</span><span class="val-pill" id="c12-k2v">$65</span></div><input type="range" id="c12-k2" min="58" max="80" step="1" value="65"></div>
        <div id="c12-legs-info"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: STRADDLE VS STRANGLE -->
  <section id="c12-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>跨式 (V字) vs 宽跨式 (平底锅)：保费与打平门槛的权衡</h3>
          <span class="scrub-chip">👆 左右滑动预期波动幅度</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">跨式净盈亏 (成本)</div><div class="nm b" id="c12-k2sd">+$0.00</div></div>
          <div class="metric"><div class="lb">宽跨式净盈亏 (成本)</div><div class="nm a" id="c12-k2sg">+$0.00</div></div>
          <div class="metric"><div class="lb">打平所需波动幅度</div><div class="nm" id="c12-k2be">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c12-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>底部跨式（同执行价 K=$60，V字形）</span>
          <span><i class="dot" style="background:#e37400"></i>底部宽跨式（虚值两翼 K₁/K₂，平底锅）</span>
        </div>
        <div class="insight" id="c12-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚡ 赌大波动参数设置（基准现价 S₀ = $60）</h3></div>
        <div class="chips">
          <button class="chip play" id="c12-v-calm">😴 横盘不动 (宽跨式少亏)</button>
          <button class="chip" id="c12-v-mid">📈 中等震荡 (跨式先回本)</button>
          <button class="chip" id="c12-v-big">💥 财报核爆 (±$18 双暴赚)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎢 到期实际涨跌幅度 (S_T − $60)</span><span class="val-pill" id="c12-mvv">+$10 (S_T=$70)</span></div><input type="range" id="c12-mv" min="-28" max="28" step="1" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>↔️ 宽跨式虚值偏移宽度 ΔK</span><span class="val-pill" id="c12-wgv">±$6 ($54/$66)</span></div><input type="range" id="c12-wg" min="2" max="14" step="1" value="6"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 建仓时隐含波动率 σ（影响权利金贵贱）</span><span class="val-pill" id="c12-ivv">30%</span></div><input type="range" id="c12-iv" min="15" max="55" step="2" value="30"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>业界事例 12-2 提醒：</b>财报前隐含波动率 σ 常常飙升到 50%+！试着把 <b>σ</b> 拉高到 50%，你会发现打平门槛瞬间变宽，哪怕财报后大涨 15% 也可能照样亏钱！</div></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let strat = 'bull';
    const S0 = 60, R = 0.04, T = 0.25, SIG = 0.30;

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1, z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + p * z);
      return 0.5 * (1 + sign * (1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z)));
    }
    function bsm(S, K, t, r, sig, isCall) {
      const sq = Math.sqrt(t);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * t) / (sig * sq);
      const d2 = d1 - sig * sq;
      return isCall ? S * normCDF(d1) - K * Math.exp(-r * t) * normCDF(d2)
                    : K * Math.exp(-r * t) * normCDF(-d2) - S * normCDF(-d1);
    }

    function buildStrategy(name, k1In, k2In) {
      const k1 = Math.min(k1In, k2In - 2);
      const k2 = Math.max(k2In, k1In + 2);
      const C = k => bsm(S0, k, T, R, SIG, true);
      const P = k => bsm(S0, k, T, R, SIG, false);
      if (name === 'bull') {
        const c1 = C(k1), c2 = C(k2);
        return {
          title: '牛市价差（Bull Spread）：买低 K₁ Call + 卖高 K₂ Call',
          needK2: true, k1lb: '📉 买入 Call 执行价 K₁', k2lb: '📈 卖出 Call 执行价 K₂',
          cost: c1 - c2,
          legs: [
            { name: `买 Call(K=${k1})`, col: '#1a73e8', fn: s => Math.max(s - k1, 0) - c1 },
            { name: `卖 Call(K=${k2})`, col: '#c5221f', fn: s => c2 - Math.max(s - k2, 0) }
          ],
          desc: `温和看涨：卖出 K₂=$${k2} 的 Call 补贴了 $${c2.toFixed(2)} 保费，把最大亏损压低到 -$${(c1 - c2).toFixed(2)}，代价是股价冲过 $${k2} 后收益封顶在 +$${(k2 - k1 - (c1 - c2)).toFixed(2)}。`
        };
      }
      if (name === 'bear') {
        const p1 = P(k1), p2 = P(k2);
        return {
          title: '熊市价差（Bear Spread）：买高 K₂ Put + 卖低 K₁ Put',
          needK2: true, k1lb: '📉 卖出 Put 执行价 K₁', k2lb: '📈 买入 Put 执行价 K₂',
          cost: p2 - p1,
          legs: [
            { name: `买 Put(K=${k2})`, col: '#1a73e8', fn: s => Math.max(k2 - s, 0) - p2 },
            { name: `卖 Put(K=${k1})`, col: '#c5221f', fn: s => p1 - Math.max(k1 - s, 0) }
          ],
          desc: `温和看跌：花净成本 $${(p2 - p1).toFixed(2)} 锁定下跌盈利，跌破 $${k1} 后收益封顶在 +$${(k2 - k1 - (p2 - p1)).toFixed(2)}，涨破 $${k2} 最多只亏保费。`
        };
      }
      if (name === 'fly') {
        const km = Math.round((k1 + k2) / 2);
        const k1a = km - Math.max(4, Math.round((k2 - k1) / 2));
        const k3a = km + Math.max(4, Math.round((k2 - k1) / 2));
        const c1 = C(k1a), cm = C(km), c3 = C(k3a);
        const cost = c1 + c3 - 2 * cm;
        return {
          title: `蝶式价差（Butterfly）：买 ${k1a}/${k3a} Call + 卖 2份 ${km} Call`,
          needK2: true, k1lb: '🦋 左翼执行价 K₁', k2lb: '🦋 右翼执行价 K₃（中点自动居中）',
          cost,
          legs: [
            { name: `买 Call(${k1a})+Call(${k3a})`, col: '#1a73e8', fn: s => Math.max(s - k1a, 0) + Math.max(s - k3a, 0) - c1 - c3 },
            { name: `卖 2×Call(${km})`, col: '#c5221f', fn: s => 2 * cm - 2 * Math.max(s - km, 0) }
          ],
          desc: `精准赌股价停在中心 $${km}！初始成本极低（仅 $${cost.toFixed(2)}），若到期刚好落在 $${km} 赚尖顶 +$${(km - k1a - cost).toFixed(2)}，大涨大跌最多只亏 $${cost.toFixed(2)}。`
        };
      }
      if (name === 'straddle') {
        const k = k1In, c = C(k), p = P(k);
        return {
          title: `底部跨式（Long Straddle）：同执行价 K=$${k} 同时买 Call + 买 Put`,
          needK2: false, k1lb: '🎯 共同执行价 K', k2lb: '',
          cost: c + p,
          legs: [
            { name: `买 Call(K=${k})`, col: '#1a73e8', fn: s => Math.max(s - k, 0) - c },
            { name: `买 Put(K=${k})`, col: '#7627bb', fn: s => Math.max(k - s, 0) - p }
          ],
          desc: `不赌方向只赌大地震！总保费 $${(c + p).toFixed(2)}，到期股价必须跌破 $${(k - c - p).toFixed(1)} 或涨破 $${(k + c + p).toFixed(1)} 才能盈利，收益上不封顶！`
        };
      }
      if (name === 'strangle') {
        const p1 = P(k1), c2 = C(k2);
        return {
          title: `底部宽跨式（Long Strangle）：买 Put(K₁=$${k1}) + 买 Call(K₂=$${k2})`,
          needK2: true, k1lb: '📉 买入虚值 Put K₁', k2lb: '📈 买入虚值 Call K₂',
          cost: p1 + c2,
          legs: [
            { name: `买 Put(K=${k1})`, col: '#7627bb', fn: s => Math.max(k1 - s, 0) - p1 },
            { name: `买 Call(K=${k2})`, col: '#1a73e8', fn: s => Math.max(s - k2, 0) - c2 }
          ],
          desc: `省钱版跨式！两腿都是虚值，总成本降至 $${(p1 + c2).toFixed(2)}，但中间出现“平底锅”亏损带 [$${k1}, $${k2}]，需要更大行情突破 $${(k1 - p1 - c2).toFixed(1)} 或 $${(k2 + p1 + c2).toFixed(1)} 才赚。`
        };
      }
      // Covered Call
      const k = Math.max(k1In, 50), c = C(k);
      return {
        title: `备兑看涨（Covered Call）：持有正股(成本$${S0}) + 卖 Call(K=$${k})`,
        needK2: false, k1lb: '🎯 卖出看涨执行价 K', k2lb: '',
        cost: -c,
        legs: [
          { name: `正股盈亏 (S_T − ${S0})`, col: '#5f6368', fn: s => s - S0 },
          { name: `卖 Call(K=${k}) 收$${c.toFixed(2)}`, col: '#e37400', fn: s => c - Math.max(s - k, 0) }
        ],
        desc: `长持正股赚“房租”！卖出 Call 立刻落袋 +$${c.toFixed(2)} 缓冲垫（跌到 $${(S0 - c).toFixed(1)} 才开始亏），代价是股价冲破 $${k} 后上方收益被锁死在 +$${(k - S0 + c).toFixed(2)}！`
      };
    }

    // ===== TAB 1 DRAW =====
    function drawStrat() {
      const ST = +$('c12-st').value, k1 = +$('c12-k1').value, k2 = +$('c12-k2').value;
      ['c12-st', 'c12-k1', 'c12-k2'].forEach(id => paintRange($(id)));

      const cfg = buildStrategy(strat, k1, k2);
      $('c12-t1hd').textContent = cfg.title;
      $('c12-k1lb').textContent = cfg.k1lb;
      $('c12-k2lb').textContent = cfg.k2lb;
      $('c12-k2wrap').style.display = cfg.needK2 ? '' : 'none';
      $('c12-stv').textContent = '$' + ST;
      $('c12-k1v').textContent = '$' + k1;
      $('c12-k2v').textContent = '$' + k2;

      const netFn = s => cfg.legs.reduce((a, l) => a + l.fn(s), 0);
      const curPnl = netFn(ST);

      let mn = Infinity, mx = -Infinity;
      for (let s = 25; s <= 95; s++) {
        const v = netFn(s);
        if (v < mn) mn = v;
        if (v > mx) mx = v;
      }

      $('c12-k1pnl').textContent = (curPnl >= 0 ? '+$' : '-$') + Math.abs(curPnl).toFixed(2);
      $('c12-k1pnl').className = 'nm ' + (curPnl >= 0 ? 'g' : 'r');
      $('c12-k1cost').textContent = (cfg.cost > 0 ? '支出 $' : '净收 $') + Math.abs(cfg.cost).toFixed(2);
      const maxStr = (strat === 'straddle' || strat === 'strangle') ? '无限' : '+$' + mx.toFixed(1);
      const minStr = strat === 'covcall' ? `-$${(S0 - Math.abs(cfg.cost)).toFixed(0)}` : '-$' + Math.abs(mn).toFixed(1);
      $('c12-k1ext').textContent = `${maxStr} / ${minStr}`;

      $('c12-story1').className = 'insight ' + (curPnl >= 0 ? 'g' : 'a');
      $('c12-story1').innerHTML = `<b>💡 策略解读：</b>${cfg.desc}`;

      $('c12-legs-info').innerHTML = cfg.legs.map((l, idx) => {
        const v = l.fn(ST);
        return `<div class="step-card"><div class="step-badge" style="background:${l.col}">${idx + 1}</div><div><b>${l.name}</b>：当前 S_T=$${ST} 时单腿盈亏 <b>${v >= 0 ? '+$' : '-$'}${Math.abs(v).toFixed(2)}</b></div></div>`;
      }).join('');

      const { ctx: x, w, h: H } = prepCanvas('c12-cv1');
      const P = { l: 50, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = 25, sMax = 95;
      const yLim = Math.max(14, Math.ceil(Math.max(Math.abs(mn), Math.abs(mx)) * 1.25 / 5) * 5);
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yLim - v) / (2 * yLim) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yLim - (2 * yLim) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right';
        x.fillText((v > 0 ? '+$' : v < 0 ? '-$' : '$') + Math.abs(v).toFixed(0), P.l - 6, yy + 4);
      }
      [25, 40, 60, 80, 95].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v, X(v), H - P.b + 16);
      });

      // Zero axis
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();

      // Individual dashed legs
      cfg.legs.forEach(l => {
        x.strokeStyle = l.col; x.globalAlpha = 0.45; x.lineWidth = 1.6; x.setLineDash([5, 4]);
        x.beginPath();
        for (let s = sMin; s <= sMax; s++) {
          const yy = Math.max(P.t, Math.min(H - P.b, Y(l.fn(s))));
          s === sMin ? x.moveTo(X(s), yy) : x.lineTo(X(s), yy);
        }
        x.stroke();
      });
      x.setLineDash([]); x.globalAlpha = 1;

      // Profit / loss shading under net curve
      for (let s = sMin; s < sMax; s++) {
        const v1 = netFn(s), v2 = netFn(s + 1);
        x.fillStyle = (v1 + v2) >= 0 ? 'rgba(19,115,51,.14)' : 'rgba(197,34,31,.12)';
        x.beginPath();
        x.moveTo(X(s), Y(0)); x.lineTo(X(s), Y(v1)); x.lineTo(X(s + 1), Y(v2)); x.lineTo(X(s + 1), Y(0));
        x.closePath(); x.fill();
      }

      // Combined net curve (green above 0, red below 0)
      for (let s = sMin; s < sMax; s++) {
        const v1 = netFn(s), v2 = netFn(s + 1);
        x.strokeStyle = (v1 + v2) >= 0 ? '#137333' : '#c5221f';
        x.lineWidth = 3;
        x.beginPath(); x.moveTo(X(s), Y(v1)); x.lineTo(X(s + 1), Y(v2)); x.stroke();
      }

      // Current ST marker
      const cx = X(ST), cy = Y(curPnl), col = curPnl >= 0 ? '#137333' : '#c5221f';
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = curPnl >= 0 ? 'rgba(19,115,51,.2)' : 'rgba(197,34,31,.2)';
      x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cy, `S_T=$${ST} → 净盈亏 ${curPnl >= 0 ? '+$' : '-$'}${Math.abs(curPnl).toFixed(2)}`, w, P.l, P.r, col);
    }

    // ===== TAB 2: STRADDLE VS STRANGLE =====
    function drawVolComp() {
      const mv = +$('c12-mv').value, wg = +$('c12-wg').value, iv = +$('c12-iv').value / 100;
      ['c12-mv', 'c12-wg', 'c12-iv'].forEach(id => paintRange($(id)));

      const ST = S0 + mv;
      const k1 = S0 - wg, k2 = S0 + wg;
      const sdCost = bsm(S0, S0, T, R, iv, true) + bsm(S0, S0, T, R, iv, false);
      const sgCost = bsm(S0, k1, T, R, iv, false) + bsm(S0, k2, T, R, iv, true);
      const sdFn = s => Math.abs(s - S0) - sdCost;
      const sgFn = s => Math.max(k1 - s, 0) + Math.max(s - k2, 0) - sgCost;

      const sdPnl = sdFn(ST), sgPnl = sgFn(ST);
      const sdBE = sdCost, sgBE = wg + sgCost;

      $('c12-mvv').textContent = `${mv >= 0 ? '+$' : '-$'}${Math.abs(mv)} (S_T=$${ST})`;
      $('c12-wgv').textContent = `±$${wg} ($${k1}/$${k2})`;
      $('c12-ivv').textContent = Math.round(iv * 100) + '%';

      $('c12-k2sd').textContent = `${sdPnl >= 0 ? '+$' : '-$'}${Math.abs(sdPnl).toFixed(2)} (本$${sdCost.toFixed(1)})`;
      $('c12-k2sd').className = 'nm ' + (sdPnl >= 0 ? 'g' : 'r');
      $('c12-k2sg').textContent = `${sgPnl >= 0 ? '+$' : '-$'}${Math.abs(sgPnl).toFixed(2)} (本$${sgCost.toFixed(1)})`;
      $('c12-k2sg').className = 'nm ' + (sgPnl >= 0 ? 'g' : 'r');
      $('c12-k2be').textContent = `跨±$${sdBE.toFixed(1)} vs 宽±$${sgBE.toFixed(1)}`;

      const absMv = Math.abs(mv);
      const st = $('c12-story2');
      if (absMv < wg * 0.8) {
        st.className = 'insight a';
        st.innerHTML = `<b>😴 股价小幅横盘（波动仅 $${absMv}）：</b>两者都亏，但<b>宽跨式（亏 $${Math.abs(sgPnl).toFixed(2)}）比跨式（亏 $${Math.abs(sdPnl).toFixed(2)}）少亏 $${(sgPnl - sdPnl).toFixed(2)}</b>！因为宽跨式建仓保费便宜得多。`;
      } else if (absMv >= sdBE && absMv < sgBE) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎯 中等大行情（波动 $${absMv}）—— 跨式胜出！</b>跨式已经率先冲破 ±$${sdBE.toFixed(1)} 打平点，净赚 <b>+$${sdPnl.toFixed(2)}</b>；而宽跨式因为门槛更宽（±$${sgBE.toFixed(1)}），此刻还在亏损 <b>-$${Math.abs(sgPnl).toFixed(2)}</b>！`;
      } else if (absMv >= sgBE) {
        st.className = 'insight g';
        st.innerHTML = `<b>💥 超级黑天鹅爆发（波动 $${absMv}）—— 双双起飞！</b>跨式赚 <b>+$${sdPnl.toFixed(2)}</b>，宽跨式赚 <b>+$${sgPnl.toFixed(2)}</b>——注意：虽然宽跨式绝对美元少一点，但因为它的本金（$${sgCost.toFixed(1)}）远低于跨式（$${sdCost.toFixed(1)}），<b>收益率百分比反而高得多（${(sgPnl / sgCost * 100).toFixed(0)}% vs ${(sdPnl / sdCost * 100).toFixed(0)}%）</b>！`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>⏳ 波动尚未冲破打平点：</b>当前波动 $${absMv}，离跨式打平点（±$${sdBE.toFixed(1)}）还差 $${(sdBE - absMv).toFixed(1)}，离宽跨式打平点（±$${sgBE.toFixed(1)}）还差 $${(sgBE - absMv).toFixed(1)}。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c12-cv2');
      const P = { l: 50, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const sMin = S0 - 28, sMax = S0 + 28;
      const yMin = -Math.max(14, sdCost * 1.35), yMax = Math.max(20, 28 - sdCost * 0.6);
      const X = v => P.l + (v - sMin) / (sMax - sMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const v = yMax - (yMax - yMin) * i / 4, yy = Y(v);
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right';
        x.fillText((v > 0 ? '+$' : v < 0 ? '-$' : '$') + Math.abs(v).toFixed(0), P.l - 6, yy + 4);
      }
      [-24, -12, 0, 12, 24].forEach(d => {
        x.fillStyle = '#747775'; x.textAlign = 'center';
        x.fillText((d > 0 ? '+' : '') + d + ' ($' + (S0 + d) + ')', X(S0 + d), H - P.b + 16);
      });

      // Zero line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();

      // Strangle curve (amber)
      x.strokeStyle = '#e37400'; x.lineWidth = 2.8;
      x.beginPath();
      for (let s = sMin; s <= sMax; s++) {
        s === sMin ? x.moveTo(X(s), Y(sgFn(s))) : x.lineTo(X(s), Y(sgFn(s)));
      }
      x.stroke();

      // Straddle curve (blue)
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8;
      x.beginPath();
      for (let s = sMin; s <= sMax; s++) {
        s === sMin ? x.moveTo(X(s), Y(sdFn(s))) : x.lineTo(X(s), Y(sdFn(s)));
      }
      x.stroke();

      // Breakeven dots on zero axis
      [S0 - sdBE, S0 + sdBE].forEach(bx => {
        if (bx >= sMin && bx <= sMax) { x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(X(bx), Y(0), 4, 0, 6.29); x.fill(); }
      });
      [S0 - sgBE, S0 + sgBE].forEach(bx => {
        if (bx >= sMin && bx <= sMax) { x.fillStyle = '#e37400'; x.beginPath(); x.arc(X(bx), Y(0), 4, 0, 6.29); x.fill(); }
      });

      // Current ST markers
      const cx = X(ST);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#e37400'; x.beginPath(); x.arc(cx, Y(sgPnl), 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, Y(sdPnl), 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, Math.min(Y(sdPnl), Y(sgPnl)), `跨式 ${sdPnl >= 0 ? '+' : ''}$${sdPnl.toFixed(1)} | 宽跨 ${sgPnl >= 0 ? '+' : ''}$${sgPnl.toFixed(1)}`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c12st]').forEach(b => b.onclick = () => {
      strat = b.dataset.c12st;
      document.querySelectorAll('[data-c12st]').forEach(x => x.classList.toggle('play', x === b));
      if (strat === 'fly') { $('c12-k1').value = 50; $('c12-k2').value = 70; $('c12-st').value = 60; }
      else if (strat === 'straddle') { $('c12-k1').value = 60; $('c12-st').value = 72; }
      else if (strat === 'covcall') { $('c12-k1').value = 62; $('c12-st').value = 66; }
      else { $('c12-k1').value = 55; $('c12-k2').value = 65; }
      drawStrat();
    });
    ['c12-st', 'c12-k1', 'c12-k2'].forEach(id => $(id).oninput = drawStrat);

    // Bind Tab 2
    $('c12-v-calm').onclick = () => { $('c12-mv').value = 0; $('c12-wg').value = 6; $('c12-iv').value = 30; drawVolComp(); };
    $('c12-v-mid').onclick = () => { $('c12-mv').value = 10; $('c12-wg').value = 6; $('c12-iv').value = 30; drawVolComp(); };
    $('c12-v-big').onclick = () => { $('c12-mv').value = 18; $('c12-wg').value = 6; $('c12-iv').value = 30; drawVolComp(); };
    ['c12-mv', 'c12-wg', 'c12-iv'].forEach(id => $(id).oninput = drawVolComp);

    bindChartScrub('c12-cv1', () => ({ padL: 50, padR: 16, min: 25, max: 95, step: 1 }), v => { $('c12-st').value = v; drawStrat(); });
    bindChartScrub('c12-cv2', () => ({ padL: 50, padR: 16, min: -28, max: 28, step: 1 }), v => { $('c12-mv').value = v; drawVolComp(); });

    this.onResize = () => { drawStrat(); drawVolComp(); };
    this.onResize();
  }
};
