// 第3章：利用期货的对冲策略（完整版 3.1–3.6：最小方差对冲 + 基差风险 + 股指Beta调节器 + 滚动对冲MG陷阱）
window.LAB_CHAPTERS.ch03 = {
  badge: "4个实验",
  shortTitle: "第3章 · 期货对冲策略（完整版）",
  html: `
  <div class="ch-banner">
    <h2>第3章 · 期货对冲策略</h2>
    <p>从最小方差回归、基差风险，到股指期货 β 旋钮锁定 Alpha，再到亲历德国金属公司 13 亿美元现金流断层</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c3-p2">① 基差风险实验室（3.3）</button>
    <button class="tab" data-t="c3-p1">② 最小方差对冲（3.4）</button>
    <button class="tab" data-t="c3-p3">③ 股指 β 调节与 Alpha（3.5）</button>
    <button class="tab" data-t="c3-p4">④ 滚动对冲与 MG 爆仓（3.6）</button>
  </div>

  <!-- TAB 3: STOCK INDEX BETA HEDGING & ALPHA -->
  <section id="c3-p3" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>3个月后组合总价值 vs 大盘点位（表3-4 标普500）</h3>
          <span class="scrub-chip">👆 左右滑动大盘点位</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">所需股指期货</div><div class="nm b" id="c3-bkn">做空 30 手</div></div>
          <div class="metric"><div class="lb">3个月后总价值</div><div class="nm g" id="c3-bkv">$510万</div></div>
          <div class="metric"><div class="lb">总收益率(对比不对冲)</div><div class="nm" id="c3-bkr">+0.9%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c3-cv3"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>不对冲原组合（β=1.5 剧烈起伏）</span>
          <span><i class="dot" style="background:#137333"></i>调仓后总头寸（目标 β*）</span>
        </div>
        <div class="insight g" id="c3-b3story"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 组合 β 风险旋钮（期初 $505万 · 原β=1.5）</h3></div>
        <div class="chips">
          <button class="chip play" id="c3-bt0">🛡️ 完全对冲 β*=0 (空30手)</button>
          <button class="chip" id="c3-bt075">⚖️ 风险减半 β*=0.75 (空15手)</button>
          <button class="chip" id="c3-bt2">🚀 加仓进攻 β*=2.0 (多10手)</button>
          <button class="chip" id="c3-btalpha">💎 演示锁定 Alpha (+5%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 3个月后标普500指数（期初 1000）</span><span class="val-pill" id="c3-idxv">900 (-10%)</span></div><input type="range" id="c3-idx" min="800" max="1200" step="5" value="900"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎛️ 目标组合 β*（原组合 β = 1.50）</span><span class="val-pill" id="c3-tbetav">0.00</span></div><input type="range" id="c3-tbeta" min="0" max="2.2" step="0.05" value="0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💎 你的选股超额能力 Alpha（3个月）</span><span class="val-pill" style="background:#e6f4ea;color:#137333" id="c3-alphav">+0.0%</span></div><input type="range" id="c3-alpha" min="-4" max="8" step="0.5" value="0"></div>
        <div class="insight" style="margin-top:8px">
          <b>书例参数：</b>组合 $505 万，期货 1010 点 × $250 = $25.25 万/手，每调 0.1 的 β 需要 <b>2 手</b>期货。年无风险利率 4%（3个月 1%），股息率 1%。
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 4: STACK AND ROLL & METALLGESELLSCHAFT -->
  <section id="c3-p4" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>德国金属公司（MG）：纸面浮盈 vs 现金流抽血</h3>
          <span class="scrub-chip">👆 滑动月份看现金断层</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前月份 · 油价</div><div class="nm b" id="c3-mgm">第 9 月 · $13.5</div></div>
          <div class="metric"><div class="lb">期货累计现金流出</div><div class="nm r" id="c3-mgcash">-$13.2亿</div></div>
          <div class="metric"><div class="lb">长期合同纸面浮盈</div><div class="nm g" id="c3-mgpaper">+$13.2亿</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c3-cv4"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>长期供油合同浮盈（未来5-10年才到手）</span>
          <span><i class="dot" style="background:#c5221f"></i>短期期货滚动追保（今天立刻掏真金白银）</span>
        </div>
        <div class="insight r" id="c3-mgstory"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⛽ 1993 德国金属公司 13.3 亿巨亏复盘</h3></div>
        <div class="chips">
          <button class="chip play" id="c3-mgplay">▶ 播放油价崩盘 12 个月</button>
          <button class="chip" id="c3-mgcrash">💥 还原历史暴跌（跌至$13）</button>
          <button class="chip" id="c3-mgreb">🔄 如果后来油价反弹？</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📅 查看第几个月（每月移仓滚动）</span><span class="val-pill" id="c3-mv">第 9 月</span></div><input type="range" id="c3-mon" min="0" max="12" step="1" value="9"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛢️ 油价下跌深度（期初 $19/桶）</span><span class="val-pill" id="c3-dropv">-$6.0/桶</span></div><input type="range" id="c3-drop" min="1" max="8" step="0.5" value="6"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🏦 银行/高管现金忍耐红线</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c3-limv">$10.0 亿</span></div><input type="range" id="c3-lim" min="4" max="16" step="1" value="10"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>核心教训：</b>总账面一分没亏（+13.2亿 − 13.2亿 = 0），但<b>远水救不了近火</b>！短期期货逐日盯市抽干现金，迫使公司在最低点斩仓，纸面浮盈化为乌有。</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 1: MINIMUM VARIANCE HEDGE RATIO -->
  <section id="c3-p1" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c3-v1title">对冲比率 h vs 剩余风险（U型最低谷 = h*）</h3>
          <span class="scrub-chip">👆 滑动图表找最低风险</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">你选的对冲比率 h</div><div class="nm b" id="c3-kh">0.78</div></div>
          <div class="metric"><div class="lb">剩余波动（标准差）</div><div class="nm g" id="c3-ksd">-</div></div>
          <div class="metric"><div class="lb">需买取暖油期货</div><div class="nm" id="c3-kn">37 手</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c3-cv1"></canvas></div>
        <div class="legend" id="c3-leg1">
          <span><i class="dot" style="background:#1a73e8"></i>不同 h 对应的对冲后波动率（越低越稳）</span>
          <span><i class="dot" style="background:#137333"></i>理论最稳谷底 h* = ρ·(σ_S/σ_F)</span>
        </div>
        <div class="insight g" id="c3-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>✈️ 航空公司交叉对冲调参（表3-2）</h3></div>
        <div class="seg">
          <button class="sb on" data-c3view="ucurve">📉 风险 U 型谷底图</button>
          <button class="sb" data-c3view="scatter">🔵 15个月散点回归图</button>
        </div>
        <div class="chips">
          <button class="chip play" id="c3-snap">🎯 一键对齐最稳 h*</button>
          <button class="chip" id="c3-try1">试试 1:1 对冲(h=1.0)</button>
          <button class="chip" id="c3-try0">试试不对冲(h=0)</button>
          <button class="chip" id="c3-reset">恢复书例表3-2</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>手动测试：对冲比率 h</span><span class="val-pill" id="c3-hv">0.78</span></div><input type="range" id="c3-h" min="0" max="1.4" step="0.01" value="0.78"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>相关系数 ρ（步调同步度）</span><span class="val-pill" id="c3-rhov">0.928</span></div><input type="range" id="c3-rho" min="0.1" max="1.0" step="0.01" value="0.928"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>现货波动 σ_S（航空燃油脾气）</span><span class="val-pill" id="c3-ssv">0.0263</span></div><input type="range" id="c3-ss" min="0.010" max="0.050" step="0.0005" value="0.0263"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>期货波动 σ_F（取暖油脾气）</span><span class="val-pill" id="c3-sfv">0.0313</span></div><input type="range" id="c3-sf" min="0.010" max="0.050" step="0.0005" value="0.0313"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: BASIS RISK -->
  <section id="c3-p2" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>有效成交价 = F₁ + b₂（无论现货怎么飙，只怕基差变！）</h3>
          <span class="scrub-chip">👆 左右滑动平仓现货价 S₂</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">平仓现货价 S₂</div><div class="nm b" id="c3-bk1">$2.00</div></div>
          <div class="metric"><div class="lb">期货端盈亏</div><div class="nm" id="c3-bk2">+$0.30</div></div>
          <div class="metric"><div class="lb">最终有效成交价</div><div class="nm g" id="c3-bk3">$2.30</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c3-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>不对冲（直接承受 S₂ 大幅波动）</span>
          <span><i class="dot" style="background:#137333"></i>对冲后有效价（死死盯在 F₁ + b₂ 水平线上）</span>
        </div>
        <div class="insight" id="c3-bstory"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>⚖️ 拆解基差风险（书例 3.3.1）</h3></div>
        <div class="seg">
          <button class="sb on" data-c3bside="short">空头对冲（将来卖货）</button>
          <button class="sb" data-c3bside="long">多头对冲（将来买货）</button>
        </div>
        <div class="chips">
          <button class="chip" id="c3-bpre">恢复书例 (F₁=2.20, b₂=0.10)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>开仓时锁定的期货价 F₁</span><span class="val-pill" id="c3-f1v">$2.20</span></div><input type="range" id="c3-f1" min="1.5" max="3.0" step="0.05" value="2.20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 平仓日现货价 S₂（随便拖！）</span><span class="val-pill" id="c3-s2v">$2.00</span></div><input type="range" id="c3-s2" min="1.2" max="3.4" step="0.02" value="2.00"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚠️ 平仓日基差 b₂ = S₂ - F₂</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c3-b2v">+$0.10</span></div><input type="range" id="c3-b2" min="-0.40" max="0.60" step="0.02" value="0.10"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    const TABLE_32 = [
      [0.021, 0.029], [0.035, 0.020], [-0.046, -0.044], [0.001, 0.008], [0.044, 0.026],
      [-0.029, -0.019], [-0.026, -0.010], [-0.029, -0.007], [0.048, 0.043], [-0.006, 0.011],
      [-0.036, -0.036], [-0.011, -0.018], [0.019, 0.009], [-0.027, -0.032], [0.029, 0.023]
    ];
    let view1 = 'ucurve', bside = 'short', mgRebound = false, mgTimer = null;

    // ===== TAB 3: STOCK INDEX BETA HEDGE (Table 3-4) =====
    function drawBeta() {
      const idx = +$('c3-idx').value, tBeta = +$('c3-tbeta').value, alphaPct = +$('c3-alpha').value;
      ['c3-idx', 'c3-tbeta', 'c3-alpha'].forEach(id => paintRange($(id)));

      const VA = 5_050_000, beta0 = 1.5, F0 = 1010, mult = 250, VF = F0 * mult; // 252,500
      const rf3m = 0.01, q3m = 0.0025; // 4% annual rf, 1% annual div -> 3m = 1% and 0.25%
      const netContracts = (tBeta - beta0) * (VA / VF); // negative = short, positive = long
      const absN = Math.round(Math.abs(netContracts));

      // Helper: compute unhedged & hedged total value at any 3m index level S
      const calcAt = S => {
        const rm = (S - 1000) / 1000 + q3m;
        const rp = rf3m + beta0 * (rm - rf3m) + alphaPct / 100;
        const portVal = VA * (1 + rp);
        // 3m later, 1m remaining on 4m futures: F_T ≈ S * (1 + (4%-1%)/12) = S * 1.0025 (matches Table 3-4: 902, 952, 1003, 1053, 1103)
        const FT = S * 1.0025;
        const futPnl = netContracts * mult * (FT - F0);
        return { portVal, futPnl, total: portVal + futPnl, rm, rp, FT };
      };

      const cur = calcAt(idx);
      const totRet = (cur.total - VA) / VA * 100;
      const unRet = (cur.portVal - VA) / VA * 100;

      $('c3-idxv').textContent = `${idx} (${idx >= 1000 ? '+' : ''}${((idx - 1000) / 10).toFixed(1)}%)`;
      $('c3-tbetav').textContent = tBeta.toFixed(2);
      $('c3-alphav').textContent = (alphaPct >= 0 ? '+' : '') + alphaPct.toFixed(1) + '%';

      const nEl = $('c3-bkn');
      if (Math.abs(netContracts) < 0.25) { nEl.textContent = '0 手 (不操作)'; nEl.className = 'nm'; }
      else if (netContracts < 0) { nEl.textContent = `做空 ${absN} 手`; nEl.className = 'nm b'; }
      else { nEl.textContent = `做多 ${absN} 手`; nEl.className = 'nm a'; }

      $('c3-bkv').textContent = '$' + (cur.total / 1e6).toFixed(2) + 'M';
      $('c3-bkv').className = 'nm ' + (cur.total >= VA ? 'g' : 'r');
      $('c3-bkr').textContent = `${totRet >= 0 ? '+' : ''}${totRet.toFixed(1)}% (原${unRet >= 0 ? '+' : ''}${unRet.toFixed(1)}%)`;
      $('c3-bkr').className = 'nm ' + (totRet >= 0 ? 'g' : 'r');

      const st = $('c3-b3story');
      if (tBeta < 0.05 && alphaPct > 0.1) {
        st.className = 'insight g';
        st.innerHTML = `<b>💎 市场中性（锁定 Alpha）！</b>做空 <b>30 手</b>股指期货把大盘风险清零后，无论标普跌到 800 还是涨到 1200，你都稳稳拿到 <b>1% 无风险利率 + ${alphaPct.toFixed(1)}% 选股 Alpha ≈ +${totRet.toFixed(1)}%</b>（总值 <b>$${(cur.total / 1e6).toFixed(2)}M</b>）！`;
      } else if (tBeta < 0.05) {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 完美剥离大盘风险（β* = 0）：</b>做空 <b>30 手</b>期货。大盘此刻在 ${idx} 点，股票组合变成 $${(cur.portVal / 1e6).toFixed(2)}M，期货端盈亏 <b>${cur.futPnl >= 0 ? '+$' : '-$'}${Math.abs(cur.futPnl / 1e4).toFixed(1)}万</b>，总价值死死稳在 <b>$${(cur.total / 1e6).toFixed(2)}M</b>（吃 3 个月 1% 无风险收益）！`;
      } else if (tBeta < beta0) {
        st.className = 'insight';
        st.innerHTML = `<b>⚖️ 降档防御（β 从 1.5 → ${tBeta.toFixed(2)}）：</b>不必卖股票，只需做空 <b>${absN} 手</b>股指期货。此刻组合总值 <b>$${(cur.total / 1e6).toFixed(2)}M</b>，波动幅度被精准削减。`;
      } else if (tBeta > beta0 + 0.02) {
        st.className = 'insight a';
        st.innerHTML = `<b>🚀 加杠杆进攻（β 从 1.5 → ${tBeta.toFixed(2)}）：</b>做多 <b>${absN} 手</b>股指期货！绿线比灰线更陡峭——大盘涨时赚得更猛，跌时也亏得更狠。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>原装仓位（β* = 1.50）：</b>未动用股指期货，完全承受原组合 1.5 倍大盘波动。`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c3-cv3'), P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 800, xMax = 1200, yMin = 3.2, yMax = 7.2; // in $M
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1) + 'M', P.l - 6, yy + 4); }
      [800, 900, 1000, 1100, 1200].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v, X(v), H - P.b + 16); });

      // Initial VA reference line
      x.strokeStyle = '#dadce0'; x.setLineDash([4, 4]); x.lineWidth = 1.2;
      x.beginPath(); x.moveTo(P.l, Y(VA / 1e6)); x.lineTo(w - P.r, Y(VA / 1e6)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText('期初 $5.05M', P.l + 5, Y(VA / 1e6) - 5);

      // Unhedged dashed line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]); x.beginPath();
      x.moveTo(X(xMin), Y(calcAt(xMin).portVal / 1e6)); x.lineTo(X(xMax), Y(calcAt(xMax).portVal / 1e6)); x.stroke(); x.setLineDash([]);

      // Hedged solid line
      const lineCol = tBeta <= 0.05 ? '#137333' : (tBeta > beta0 ? '#e37400' : '#1a73e8');
      x.strokeStyle = lineCol; x.lineWidth = 3; x.beginPath();
      x.moveTo(X(xMin), Y(calcAt(xMin).total / 1e6)); x.lineTo(X(xMax), Y(calcAt(xMax).total / 1e6)); x.stroke();

      // Vertical futures offset bar at current index
      const cx = X(idx), yUn = Y(cur.portVal / 1e6), yHe = Y(cur.total / 1e6);
      x.strokeStyle = 'rgba(242,153,0,.7)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, yUn); x.lineTo(cx, yHe); x.stroke();
      x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, yUn, 4.5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(19,115,51,.18)'; x.beginPath(); x.arc(cx, yHe, 12, 0, 6.29); x.fill();
      x.fillStyle = lineCol; x.beginPath(); x.arc(cx, yHe, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, yHe, `标普 ${idx} → $${(cur.total / 1e6).toFixed(2)}M`, w, P.l, P.r, lineCol);
    }

    // ===== TAB 4: STACK-AND-ROLL & METALLGESELLSCHAFT =====
    function getMgPath(drop, rebound) {
      // 13 points: month 0..12, initial oil = $19/bbl, stacked volume = 160M barrels + roll cost ~1.37x -> ~$13.3B/10 = $1.33B at $6 drop
      // Scale factor: 2.2M barrels * 100 = 220M barrels equivalent (MG actually had ~160M-180M bbl + contango roll losses ≈ $1.33B)
      const shapes = rebound
        ? [0, 0.14, 0.30, 0.48, 0.66, 0.84, 0.96, 1.00, 0.82, 0.55, 0.30, 0.12, -0.05]
        : [0, 0.12, 0.25, 0.40, 0.56, 0.72, 0.84, 0.93, 0.98, 1.00, 0.97, 0.95, 0.92];
      return shapes.map((s, m) => {
        const oil = 19 - s * drop;
        // Stack-and-roll cashflow (in $100M = 亿美元): 2.22亿桶规模 + 移仓贴水磨损
        const cash = -(s * drop * 2.15 + m * 0.04); // negative = cash outflow in 亿美元
        const paper = +(s * drop * 2.15);           // positive = long-term contract paper gain in 亿美元
        return { m, oil, cash, paper };
      });
    }

    function drawMG() {
      const mon = +$('c3-mon').value, drop = +$('c3-drop').value, lim = +$('c3-lim').value;
      ['c3-mon', 'c3-drop', 'c3-lim'].forEach(id => paintRange($(id)));

      const path = getMgPath(drop, mgRebound);
      const cur = path[mon];
      const breachedAt = path.findIndex(p => -p.cash >= lim);
      const isBusted = breachedAt !== -1 && mon >= breachedAt;

      $('c3-mv').textContent = `第 ${mon} 月`;
      $('c3-dropv').textContent = `-$${drop.toFixed(1)}/桶`;
      $('c3-limv').textContent = `$${lim.toFixed(1)} 亿`;
      $('c3-mgm').textContent = `第${mon}月 · $${cur.oil.toFixed(1)}`;
      $('c3-mgcash').textContent = `${cur.cash >= 0 ? '+$' : '-$'}${Math.abs(cur.cash).toFixed(1)}亿`;
      $('c3-mgcash').className = 'nm ' + (cur.cash <= -lim ? 'r' : 'a');
      $('c3-mgpaper').textContent = `${cur.paper >= 0 ? '+$' : '-$'}${Math.abs(cur.paper).toFixed(1)}亿`;

      const st = $('c3-mgstory');
      if (isBusted) {
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 第 ${breachedAt} 个月资金链击穿红线（-$${lim}亿）！</b>虽然长期合同账面浮盈 <b>+$${cur.paper.toFixed(1)}亿</b>，但银行不敢再借钱补期货保证金，被迫在底部斩仓，浮盈作废、亏损坐实（历史真实亏损 <b>$13.3 亿</b>）！`;
      } else if (mgRebound && mon >= 10) {
        st.className = 'insight g';
        st.innerHTML = `<b>😮 如果公司现金足够撑过低谷：</b>第 8 月后油价反弹回 $${cur.oil.toFixed(1)}，保证金陆续退回！这就是为什么华尔街至今争论：MG 死的不是方向，而是<b>流动性断层</b>。`;
      } else {
        st.className = 'insight a';
        st.innerHTML = `<b>⏳ 剪刀差正在张开：</b>油价跌至 <b>$${cur.oil.toFixed(1)}/桶</b>，短期期货已抽走真金白银 <b>$${Math.abs(cur.cash).toFixed(1)}亿</b>，而长期合同的 <b>+$${cur.paper.toFixed(1)}亿</b> 还要等未来 5–10 年才能陆续收回来！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c3-cv4'), P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const yMax = 18, yMin = -18;
      const X = m => P.l + (m / 12) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      [-18, -9, 0, 9, 18].forEach(v => {
        const yy = Y(v); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v > 0 ? '+$' : v < 0 ? '-$' : '$') + Math.abs(v) + '亿', P.l - 6, yy + 4);
      });
      [0, 3, 6, 9, 12].forEach(m => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(m + '月', X(m), H - P.b + 16); });

      // Zero line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();

      // Cash limit red dashed line
      x.strokeStyle = '#c5221f'; x.setLineDash([5, 4]); x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(P.l, Y(-lim)); x.lineTo(w - P.r, Y(-lim)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#c5221f'; x.textAlign = 'left'; x.fillText(`现金忍耐红线 -$${lim}亿`, P.l + 5, Y(-lim) - 5);

      // Shaded liquidity gap between paper gain and cash outflow up to current month
      x.fillStyle = 'rgba(242,153,0,.13)'; x.beginPath();
      for (let i = 0; i <= mon; i++) i ? x.lineTo(X(i), Y(path[i].paper)) : x.moveTo(X(i), Y(path[i].paper));
      for (let i = mon; i >= 0; i--) x.lineTo(X(i), Y(path[i].cash));
      x.closePath(); x.fill();

      // Full pale preview paths
      x.strokeStyle = 'rgba(19,115,51,.25)'; x.lineWidth = 1.8; x.beginPath();
      path.forEach((p, i) => i ? x.lineTo(X(p.m), Y(p.paper)) : x.moveTo(X(p.m), Y(p.paper))); x.stroke();
      x.strokeStyle = 'rgba(197,34,31,.25)'; x.lineWidth = 1.8; x.beginPath();
      path.forEach((p, i) => i ? x.lineTo(X(p.m), Y(p.cash)) : x.moveTo(X(p.m), Y(p.cash))); x.stroke();

      // Active solid lines up to current month
      x.strokeStyle = '#137333'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= mon; i++) i ? x.lineTo(X(i), Y(path[i].paper)) : x.moveTo(X(i), Y(path[i].paper)); x.stroke();

      x.strokeStyle = '#c5221f'; x.lineWidth = 2.8; x.beginPath();
      for (let i = 0; i <= mon; i++) i ? x.lineTo(X(i), Y(path[i].cash)) : x.moveTo(X(i), Y(path[i].cash)); x.stroke();

      // Current month vertical guide + dots
      const cx = X(mon), yP = Y(cur.paper), yC = Y(cur.cash);
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);

      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yP, 5.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      x.fillStyle = 'rgba(197,34,31,.22)'; x.beginPath(); x.arc(cx, yC, 12, 0, 6.29); x.fill();
      x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, yC, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, yC, isBusted ? `第${mon}月 资金断裂 -$${Math.abs(cur.cash).toFixed(1)}亿!` : `第${mon}月 追保 -$${Math.abs(cur.cash).toFixed(1)}亿`, w, P.l, P.r, '#c5221f');
    }

    function stopMgPlay() {
      if (mgTimer) { clearInterval(mgTimer); mgTimer = null; }
      const b = $('c3-mgplay'); if (b) b.textContent = '▶ 播放油价崩盘 12 个月';
    }

    // ===== TAB 1: MINIMUM VARIANCE HEDGE RATIO =====
    function drawHedge() {
      const h = +$('c3-h').value, rho = +$('c3-rho').value, ss = +$('c3-ss').value, sf = +$('c3-sf').value;
      ['c3-h', 'c3-rho', 'c3-ss', 'c3-sf'].forEach(id => paintRange($(id)));
      const hStar = rho * (ss / sf);
      const sdOf = hh => Math.sqrt(Math.max(1e-10, ss * ss + hh * hh * sf * sf - 2 * hh * rho * ss * sf));
      const curSD = sdOf(h), minSD = sdOf(hStar), r2 = rho * rho;
      const QA = 2_000_000, QF = 42_000;
      const nCur = Math.round((h * QA) / QF), nStar = Math.round((hStar * QA) / QF);

      $('c3-hv').textContent = h.toFixed(2);
      $('c3-rhov').textContent = rho.toFixed(3);
      $('c3-ssv').textContent = ss.toFixed(4);
      $('c3-sfv').textContent = sf.toFixed(4);
      $('c3-kh').textContent = h.toFixed(2) + (Math.abs(h - hStar) < 0.02 ? ' (最优!)' : '');
      $('c3-ksd').textContent = '$' + curSD.toFixed(4) + '/加仑';
      $('c3-ksd').className = 'nm ' + (Math.abs(h - hStar) < 0.03 ? 'g' : (curSD > ss * 0.8 ? 'r' : 'a'));
      $('c3-kn').textContent = `${nCur} 手 (最优${nStar}手)`;

      const st = $('c3-story1');
      const reduction = Math.max(0, (1 - (curSD * curSD) / (ss * ss)) * 100);
      if (h === 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>裸奔状态（h = 0）：</b>1手期货都不买，完全承受航空燃油自身波动 <b>σ_S = $${ss.toFixed(4)}</b>。`;
      } else if (Math.abs(h - hStar) < 0.025) {
        st.className = 'insight g';
        st.innerHTML = `<b>🎯 刚好踩在最稳谷底 h* = ${hStar.toFixed(2)}！</b>买 <b>${nStar} 手</b>取暖油期货，一共砍掉了 <b>${(r2 * 100).toFixed(1)}%</b> 的价格方差（R² = ρ²），剩余波动降到最低 <b>$${minSD.toFixed(4)}</b>！`;
      } else if (h > hStar) {
        st.className = 'insight a';
        st.innerHTML = `<b>⚠️ 过度对冲（h = ${h.toFixed(2)} &gt; h* = ${hStar.toFixed(2)}）：</b>取暖油期货脾气更暴躁，买多了反而把期货自己的噪音带进来了！剩余波动从最低 $${minSD.toFixed(4)} 反弹到 <b>$${curSD.toFixed(4)}</b>（砍掉 ${reduction.toFixed(1)}% 方差）。`;
      } else {
        st.className = 'insight';
        st.innerHTML = `<b>📉 对冲不足（h = ${h.toFixed(2)} &lt; h* = ${hStar.toFixed(2)}）：</b>目前砍掉了 ${reduction.toFixed(1)}% 的方差，再往右加仓到 <b>h* = ${hStar.toFixed(2)}（${nStar} 手）</b>风险还能继续下降！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c3-cv1'), P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      if (view1 === 'ucurve') {
        $('c3-v1title').textContent = '对冲比率 h vs 剩余风险（U型最低谷 = h*）';
        $('c3-leg1').innerHTML = `<span><i class="dot" style="background:#1a73e8"></i>对冲后总波动率（越低越稳）</span><span><i class="dot" style="background:#137333"></i>理论最稳点 h* = ${hStar.toFixed(2)}</span>`;
        const hMin = 0, hMax = 1.4;
        const yMax = Math.max(sdOf(0), sdOf(1.4)) * 1.15, yMin = 0;
        const X = v => P.l + (v - hMin) / (hMax - hMin) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(3), P.l - 6, yy + 4); }
        [0, 0.35, 0.7, 1.05, 1.4].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('h=' + v.toFixed(2), X(v), H - P.b + 16); });

        const grad = x.createLinearGradient(0, P.t, 0, H - P.b);
        grad.addColorStop(0, 'rgba(26,115,232,.16)'); grad.addColorStop(1, 'rgba(26,115,232,.01)');
        x.fillStyle = grad; x.beginPath();
        for (let i = 0; i <= 100; i++) { const hh = hMin + (hMax - hMin) * i / 100; i ? x.lineTo(X(hh), Y(sdOf(hh))) : x.moveTo(X(hh), Y(sdOf(hh))); }
        x.lineTo(X(hMax), H - P.b); x.lineTo(X(hMin), H - P.b); x.closePath(); x.fill();

        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath();
        for (let i = 0; i <= 100; i++) { const hh = hMin + (hMax - hMin) * i / 100; i ? x.lineTo(X(hh), Y(sdOf(hh))) : x.moveTo(X(hh), Y(sdOf(hh))); }
        x.stroke();

        if (hStar <= hMax) {
          x.strokeStyle = '#137333'; x.setLineDash([4, 4]); x.lineWidth = 1.5;
          x.beginPath(); x.moveTo(X(hStar), P.t); x.lineTo(X(hStar), H - P.b); x.stroke(); x.setLineDash([]);
          x.fillStyle = '#137333'; x.beginPath(); x.arc(X(hStar), Y(minSD), 5.5, 0, 6.29); x.fill();
          x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
        }

        const cx = X(h), cy = Y(curSD), col = Math.abs(h - hStar) < 0.03 ? '#137333' : '#1a73e8';
        x.strokeStyle = 'rgba(26,115,232,.35)'; x.lineWidth = 1.3; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
        x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
        drawPill(x, cx, cy, `h=${h.toFixed(2)} · 波动 $${curSD.toFixed(4)}`, w, P.l, P.r, col);
      } else {
        $('c3-v1title').textContent = '15个月历史散点（表3-2）：最优直线斜率就是 h*';
        $('c3-leg1').innerHTML = `<span><i class="dot" style="background:#747775"></i>表3-2 真实月度变化点 (ΔF, ΔS)</span><span><i class="dot" style="background:#137333"></i>最优回归线(斜率h*)</span><span><i class="dot" style="background:#1a73e8"></i>你选的直线(斜率h=${h.toFixed(2)})</span>`;
        const lim = 0.06;
        const X = v => P.l + (v + lim) / (2 * lim) * pw, Y = v => P.t + (lim - v) / (2 * lim) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        [-0.06, -0.03, 0, 0.03, 0.06].forEach(v => {
          x.beginPath(); x.moveTo(P.l, Y(v)); x.lineTo(w - P.r, Y(v)); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v.toFixed(2), P.l - 6, Y(v) + 4);
          x.beginPath(); x.moveTo(X(v), P.t); x.lineTo(X(v), H - P.b); x.stroke();
          x.textAlign = 'center'; x.fillText(v.toFixed(2), X(v), H - P.b + 16);
        });
        x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();
        x.beginPath(); x.moveTo(X(0), P.t); x.lineTo(X(0), H - P.b); x.stroke();

        TABLE_32.forEach(([df, ds]) => {
          const pred = h * df;
          x.strokeStyle = 'rgba(242,153,0,.45)'; x.lineWidth = 1.4;
          x.beginPath(); x.moveTo(X(df), Y(ds)); x.lineTo(X(df), Y(pred)); x.stroke();
          x.fillStyle = '#3c4043'; x.beginPath(); x.arc(X(df), Y(ds), 4.2, 0, 6.29); x.fill();
        });

        x.strokeStyle = '#137333'; x.lineWidth = 2; x.setLineDash([5, 4]);
        x.beginPath(); x.moveTo(X(-0.055), Y(-0.055 * hStar)); x.lineTo(X(0.055), Y(0.055 * hStar)); x.stroke(); x.setLineDash([]);

        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8;
        x.beginPath(); x.moveTo(X(-0.055), Y(-0.055 * h)); x.lineTo(X(0.055), Y(0.055 * h)); x.stroke();
        drawPill(x, X(0.025), Y(0.025 * h), `当前斜率 h=${h.toFixed(2)} (最优 ${hStar.toFixed(2)})`, w, P.l, P.r, '#1a73e8');
      }
    }

    // ===== TAB 2: BASIS RISK =====
    function drawBasis() {
      const F1 = +$('c3-f1').value, S2 = +$('c3-s2').value, b2 = +$('c3-b2').value;
      ['c3-f1', 'c3-s2', 'c3-b2'].forEach(id => paintRange($(id)));
      const F2 = S2 - b2;
      const futPnl = bside === 'short' ? (F1 - F2) : (F2 - F1);
      const eff = F1 + b2;

      $('c3-f1v').textContent = '$' + F1.toFixed(2);
      $('c3-s2v').textContent = '$' + S2.toFixed(2);
      $('c3-b2v').textContent = (b2 >= 0 ? '+$' : '-$') + Math.abs(b2).toFixed(2);
      $('c3-bk1').textContent = '$' + S2.toFixed(2);
      $('c3-bk2').textContent = (futPnl >= 0 ? '+$' : '-$') + Math.abs(futPnl).toFixed(2);
      $('c3-bk2').className = 'nm ' + (futPnl >= 0 ? 'g' : 'r');
      $('c3-bk3').textContent = '$' + eff.toFixed(2);

      const st = $('c3-bstory');
      if (bside === 'short') {
        st.className = b2 >= 0 ? 'insight g' : 'insight a';
        st.innerHTML = `<b>📦 空头对冲（卖货人）：</b>现货卖出收 $${S2.toFixed(2)} + 期货盈亏 ${futPnl >= 0 ? '+$' : '-$'}${Math.abs(futPnl).toFixed(2)} = 最终到手 <b>$${eff.toFixed(2)}</b>（正好 = F₁ + b₂）。<br>试着疯狂拖 <b>S₂</b>，绿线死死不动！再拖 <b>基差 b₂</b>：基差增强（变大）对卖货人<b>更有利</b>！`;
      } else {
        st.className = b2 <= 0 ? 'insight g' : 'insight a';
        st.innerHTML = `<b>🛒 多头对冲（买货人）：</b>现货买入付 $${S2.toFixed(2)} − 期货盈亏 ${futPnl >= 0 ? '+$' : '-$'}${Math.abs(futPnl).toFixed(2)} = 实际买价 <b>$${eff.toFixed(2)}</b>（同样 = F₁ + b₂）。<br>注意：基差增强（b₂ 变大）会让买货人付出<b>更高成本</b>，基差减弱才对买货人有利！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c3-cv2'), P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const mn = 1.2, mx = 3.4, yMin = 1.0, yMax = 3.6;
      const X = v => P.l + (v - mn) / (mx - mn) * pw, Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4); }
      [1.2, 1.75, 2.3, 2.85, 3.4].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + v.toFixed(1), X(v), H - P.b + 16); });

      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(X(mn), Y(mn)); x.lineTo(X(mx), Y(mx)); x.stroke();

      x.strokeStyle = '#dadce0'; x.lineWidth = 1.4;
      x.beginPath(); x.moveTo(P.l, Y(F1)); x.lineTo(w - P.r, Y(F1)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`F₁=$${F1.toFixed(2)}`, P.l + 5, Y(F1) - 5);

      x.strokeStyle = '#137333'; x.lineWidth = 3;
      x.beginPath(); x.moveTo(P.l, Y(eff)); x.lineTo(w - P.r, Y(eff)); x.stroke();

      const cx = X(S2), yUn = Y(S2), yHe = Y(eff);
      x.strokeStyle = '#f29900'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(cx, yUn); x.lineTo(cx, yHe); x.stroke();
      x.fillStyle = '#9aa0a6'; x.beginPath(); x.arc(cx, yUn, 5, 0, 6.29); x.fill();
      x.fillStyle = 'rgba(19,115,51,.2)'; x.beginPath(); x.arc(cx, yHe, 12, 0, 6.29); x.fill();
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, yHe, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, yHe, `S₂=$${S2.toFixed(2)} → 锁定 $${eff.toFixed(2)}`, w, P.l, P.r, '#137333');
    }

    // Bind Tab 3 controls
    $('c3-bt0').onclick = () => { $('c3-tbeta').value = 0; $('c3-alpha').value = 0; drawBeta(); };
    $('c3-bt075').onclick = () => { $('c3-tbeta').value = 0.75; $('c3-alpha').value = 0; drawBeta(); };
    $('c3-bt2').onclick = () => { $('c3-tbeta').value = 2.0; $('c3-alpha').value = 0; drawBeta(); };
    $('c3-btalpha').onclick = () => { $('c3-tbeta').value = 0; $('c3-alpha').value = 5; $('c3-idx').value = 900; drawBeta(); };
    ['c3-idx', 'c3-tbeta', 'c3-alpha'].forEach(id => $(id).oninput = drawBeta);

    // Bind Tab 4 controls
    $('c3-mgplay').onclick = () => {
      if (mgTimer) { stopMgPlay(); return; }
      $('c3-mon').value = 0; drawMG();
      $('c3-mgplay').textContent = '⏸ 暂停演示';
      mgTimer = setInterval(() => {
        let m = +$('c3-mon').value + 1;
        if (m > 12) { stopMgPlay(); return; }
        $('c3-mon').value = m; drawMG();
      }, 420);
    };
    $('c3-mgcrash').onclick = () => { stopMgPlay(); mgRebound = false; $('c3-drop').value = 6; $('c3-lim').value = 10; $('c3-mon').value = 9; drawMG(); };
    $('c3-mgreb').onclick = () => { stopMgPlay(); mgRebound = true; $('c3-drop').value = 6; $('c3-lim').value = 15; $('c3-mon').value = 12; drawMG(); };
    ['c3-mon', 'c3-drop', 'c3-lim'].forEach(id => $(id).oninput = () => { stopMgPlay(); drawMG(); });

    // Bind Tab 1 & 2 controls
    document.querySelectorAll('[data-c3view]').forEach(b => b.onclick = () => { view1 = b.dataset.c3view; document.querySelectorAll('[data-c3view]').forEach(x => x.classList.toggle('on', x === b)); drawHedge(); });
    $('c3-snap').onclick = () => { const hStar = (+$('c3-rho').value) * (+$('c3-ss').value / +$('c3-sf').value); $('c3-h').value = Math.min(1.4, Math.max(0, hStar)).toFixed(2); drawHedge(); };
    $('c3-try1').onclick = () => { $('c3-h').value = 1.00; drawHedge(); };
    $('c3-try0').onclick = () => { $('c3-h').value = 0.00; drawHedge(); };
    $('c3-reset').onclick = () => { $('c3-rho').value = 0.928; $('c3-ss').value = 0.0263; $('c3-sf').value = 0.0313; $('c3-h').value = 0.78; drawHedge(); };
    ['c3-h', 'c3-rho', 'c3-ss', 'c3-sf'].forEach(id => $(id).oninput = drawHedge);

    document.querySelectorAll('[data-c3bside]').forEach(b => b.onclick = () => { bside = b.dataset.c3bside; document.querySelectorAll('[data-c3bside]').forEach(x => x.classList.toggle('on', x === b)); drawBasis(); });
    $('c3-bpre').onclick = () => { $('c3-f1').value = 2.20; $('c3-s2').value = 2.00; $('c3-b2').value = 0.10; drawBasis(); };
    ['c3-f1', 'c3-s2', 'c3-b2'].forEach(id => $(id).oninput = drawBasis);

    // Direct touch scrubbing on all 4 charts
    bindChartScrub('c3-cv3', () => ({ padL: 56, padR: 16, min: 800, max: 1200, step: 5 }), v => { $('c3-idx').value = v; drawBeta(); });
    bindChartScrub('c3-cv4', () => ({ padL: 54, padR: 16, min: 0, max: 12, step: 1 }), v => { stopMgPlay(); $('c3-mon').value = v; drawMG(); });
    bindChartScrub('c3-cv1', () => ({ padL: 56, padR: 16, min: 0, max: 1.4, step: 0.01 }), v => { $('c3-h').value = v; drawHedge(); });
    bindChartScrub('c3-cv2', () => ({ padL: 54, padR: 16, min: 1.2, max: 3.4, step: 0.02 }), v => { $('c3-s2').value = v; drawBasis(); });

    this.cleanup = stopMgPlay;
    this.onResize = () => { drawBeta(); drawMG(); drawHedge(); drawBasis(); };
    this.onResize();
  }
};
