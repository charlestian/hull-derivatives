// 第1章：衍生品市场导论（Gemini 风格 Chart-First 交互控件，5大实验）
window.LAB_CHAPTERS.ch01 = {
  badge: "5个实验",
  shortTitle: "第1章 · 衍生品市场导论（1.1–1.10）",
  html: `
  <div class="ch-banner">
    <h2>第1章 · 衍生品市场导论</h2>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c1-p1">① 期权四象限</button>
    <button class="tab" data-t="c1-p2">② 远期合约</button>
    <button class="tab" data-t="c1-p3">③ 无套利实验</button>
    <button class="tab" data-t="c1-p4">④ 期权价格直觉</button>
    <button class="tab" data-t="c1-p5">⑤ 对冲 vs 投机</button>
  </div>

  <!-- TAB 1: OPTIONS -->
  <section id="c1-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd"><h3>到期净盈亏图（折线 = 盈亏不对称）</h3><span class="scrub-chip">👆 滑动图表调 S_T</span></div>
        <div class="metrics">
          <div class="metric"><div class="lb">到期动作</div><div class="nm" id="c1-kex">-</div></div>
          <div class="metric"><div class="lb">总净盈亏</div><div class="nm" id="c1-kpn">-</div></div>
          <div class="metric"><div class="lb">盈亏平衡点</div><div class="nm" id="c1-kbe">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c1-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>净盈利区</span>
          <span><i class="dot" style="background:#f29900"></i>行权但净亏区（少亏即赚）</span>
          <span><i class="dot" style="background:#c5221f"></i>亏损区</span>
        </div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🎛️ 调参 & 书例</h3></div>
        <div class="chips">
          <button class="chip" id="c1-pre-a1">书例: 苹果买看涨</button>
          <button class="chip" id="c1-pre-a2">书例: 苹果卖看跌</button>
          <button class="chip" id="c1-pre-a3">习题1.32 行权陷阱</button>
        </div>
        <div class="seg">
          <button class="sb on" data-ot="lc">买看涨 Call</button>
          <button class="sb" data-ot="sc">卖看涨 Call</button>
          <button class="sb" data-ot="lp">买看跌 Put</button>
          <button class="sb" data-ot="sp">卖看跌 Put</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>到期股价 S_T</span><span class="val-pill" id="c1-osv">$350</span></div><input type="range" id="c1-os" min="200" max="460" step="0.5" value="350"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>执行价 K</span><span class="val-pill" id="c1-okv">$340</span></div><input type="range" id="c1-ok" min="20" max="400" step="1" value="340"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>期权费（每股）</span><span class="val-pill" id="c1-opv">$20.3</span></div><input type="range" id="c1-op" min="1" max="60" step="0.1" value="20.3"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>合约股数</span><span class="val-pill" id="c1-oqv">100 股</span></div><input type="range" id="c1-oq" min="1" max="200" step="1" value="100"></div>
        <div class="insight" id="c1-ostory"></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: FORWARD -->
  <section id="c1-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd"><h3>远期合约盈亏（零成本 + 对称直线）</h3><span class="scrub-chip">👆 滑动图表调汇率</span></div>
        <div class="metrics">
          <div class="metric"><div class="lb">签订费用</div><div class="nm">$0</div></div>
          <div class="metric"><div class="lb">到期净盈亏</div><div class="nm" id="c1-fpn">-</div></div>
          <div class="metric"><div class="lb">相比现货</div><div class="nm" id="c1-fdf" style="font-size:14px">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c1-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>当前持仓直线</span>
          <span><i class="dot" style="background:#cbd5e1"></i>交易对手直线（零和对称）</span>
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>🎛️ 英镑外汇远期（书例 表1-1）</h3></div>
        <div class="seg">
          <button class="sb on" data-fs="l">多头（必须买）</button>
          <button class="sb" data-fs="s">空头（必须卖）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>到期市场汇率 S_T</span><span class="val-pill" id="c1-fsv">1.3000</span></div><input type="range" id="c1-fs" min="1.12" max="1.35" step="0.001" value="1.300"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>约定交割汇率 K</span><span class="val-pill" id="c1-fkv">1.2230</span></div><input type="range" id="c1-fk" min="1.15" max="1.30" step="0.001" value="1.223"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>名义本金（万英镑）</span><span class="val-pill" id="c1-fzv">100 万</span></div><input type="range" id="c1-fz" min="10" max="500" step="10" value="100"></div>
        <div class="insight g" id="c1-fstory"></div>
      </div>
    </div>
  </section>

  <!-- TAB 3: ARBITRAGE -->
  <section id="c1-p3" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd"><h3>⚖️ 无套利天平 & 白捡钱流水账</h3></div>
        <div class="metrics">
          <div class="metric"><div class="lb">理论无套利价 F*</div><div class="nm g" id="c1-afair">$63.00</div></div>
          <div class="metric"><div class="lb">市场挂价 F</div><div class="nm b" id="c1-amkt">$67.00</div></div>
          <div class="metric"><div class="lb">零风险白捡利润</div><div class="nm g" id="c1-aprof">+$4.00</div></div>
        </div>
        <div class="insight" id="c1-aver" style="margin-top:0"></div>
        <div id="c1-asteps"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>🧪 调节市场参数（1.3.2 节）</h3></div>
        <div class="chips">
          <button class="chip" id="c1-ap1">书例:偏贵(67)</button>
          <button class="chip" id="c1-ap2">书例:偏贱(58)</button>
          <button class="chip" id="c1-ap3">均衡价(63)</button>
          <button class="chip" id="c1-ap4">若挂90会怎样?</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>今日股票现价 S_0</span><span class="val-pill" id="c1-asv">$60</span></div><input type="range" id="c1-as0" min="30" max="120" step="1" value="60"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>一年期无风险利率 r</span><span class="val-pill" id="c1-arv">5.0%</span></div><input type="range" id="c1-ar" min="0" max="15" step="0.5" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>市场实际远期挂价 F</span><span class="val-pill" id="c1-afv">$67</span></div><input type="range" id="c1-af" min="30" max="120" step="1" value="67"></div>
        <div class="trap-box">
          <div class="ctrl-hd"><span>🧠 干扰项：大家猜1年后涨到</span><span class="val-pill" style="background:#fff;color:#b06000" id="c1-agv">$90</span></div>
          <input type="range" id="c1-ag" min="10" max="200" step="1" value="90">
          <div style="font-size:11.5px;color:#854d0e;margin-top:4px">随便拖它！看理论远期价 F* 会不会有一丁点变化？</div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 4: OPTION INTUITION -->
  <section id="c1-p4" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd"><h3>未来股价钟形分布 vs 门槛线 K</h3><span class="scrub-chip">👆 滑动图表拖 K 线</span></div>
        <div class="metrics">
          <div class="metric"><div class="lb">看涨 Call 参考价</div><div class="nm b" id="c1-icall">-</div></div>
          <div class="metric"><div class="lb">看跌 Put 参考价</div><div class="nm r" id="c1-iput">-</div></div>
          <div class="metric"><div class="lb">未来波动范围(±1σ)</div><div class="nm" style="font-size:14.5px" id="c1-ispr">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c1-cv4"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>看涨赚钱区 (S_T &gt; K)</span>
          <span><i class="dot" style="background:#c5221f"></i>看跌赚钱区 (S_T &lt; K)</span>
        </div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>🔍 拖动看清 K 和 T 的直觉</h3></div>
        <div class="ctrl"><div class="ctrl-hd"><span>执行价 K（门槛线）</span><span class="val-pill" id="c1-ikv">$320</span></div><input type="range" id="c1-ik" min="260" max="380" step="1" value="320"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏳ 剩余到期时间 T</span><span class="val-pill" id="c1-itv">6 个月</span></div><input type="range" id="c1-it" min="1" max="24" step="1" value="6"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌊 市场波动程度</span><span class="val-pill" id="c1-ivv">30%</span></div><input type="range" id="c1-iv" min="10" max="60" step="2" value="30"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>当前股价 S_0</span><span class="val-pill" id="c1-isv">$316</span></div><input type="range" id="c1-is0" min="250" max="380" step="1" value="316"></div>
        <div class="insight g" id="c1-istory"></div>
      </div>
    </div>
  </section>

  <!-- TAB 5: HEDGING & SPECULATION -->
  <section id="c1-p5" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd"><h3 id="c1-m5title">期权买保险 vs 远期锁死 vs 裸拿</h3><span class="scrub-chip">👆 滑动图表调 S_T</span></div>
        <div class="metrics">
          <div class="metric"><div class="lb" id="c1-k5l1">裸拿组合价值</div><div class="nm" id="c1-k5v1">-</div></div>
          <div class="metric"><div class="lb" id="c1-k5l2">期权对冲后</div><div class="nm g" id="c1-k5v2">-</div></div>
          <div class="metric"><div class="lb" id="c1-k5l3">相对差额</div><div class="nm" id="c1-k5v3">-</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c1-cv5"></canvas></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>🛡️ 选择实战场景（1.7–1.8节）</h3></div>
        <div class="seg">
          <button class="sb on" data-m5="hedge">对冲：期权买保险</button>
          <button class="sb" data-m5="spec">投机：10倍杠杆</button>
        </div>
        <div id="c1-m5-hedge">
          <div class="ctrl"><div class="ctrl-hd"><span>2个月后股价 S_T</span><span class="val-pill" id="c1-hsv">$24.0</span></div><input type="range" id="c1-hs" min="16" max="42" step="0.5" value="24"></div>
          <div class="ctrl"><div class="ctrl-hd"><span>保护底线：看跌执行价 K</span><span class="val-pill" id="c1-hkv">$27.5</span></div><input type="range" id="c1-hk" min="18" max="36" step="0.5" value="27.5"></div>
          <div class="ctrl"><div class="ctrl-hd"><span>每股保费（Put价格）</span><span class="val-pill" id="c1-hpv">$1.0</span></div><input type="range" id="c1-hp" min="0.2" max="4" step="0.1" value="1.0"></div>
          <div class="ctrl"><div class="ctrl-hd"><span>持有1000股现价 S_0</span><span class="val-pill" id="c1-h0v">$28.0</span></div><input type="range" id="c1-h0" min="20" max="40" step="0.5" value="28"></div>
        </div>
        <div id="c1-m5-spec" style="display:none">
          <div class="ctrl"><div class="ctrl-hd"><span>2个月后股价 S_T</span><span class="val-pill" id="c1-ssv">$27.0</span></div><input type="range" id="c1-ss" min="12" max="32" step="0.5" value="27"></div>
          <div class="ctrl"><div class="ctrl-hd"><span>投入总本金</span><span class="val-pill" id="c1-sbudv">$2,000</span></div><input type="range" id="c1-sbud" min="1000" max="10000" step="500" value="2000"></div>
          <div class="ctrl"><div class="ctrl-hd"><span>看涨执行价 K（现价$20）</span><span class="val-pill" id="c1-skv">$22.5</span></div><input type="range" id="c1-sk" min="20" max="26" step="0.5" value="22.5"></div>
          <div class="ctrl"><div class="ctrl-hd"><span>每份期权价</span><span class="val-pill" id="c1-spv">$1.0</span></div><input type="range" id="c1-sp" min="0.5" max="3" step="0.1" value="1.0"></div>
        </div>
        <div class="insight g" id="c1-m5story"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let OT = 'lc', FS = 'l', M5 = 'hedge';
    const oPnl = (t, S, K, p) => t === 'lc' ? Math.max(S - K, 0) - p : t === 'sc' ? p - Math.max(S - K, 0) : t === 'lp' ? Math.max(K - S, 0) - p : p - Math.max(K - S, 0);

    function drawOpt() {
      const K = +$('c1-ok').value, p = +$('c1-op').value, q = +$('c1-oq').value, sp = Math.max(K * .35, p * 3.5, 20);
      const osEl = $('c1-os'), S = +osEl.value;
      let mn = Math.max(0, Math.floor((K - sp) / 5) * 5), mx = Math.ceil((K + sp) / 5) * 5;
      /* keep the current S_T inside the range so moving K or the premium never moves S_T */
      mn = Math.min(mn, Math.max(0, Math.floor(S / 5) * 5));
      mx = Math.max(mx, Math.ceil(S / 5) * 5);
      osEl.min = mn; osEl.max = mx;
      osEl.value = S;
      ['c1-ok', 'c1-op', 'c1-os', 'c1-oq'].forEach(id => paintRange($(id)));
      $('c1-okv').textContent = '$' + K; $('c1-opv').textContent = '$' + p.toFixed(1); $('c1-osv').textContent = '$' + S.toFixed(1); $('c1-oqv').textContent = q + ' 股';
      const u = oPnl(OT, S, K, p), tot = u * q, isC = OT === 'lc' || OT === 'sc', isL = OT === 'lc' || OT === 'lp', be = isC ? K + p : K - p, ex = isC ? S > K : S < K;
      $('c1-kex').textContent = ex ? (isL ? '行权' : '被行权') : (isL ? '放弃' : '对手放弃');
      $('c1-kex').className = 'nm ' + (ex ? (isL ? 'g' : 'r') : (isL ? 'a' : 'g'));
      $('c1-kpn').textContent = (tot >= 0 ? '+$' : '-$') + Math.abs(tot).toFixed(0);
      $('c1-kpn').className = 'nm ' + (tot >= 0 ? 'g' : 'r'); $('c1-kbe').textContent = '$' + be.toFixed(1);
      const pay = (isC ? Math.max(S - K, 0) : Math.max(K - S, 0)) * q, st = $('c1-ostory');
      if (isL && ex && u < 0) { st.className = 'insight a'; st.innerHTML = `<b>💡 行权陷阱：行权了但总账仍亏！</b>行权拿回 $${pay.toFixed(1)}，净亏 $${Math.abs(tot).toFixed(1)}；若放弃则会全亏期权费 $${(p * q).toFixed(1)}，所以必须行权回血。`; }
      else if (isL && ex) { st.className = 'insight g'; st.innerHTML = `<b>🎯 净盈利！</b>行权收益 $${pay.toFixed(1)} 覆盖期权费 $${(p * q).toFixed(1)}，净赚 <b>+$${tot.toFixed(1)}</b>。`; }
      else if (isL) { st.className = 'insight r'; st.innerHTML = `<b>🛡️ 亏损封顶：</b>价格不利直接放弃，最大亏损锁定在期权费 <b>-$${(p * q).toFixed(1)}</b>。`; }
      else if (!ex) { st.className = 'insight g'; st.innerHTML = `<b>💰 稳收期权费：</b>对手放弃行权，净赚全部权利金 <b>+$${(p * q).toFixed(1)}</b>。`; }
      else { st.className = u >= 0 ? 'insight a' : 'insight r'; st.innerHTML = `被对手行权赔付 $${pay.toFixed(1)}，扣掉期权费后净盈亏 <b>${tot >= 0 ? '+' : '-'}$${Math.abs(tot).toFixed(1)}</b>。`; }

      const { ctx: x, w, h } = prepCanvas('c1-cv1'), P = { l: 54, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      const ya = Math.max(Math.abs(oPnl(OT, mn, K, p) * q), Math.abs(oPnl(OT, mx, K, p) * q), p * q * 1.8, 10) * 1.18;
      const X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (ya - v) / (2 * ya) * ph, y0 = Y(0);
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = ya - 2 * ya * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v >= 0 ? '$' : '-$') + Math.abs(Math.round(v)), P.l - 6, yy + 4); }
      for (let i = 0; i <= 4; i++) { const ss = mn + (mx - mn) * i / 4, xx = X(ss); x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + Math.round(ss), xx, h - P.b + 16); }
      if (isL) { const x1 = X(Math.max(mn, Math.min(K, be))), x2 = X(Math.min(mx, Math.max(K, be))); if (x2 > x1) { x.fillStyle = 'rgba(242,153,0,.13)'; x.fillRect(x1, P.t, x2 - x1, ph); } }
      x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();
      x.strokeStyle = '#dadce0'; x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), h - P.b); x.stroke(); x.setLineDash([]);
      for (let i = 0; i < 120; i++) { const s1 = mn + (mx - mn) * i / 120, s2 = mn + (mx - mn) * (i + 1) / 120, v1 = oPnl(OT, s1, K, p) * q, v2 = oPnl(OT, s2, K, p) * q; x.fillStyle = (v1 + v2) >= 0 ? 'rgba(19,115,51,.12)' : 'rgba(197,34,31,.09)'; x.beginPath(); x.moveTo(X(s1), y0); x.lineTo(X(s1), Y(v1)); x.lineTo(X(s2), Y(v2)); x.lineTo(X(s2), y0); x.fill(); }
      x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.lineJoin = 'round'; x.beginPath(); [mn, K, mx].forEach((s, i) => i ? x.lineTo(X(s), Y(oPnl(OT, s, K, p) * q)) : x.moveTo(X(s), Y(oPnl(OT, s, K, p) * q))); x.stroke();
      const cx = X(S), cy = Y(tot), col = tot >= 0 ? '#137333' : '#c5221f';
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.lineWidth = 1.3; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = tot >= 0 ? 'rgba(19,115,51,.18)' : 'rgba(197,34,31,.18)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cy, `S_T $${S.toFixed(1)} · ${tot >= 0 ? '+$' : '-$'}${Math.abs(tot).toFixed(0)}`, w, P.l, P.r, col);
    }

    function drawFwd() {
      const K = +$('c1-fk').value, S = +$('c1-fs').value, z = +$('c1-fz').value, sz = z * 10000, pnl = (FS === 'l' ? S - K : K - S) * sz;
      ['c1-fk', 'c1-fs', 'c1-fz'].forEach(id => paintRange($(id)));
      $('c1-fkv').textContent = K.toFixed(4); $('c1-fsv').textContent = S.toFixed(4); $('c1-fzv').textContent = z + ' 万';
      $('c1-fpn').textContent = (pnl >= 0 ? '+$' : '-$') + Math.abs(Math.round(pnl)).toLocaleString(); $('c1-fpn').className = 'nm ' + (pnl >= 0 ? 'g' : 'r');
      $('c1-fdf').textContent = FS === 'l' ? (pnl >= 0 ? '比现货省钱' : '比现货多花') : (pnl >= 0 ? '比现货多卖' : '比现货少卖'); $('c1-fdf').className = 'nm ' + (pnl >= 0 ? 'g' : 'r');
      $('c1-fstory').className = 'insight ' + (pnl >= 0 ? 'g' : 'r');
      $('c1-fstory').innerHTML = `<b>${FS === 'l' ? '远期多头（到期必须买）' : '远期空头（到期必须卖）'}</b>：到期市场汇率 ${S.toFixed(4)}，无论涨跌必须按 ${K.toFixed(4)} 交割，净盈亏 <b>${pnl >= 0 ? '+' : '-'}$${Math.abs(Math.round(pnl)).toLocaleString()}</b>。`;
      const { ctx: x, w, h } = prepCanvas('c1-cv2'), P = { l: 58, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = h - P.t - P.b, mn = 1.12, mx = 1.35, ya = .16 * sz;
      const X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (ya - v) / (2 * ya) * ph, y0 = Y(0);
      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = ya - 2 * ya * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v >= 0 ? '$' : '-$') + Math.abs(Math.round(v / 1000)) + 'k', P.l - 6, yy + 4); }
      for (let i = 0; i <= 4; i++) { const ss = mn + (mx - mn) * i / 4, xx = X(ss); x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(ss.toFixed(2), xx, h - P.b + 16); }
      x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();
      x.strokeStyle = '#dadce0'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(X(mn), Y((FS === 'l' ? K - mn : mn - K) * sz)); x.lineTo(X(mx), Y((FS === 'l' ? K - mx : mx - K) * sz)); x.stroke(); x.setLineDash([]);
      x.strokeStyle = FS === 'l' ? '#137333' : '#c5221f'; x.lineWidth = 2.8; x.beginPath(); x.moveTo(X(mn), Y((FS === 'l' ? mn - K : K - mn) * sz)); x.lineTo(X(mx), Y((FS === 'l' ? mx - K : K - mx) * sz)); x.stroke();
      const cx = X(S), cy = Y(pnl), col = pnl >= 0 ? '#137333' : '#c5221f';
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.lineWidth = 1.3; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = pnl >= 0 ? 'rgba(19,115,51,.18)' : 'rgba(197,34,31,.18)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
      x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cy, `S_T ${S.toFixed(4)} · ${pnl >= 0 ? '+$' : '-$'}${Math.abs(Math.round(pnl / 1000))}k`, w, P.l, P.r, col);
    }

    function drawArb() {
      const s0 = +$('c1-as0').value, r = +$('c1-ar').value / 100, F = +$('c1-af').value, g = +$('c1-ag').value, Ff = s0 * (1 + r), d = F - Ff;
      ['c1-as0', 'c1-ar', 'c1-af', 'c1-ag'].forEach(id => paintRange($(id)));
      $('c1-asv').textContent = '$' + s0; $('c1-arv').textContent = (r * 100).toFixed(1) + '%'; $('c1-afv').textContent = '$' + F; $('c1-agv').textContent = '$' + g;
      $('c1-afair').textContent = '$' + Ff.toFixed(2); $('c1-amkt').textContent = '$' + F.toFixed(2);
      $('c1-aprof').textContent = Math.abs(d) < .01 ? '$0.00' : '+$' + Math.abs(d).toFixed(2);
      if (Math.abs(d) < .01) {
        $('c1-aver').className = 'insight g'; $('c1-aver').innerHTML = `<b>✅ 完美均衡！</b>哪怕全市场预测明年涨到 <b>$${g}</b>，只要现价 $${s0}、利率 ${(r * 100).toFixed(1)}%，远期价就死死钉在 <b>$${Ff.toFixed(2)}</b>。`;
        $('c1-asteps').innerHTML = '<div class="step-card"><div class="step-badge">✓</div><div>正反向套利利润均为 $0，市场无漏洞。</div></div>';
      } else if (d > 0) {
        $('c1-aver').className = 'insight a'; $('c1-aver').innerHTML = `<b>🚨 远期太贵（$${F} &gt; $${Ff.toFixed(2)}）→ 正向套利稳赚 +$${d.toFixed(2)}！</b>（不管明年涨到 $${g} 还是跌成 $1）`;
        $('c1-asteps').innerHTML = `<div class="step-card"><div class="step-badge">1</div><div><b>今天</b>：借 $${s0} 买1股现货 + 签远期空头（1年后按 $${F} 卖）。净投入 $0。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>1年后</b>：交出股票稳收 $${F}，还银行本息 $${Ff.toFixed(2)}。</div></div>
          <div class="step-card"><div class="step-badge">3</div><div><b>结果</b>：零风险白捡 <b>+$${d.toFixed(2)}</b>！套利盘瞬间把远期价砸回 $${Ff.toFixed(2)}。</div></div>`;
      } else {
        $('c1-aver').className = 'insight a'; $('c1-aver').innerHTML = `<b>🚨 远期太便宜（$${F} &lt; $${Ff.toFixed(2)}）→ 反向套利稳赚 +$${(-d).toFixed(2)}！</b>`;
        $('c1-asteps').innerHTML = `<div class="step-card"><div class="step-badge">1</div><div><b>今天</b>：卖掉股票拿 $${s0} 存银行吃 ${(r * 100).toFixed(1)}% 利息 + 签远期多头（1年后按 $${F} 买回）。</div></div>
          <div class="step-card"><div class="step-badge">2</div><div><b>1年后</b>：取出本息 $${Ff.toFixed(2)}，花 $${F} 买回股票（涨到 $${g} 也没踏空）。</div></div>
          <div class="step-card"><div class="step-badge">3</div><div><b>结果</b>：股票仍在手里，白多出 <b>+$${(-d).toFixed(2)}</b>！套利盘把远期价拉回 $${Ff.toFixed(2)}。</div></div>`;
      }
    }

    const ncdf = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .39894228 * Math.exp(-z * z / 2), p = d * t * (.31938153 + t * (-.35656378 + t * (1.78147794 + t * (-1.82125598 + t * 1.33027443)))); return z > 0 ? 1 - p : p; };
    function drawInt() {
      const S = +$('c1-is0').value, K = +$('c1-ik').value, m = +$('c1-it').value, v = +$('c1-iv').value / 100, T = m / 12, r = .02;
      ['c1-is0', 'c1-ik', 'c1-it', 'c1-iv'].forEach(id => paintRange($(id)));
      $('c1-isv').textContent = '$' + S; $('c1-ikv').textContent = '$' + K; $('c1-itv').textContent = m + ' 个月'; $('c1-ivv').textContent = Math.round(v * 100) + '%';
      const sq = Math.sqrt(T), d1 = (Math.log(S / K) + (r + .5 * v * v) * T) / (v * sq), d2 = d1 - v * sq;
      const call = S * ncdf(d1) - K * Math.exp(-r * T) * ncdf(d2), put = K * Math.exp(-r * T) * ncdf(-d2) - S * ncdf(-d1);
      $('c1-icall').textContent = '$' + call.toFixed(2); $('c1-iput').textContent = '$' + put.toFixed(2); $('c1-ispr').textContent = '±$' + Math.round(S * v * sq);
      $('c1-istory').innerHTML = `<b>💡 一眼看懂两条铁律：</b><br>1. <b>右移 K</b>：蓝区缩水 → Call 变便宜；红区变大 → Put 变贵。<br>2. <b>拉长 T</b>：山丘变矮变宽，两端“暴赚尾巴”同时变肥，而亏钱有底兜着，所以 <b>Call 和 Put 同时变贵</b>！`;
      const { ctx: x, w, h } = prepCanvas('c1-cv4'), P = { l: 22, r: 16, t: 26, b: 32 }, pw = w - P.l - P.r, ph = h - P.t - P.b, mn = 100, mx = 600, X = s => P.l + (s - mn) / (mx - mn) * pw;
      const mu = Math.log(S) + (r - .5 * v * v) * T, sg = v * sq, pdf = s => Math.exp(-Math.pow((Math.log(s) - mu) / sg, 2) / 2) / (s * sg * Math.sqrt(2 * Math.PI));
      let pts = [], my = 0; for (let i = 0; i <= 180; i++) { const s = mn + (mx - mn) * i / 180, d = pdf(s); if (d > my) my = d; pts.push([s, d]); }
      const Y = d => P.t + ph - (d / (my * 1.18)) * ph;
      x.strokeStyle = '#e0e6ed'; x.beginPath(); x.moveTo(P.l, h - P.b); x.lineTo(w - P.r, h - P.b); x.stroke(); x.font = '11px -apple-system, sans-serif';
      for (let s = 150; s <= 550; s += 100) { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + s, X(s), h - P.b + 16); }
      x.fillStyle = 'rgba(197,34,31,.18)'; x.beginPath(); x.moveTo(X(mn), h - P.b); pts.forEach(p => { if (p[0] <= K) x.lineTo(X(p[0]), Y(p[1])); }); x.lineTo(X(K), Y(pdf(K))); x.lineTo(X(K), h - P.b); x.fill();
      x.fillStyle = 'rgba(26,115,232,.18)'; x.beginPath(); x.moveTo(X(K), h - P.b); x.lineTo(X(K), Y(pdf(K))); pts.forEach(p => { if (p[0] >= K) x.lineTo(X(p[0]), Y(p[1])); }); x.lineTo(X(mx), h - P.b); x.fill();
      x.strokeStyle = '#3c4043'; x.lineWidth = 2.4; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))); x.stroke();
      x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.lineWidth = 1.4; x.beginPath(); x.moveTo(X(S), P.t); x.lineTo(X(S), h - P.b); x.stroke(); x.setLineDash([]);
      x.strokeStyle = '#1f1f1f'; x.lineWidth = 2.4; x.beginPath(); x.moveTo(X(K), P.t + 6); x.lineTo(X(K), h - P.b); x.stroke();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(X(K), Y(pdf(K)), 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, X(K), P.t + 38, `K $${K} · Call $${call.toFixed(1)} | Put $${put.toFixed(1)}`, w, P.l, P.r, '#1a73e8');
    }

    function drawM5() {
      const { ctx: x, w, h } = prepCanvas('c1-cv5'), P = { l: 56, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      if (M5 === 'hedge') {
        const S0 = +$('c1-h0').value, K = +$('c1-hk').value, p = +$('c1-hp').value, ST = +$('c1-hs').value;
        ['c1-h0', 'c1-hk', 'c1-hp', 'c1-hs'].forEach(id => paintRange($(id)));
        $('c1-h0v').textContent = '$' + S0.toFixed(1); $('c1-hkv').textContent = '$' + K.toFixed(1); $('c1-hpv').textContent = '$' + p.toFixed(1); $('c1-hsv').textContent = '$' + ST.toFixed(1);
        const raw = 1000 * ST, hed = 1000 * (ST + Math.max(K - ST, 0) - p), floor = 1000 * (K - p), diff = hed - raw;
        $('c1-m5title').textContent = '期权买保险 vs 远期锁死 vs 裸拿（图1-4）';
        $('c1-k5l1').textContent = '裸拿价值'; $('c1-k5v1').textContent = '$' + Math.round(raw).toLocaleString(); $('c1-k5v1').className = 'nm';
        $('c1-k5l2').textContent = '期权对冲后'; $('c1-k5v2').textContent = '$' + Math.round(hed).toLocaleString(); $('c1-k5v2').className = 'nm g';
        $('c1-k5l3').textContent = '相对裸拿'; $('c1-k5v3').textContent = (diff >= 0 ? '+$' : '-$') + Math.abs(Math.round(diff)).toLocaleString(); $('c1-k5v3').className = 'nm ' + (diff >= 0 ? 'g' : 'a');
        $('c1-m5story').className = diff >= 0 ? 'insight g' : 'insight a';
        $('c1-m5story').innerHTML = diff >= 0
          ? `<b>✅ 保险救命！</b>跌到 $${ST.toFixed(1)} 时裸拿仅剩 $${Math.round(raw).toLocaleString()}，买看跌期权保底 <b>$${Math.round(floor).toLocaleString()}</b>，少亏 <b>+$${Math.round(diff).toLocaleString()}</b>！`
          : `<b>☀️ 照吃涨幅：</b>涨到 $${ST.toFixed(1)}，只比裸拿少 $${Math.round(1000 * p).toLocaleString()} 保费（若用远期则会死锁在 $${Math.round(1000 * S0).toLocaleString()}）。`;
        const mn = 16, mx = 42, yMin = 15000, yMax = 44000, X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;
        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + Math.round(v / 1000) + 'k', P.l - 6, yy + 4); }
        for (let i = 0; i <= 4; i++) { const ss = mn + (mx - mn) * i / 4, xx = X(ss); x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + Math.round(ss), xx, h - P.b + 16); }
        x.strokeStyle = '#f29900'; x.setLineDash([5, 4]); x.lineWidth = 1.6; x.beginPath(); x.moveTo(X(mn), Y(1000 * S0)); x.lineTo(X(mx), Y(1000 * S0)); x.stroke();
        x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.8; x.beginPath(); x.moveTo(X(mn), Y(1000 * mn)); x.lineTo(X(mx), Y(1000 * mx)); x.stroke(); x.setLineDash([]);
        x.strokeStyle = '#137333'; x.lineWidth = 2.8; x.beginPath(); x.moveTo(X(mn), Y(floor)); x.lineTo(X(K), Y(floor)); x.lineTo(X(mx), Y(1000 * (mx - p))); x.stroke();
        const cx = X(ST), cy = Y(hed);
        x.strokeStyle = 'rgba(19,115,51,.3)'; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(19,115,51,.18)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
        x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
        drawPill(x, cx, cy, `S_T $${ST.toFixed(1)} · 对冲 $${(hed / 1000).toFixed(1)}k`, w, P.l, P.r, '#137333');
      } else {
        const bud = +$('c1-sbud').value, K = +$('c1-sk').value, p = +$('c1-sp').value, ST = +$('c1-ss').value, S0 = 20;
        ['c1-sbud', 'c1-sk', 'c1-sp', 'c1-ss'].forEach(id => paintRange($(id)));
        $('c1-sbudv').textContent = '$' + bud.toLocaleString(); $('c1-skv').textContent = '$' + K.toFixed(1); $('c1-spv').textContent = '$' + p.toFixed(1); $('c1-ssv').textContent = '$' + ST.toFixed(1);
        const nStock = bud / S0, nOpt = bud / p, pStock = nStock * (ST - S0), pOpt = nOpt * Math.max(ST - K, 0) - bud;
        $('c1-m5title').textContent = '同样本金投机：现货 vs 看涨期权（图1-5）';
        $('c1-k5l1').textContent = '买股票盈亏'; $('c1-k5v1').textContent = (pStock >= 0 ? '+$' : '-$') + Math.abs(Math.round(pStock)).toLocaleString(); $('c1-k5v1').className = 'nm ' + (pStock >= 0 ? 'g' : 'r');
        $('c1-k5l2').textContent = '买期权盈亏'; $('c1-k5v2').textContent = (pOpt >= 0 ? '+$' : '-$') + Math.abs(Math.round(pOpt)).toLocaleString(); $('c1-k5v2').className = 'nm ' + (pOpt >= 0 ? 'g' : 'r');
        $('c1-k5l3').textContent = '杠杆效果'; $('c1-k5v3').textContent = pStock > 0 && pOpt > 0 ? (pOpt / pStock).toFixed(1) + 'x' : (pOpt <= -bud + 1 ? '亏光封顶' : '放大中'); $('c1-k5v3').className = 'nm ' + (pOpt >= 0 ? 'g' : 'r');
        $('c1-m5story').className = pOpt >= 0 ? 'insight g' : 'insight r';
        $('c1-m5story').innerHTML = pOpt >= 0
          ? `<b>🚀 赌对放大收益！</b>涨到 $${ST.toFixed(1)}，现货赚 $${Math.round(pStock).toLocaleString()}，期权狂赚 <b>+$${Math.round(pOpt).toLocaleString()}</b>！`
          : `<b>💥 赌错亏光本金（但不倒欠）：</b>跌到 $${ST.toFixed(1)}，现货亏 $${Math.abs(Math.round(pStock)).toLocaleString()}，期权亏 <b>$${Math.abs(Math.round(pOpt)).toLocaleString()}</b>。`;
        const mn = 12, mx = 32, yMax = Math.max(nOpt * (mx - K) - bud, bud * 2) * 1.15, yMin = -bud * 1.35, X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (yMax - v) / (yMax - yMin) * ph, y0 = Y(0);
        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v >= 0 ? '$' : '-$') + Math.abs(Math.round(v / 1000)) + 'k', P.l - 6, yy + 4); }
        for (let i = 0; i <= 4; i++) { const ss = mn + (mx - mn) * i / 4, xx = X(ss); x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('$' + Math.round(ss), xx, h - P.b + 16); }
        x.strokeStyle = '#9aa0a6'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();
        x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.beginPath(); x.moveTo(X(mn), Y(nStock * (mn - S0))); x.lineTo(X(mx), Y(nStock * (mx - S0))); x.stroke(); x.setLineDash([]);
        x.strokeStyle = '#1a73e8'; x.lineWidth = 2.8; x.beginPath(); x.moveTo(X(mn), Y(-bud)); x.lineTo(X(K), Y(-bud)); x.lineTo(X(mx), Y(nOpt * (mx - K) - bud)); x.stroke();
        const cx = X(ST), cy = Y(pOpt), col = pOpt >= 0 ? '#137333' : '#c5221f';
        x.strokeStyle = 'rgba(26,115,232,.3)'; x.setLineDash([3, 3]); x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, h - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = pOpt >= 0 ? 'rgba(19,115,51,.18)' : 'rgba(197,34,31,.18)'; x.beginPath(); x.arc(cx, cy, 13, 0, 6.29); x.fill();
        x.fillStyle = col; x.beginPath(); x.arc(cx, cy, 6.5, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
        drawPill(x, cx, cy, `S_T $${ST.toFixed(1)} · 期权 ${pOpt >= 0 ? '+$' : '-$'}${Math.abs(Math.round(pOpt)).toLocaleString()}`, w, P.l, P.r, col);
      }
    }

    document.querySelectorAll('[data-ot]').forEach(b => b.onclick = () => { OT = b.dataset.ot; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x === b)); drawOpt(); });
    $('c1-pre-a1').onclick = () => { OT = 'lc'; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x.dataset.ot === 'lc')); $('c1-ok').value = 340; $('c1-op').value = 20.3; $('c1-os').value = 400; $('c1-oq').value = 100; drawOpt(); };
    $('c1-pre-a2').onclick = () => { OT = 'sp'; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x.dataset.ot === 'sp')); $('c1-ok').value = 290; $('c1-op').value = 12.7; $('c1-os').value = 250; $('c1-oq').value = 100; drawOpt(); };
    $('c1-pre-a3').onclick = () => { OT = 'lc'; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x.dataset.ot === 'lc')); $('c1-ok').value = 30; $('c1-op').value = 3; $('c1-os').value = 31.5; $('c1-oq').value = 1; drawOpt(); };
    ['c1-ok', 'c1-op', 'c1-os', 'c1-oq'].forEach(id => $(id).oninput = drawOpt);

    document.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => { FS = b.dataset.fs; document.querySelectorAll('[data-fs]').forEach(x => x.classList.toggle('on', x === b)); drawFwd(); });
    ['c1-fk', 'c1-fs', 'c1-fz'].forEach(id => $(id).oninput = drawFwd);

    const setArb = (f, g) => { $('c1-as0').value = 60; $('c1-ar').value = 5; $('c1-af').value = f; $('c1-ag').value = g; drawArb(); };
    $('c1-ap1').onclick = () => setArb(67, 90); $('c1-ap2').onclick = () => setArb(58, 90); $('c1-ap3').onclick = () => setArb(63, 90); $('c1-ap4').onclick = () => setArb(90, 90);
    ['c1-as0', 'c1-ar', 'c1-af', 'c1-ag'].forEach(id => $(id).oninput = drawArb);

    ['c1-is0', 'c1-ik', 'c1-it', 'c1-iv'].forEach(id => $(id).oninput = drawInt);

    document.querySelectorAll('[data-m5]').forEach(b => b.onclick = () => {
      M5 = b.dataset.m5; document.querySelectorAll('[data-m5]').forEach(x => x.classList.toggle('on', x === b));
      $('c1-m5-hedge').style.display = M5 === 'hedge' ? 'block' : 'none';
      $('c1-m5-spec').style.display = M5 === 'spec' ? 'block' : 'none';
      drawM5();
    });
    ['c1-h0', 'c1-hk', 'c1-hp', 'c1-hs', 'c1-sbud', 'c1-sk', 'c1-sp', 'c1-ss'].forEach(id => $(id).oninput = drawM5);

    bindChartScrub('c1-cv1', () => ({ padL: 54, padR: 16, min: +$('c1-os').min, max: +$('c1-os').max, step: 0.5 }), v => { $('c1-os').value = v; drawOpt(); });
    bindChartScrub('c1-cv2', () => ({ padL: 58, padR: 16, min: 1.12, max: 1.35, step: 0.001 }), v => { $('c1-fs').value = v; drawFwd(); });
    bindChartScrub('c1-cv4', () => ({ padL: 22, padR: 16, min: 100, max: 600, step: 1 }), v => { $('c1-ik').value = Math.max(260, Math.min(380, v)); drawInt(); });
    bindChartScrub('c1-cv5', () => M5 === 'hedge' ? ({ padL: 56, padR: 16, min: 16, max: 42, step: 0.5 }) : ({ padL: 56, padR: 16, min: 12, max: 32, step: 0.5 }), v => {
      if (M5 === 'hedge') $('c1-hs').value = v; else $('c1-ss').value = v;
      drawM5();
    });

    this.onResize = () => { drawOpt(); drawFwd(); drawArb(); drawInt(); drawM5(); };
    this.onResize();
  }
};
