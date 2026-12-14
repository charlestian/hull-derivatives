// 第1章：衍生品市场导论（完整版：1.1–1.10 共5个交互实验）
window.LAB_CHAPTERS.ch01 = {
  badge: "5个实验",
  html: `
  <div class="ch-head">
    <div>
      <h2>第1章 · 衍生品市场导论（1.1 – 1.10 全章交互实验）</h2>
      <p>覆盖：期权四象限、远期直线、无套利定价、期权贵贱直觉、以及对冲与杠杆投机对比</p>
    </div>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c1-p1">① 期权四象限</button>
    <button class="tab" data-t="c1-p2">② 远期合约</button>
    <button class="tab" data-t="c1-p3">③ 无套利实验</button>
    <button class="tab" data-t="c1-p4">④ 期权价格直觉</button>
    <button class="tab" data-t="c1-p5">⑤ 对冲 vs 杠杆投机（下半场新增）</button>
  </div>

  <!-- TAB 1 -->
  <section id="c1-p1" class="pane on">
    <div class="grid">
      <div class="card">
        <h3>🎛️ 期权参数与书例</h3>
        <div class="chips">
          <button class="chip" id="c1-pre-a1">书例:苹果买看涨</button>
          <button class="chip" id="c1-pre-a2">书例:苹果卖看跌</button>
          <button class="chip" id="c1-pre-a3">习题1.32(K=30,费=3)</button>
        </div>
        <div class="seg">
          <button class="sb on" data-ot="lc">买看涨 Long Call</button>
          <button class="sb" data-ot="sc">卖看涨 Short Call</button>
          <button class="sb" data-ot="lp">买看跌 Long Put</button>
          <button class="sb" data-ot="sp">卖看跌 Short Put</button>
        </div>
        <div class="row"><div class="rh"><span>执行价 K</span><span class="val" id="c1-okv">$340</span></div><input type="range" id="c1-ok" min="20" max="400" step="1" value="340"></div>
        <div class="row"><div class="rh"><span>期权费（每股）</span><span class="val" id="c1-opv">$20.3</span></div><input type="range" id="c1-op" min="1" max="60" step="0.1" value="20.3"></div>
        <div class="row"><div class="rh"><span>🎯 到期股价 S_T</span><span class="val" id="c1-osv">$350</span></div><input type="range" id="c1-os" min="200" max="460" step="0.5" value="350"></div>
        <div class="row"><div class="rh"><span>合约股数</span><span class="val" id="c1-oqv">100 股</span></div><input type="range" id="c1-oq" min="1" max="200" step="1" value="100"></div>
        <div class="tip" id="c1-ostory"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>📈 到期净盈亏图（折线）</h3><span class="scrub-hint">👆 可直接左右滑动 S_T</span></div>
        <canvas id="c1-cv1"></canvas>
        <div class="leg">
          <span><i class="dot" style="background:#0d9488"></i>净盈利区</span>
          <span><i class="dot" style="background:#f59e0b"></i>行权但净亏区（少亏就是赚）</span>
          <span><i class="dot" style="background:#dc2626"></i>亏损区</span>
        </div>
        <div class="kpis">
          <div class="kpi"><div class="lb">是否行权</div><div class="nm" id="c1-kex">-</div></div>
          <div class="kpi"><div class="lb">到期总净盈亏</div><div class="nm" id="c1-kpn">-</div></div>
          <div class="kpi"><div class="lb">盈亏平衡点</div><div class="nm" id="c1-kbe">-</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 2 -->
  <section id="c1-p2" class="pane">
    <div class="grid">
      <div class="card">
        <h3>🎛️ 远期合约（书例：英镑汇率）</h3>
        <div class="seg">
          <button class="sb on" data-fs="l">多头（到期必须买）</button>
          <button class="sb" data-fs="s">空头（到期必须卖）</button>
        </div>
        <div class="row"><div class="rh"><span>约定交割汇率 K</span><span class="val" id="c1-fkv">1.2230</span></div><input type="range" id="c1-fk" min="1.15" max="1.30" step="0.001" value="1.223"></div>
        <div class="row"><div class="rh"><span>🎯 到期市场汇率 S_T</span><span class="val" id="c1-fsv">1.3000</span></div><input type="range" id="c1-fs" min="1.12" max="1.35" step="0.001" value="1.300"></div>
        <div class="row"><div class="rh"><span>名义本金（万英镑）</span><span class="val" id="c1-fzv">100 万</span></div><input type="range" id="c1-fz" min="10" max="500" step="10" value="100"></div>
        <div class="tip g" id="c1-fstory"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>📏 远期盈亏图（对称直线）</h3><span class="scrub-hint">👆 可直接左右滑动 S_T</span></div>
        <canvas id="c1-cv2"></canvas>
        <div class="kpis">
          <div class="kpi"><div class="lb">签订费用</div><div class="nm">$0</div></div>
          <div class="kpi"><div class="lb">到期净盈亏</div><div class="nm" id="c1-fpn">-</div></div>
          <div class="kpi"><div class="lb">相比现货直买/卖</div><div class="nm" id="c1-fdf" style="font-size:14px">-</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 3 -->
  <section id="c1-p3" class="pane">
    <div class="grid">
      <div class="card">
        <h3>🧪 无套利定价实验（1.3.2节）</h3>
        <div class="chips">
          <button class="chip" id="c1-ap1">书例:偏贵(67)</button>
          <button class="chip" id="c1-ap2">书例:偏贱(58)</button>
          <button class="chip" id="c1-ap3">均衡价(63)</button>
          <button class="chip" id="c1-ap4">若挂90会怎样?</button>
        </div>
        <div class="row"><div class="rh"><span>今日股票现价 S_0</span><span class="val" id="c1-asv">$60</span></div><input type="range" id="c1-as0" min="30" max="120" step="1" value="60"></div>
        <div class="row"><div class="rh"><span>一年期无风险利率 r</span><span class="val" id="c1-arv">5.0%</span></div><input type="range" id="c1-ar" min="0" max="15" step="0.5" value="5"></div>
        <div class="row"><div class="rh"><span>🏷️ 市场实际远期挂价 F</span><span class="val" id="c1-afv">$67</span></div><input type="range" id="c1-af" min="30" max="120" step="1" value="67"></div>
        <div class="trap">
          <div class="rh"><span>🧠 干扰项：大家猜1年后股价</span><span class="val a" id="c1-agv">$90</span></div>
          <input type="range" id="c1-ag" min="10" max="200" step="1" value="90">
          <div style="font-size:11.5px;color:#854d0e">疯狂拖动它，看右边理论远期价 F* 会不会动！</div>
        </div>
      </div>
      <div class="card">
        <h3>⚖️ 无套利天平 & “白捡钱”操作流水账</h3>
        <div class="kpis" style="margin-top:0">
          <div class="kpi"><div class="lb">理论无套利价 F*</div><div class="nm g" id="c1-afair">$63.00</div></div>
          <div class="kpi"><div class="lb">市场挂价 F</div><div class="nm" id="c1-amkt">$67.00</div></div>
          <div class="kpi"><div class="lb">每份白捡利润</div><div class="nm g" id="c1-aprof">+$4.00</div></div>
        </div>
        <div class="tip" id="c1-aver"></div>
        <div id="c1-asteps"></div>
      </div>
    </div>
  </section>

  <!-- TAB 4 -->
  <section id="c1-p4" class="pane">
    <div class="grid">
      <div class="card">
        <h3>🔍 执行价 K 与 剩余时间 T 的直觉</h3>
        <div class="row"><div class="rh"><span>当前股价 S_0</span><span class="val" id="c1-isv">$316</span></div><input type="range" id="c1-is0" min="250" max="380" step="1" value="316"></div>
        <div class="row"><div class="rh"><span>执行价 K（门槛线）</span><span class="val" id="c1-ikv">$320</span></div><input type="range" id="c1-ik" min="260" max="380" step="1" value="320"></div>
        <div class="row"><div class="rh"><span>⏳ 剩余时间 T</span><span class="val" id="c1-itv">6 个月</span></div><input type="range" id="c1-it" min="1" max="24" step="1" value="6"></div>
        <div class="row"><div class="rh"><span>🌊 波动大小</span><span class="val" id="c1-ivv">30%</span></div><input type="range" id="c1-iv" min="10" max="60" step="2" value="30"></div>
        <div class="tip g" id="c1-istory"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3>🔔 未来股价山丘 vs 门槛线 K</h3><span class="scrub-hint">👆 可直接左右拖动门槛线 K</span></div>
        <canvas id="c1-cv4"></canvas>
        <div class="leg">
          <span><i class="dot" style="background:#2563eb"></i>看涨赚钱区 (S_T &gt; K)</span>
          <span><i class="dot" style="background:#e11d48"></i>看跌赚钱区 (S_T &lt; K)</span>
        </div>
        <div class="kpis">
          <div class="kpi"><div class="lb">看涨 Call 参考价</div><div class="nm" style="color:#2563eb" id="c1-icall">-</div></div>
          <div class="kpi"><div class="lb">看跌 Put 参考价</div><div class="nm" style="color:#e11d48" id="c1-iput">-</div></div>
          <div class="kpi"><div class="lb">波动范围(±1σ)</div><div class="nm" style="font-size:14px;color:#475569" id="c1-ispr">-</div></div>
        </div>
      </div>
    </div>
  </section>

  <!-- TAB 5: PART 2 HEDGING VS SPECULATION -->
  <section id="c1-p5" class="pane">
    <div class="grid">
      <div class="card">
        <h3>🛡️ 选择实战场景（1.7 – 1.8 节）</h3>
        <div class="seg">
          <button class="sb on" data-m5="hedge">对冲：期权买保险（图1-4）</button>
          <button class="sb" data-m5="spec">投机：10倍杠杆对比（图1-5）</button>
        </div>
        <div id="c1-m5-hedge">
          <div class="row"><div class="rh"><span>持有1000股现价 S_0</span><span class="val" id="c1-h0v">$28.0</span></div><input type="range" id="c1-h0" min="20" max="40" step="0.5" value="28"></div>
          <div class="row"><div class="rh"><span>保护底线：看跌执行价 K</span><span class="val" id="c1-hkv">$27.5</span></div><input type="range" id="c1-hk" min="18" max="36" step="0.5" value="27.5"></div>
          <div class="row"><div class="rh"><span>每股保费（看跌期权价）</span><span class="val" id="c1-hpv">$1.0</span></div><input type="range" id="c1-hp" min="0.2" max="4" step="0.1" value="1.0"></div>
          <div class="row"><div class="rh"><span>🎯 2个月后股价 S_T</span><span class="val" id="c1-hsv">$24.0</span></div><input type="range" id="c1-hs" min="16" max="42" step="0.5" value="24"></div>
        </div>
        <div id="c1-m5-spec" style="display:none">
          <div class="row"><div class="rh"><span>投入总本金</span><span class="val" id="c1-sbudv">$2,000</span></div><input type="range" id="c1-sbud" min="1000" max="10000" step="500" value="2000"></div>
          <div class="row"><div class="rh"><span>看涨期权执行价 K（现价$20）</span><span class="val" id="c1-skv">$22.5</span></div><input type="range" id="c1-sk" min="20" max="26" step="0.5" value="22.5"></div>
          <div class="row"><div class="rh"><span>每份期权价</span><span class="val" id="c1-spv">$1.0</span></div><input type="range" id="c1-sp" min="0.5" max="3" step="0.1" value="1.0"></div>
          <div class="row"><div class="rh"><span>🎯 2个月后股价 S_T</span><span class="val" id="c1-ssv">$27.0</span></div><input type="range" id="c1-ss" min="12" max="32" step="0.5" value="27"></div>
        </div>
        <div class="tip g" id="c1-m5story"></div>
      </div>
      <div class="card">
        <div class="card-hd"><h3 id="c1-m5title">🛡️ 期权对冲 vs 远期锁死 vs 裸拿</h3><span class="scrub-hint">👆 可直接左右滑动 S_T</span></div>
        <canvas id="c1-cv5"></canvas>
        <div class="kpis">
          <div class="kpi"><div class="lb" id="c1-k5l1">裸拿组合价值</div><div class="nm" id="c1-k5v1">-</div></div>
          <div class="kpi"><div class="lb" id="c1-k5l2">期权对冲后价值</div><div class="nm g" id="c1-k5v2">-</div></div>
          <div class="kpi"><div class="lb" id="c1-k5l3">保险效果/倍数</div><div class="nm" id="c1-k5v3">-</div></div>
        </div>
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
      const mn = Math.max(0, Math.floor((K - sp) / 5) * 5), mx = Math.ceil((K + sp) / 5) * 5;
      $('c1-os').min = mn; $('c1-os').max = mx;
      let S = +$('c1-os').value; S = Math.min(mx, Math.max(mn, S)); $('c1-os').value = S;
      $('c1-okv').textContent = '$' + K; $('c1-opv').textContent = '$' + p.toFixed(1); $('c1-osv').textContent = '$' + S.toFixed(1); $('c1-oqv').textContent = q + ' 股';
      const u = oPnl(OT, S, K, p), tot = u * q, isC = OT === 'lc' || OT === 'sc', isL = OT === 'lc' || OT === 'lp', be = isC ? K + p : K - p, ex = isC ? S > K : S < K;
      $('c1-kex').textContent = ex ? (isL ? '✅ 行权' : '⚠️ 被行权') : (isL ? '❌ 放弃' : '🎉 对手放弃');
      $('c1-kex').className = 'nm ' + (ex ? (isL ? 'g' : 'r') : (isL ? 'a' : 'g'));
      $('c1-kpn').textContent = (tot >= 0 ? '+$' : '-$') + Math.abs(tot).toFixed(1);
      $('c1-kpn').className = 'nm ' + (tot >= 0 ? 'g' : 'r'); $('c1-kbe').textContent = '$' + be.toFixed(2);
      const pay = (isC ? Math.max(S - K, 0) : Math.max(K - S, 0)) * q, st = $('c1-ostory');
      if (isL && ex && u < 0) { st.className = 'tip a'; st.innerHTML = `<b>💡 行权陷阱：行权了但总账仍亏！</b><br>行权拿回 $${pay.toFixed(1)}，净亏 $${Math.abs(tot).toFixed(1)}；若放弃会全亏期权费 $${(p * q).toFixed(1)}。所以理性交易员必须行权回血！`; }
      else if (isL && ex) { st.className = 'tip g'; st.innerHTML = `<b>🎯 净盈利！</b>行权收益 $${pay.toFixed(1)} 覆盖期权费 $${(p * q).toFixed(1)}，净赚 <b>+$${tot.toFixed(1)}</b>。`; }
      else if (isL) { st.className = 'tip r'; st.innerHTML = `<b>🛡️ 亏损封顶！</b>价格不利直接放弃，最大亏损锁定在期权费 <b>-$${(p * q).toFixed(1)}</b>。`; }
      else if (!ex) { st.className = 'tip g'; st.innerHTML = `<b>💰 稳收期权费！</b>对手放弃行权，净赚全部权利金 <b>+$${(p * q).toFixed(1)}</b>。`; }
      else { st.className = u >= 0 ? 'tip a' : 'tip r'; st.innerHTML = `被对手行权赔付 $${pay.toFixed(1)}，扣掉期权费后净盈亏 <b>${tot >= 0 ? '+' : '-'}$${Math.abs(tot).toFixed(1)}</b>。`; }
      const { ctx: x, w, h } = prepCanvas('c1-cv1'), P = { l: 58, r: 20, t: 20, b: 36 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      const ya = Math.max(Math.abs(oPnl(OT, mn, K, p) * q), Math.abs(oPnl(OT, mx, K, p) * q), p * q * 1.8, 10) * 1.15;
      const X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (ya - v) / (2 * ya) * ph, y0 = Y(0);
      x.strokeStyle = '#e2e8f0'; x.font = '11px sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = ya - 2 * ya * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'right'; x.fillText((v >= 0 ? '$' : '-$') + Math.abs(Math.round(v)), P.l - 6, yy + 4); }
      for (let i = 0; i <= 5; i++) { const ss = mn + (mx - mn) * i / 5, xx = X(ss); x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, h - P.b); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText('$' + Math.round(ss), xx, h - P.b + 15); }
      if (isL) { const x1 = X(Math.max(mn, Math.min(K, be))), x2 = X(Math.min(mx, Math.max(K, be))); if (x2 > x1) { x.fillStyle = 'rgba(245,158,11,.15)'; x.fillRect(x1, P.t, x2 - x1, ph); x.fillStyle = '#b45309'; x.fillText('行权但净亏', (x1 + x2) / 2, P.t + 14); } }
      x.strokeStyle = '#475569'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();
      x.strokeStyle = '#94a3b8'; x.beginPath(); x.moveTo(X(K), P.t); x.lineTo(X(K), h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#475569'; x.fillText('K=$' + K, X(K), h - P.b + 29);
      for (let i = 0; i < 120; i++) { const s1 = mn + (mx - mn) * i / 120, s2 = mn + (mx - mn) * (i + 1) / 120, v1 = oPnl(OT, s1, K, p) * q, v2 = oPnl(OT, s2, K, p) * q; x.fillStyle = (v1 + v2) >= 0 ? 'rgba(13,148,136,.14)' : 'rgba(220,38,38,.11)'; x.beginPath(); x.moveTo(X(s1), y0); x.lineTo(X(s1), Y(v1)); x.lineTo(X(s2), Y(v2)); x.lineTo(X(s2), y0); x.fill(); }
      x.strokeStyle = '#1d4ed8'; x.lineWidth = 3; x.beginPath(); [mn, K, mx].forEach((s, i) => i ? x.lineTo(X(s), Y(oPnl(OT, s, K, p) * q)) : x.moveTo(X(s), Y(oPnl(OT, s, K, p) * q))); x.stroke();
      if (be >= mn && be <= mx) { x.fillStyle = '#0f172a'; x.beginPath(); x.arc(X(be), y0, 4, 0, 6.29); x.fill(); x.fillText('平衡 $' + be.toFixed(1), X(be), y0 - 8); }
      // Interactive crosshair + dot + floating pill
      const cx1 = X(S), cy1 = Y(tot);
      x.strokeStyle = 'rgba(15,23,42,.35)'; x.lineWidth = 1.2; x.setLineDash([3, 3]);
      x.beginPath(); x.moveTo(cx1, P.t); x.lineTo(cx1, h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = tot >= 0 ? 'rgba(13,148,136,.22)' : 'rgba(220,38,38,.22)'; x.beginPath(); x.arc(cx1, cy1, 12, 0, 6.29); x.fill();
      x.fillStyle = tot >= 0 ? '#0d9488' : '#dc2626'; x.beginPath(); x.arc(cx1, cy1, 7, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx1, cy1, `S_T=$${S.toFixed(1)} → ${tot >= 0 ? '+$' : '-$'}${Math.abs(tot).toFixed(0)}`, w, P.l, P.r, tot >= 0 ? '#0f766e' : '#b91c1c');
    }

    function drawFwd() {
      const K = +$('c1-fk').value, S = +$('c1-fs').value, z = +$('c1-fz').value, sz = z * 10000, pnl = (FS === 'l' ? S - K : K - S) * sz;
      $('c1-fkv').textContent = K.toFixed(4); $('c1-fsv').textContent = S.toFixed(4); $('c1-fzv').textContent = z + ' 万';
      $('c1-fpn').textContent = (pnl >= 0 ? '+$' : '-$') + Math.abs(Math.round(pnl)).toLocaleString(); $('c1-fpn').className = 'nm ' + (pnl >= 0 ? 'g' : 'r');
      $('c1-fdf').textContent = FS === 'l' ? (pnl >= 0 ? '比现货少花钱' : '比现货多花钱') : (pnl >= 0 ? '比现货多卖钱' : '比现货少卖钱'); $('c1-fdf').className = 'nm ' + (pnl >= 0 ? 'g' : 'r');
      $('c1-fstory').className = 'tip ' + (pnl >= 0 ? 'g' : 'r');
      $('c1-fstory').innerHTML = `<b>${FS === 'l' ? '远期多头（必须买）' : '远期空头（必须卖）'}</b>：到期市场汇率 ${S.toFixed(4)}，无论涨跌都必须按 ${K.toFixed(4)} 交割，净盈亏 <b>${pnl >= 0 ? '+' : '-'}$${Math.abs(Math.round(pnl)).toLocaleString()}</b>。`;
      const { ctx: x, w, h } = prepCanvas('c1-cv2'), P = { l: 66, r: 20, t: 20, b: 36 }, pw = w - P.l - P.r, ph = h - P.t - P.b, mn = 1.12, mx = 1.35, ya = .16 * sz;
      const X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (ya - v) / (2 * ya) * ph, y0 = Y(0);
      x.strokeStyle = '#e2e8f0'; x.font = '11px sans-serif';
      for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = ya - 2 * ya * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'right'; x.fillText((v >= 0 ? '$' : '-$') + Math.abs(Math.round(v / 1000)) + 'k', P.l - 6, yy + 4); }
      for (let i = 0; i <= 5; i++) { const ss = mn + (mx - mn) * i / 5, xx = X(ss); x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, h - P.b); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText(ss.toFixed(2), xx, h - P.b + 15); }
      x.strokeStyle = '#475569'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();
      x.strokeStyle = '#cbd5e1'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(X(mn), Y((FS === 'l' ? K - mn : mn - K) * sz)); x.lineTo(X(mx), Y((FS === 'l' ? K - mx : mx - K) * sz)); x.stroke(); x.setLineDash([]);
      x.strokeStyle = FS === 'l' ? '#0d9488' : '#e11d48'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(mn), Y((FS === 'l' ? mn - K : K - mn) * sz)); x.lineTo(X(mx), Y((FS === 'l' ? mx - K : K - mx) * sz)); x.stroke();
      const cx2 = X(S), cy2 = Y(pnl);
      x.strokeStyle = 'rgba(15,23,42,.35)'; x.lineWidth = 1.2; x.setLineDash([3, 3]);
      x.beginPath(); x.moveTo(cx2, P.t); x.lineTo(cx2, h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = pnl >= 0 ? 'rgba(13,148,136,.22)' : 'rgba(220,38,38,.22)'; x.beginPath(); x.arc(cx2, cy2, 12, 0, 6.29); x.fill();
      x.fillStyle = pnl >= 0 ? '#0d9488' : '#dc2626'; x.beginPath(); x.arc(cx2, cy2, 7, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx2, cy2, `S_T=${S.toFixed(4)} → ${pnl >= 0 ? '+$' : '-$'}${Math.abs(Math.round(pnl / 1000))}k`, w, P.l, P.r, pnl >= 0 ? '#0f766e' : '#b91c1c');
    }

    function drawArb() {
      const s0 = +$('c1-as0').value, r = +$('c1-ar').value / 100, F = +$('c1-af').value, g = +$('c1-ag').value, Ff = s0 * (1 + r), d = F - Ff;
      $('c1-asv').textContent = '$' + s0; $('c1-arv').textContent = (r * 100).toFixed(1) + '%'; $('c1-afv').textContent = '$' + F; $('c1-agv').textContent = '$' + g;
      $('c1-afair').textContent = '$' + Ff.toFixed(2); $('c1-amkt').textContent = '$' + F.toFixed(2);
      $('c1-aprof').textContent = Math.abs(d) < .01 ? '$0.00' : '+$' + Math.abs(d).toFixed(2);
      if (Math.abs(d) < .01) {
        $('c1-aver').className = 'tip g'; $('c1-aver').innerHTML = `<b>✅ 均衡无套利！</b>哪怕大家预测明年涨到 <b>$${g}</b>，只要现价 $${s0}、利率 ${(r * 100).toFixed(1)}%，远期价必须死死钉在 <b>$${Ff.toFixed(2)}</b>！`;
        $('c1-asteps').innerHTML = '<div class="step"><div class="sn">✓</div><div>正反向套利利润均为 $0，市场均衡。</div></div>';
      } else if (d > 0) {
        $('c1-aver').className = 'tip a'; $('c1-aver').innerHTML = `<b>🚨 远期太贵（$${F} &gt; $${Ff.toFixed(2)}）→ 正向套利白捡 +$${d.toFixed(2)}！</b>（不管明年涨到 $${g} 还是跌成 $1）`;
        $('c1-asteps').innerHTML = `<div class="step"><div class="sn">1</div><div><b>今天</b>：借 $${s0} 买1股现货 + 签远期空头（1年后按 $${F} 卖）。净投入 $0。</div></div>
          <div class="step"><div class="sn">2</div><div><b>1年后</b>：交出股票稳收 $${F}，还银行本息 $${Ff.toFixed(2)}。</div></div>
          <div class="step"><div class="sn">3</div><div><b>结果</b>：零风险白赚 <b>+$${d.toFixed(2)}</b>！套利盘会把远期价砸回 $${Ff.toFixed(2)}。</div></div>`;
      } else {
        $('c1-aver').className = 'tip a'; $('c1-aver').innerHTML = `<b>🚨 远期太便宜（$${F} &lt; $${Ff.toFixed(2)}）→ 反向套利白捡 +$${(-d).toFixed(2)}！</b>`;
        $('c1-asteps').innerHTML = `<div class="step"><div class="sn">1</div><div><b>今天</b>：卖掉手里股票拿 $${s0} 存银行吃 ${(r * 100).toFixed(1)}% 利息 + 签远期多头（1年后按 $${F} 买回）。</div></div>
          <div class="step"><div class="sn">2</div><div><b>1年后</b>：取出本息 $${Ff.toFixed(2)}，花 $${F} 买回股票（涨到 $${g} 也没踏空）。</div></div>
          <div class="step"><div class="sn">3</div><div><b>结果</b>：股票还在手里，白多赚 <b>+$${(-d).toFixed(2)}</b>！套利盘会把远期价拉回 $${Ff.toFixed(2)}。</div></div>`;
      }
    }

    const ncdf = z => { const t = 1 / (1 + .2316419 * Math.abs(z)), d = .39894228 * Math.exp(-z * z / 2), p = d * t * (.31938153 + t * (-.35656378 + t * (1.78147794 + t * (-1.82125598 + t * 1.33027443)))); return z > 0 ? 1 - p : p; };
    function drawInt() {
      const S = +$('c1-is0').value, K = +$('c1-ik').value, m = +$('c1-it').value, v = +$('c1-iv').value / 100, T = m / 12, r = .02;
      $('c1-isv').textContent = '$' + S; $('c1-ikv').textContent = '$' + K; $('c1-itv').textContent = m + ' 个月'; $('c1-ivv').textContent = Math.round(v * 100) + '%';
      const sq = Math.sqrt(T), d1 = (Math.log(S / K) + (r + .5 * v * v) * T) / (v * sq), d2 = d1 - v * sq;
      const call = S * ncdf(d1) - K * Math.exp(-r * T) * ncdf(d2), put = K * Math.exp(-r * T) * ncdf(-d2) - S * ncdf(-d1);
      $('c1-icall').textContent = '$' + call.toFixed(2); $('c1-iput').textContent = '$' + put.toFixed(2); $('c1-ispr').textContent = '±$' + Math.round(S * v * sq);
      $('c1-istory').innerHTML = `<b>👀 一眼看懂：</b><br>1. <b>右移 K</b>：蓝区（看涨赢面）缩水 → Call 便宜；红区（看跌赢面）变大 → Put 变贵。<br>2. <b>拉长 T</b>：山丘变矮变宽，左右两端“暴赚尾巴”同时变肥（亏钱有底兜着），所以 <b>Call 和 Put 同时变贵</b>！`;
      const { ctx: x, w, h } = prepCanvas('c1-cv4'), P = { l: 28, r: 20, t: 24, b: 36 }, pw = w - P.l - P.r, ph = h - P.t - P.b, mn = 100, mx = 600, X = s => P.l + (s - mn) / (mx - mn) * pw;
      const mu = Math.log(S) + (r - .5 * v * v) * T, sg = v * sq, pdf = s => Math.exp(-Math.pow((Math.log(s) - mu) / sg, 2) / 2) / (s * sg * Math.sqrt(2 * Math.PI));
      let pts = [], my = 0; for (let i = 0; i <= 180; i++) { const s = mn + (mx - mn) * i / 180, d = pdf(s); if (d > my) my = d; pts.push([s, d]); }
      const Y = d => P.t + ph - (d / (my * 1.15)) * ph;
      x.strokeStyle = '#cbd5e1'; x.beginPath(); x.moveTo(P.l, h - P.b); x.lineTo(w - P.r, h - P.b); x.stroke(); x.font = '11px sans-serif';
      for (let s = 150; s <= 550; s += 50) { x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText('$' + s, X(s), h - P.b + 15); }
      x.fillStyle = 'rgba(225,29,72,.22)'; x.beginPath(); x.moveTo(X(mn), h - P.b); pts.forEach(p => { if (p[0] <= K) x.lineTo(X(p[0]), Y(p[1])); }); x.lineTo(X(K), Y(pdf(K))); x.lineTo(X(K), h - P.b); x.fill();
      x.fillStyle = 'rgba(37,99,235,.22)'; x.beginPath(); x.moveTo(X(K), h - P.b); x.lineTo(X(K), Y(pdf(K))); pts.forEach(p => { if (p[0] >= K) x.lineTo(X(p[0]), Y(p[1])); }); x.lineTo(X(mx), h - P.b); x.fill();
      x.strokeStyle = '#334155'; x.lineWidth = 2.5; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(X(p[0]), Y(p[1])) : x.moveTo(X(p[0]), Y(p[1]))); x.stroke();
      x.strokeStyle = '#64748b'; x.setLineDash([4, 4]); x.lineWidth = 1.5; x.beginPath(); x.moveTo(X(S), P.t); x.lineTo(X(S), h - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#475569'; x.fillText('现价 $' + S, X(S), P.t - 6);
      x.strokeStyle = '#0f172a'; x.lineWidth = 2.5; x.beginPath(); x.moveTo(X(K), P.t + 6); x.lineTo(X(K), h - P.b); x.stroke();
      x.fillStyle = '#0f172a'; x.beginPath(); x.arc(X(K), Y(pdf(K)), 6, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, X(K), P.t + 36, `K=$${K} · Call $${call.toFixed(1)} | Put $${put.toFixed(1)}`, w, P.l, P.r, '#0f172a');
      x.fillStyle = '#0f172a'; x.textAlign = 'center'; x.fillText('K=$' + K, X(K), h - P.b + 29);
    }

    function drawM5() {
      const { ctx: x, w, h } = prepCanvas('c1-cv5'), P = { l: 64, r: 22, t: 22, b: 36 }, pw = w - P.l - P.r, ph = h - P.t - P.b;
      if (M5 === 'hedge') {
        const S0 = +$('c1-h0').value, K = +$('c1-hk').value, p = +$('c1-hp').value, ST = +$('c1-hs').value;
        $('c1-h0v').textContent = '$' + S0.toFixed(1); $('c1-hkv').textContent = '$' + K.toFixed(1); $('c1-hpv').textContent = '$' + p.toFixed(1); $('c1-hsv').textContent = '$' + ST.toFixed(1);
        const raw = 1000 * ST, hed = 1000 * (ST + Math.max(K - ST, 0) - p), floor = 1000 * (K - p), diff = hed - raw;
        $('c1-m5title').textContent = '🛡️ 1000股期权买保险 vs 远期锁死 vs 裸拿（图1-4）';
        $('c1-k5l1').textContent = '裸拿组合价值'; $('c1-k5v1').textContent = '$' + Math.round(raw).toLocaleString(); $('c1-k5v1').className = 'nm';
        $('c1-k5l2').textContent = '期权对冲后价值'; $('c1-k5v2').textContent = '$' + Math.round(hed).toLocaleString(); $('c1-k5v2').className = 'nm g';
        $('c1-k5l3').textContent = '相对裸拿差额'; $('c1-k5v3').textContent = (diff >= 0 ? '+$' : '-$') + Math.abs(Math.round(diff)).toLocaleString(); $('c1-k5v3').className = 'nm ' + (diff >= 0 ? 'g' : 'a');
        $('c1-m5story').className = diff >= 0 ? 'tip g' : 'tip a';
        $('c1-m5story').innerHTML = diff >= 0
          ? `<b>✅ 保险救命！</b>股价跌到 $${ST.toFixed(1)}，裸拿只剩 $${Math.round(raw).toLocaleString()}；买了看跌期权后死死保底 <b>$${Math.round(floor).toLocaleString()}</b>，少亏 <b>+$${Math.round(diff).toLocaleString()}</b>！`
          : `<b>☀️ 没出险，照样吃涨幅！</b>股价在 $${ST.toFixed(1)}，组合净值 $${Math.round(hed).toLocaleString()}，只比裸拿少了 $${Math.round(1000 * p).toLocaleString()} 保费（而如果签了远期卖出，你的价值会被死锁在 $${Math.round(1000 * S0).toLocaleString()} 吃不到涨幅）。`;
        const mn = 16, mx = 42, yMin = 15000, yMax = 44000;
        const X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;
        x.strokeStyle = '#e2e8f0'; x.font = '11px sans-serif';
        for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'right'; x.fillText('$' + Math.round(v / 1000) + 'k', P.l - 6, yy + 4); }
        for (let i = 0; i <= 5; i++) { const ss = mn + (mx - mn) * i / 5, xx = X(ss); x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, h - P.b); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText('$' + Math.round(ss), xx, h - P.b + 15); }
        // Forward locked line
        x.strokeStyle = '#f59e0b'; x.setLineDash([5, 4]); x.lineWidth = 1.8; x.beginPath(); x.moveTo(X(mn), Y(1000 * S0)); x.lineTo(X(mx), Y(1000 * S0)); x.stroke();
        // Unhedged line
        x.strokeStyle = '#94a3b8'; x.setLineDash([4, 4]); x.lineWidth = 2; x.beginPath(); x.moveTo(X(mn), Y(1000 * mn)); x.lineTo(X(mx), Y(1000 * mx)); x.stroke(); x.setLineDash([]);
        // Put-hedged line
        x.strokeStyle = '#0d9488'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(mn), Y(floor)); x.lineTo(X(K), Y(floor)); x.lineTo(X(mx), Y(1000 * (mx - p))); x.stroke();
        const cx5 = X(ST), cy5 = Y(hed);
        x.strokeStyle = 'rgba(15,23,42,.35)'; x.lineWidth = 1.2; x.setLineDash([3, 3]);
        x.beginPath(); x.moveTo(cx5, P.t); x.lineTo(cx5, h - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(13,148,136,.22)'; x.beginPath(); x.arc(cx5, cy5, 12, 0, 6.29); x.fill();
        x.fillStyle = '#0d9488'; x.beginPath(); x.arc(cx5, cy5, 7, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx5, cy5, `S_T=$${ST.toFixed(1)} → 对冲$${Math.round(hed / 1000 * 10) / 10}k`, w, P.l, P.r, '#0f766e');
      } else {
        const bud = +$('c1-sbud').value, K = +$('c1-sk').value, p = +$('c1-sp').value, ST = +$('c1-ss').value, S0 = 20;
        $('c1-sbudv').textContent = '$' + bud.toLocaleString(); $('c1-skv').textContent = '$' + K.toFixed(1); $('c1-spv').textContent = '$' + p.toFixed(1); $('c1-ssv').textContent = '$' + ST.toFixed(1);
        const nStock = bud / S0, nOpt = bud / p;
        const pStock = nStock * (ST - S0), pOpt = nOpt * Math.max(ST - K, 0) - bud;
        $('c1-m5title').textContent = '🚀 同样本金投机：买股票 vs 买看涨期权（图1-5）';
        $('c1-k5l1').textContent = `买 ${Math.round(nStock)} 股股票盈亏`; $('c1-k5v1').textContent = (pStock >= 0 ? '+$' : '-$') + Math.abs(Math.round(pStock)).toLocaleString(); $('c1-k5v1').className = 'nm ' + (pStock >= 0 ? 'g' : 'r');
        $('c1-k5l2').textContent = `买 ${Math.round(nOpt)} 份期权盈亏`; $('c1-k5v2').textContent = (pOpt >= 0 ? '+$' : '-$') + Math.abs(Math.round(pOpt)).toLocaleString(); $('c1-k5v2').className = 'nm ' + (pOpt >= 0 ? 'g' : 'r');
        const mult = pStock > 0 && pOpt > 0 ? (pOpt / pStock).toFixed(1) + ' 倍收益' : (pOpt <= -bud + 1 ? '本金亏光封顶' : '杠杆放大中');
        $('c1-k5l3').textContent = '杠杆效应'; $('c1-k5v3').textContent = mult; $('c1-k5v3').className = 'nm ' + (pOpt >= 0 ? 'g' : 'r');
        $('c1-m5story').className = pOpt >= 0 ? 'tip g' : 'tip r';
        $('c1-m5story').innerHTML = pOpt >= 0
          ? `<b>🚀 赌对方向，收益暴涨！</b>股票涨到 $${ST.toFixed(1)}，现货赚 $${Math.round(pStock).toLocaleString()}，而期权狂赚 <b>+$${Math.round(pOpt).toLocaleString()}</b>！`
          : `<b>💥 赌错方向，全军覆没（但不倒欠）！</b>股价在 $${ST.toFixed(1)}，现货仅亏 $${Math.abs(Math.round(pStock)).toLocaleString()}，而期权亏掉 <b>$${Math.abs(Math.round(pOpt)).toLocaleString()}</b>（最多亏光本金 $${bud.toLocaleString()}）。`;
        const mn = 12, mx = 32, yMax = Math.max(nOpt * (mx - K) - bud, bud * 2) * 1.1, yMin = -bud * 1.35;
        const X = s => P.l + (s - mn) / (mx - mn) * pw, Y = v => P.t + (yMax - v) / (yMax - yMin) * ph, y0 = Y(0);
        x.strokeStyle = '#e2e8f0'; x.font = '11px sans-serif';
        for (let i = 0; i <= 4; i++) { const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4; x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'right'; x.fillText((v >= 0 ? '$' : '-$') + Math.abs(Math.round(v / 1000)) + 'k', P.l - 6, yy + 4); }
        for (let i = 0; i <= 5; i++) { const ss = mn + (mx - mn) * i / 5, xx = X(ss); x.beginPath(); x.moveTo(xx, P.t); x.lineTo(xx, h - P.b); x.stroke(); x.fillStyle = '#64748b'; x.textAlign = 'center'; x.fillText('$' + Math.round(ss), xx, h - P.b + 15); }
        x.strokeStyle = '#475569'; x.setLineDash([4, 4]); x.beginPath(); x.moveTo(P.l, y0); x.lineTo(w - P.r, y0); x.stroke();
        x.strokeStyle = '#64748b'; x.lineWidth = 2.2; x.beginPath(); x.moveTo(X(mn), Y(nStock * (mn - S0))); x.lineTo(X(mx), Y(nStock * (mx - S0))); x.stroke(); x.setLineDash([]);
        x.strokeStyle = '#2563eb'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(mn), Y(-bud)); x.lineTo(X(K), Y(-bud)); x.lineTo(X(mx), Y(nOpt * (mx - K) - bud)); x.stroke();
        const cx5b = X(ST), cy5b = Y(pOpt);
        x.strokeStyle = 'rgba(15,23,42,.35)'; x.lineWidth = 1.2; x.setLineDash([3, 3]);
        x.beginPath(); x.moveTo(cx5b, P.t); x.lineTo(cx5b, h - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = pOpt >= 0 ? 'rgba(13,148,136,.22)' : 'rgba(220,38,38,.22)'; x.beginPath(); x.arc(cx5b, cy5b, 12, 0, 6.29); x.fill();
        x.fillStyle = pOpt >= 0 ? '#0d9488' : '#dc2626'; x.beginPath(); x.arc(cx5b, cy5b, 7, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx5b, cy5b, `S_T=$${ST.toFixed(1)} → 期权${pOpt >= 0 ? '+$' : '-$'}${Math.abs(Math.round(pOpt)).toLocaleString()}`, w, P.l, P.r, pOpt >= 0 ? '#0f766e' : '#b91c1c');
      }
    }

    // Bind events
    document.querySelectorAll('[data-ot]').forEach(b => b.onclick = () => {
      OT = b.dataset.ot; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x === b)); drawOpt();
    });
    $('c1-pre-a1').onclick = () => { OT = 'lc'; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x.dataset.ot === 'lc')); $('c1-ok').value = 340; $('c1-op').value = 20.3; $('c1-os').value = 400; $('c1-oq').value = 100; drawOpt(); };
    $('c1-pre-a2').onclick = () => { OT = 'sp'; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x.dataset.ot === 'sp')); $('c1-ok').value = 290; $('c1-op').value = 12.7; $('c1-os').value = 250; $('c1-oq').value = 100; drawOpt(); };
    $('c1-pre-a3').onclick = () => { OT = 'lc'; document.querySelectorAll('[data-ot]').forEach(x => x.classList.toggle('on', x.dataset.ot === 'lc')); $('c1-ok').value = 30; $('c1-op').value = 3; $('c1-os').value = 31.5; $('c1-oq').value = 1; drawOpt(); };
    ['c1-ok', 'c1-op', 'c1-os', 'c1-oq'].forEach(id => $(id).oninput = drawOpt);

    document.querySelectorAll('[data-fs]').forEach(b => b.onclick = () => {
      FS = b.dataset.fs; document.querySelectorAll('[data-fs]').forEach(x => x.classList.toggle('on', x === b)); drawFwd();
    });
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

    // Direct touch/mouse scrubbing on all 4 coordinate charts
    bindChartScrub('c1-cv1', () => ({ padL: 58, padR: 20, min: +$('c1-os').min, max: +$('c1-os').max, step: 0.5 }), v => { $('c1-os').value = v; drawOpt(); });
    bindChartScrub('c1-cv2', () => ({ padL: 66, padR: 20, min: 1.12, max: 1.35, step: 0.001 }), v => { $('c1-fs').value = v; drawFwd(); });
    bindChartScrub('c1-cv4', () => ({ padL: 28, padR: 20, min: 100, max: 600, step: 1 }), v => { $('c1-ik').value = Math.max(260, Math.min(380, v)); drawInt(); });
    bindChartScrub('c1-cv5', () => M5 === 'hedge' ? ({ padL: 64, padR: 22, min: 16, max: 42, step: 0.5 }) : ({ padL: 64, padR: 22, min: 12, max: 32, step: 0.5 }), v => {
      if (M5 === 'hedge') $('c1-hs').value = v; else $('c1-ss').value = v;
      drawM5();
    });

    this.onResize = () => { drawOpt(); drawFwd(); drawArb(); drawInt(); drawM5(); };
    this.onResize();
  }
};
