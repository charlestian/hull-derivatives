// 第37章：衍生品金融损失案例与风控铁律（华尔街巨亏惨案档案 + 杠杆灭顶模拟器 & 五维风控自检雷达）
window.LAB_CHAPTERS.ch37 = {
  badge: "2个实验",
  shortTitle: "第37章 · 金融损失案例",
  html: `
  <div class="ch-banner">
    <h2>第37章 · 华尔街衍生品巨亏复盘与风控铁律</h2>
    <p>全书终章压轴：对比历史 8 大金融惨案亏损额、亲历 30 倍杠杆 3.3% 即爆仓的灭顶曲线，并用五维雷达检测机构爆雷红线</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c37-p1">① 巨亏惨案档案与杠杆灭顶模拟器（37.1）</button>
    <button class="tab" data-t="c37-p2">② 衍生品风控自检雷达 / 红线检测器（37.2–37.3）</button>
  </div>

  <!-- TAB 1: FAMOUS LOSSES ARCHIVE & LEVERAGE WIPEOUT SIMULATOR -->
  <section id="c37-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c37-t1">华尔街经典惨案亏损额对比 & 杠杆灭顶曲线</h3>
          <span class="scrub-chip" id="c37-sc1">👆 左右滑动逆向波动幅度</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前设定杠杆倍数</div><div class="nm b" id="c37-m1">30 倍 (LTCM)</div></div>
          <div class="metric"><div class="lb">爆仓死亡线（1/L）</div><div class="nm r" id="c37-m2">-3.33%</div></div>
          <div class="metric"><div class="lb">当前剩余净值</div><div class="nm r" id="c37-m3">0% 💥 爆仓!</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c37-cv1"></canvas></div>
        <div class="legend" id="c37-leg1">
          <span><i class="dot" style="background:#c5221f"></i>高杠杆下剩余自有资本（跌穿 0% 即强制清算破产）</span>
          <span><i class="dot" style="background:#137333"></i>无杠杆（1倍）自有资本对照</span>
        </div>
        <div class="insight r" id="c37-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏛️ 经典惨案点选档案 & 杠杆控制台</h3></div>
        <div class="seg">
          <button class="sb on" data-c37v="lev">💥 杠杆灭顶曲线</button>
          <button class="sb" data-c37v="bars">📊 8大惨案亏损对比图</button>
        </div>
        <div class="chips">
          <button class="chip play" data-c37case="ltcm">📉 LTCM ($46亿 · 30×)</button>
          <button class="chip" data-c37case="socgen">🏦 兴业银行 ($70亿)</button>
          <button class="chip" data-c37case="whale">🐋 伦敦鲸 ($60亿)</button>
          <button class="chip" data-c37case="barings">👑 霸菱银行 ($10亿)</button>
          <button class="chip" data-c37case="orange">🍊 橘子郡 ($20亿)</button>
          <button class="chip" data-c37case="mg">🛢️ 德国金属 ($13亿)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚖️ 杠杆倍数 L（总资产 / 自有资本）</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c37-lv">30 倍</span></div><input type="range" id="c37-lev" min="1" max="40" step="1" value="30"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📉 市场逆向波动幅度 ΔP（拖过 1/L 看清零！）</span><span class="val-pill" id="c37-mv">-3.5%</span></div><input type="range" id="c37-move" min="0" max="15" step="0.1" value="3.5"></div>
        <div class="step-card" id="c37-casebox"><div class="step-badge">!</div><div id="c37-casetxt"></div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: RISK GOVERNANCE RADAR & REDLINE DETECTOR -->
  <section id="c37-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>金融机构衍生品风控五维自检雷达（红线扫描）</h3>
          <span class="scrub-chip">👆 左右滑动模拟外部压力冲击</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">综合风控健康分</div><div class="nm b" id="c37-r1">82 / 100</div></div>
          <div class="metric"><div class="lb">最弱致命木桶短板</div><div class="nm a" id="c37-r2">流动性缓冲</div></div>
          <div class="metric"><div class="lb">机构爆雷风险评级</div><div class="nm g" id="c37-r3">🟢 低风险</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c37-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#1a73e8"></i>你的机构当前 5 维风控轮廓</span>
          <span><i class="dot" style="background:#c5221f"></i>触发爆雷红线（单项低于 40 分即拉响警报）</span>
        </div>
        <div class="insight g" id="c37-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🛡️ 5 大风控铁律自检（一键加载历史教训）</h3></div>
        <div class="chips">
          <button class="chip play" id="c37-pre-good">🏦 现代巴塞尔合规银行</button>
          <button class="chip" id="c37-pre-barings">👑 1995 霸菱银行</button>
          <button class="chip" id="c37-pre-ltcm">📉 1998 LTCM</button>
          <button class="chip" id="c37-pre-2008">💥 2008 雷曼 / AIG</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧱 1. 前中后台严格隔离（防流氓交易员）</span><span class="val-pill" id="c37-d1v">85 分</span></div><input type="range" id="c37-d1" min="0" max="100" step="5" value="85"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⚖️ 2. 杠杆上限与集中度控制</span><span class="val-pill" id="c37-d2v">80 分</span></div><input type="range" id="c37-d2" min="0" max="100" step="5" value="80"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 3. 极端情景分析与压力测试</span><span class="val-pill" id="c37-d3v">75 分</span></div><input type="range" id="c37-d3" min="0" max="100" step="5" value="75"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💧 4. 流动性缓冲（拒绝短借长贷）</span><span class="val-pill" id="c37-d4v">80 分</span></div><input type="range" id="c37-d4" min="0" max="100" step="5" value="80"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎁 5. 长期递延激励与严格罚则</span><span class="val-pill" id="c37-d5v">85 分</span></div><input type="range" id="c37-d5" min="0" max="100" step="5" value="85"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    const CASES = [
      { id: 'socgen',  name: '兴业银行',   year: 2008, loss: 70, lev: 20, move: 5.5, who: '热罗姆·凯维埃尔', desc: '曾任中后台风控，熟知漏洞；伪造虚假对冲单偷偷建仓 500 亿欧元欧洲股指期货多头，2008年1月强平巨亏 70 亿美元。' },
      { id: 'whale',   name: '摩根大通伦敦鲸', year: 2012, loss: 60, lev: 15, move: 6.0, who: 'CIO 交易台', desc: '本该做风险对冲的部门在 CDX 信用指数上越赌越大、仓位畸形且临时篡改 VaR 模型掩盖风险，遭对冲基金围猎巨亏 60 亿美元。' },
      { id: 'amaranth',name: 'Amaranth',    year: 2006, loss: 60, lev: 12, move: 8.5, who: '布莱恩·亨特', desc: '彻底违背分散化原则，将巨额资金高杠杆单押天然气跨月价差，短短数周遭遇反季节行情蒸发 60 亿美元清盘。' },
      { id: 'ltcm',    name: 'LTCM',       year: 1998, loss: 46, lev: 30, move: 3.5, who: '诺奖得主梦之队', desc: '用 25–30 倍极致杠杆做国债流动性收敛套利；1998 俄罗斯违约引发“择优而栖”+全华尔街拥挤踩踏，仅 3.3% 逆向波动就逼近清零，联储组织 14 家大行救助。' },
      { id: 'ubs',     name: '瑞银集团',   year: 2011, loss: 23, lev: 18, move: 5.0, who: '阿多波里', desc: 'ETF 交易员擅自开展高杠杆股指方向性投机并伪造对冲记录，暴露前台风控形同虚设，亏损 23 亿美元。' },
      { id: 'orange',  name: '橘子郡',     year: 1994, loss: 20, lev: 10, move: 10.5, who: '罗伯特·西特仑', desc: '加州市政资金主管借钱加杠杆狂买反向浮息债赌利率不涨；前期盈利令政客纵容超额，1994 美联储加息瞬间亏损 20 亿美元致市政破产。' },
      { id: 'mg',      name: '德国金属MG', year: 1993, loss: 13, lev: 14, move: 7.5, who: 'MG 能源部门', desc: '用短期原油期货滚动对冲 5–10 年供油合同；油价暴跌时每日追保抽干现金流，被迫底部斩仓实亏 13 亿美元。' },
      { id: 'barings', name: '霸菱银行',   year: 1995, loss: 10, lev: 25, move: 4.5, who: '尼克·李森', desc: '同时兼任新加坡前台交易与后台清算主管！在日经225上狂卖跨式期权并把巨亏藏进“88888 误差账户”，神户地震一击击垮 200 年老牌银行。' }
    ];

    let view1 = 'lev';
    let activeCase = CASES.find(c => c.id === 'ltcm');
    let stressShift = 0; // scrub on radar canvas adds external crisis shock 0..25 pts

    function drawTab1() {
      const L = +$('c37-lev').value;
      const move = +$('c37-move').value; // adverse % move (positive number)
      ['c37-lev', 'c37-move'].forEach(id => paintRange($(id)));

      const wipeoutPct = 100 / L;
      const eqRemain = Math.max(0, 100 - L * move);
      const isWiped = L * move >= 100;

      $('c37-lv').textContent = `${L} 倍`;
      $('c37-mv').textContent = `-${move.toFixed(1)}%`;
      $('c37-m1').textContent = `${L} 倍`;
      $('c37-m2').textContent = `-${wipeoutPct.toFixed(2)}%`;
      $('c37-m3').textContent = isWiped ? '0% 💥 净值归零爆仓!' : `${eqRemain.toFixed(1)}%`;
      $('c37-m3').className = 'nm ' + (isWiped ? 'r' : (eqRemain < 35 ? 'a' : 'g'));

      $('c37-casetxt').innerHTML = `<b>📌 ${activeCase.name}（${activeCase.year} · 亏 $${activeCase.loss} 亿 · ${activeCase.who}）：</b>${activeCase.desc}`;

      const st = $('c37-story1');
      if (view1 === 'lev') {
        $('c37-t1').textContent = '杠杆灭顶曲线：自有资本如何被微小逆向波动瞬间清零';
        $('c37-sc1').textContent = '👆 左右滑动逆向波动幅度 ΔP';
        $('c37-leg1').innerHTML = `<span><i class="dot" style="background:#c5221f"></i>${L}倍杠杆下剩余自有资本（死线 -${wipeoutPct.toFixed(2)}%）</span><span><i class="dot" style="background:#137333"></i>1倍无杠杆自有资本对照</span>`;
        if (isWiped) {
          st.className = 'insight r';
          st.innerHTML = `<b>💥 爆仓清零！</b>在 <b>${L} 倍杠杆</b>下，标的资产只要朝不利方向跌区区 <b>-${wipeoutPct.toFixed(2)}%</b>（当前设定 -${move.toFixed(1)}%），你的 100% 自有本金就彻底蒸发！即便长期方向是对的（如 LTCM 赌价差收敛），你也撑不到春天就被银行强平出局！`;
        } else {
          st.className = eqRemain < 40 ? 'insight a' : 'insight g';
          st.innerHTML = `<b>⚖️ 杠杆放大器体检：</b>市场逆向波动 -${move.toFixed(1)}%，无杠杆本金还剩 ${(100 - move).toFixed(1)}%，但 <b>${L} 倍杠杆</b>已吞掉 <b>${(L * move).toFixed(1)}%</b> 本金（剩余 ${eqRemain.toFixed(1)}%）。再逆向跌 <b>${Math.max(0, wipeoutPct - move).toFixed(2)}%</b> 就会触发爆仓死线！`;
        }

        const { ctx: x, w, h: H } = prepCanvas('c37-cv1');
        const P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
        const xMin = 0, xMax = 15, yMin = 0, yMax = 105;
        const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
        const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        [0, 25, 50, 75, 100].forEach(v => {
          const yy = Y(v);
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v + '%', P.l - 6, yy + 4);
        });
        [0, 3, 6, 9, 12, 15].forEach(v => {
          x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText('-' + v + '%', X(v), H - P.b + 16);
        });

        // Danger wipeout zone beyond 1/L
        if (wipeoutPct < xMax) {
          x.fillStyle = 'rgba(197,34,31,0.09)';
          x.fillRect(X(wipeoutPct), P.t, w - P.r - X(wipeoutPct), ph);
          x.strokeStyle = '#c5221f'; x.setLineDash([4, 4]); x.lineWidth = 1.6;
          x.beginPath(); x.moveTo(X(wipeoutPct), P.t); x.lineTo(X(wipeoutPct), H - P.b); x.stroke(); x.setLineDash([]);
          x.fillStyle = '#c5221f'; x.font = '600 10.5px -apple-system, sans-serif'; x.textAlign = 'left';
          x.fillText(`爆仓死线 -${wipeoutPct.toFixed(1)}%`, Math.min(w - P.r - 92, X(wipeoutPct) + 5), P.t + 14);
        }

        // 1x unleveraged line
        x.strokeStyle = '#137333'; x.lineWidth = 2.2; x.setLineDash([5, 4]);
        x.beginPath(); x.moveTo(X(0), Y(100)); x.lineTo(X(15), Y(85)); x.stroke(); x.setLineDash([]);

        // Leveraged equity curve
        x.strokeStyle = '#c5221f'; x.lineWidth = 3.2;
        x.beginPath();
        x.moveTo(X(0), Y(100));
        if (wipeoutPct <= xMax) {
          x.lineTo(X(wipeoutPct), Y(0));
          x.lineTo(X(xMax), Y(0));
        } else {
          x.lineTo(X(xMax), Y(100 - L * xMax));
        }
        x.stroke();

        // Active scrubbed dot
        const cx = X(move), cy = Y(eqRemain);
        x.strokeStyle = 'rgba(197,34,31,0.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
        x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = 'rgba(197,34,31,0.22)'; x.beginPath(); x.arc(cx, cy, 12, 0, 6.29); x.fill();
        x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cy, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();

        drawPill(x, cx, cy, isWiped ? `逆向 -${move.toFixed(1)}% → 已清零爆仓!` : `逆向 -${move.toFixed(1)}% → 剩 ${eqRemain.toFixed(1)}%`, w, P.l, P.r, '#c5221f');
      } else {
        // BAR CHART OF 8 FAMOUS LOSSES
        $('c37-t1').textContent = '历史 8 大衍生品巨亏惨案对比（单位：亿美元）';
        $('c37-sc1').textContent = '👆 左右滑动选中惨案查看档案';
        $('c37-leg1').innerHTML = `<span><i class="dot" style="background:#c5221f"></i>当前选中惨案（${activeCase.name} · $${activeCase.loss}亿）</span><span><i class="dot" style="background:#8ab4f8"></i>其余历史经典惨案</span>`;
        st.className = 'insight a';
        st.innerHTML = `<b>🏛️ ${activeCase.name}（${activeCase.year} 年 · 亏损 $${activeCase.loss} 亿美元）：</b>${activeCase.desc}`;

        const { ctx: x, w, h: H } = prepCanvas('c37-cv1');
        const P = { l: 48, r: 16, t: 24, b: 44 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
        const yMax = 80;
        const Y = v => P.t + (yMax - v) / yMax * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        [0, 20, 40, 60, 80].forEach(v => {
          const yy = Y(v);
          x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v + '亿', P.l - 6, yy + 4);
        });

        const n = CASES.length, slot = pw / n, bw = Math.min(34, slot * 0.62);
        CASES.forEach((c, idx) => {
          const cx = P.l + slot * (idx + 0.5);
          const bh = (c.loss / yMax) * ph;
          const isSel = c.id === activeCase.id;
          x.fillStyle = isSel ? '#c5221f' : '#8ab4f8';
          x.beginPath();
          const rx = cx - bw / 2, ry = H - P.b - bh;
          x.roundRect ? x.roundRect(rx, ry, bw, bh, [6, 6, 0, 0]) : x.rect(rx, ry, bw, bh);
          x.fill();

          x.fillStyle = isSel ? '#c5221f' : '#444746';
          x.font = isSel ? '700 11px -apple-system, sans-serif' : '600 10.5px -apple-system, sans-serif';
          x.textAlign = 'center';
          x.fillText(`$${c.loss}亿`, cx, ry - 6);
          x.fillText(c.name.slice(0, 4), cx, H - P.b + 15);
          x.fillStyle = '#747775'; x.font = '10px -apple-system, sans-serif';
          x.fillText(c.year, cx, H - P.b + 29);
        });
      }
    }

    // ===== TAB 2: 5-AXIS RISK GOVERNANCE RADAR =====
    const DIMS = [
      { id: 'c37-d1', vid: 'c37-d1v', label: '前中后台隔离' },
      { id: 'c37-d2', vid: 'c37-d2v', label: '杠杆上限控制' },
      { id: 'c37-d3', vid: 'c37-d3v', label: '极端压力测试' },
      { id: 'c37-d4', vid: 'c37-d4v', label: '流动性缓冲' },
      { id: 'c37-d5', vid: 'c37-d5v', label: '长期递延激励' }
    ];

    function drawRadar() {
      const rawScores = DIMS.map(d => {
        const el = $(d.id);
        paintRange(el);
        const v = +el.value;
        $(d.vid).textContent = `${v} 分`;
        return v;
      });
      const scores = rawScores.map(v => Math.max(0, v - stressShift));
      const avg = scores.reduce((a, b) => a + b, 0) / 5;
      const minVal = Math.min(...scores);
      const minIdx = scores.indexOf(minVal);
      const redCount = scores.filter(v => v < 40).length;

      $('c37-r1').textContent = `${avg.toFixed(0)} / 100${stressShift > 0 ? ` (压测-${stressShift})` : ''}`;
      $('c37-r2').textContent = `${DIMS[minIdx].label} (${minVal}分)`;
      $('c37-r2').className = 'nm ' + (minVal < 40 ? 'r' : (minVal < 65 ? 'a' : 'g'));

      const r3 = $('c37-r3');
      const st = $('c37-story2');
      if (minVal < 25 || avg < 45) {
        r3.textContent = '🔴 极高爆雷风险!'; r3.className = 'nm r';
        st.className = 'insight r';
        st.innerHTML = `<b>🚨 触发致命红线（${redCount} 项跌破 40 分）！</b>木桶短板 <b>“${DIMS[minIdx].label}”</b> 仅剩 <b>${minVal} 分</b>！风控遵循“木桶效应”——哪怕其余四项拿满分，只要前中后台不隔离（霸菱银行）或流动性枯竭（LTCM/雷曼），一次黑天鹅就足以让百年金融机构一夜覆灭！`;
      } else if (minVal < 45 || avg < 70) {
        r3.textContent = '🟠 中度隐患警告'; r3.className = 'nm a';
        st.className = 'insight a';
        st.innerHTML = `<b>⚠️ 存在风控薄弱环节：</b>综合得分 <b>${avg.toFixed(0)}</b>，最弱维度为 <b>“${DIMS[minIdx].label}”（${minVal} 分）</b>。正常牛市时看起来风平浪静，但一旦遇到极端行情（可直接在雷达图上向右拖动加压测试！），该短板极易成为爆雷突破口。`;
      } else {
        r3.textContent = '🟢 稳健安全'; r3.className = 'nm g';
        st.className = 'insight g';
        st.innerHTML = `<b>✅ 五维防线均衡稳固（综合 ${avg.toFixed(0)} 分）：</b>前中后台独立、杠杆克制、常做压力测试且具备长周期递延激励！${stressShift > 0 ? `即便叠加 <b>-${stressShift} 分</b>危机压力冲击，全维度仍守住红线！` : '试着在雷达图上左右滑动施加危机压力测试，或点击上方历史惨案一键体检。'}`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c37-cv2');
      const cx = w / 2, cy = H / 2 + 8;
      const R = Math.min(w * 0.34, H * 0.38);
      const ang = i => -Math.PI / 2 + (i * 2 * Math.PI) / 5;

      // Concentric pentagons (20, 40, 60, 80, 100)
      [20, 40, 60, 80, 100].forEach(lvl => {
        const rr = R * lvl / 100;
        x.beginPath();
        for (let i = 0; i < 5; i++) {
          const px = cx + rr * Math.cos(ang(i)), py = cy + rr * Math.sin(ang(i));
          i ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        x.closePath();
        x.strokeStyle = lvl === 40 ? 'rgba(197,34,31,0.65)' : '#e2e8f0';
        x.lineWidth = lvl === 40 ? 1.8 : 1.1;
        if (lvl === 40) x.setLineDash([4, 3]);
        x.stroke();
        x.setLineDash([]);
      });

      // Spokes & axis labels
      DIMS.forEach((d, i) => {
        const a = ang(i);
        const ex = cx + R * Math.cos(a), ey = cy + R * Math.sin(a);
        x.strokeStyle = '#e2e8f0'; x.lineWidth = 1;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(ex, ey); x.stroke();

        const lx = cx + (R + 22) * Math.cos(a), ly = cy + (R + 18) * Math.sin(a);
        x.fillStyle = scores[i] < 40 ? '#c5221f' : '#3c4043';
        x.font = scores[i] < 40 ? '700 11.5px -apple-system, sans-serif' : '600 11px -apple-system, sans-serif';
        x.textAlign = Math.cos(a) > 0.25 ? 'left' : (Math.cos(a) < -0.25 ? 'right' : 'center');
        x.fillText(`${d.label} ${scores[i]}`, lx, ly + 4);
      });

      // Redline polygon fill (40)
      x.fillStyle = 'rgba(197,34,31,0.06)';
      x.beginPath();
      for (let i = 0; i < 5; i++) {
        const px = cx + R * 0.4 * Math.cos(ang(i)), py = cy + R * 0.4 * Math.sin(ang(i));
        i ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.closePath(); x.fill();

      // Current score polygon
      const polyCol = minVal < 25 || avg < 45 ? '#c5221f' : (minVal < 45 || avg < 70 ? '#e37400' : '#1a73e8');
      const fillCol = minVal < 25 || avg < 45 ? 'rgba(197,34,31,0.22)' : (minVal < 45 || avg < 70 ? 'rgba(227,116,0,0.20)' : 'rgba(26,115,232,0.20)');
      x.fillStyle = fillCol;
      x.strokeStyle = polyCol; x.lineWidth = 2.6;
      x.beginPath();
      scores.forEach((sc, i) => {
        const rr = R * sc / 100;
        const px = cx + rr * Math.cos(ang(i)), py = cy + rr * Math.sin(ang(i));
        i ? x.lineTo(px, py) : x.moveTo(px, py);
      });
      x.closePath(); x.fill(); x.stroke();

      // Vertex dots
      scores.forEach((sc, i) => {
        const rr = R * sc / 100;
        const px = cx + rr * Math.cos(ang(i)), py = cy + rr * Math.sin(ang(i));
        x.fillStyle = sc < 40 ? '#c5221f' : polyCol;
        x.beginPath(); x.arc(px, py, 5, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      });

      // Top status pill
      drawPill(x, cx, 32, stressShift > 0 ? `黑天鹅加压冲击 -${stressShift} 分 · 综合 ${avg.toFixed(0)} 分` : `红线警戒圈 = 40 分 · 综合健康分 ${avg.toFixed(0)}`, w, 16, 16, polyCol);
    }

    function setRadar(vals) {
      stressShift = 0;
      vals.forEach((v, i) => { $(DIMS[i].id).value = v; });
      drawRadar();
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c37v]').forEach(btn => {
      btn.onclick = () => {
        view1 = btn.dataset.c37v;
        document.querySelectorAll('[data-c37v]').forEach(b => b.classList.toggle('on', b === btn));
        drawTab1();
      };
    });
    document.querySelectorAll('[data-c37case]').forEach(btn => {
      btn.onclick = () => {
        const found = CASES.find(c => c.id === btn.dataset.c37case);
        if (!found) return;
        activeCase = found;
        $('c37-lev').value = found.lev;
        $('c37-move').value = found.move;
        document.querySelectorAll('[data-c37case]').forEach(b => b.classList.toggle('play', b === btn));
        drawTab1();
      };
    });
    ['c37-lev', 'c37-move'].forEach(id => $(id).oninput = drawTab1);

    // Bind Tab 2
    $('c37-pre-good').onclick = () => setRadar([90, 85, 80, 85, 85]);
    $('c37-pre-barings').onclick = () => setRadar([5, 25, 20, 45, 15]);
    $('c37-pre-ltcm').onclick = () => setRadar([70, 5, 15, 10, 40]);
    $('c37-pre-2008').onclick = () => setRadar([55, 15, 20, 10, 10]);
    DIMS.forEach(d => { $(d.id).oninput = () => { stressShift = 0; drawRadar(); }; });

    // Direct touch scrubbing on both canvases
    bindChartScrub('c37-cv1', () => {
      if (view1 === 'lev') return { padL: 52, padR: 16, min: 0, max: 15, step: 0.1 };
      return { padL: 48, padR: 16, min: 0, max: CASES.length - 1, step: 1 };
    }, v => {
      if (view1 === 'lev') {
        $('c37-move').value = v;
        drawTab1();
      } else {
        const idx = Math.round(v);
        if (CASES[idx]) {
          activeCase = CASES[idx];
          $('c37-lev').value = activeCase.lev;
          $('c37-move').value = activeCase.move;
          document.querySelectorAll('[data-c37case]').forEach(b => b.classList.toggle('play', b.dataset.c37case === activeCase.id));
          drawTab1();
        }
      }
    });
    bindChartScrub('c37-cv2', () => ({ padL: 24, padR: 24, min: 0, max: 25, step: 1 }), v => {
      stressShift = Math.round(v);
      drawRadar();
    });

    this.onResize = () => { drawTab1(); drawRadar(); };
    this.onResize();
  }
};
