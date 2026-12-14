// 第8章：证券化与金融危机（ABS与CDO损失瀑布模拟器 + 房价下跌与次贷违约触发演示）
window.LAB_CHAPTERS.ch08 = {
  badge: "2个实验",
  shortTitle: "第8章 · 证券化与金融危机",
  html: `
  <div class="ch-banner">
    <h2>第8章 · 证券化与金融危机</h2>
    <p>亲手滑动底层房贷违约率，目睹 ABS 与 ABS CDO 瀑布层层击穿的恐怖杠杆，并透视 2008 年次贷“寄钥匙走人”负资产螺旋</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c08-p1">① ABS 与 CDO 损失瀑布模拟器（8.1 · 表8-1）</button>
    <button class="tab" data-t="c08-p2">② 房价下跌与次贷违约触发（8.2）</button>
  </div>

  <!-- TAB 1: ABS & ABS CDO WATERFALL -->
  <section id="c08-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3 id="c08-t1title">ABS（80/15/5）→ ABS CDO（65/25/10）损失击穿瀑布</h3>
          <span class="scrub-chip">👆 左右滑动底层房贷损失率 0%–35%</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">ABS 夹层级(BBB)损失</div><div class="nm a" id="c08-kmz">33.3%</div></div>
          <div class="metric"><div class="lb">CDO 夹层级(BBB)损失</div><div class="nm r" id="c08-kcmz">93.3%</div></div>
          <div class="metric"><div class="lb">CDO 优先级("AAA")损失</div><div class="nm g" id="c08-kcsn">0.0%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c08-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>安全未受损本金</span>
          <span><i class="dot" style="background:#c5221f"></i>被违约洪水吞噬的损失比例</span>
        </div>
        <div class="insight r" id="c08-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🌊 次贷违约洪水控制台（精准还原表8-1）</h3></div>
        <div class="seg">
          <button class="sb on" data-c08v1="tower">🏢 双塔瀑布水位实景</button>
          <button class="sb" data-c08v1="cliff">📉 损失悬崖曲线（表8-1）</button>
        </div>
        <div class="chips">
          <button class="chip" id="c08-l4">🟢 4% 仅股权级受损</button>
          <button class="chip play" id="c08-l10">🟡 表8-1: 10% (CDO夹层93%)</button>
          <button class="chip" id="c08-l13">🟠 表8-1: 13% (伪AAA亏28%)</button>
          <button class="chip" id="c08-l20">🔴 表8-1: 20% (CDO全灭!)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔥 底层次级房贷池违约损失率 L</span><span class="val-pill" style="background:#fce8e6;color:#c5221f" id="c08-lv">10.0%</span></div><input type="range" id="c08-l" min="0" max="35" step="0.5" value="10"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🛡️ ABS 股权级厚度（默认 5%）</span><span class="val-pill" id="c08-eqv">5%</span></div><input type="range" id="c08-eq" min="2" max="12" step="1" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🧱 ABS 夹层级厚度（默认 15%）</span><span class="val-pill" id="c08-mzv">15%</span></div><input type="range" id="c08-mz" min="8" max="25" step="1" value="15"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>为什么“再证券化”如此致命？</b>当底层损失从 <b>10% 升到 20%</b> 时，原始 ABS 优先级（AAA）还毫发无伤，但用夹层级拼装的 ABS CDO 的 <b>65% “AAA 级”却瞬间从 0% 暴跌到 100% 清零</b>！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: HOUSE PRICE DROP & SUBPRIME DEFAULT -->
  <section id="c08-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>无追索权次贷：房价下跌 vs 房主净资产与银行亏损</h3>
          <span class="scrub-chip">👆 左右滑动房价涨跌幅 ΔH</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">当前房屋市值</div><div class="nm b" id="c08-khv">22.5 万美元</div></div>
          <div class="metric"><div class="lb">房主决策状态</div><div class="nm r" id="c08-kact">寄钥匙违约!</div></div>
          <div class="metric"><div class="lb">银行实际损失率</div><div class="nm r" id="c08-kbloss">36.8%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c08-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#137333"></i>房主净值（无追索权：最低归零，免费看跌期权）</span>
          <span><i class="dot" style="background:#c5221f"></i>银行违约损失（含法拍折价，传导至 ABS 资产池）</span>
        </div>
        <div class="insight r" id="c08-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏠 2006 次贷借款人画像（购房价 30 万美元）</h3></div>
        <div class="chips">
          <button class="chip play" id="c08-sub">💥 2007 次贷崩盘（5%首付·房价-25%）</button>
          <button class="chip" id="c08-zero">🧨 零首付 NINJA（0%首付·房价-15%）</button>
          <button class="chip" id="c08-safe">🛡️ 传统稳健房贷（25%首付·房价-20%）</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📉 房价涨跌幅 ΔH（初始 30 万美元）</span><span class="val-pill" id="c08-dhv">-25%</span></div><input type="range" id="c08-dh" min="-45" max="25" step="1" value="-25"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💵 购房首付比例（次贷普遍 0%–5%）</span><span class="val-pill" id="c08-dpv">5%（贷款 28.5 万）</span></div><input type="range" id="c08-dp" min="0" max="30" step="1" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔨 违约法拍折价成本（拍卖+空置损毁）</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c08-fcv">20%</span></div><input type="range" id="c08-fc" min="5" max="35" step="5" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📈 诱导利率到期后月供涨幅</span><span class="val-pill" id="c08-tsv">4% → 8.5% (+58%月供)</span></div><input type="range" id="c08-ts" min="4.5" max="11" step="0.5" value="8.5"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);
    let view1 = 'tower';

    function calcWaterfall(L, eqW, mzW) {
      const snW = Math.max(5, 100 - eqW - mzW);
      const absEq = Math.min(100, Math.max(0, L / eqW * 100));
      const absMz = Math.min(100, Math.max(0, (L - eqW) / mzW * 100));
      const absSn = Math.min(100, Math.max(0, (L - eqW - mzW) / snW * 100));
      // Layer 2: ABS CDO built from ABS Mezzanine (Hull Fig 8-3: 65% Senior, 25% Mezz, 10% Equity)
      const cdoEq = Math.min(100, Math.max(0, absMz / 10 * 100));
      const cdoMz = Math.min(100, Math.max(0, (absMz - 10) / 25 * 100));
      const cdoSn = Math.min(100, Math.max(0, (absMz - 35) / 65 * 100));
      return { snW, eqW, mzW, absEq, absMz, absSn, cdoEq, cdoMz, cdoSn };
    }

    // ===== TAB 1: ABS & CDO WATERFALL =====
    function drawWaterfall() {
      const L = +$('c08-l').value, eqW = +$('c08-eq').value, mzW = +$('c08-mz').value;
      ['c08-l', 'c08-eq', 'c08-mz'].forEach(id => paintRange($(id)));

      const r = calcWaterfall(L, eqW, mzW);
      $('c08-lv').textContent = L.toFixed(1) + '%';
      $('c08-eqv').textContent = `${eqW}%`;
      $('c08-mzv').textContent = `${mzW}%`;
      $('c08-kmz').textContent = r.absMz.toFixed(1) + '%';
      $('c08-kmz').className = 'nm ' + (r.absMz > 50 ? 'r' : (r.absMz > 0 ? 'a' : 'g'));
      $('c08-kcmz').textContent = r.cdoMz.toFixed(1) + '%';
      $('c08-kcmz').className = 'nm ' + (r.cdoMz > 50 ? 'r' : (r.cdoMz > 0 ? 'a' : 'g'));
      $('c08-kcsn').textContent = r.cdoSn.toFixed(1) + '%';
      $('c08-kcsn').className = 'nm ' + (r.cdoSn > 20 ? 'r' : (r.cdoSn > 0 ? 'a' : 'g'));

      const st = $('c08-story1');
      if (L <= eqW) {
        st.className = 'insight g';
        st.innerHTML = `<b>🟢 底层损失 ${L.toFixed(1)}% ≤ ABS 股权垫层 (${eqW}%)：</b>损失全被最底层的 ABS 股权级挡住（已亏 ${r.absEq.toFixed(1)}%），ABS 夹层级与 ABS CDO 全部安全！`;
      } else if (r.cdoSn === 0) {
        st.className = 'insight a';
        st.innerHTML = `<b>🟡 洪水漫入 ABS 夹层级（已亏 ${r.absMz.toFixed(1)}%）：</b>ABS 股权级已彻底清零！洪水顺着再证券化管道灌进 ABS CDO：<b>CDO 股权级亏 ${r.cdoEq.toFixed(1)}%、CDO 夹层级狂亏 ${r.cdoMz.toFixed(1)}%</b>，CDO 优先级 AAA 岌岌可危！`;
      } else if (r.absSn === 0) {
        st.className = 'insight r';
        st.innerHTML = `<b>🔴 致命奇观（表8-1 核心）：</b>底层房贷仅亏 <b>${L.toFixed(1)}%</b>，原始 <b>ABS 优先级（AAA）居然一分没亏（0%）</b>；但用夹层级拼出来的 <b>ABS CDO“伪 AAA 级”已被击穿狂亏 ${r.cdoSn.toFixed(1)}%</b>，CDO 夹层与股权早已 100% 归零！`;
      } else {
        st.className = 'insight r';
        st.innerHTML = `<b>💥 全面崩盘（底层损失 ${L.toFixed(1)}%）：</b>ABS CDO 全线 <b>100% 清零</b>，连最厚实的原始 ABS 优先级（AAA）也开始受损（亏损 <b>${r.absSn.toFixed(1)}%</b>）！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c08-cv1'), P = { l: 48, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;

      if (view1 === 'tower') {
        $('c08-t1title').textContent = `双塔瀑布击穿实景（底层房贷损失 L = ${L.toFixed(1)}%）`;

        // Helper to draw a vertical tranche tower
        function drawTower(tx, tw, title, tranches) {
          const ty = P.t + 16, th = ph - 26;
          x.fillStyle = '#1f1f1f'; x.font = '700 12px -apple-system, sans-serif'; x.textAlign = 'center';
          x.fillText(title, tx + tw / 2, P.t + 6);

          let curY = ty;
          tranches.forEach(tr => {
            const hSeg = Math.max(24, (tr.pct / 100) * th);
            // Adjust so total fits nicely
            tr._y = curY; tr._h = hSeg; curY += hSeg;
          });
          // Normalize heights to exact th
          const scale = th / (curY - ty);
          let yPos = ty;
          tranches.forEach(tr => {
            const hh = tr._h * scale;
            // Base green safe background
            x.fillStyle = '#e6f4ea'; x.fillRect(tx, yPos, tw, hh);
            // Red loss water rising from bottom of this tranche
            const lossH = hh * (tr.loss / 100);
            if (lossH > 0) {
              x.fillStyle = tr.loss >= 99.9 ? 'rgba(197,34,31,.82)' : 'rgba(197,34,31,.58)';
              x.fillRect(tx, yPos + hh - lossH, tw, lossH);
            }
            // Border
            x.strokeStyle = '#ffffff'; x.lineWidth = 2; x.strokeRect(tx, yPos, tw, hh);
            x.strokeStyle = '#c4cdd9'; x.lineWidth = 1; x.strokeRect(tx, yPos, tw, hh);

            // Text inside tranche
            const darkTxt = tr.loss > 55 ? '#ffffff' : '#1f1f1f';
            x.fillStyle = darkTxt; x.font = '600 11px -apple-system, sans-serif'; x.textAlign = 'center';
            const cy = yPos + hh / 2 + 4;
            x.fillText(`${tr.name} (${tr.pct}%) · 亏${tr.loss.toFixed(0)}%`, tx + tw / 2, cy);
            tr.midY = yPos + hh / 2; tr.rightX = tx + tw; tr.leftX = tx;
            yPos += hh;
          });
        }

        const towerW = Math.min(175, pw * 0.40);
        const leftX = P.l + 4, rightX = w - P.r - towerW - 4;
        const absTr = [
          { name: 'AAA 优先', pct: r.snW, loss: r.absSn },
          { name: 'BBB 夹层', pct: r.mzW, loss: r.absMz },
          { name: '股权级', pct: r.eqW, loss: r.absEq }
        ];
        const cdoTr = [
          { name: '"AAA"优先', pct: 65, loss: r.cdoSn },
          { name: 'BBB 夹层', pct: 25, loss: r.cdoMz },
          { name: '股权级', pct: 10, loss: r.cdoEq }
        ];

        drawTower(leftX, towerW, '① 第一层：ABS 证券化', absTr);
        drawTower(rightX, towerW, '② 第二层：ABS CDO 再打包', cdoTr);

        // Connecting pipe from ABS Mezzanine to ABS CDO
        const mz = absTr[1];
        const midX = (mz.rightX + rightX) / 2;
        x.strokeStyle = r.absMz > 0 ? '#c5221f' : '#1a73e8';
        x.lineWidth = 2.5; x.setLineDash([4, 3]); x.beginPath();
        x.moveTo(mz.rightX + 3, mz.midY);
        x.bezierCurveTo(midX, mz.midY, midX, P.t + ph / 2, rightX - 5, P.t + ph / 2);
        x.stroke(); x.setLineDash([]);
        // Arrowhead
        x.fillStyle = r.absMz > 0 ? '#c5221f' : '#1a73e8';
        x.beginPath();
        x.moveTo(rightX - 2, P.t + ph / 2);
        x.lineTo(rightX - 10, P.t + ph / 2 - 5);
        x.lineTo(rightX - 10, P.t + ph / 2 + 5);
        x.closePath(); x.fill();

        x.fillStyle = '#5f6368'; x.font = '600 10.5px -apple-system, sans-serif'; x.textAlign = 'center';
        x.fillText('打包 BBB', midX, mz.midY - 8);
        x.fillText('再切三刀', midX, mz.midY + 6);

        // Bottom scrub ruler showing L in [0, 35%]
        const ry = H - 14;
        x.strokeStyle = '#dde3ea'; x.lineWidth = 4; x.lineCap = 'round';
        x.beginPath(); x.moveTo(P.l, ry); x.lineTo(w - P.r, ry); x.stroke();
        const lx = P.l + (L / 35) * pw;
        x.strokeStyle = '#c5221f'; x.beginPath(); x.moveTo(P.l, ry); x.lineTo(lx, ry); x.stroke();
        x.fillStyle = '#c5221f'; x.beginPath(); x.arc(lx, ry, 6, 0, 6.29); x.fill();
        x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        x.fillStyle = '#747775'; x.font = '10.5px -apple-system, sans-serif'; x.textAlign = 'left';
        x.fillText('0%', P.l, ry - 7); x.textAlign = 'right'; x.fillText('35%违约', w - P.r, ry - 7);
      } else {
        $('c08-t1title').textContent = '表8-1 损失悬崖曲线：ABS 优先级 vs ABS CDO“伪AAA”';
        const X = v => P.l + (v / 35) * pw;
        const Y = v => P.t + (100 - v) / 100 * ph;

        x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
        [0, 25, 50, 75, 100].forEach(v => {
          const yy = Y(v); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
          x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText(v + '%', P.l - 6, yy + 4);
        });
        [0, 5, 10, 15, 20, 25, 30, 35].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '%', X(v), H - P.b + 16); });

        const drawCurve = (fn, col, dash) => {
          x.strokeStyle = col; x.lineWidth = 2.6; if (dash) x.setLineDash(dash);
          x.beginPath();
          for (let i = 0; i <= 70; i++) { const lv = 35 * i / 70, val = fn(calcWaterfall(lv, eqW, mzW)); i ? x.lineTo(X(lv), Y(val)) : x.moveTo(X(lv), Y(val)); }
          x.stroke(); x.setLineDash([]);
        };
        drawCurve(o => o.cdoMz, '#f29900', [4, 3]);
        drawCurve(o => o.cdoSn, '#c5221f', null);
        drawCurve(o => o.absSn, '#137333', null);

        const cx = X(L);
        x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
        x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
        const cyC = Y(r.cdoSn), cyA = Y(r.absSn);
        x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cyA, 5, 0, 6.29); x.fill();
        x.fillStyle = '#c5221f'; x.beginPath(); x.arc(cx, cyC, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
        drawPill(x, cx, cyC, `L=${L.toFixed(1)}%: CDO"AAA"亏${r.cdoSn.toFixed(1)}% vs ABS"AAA"亏${r.absSn.toFixed(1)}%`, w, P.l, P.r, '#c5221f');
      }
    }

    // ===== TAB 2: HOUSING BUST & SUBPRIME DEFAULT =====
    function drawHousing() {
      const dh = +$('c08-dh').value, dp = +$('c08-dp').value, fc = +$('c08-fc').value / 100, ts = +$('c08-ts').value;
      ['c08-dh', 'c08-dp', 'c08-fc', 'c08-ts'].forEach(id => paintRange($(id)));

      const H0 = 30.0; // 30万美元房产
      const loan = H0 * (1 - dp / 100);
      const calcAt = d => {
        const hv = H0 * (1 + d / 100);
        const rawEq = hv - loan;
        const defaulted = rawEq < -0.1; // Underwater -> non-recourse strategic default
        const ownerEq = Math.max(0, rawEq);
        const recovery = hv * (1 - fc);
        const bankLoss = defaulted ? Math.max(0, loan - recovery) : 0;
        const bankLossPct = loan > 0 ? (bankLoss / loan * 100) : 0;
        return { hv, rawEq, defaulted, ownerEq, bankLoss, bankLossPct };
      };

      const cur = calcAt(dh);
      // Monthly payment jump ratio from 4% teaser to ts% (30yr mortgage approx)
      const pmt = r => { const m = r / 1200; return m / (1 - Math.pow(1 + m, -360)); };
      const pmtJump = (pmt(ts) / pmt(4.0) - 1) * 100;

      $('c08-dhv').textContent = `${dh >= 0 ? '+' : ''}${dh}%`;
      $('c08-dpv').textContent = `${dp}%（贷款 ${loan.toFixed(1)} 万）`;
      $('c08-fcv').textContent = `${Math.round(fc * 100)}%`;
      $('c08-tsv').textContent = `4% → ${ts.toFixed(1)}% (+${Math.round(pmtJump)}%月供)`;
      $('c08-khv').textContent = `${cur.hv.toFixed(1)} 万美元`;
      $('c08-kact').textContent = cur.defaulted ? '寄钥匙违约!' : '正常还月供';
      $('c08-kact').className = 'nm ' + (cur.defaulted ? 'r' : 'g');
      $('c08-kbloss').textContent = cur.bankLossPct.toFixed(1) + '%';
      $('c08-kbloss').className = 'nm ' + (cur.bankLossPct > 0 ? 'r' : 'g');

      const st = $('c08-story2');
      if (cur.defaulted) {
        st.className = 'insight r';
        st.innerHTML = `<b>🔑 触发无追索权“走人看跌期权”！</b>房子跌到 <b>${cur.hv.toFixed(1)} 万美元</b>，已低于剩余房贷 <b>${loan.toFixed(1)} 万</b>（资不抵债 ${Math.abs(cur.rawEq).toFixed(1)} 万），加上诱导利率到期月供暴涨 <b>+${Math.round(pmtJump)}%</b>，房主果断弃房违约！银行法拍打 ${Math.round((1 - fc) * 100)} 折仅收回 ${(cur.hv * (1 - fc)).toFixed(1)} 万，单笔贷款亏损高达 <b>${cur.bankLossPct.toFixed(1)}%</b>，直接砸穿 ABS 池！`;
      } else {
        st.className = 'insight g';
        st.innerHTML = `<b>🛡️ 首付安全垫守住了违约线！</b>尽管房价变动 ${dh >= 0 ? '+' : ''}${dh}%，房屋市值（${cur.hv.toFixed(1)} 万）仍高于贷款（${loan.toFixed(1)} 万），房主还有 <b>${cur.ownerEq.toFixed(1)} 万美元</b> 正资产，不会轻易弃房，银行损失为 0%。试着把首付拉低到 5% 看看违约门槛有多脆弱！`;
      }

      const { ctx: x, w, h: H } = prepCanvas('c08-cv2'), P = { l: 54, r: 18, t: 24, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = -45, xMax = 25, yMin = -18, yMax = 20; // in 万美元 (bank loss shown negative)
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      [-15, -5, 0, 10, 20].forEach(v => {
        const yy = Y(v); x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText((v > 0 ? '+' : '') + v + '万', P.l - 6, yy + 4);
      });
      [-45, -30, -15, 0, 15, 25].forEach(v => { x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText((v > 0 ? '+' : '') + v + '%', X(v), H - P.b + 16); });

      // Default trigger threshold dh = -dp
      const trig = -dp;
      if (trig >= xMin && trig <= xMax) {
        // Red default zone shading on left
        x.fillStyle = 'rgba(197,34,31,.08)';
        x.fillRect(P.l, P.t, X(trig) - P.l, ph);
        x.strokeStyle = '#c5221f'; x.setLineDash([4, 4]); x.lineWidth = 1.5;
        x.beginPath(); x.moveTo(X(trig), P.t); x.lineTo(X(trig), H - P.b); x.stroke(); x.setLineDash([]);
        x.fillStyle = '#c5221f'; x.textAlign = 'center'; x.fillText(`违约触发线 ΔH=-${dp}%`, X(trig), P.t + 12);
      }

      // Zero line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(P.l, Y(0)); x.lineTo(w - P.r, Y(0)); x.stroke();

      // Homeowner equity curve (call/put kink at -dp)
      x.strokeStyle = '#137333'; x.lineWidth = 2.6; x.beginPath();
      for (let i = 0; i <= 70; i++) { const d = xMin + (xMax - xMin) * i / 70, o = calcAt(d); i ? x.lineTo(X(d), Y(Math.min(yMax, o.ownerEq))) : x.moveTo(X(d), Y(Math.min(yMax, o.ownerEq))); }
      x.stroke();

      // Bank loss curve (plotted downward as negative)
      x.strokeStyle = '#c5221f'; x.lineWidth = 2.6; x.beginPath();
      for (let i = 0; i <= 70; i++) { const d = xMin + (xMax - xMin) * i / 70, o = calcAt(d); i ? x.lineTo(X(d), Y(Math.max(yMin, -o.bankLoss))) : x.moveTo(X(d), Y(Math.max(yMin, -o.bankLoss))); }
      x.stroke();

      // Current marker
      const cx = X(dh), cyO = Y(Math.min(yMax, cur.ownerEq)), cyB = Y(Math.max(yMin, -cur.bankLoss));
      x.strokeStyle = 'rgba(26,115,232,.35)'; x.setLineDash([3, 3]); x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx, P.t); x.lineTo(cx, H - P.b); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#137333'; x.beginPath(); x.arc(cx, cyO, 5.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.8; x.stroke();
      const col = cur.defaulted ? '#c5221f' : '#137333';
      x.fillStyle = col; x.beginPath(); x.arc(cx, cyB, 6.2, 0, 6.29); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 2; x.stroke();
      drawPill(x, cx, cur.defaulted ? cyB : cyO, cur.defaulted ? `违约! 银行亏 ${cur.bankLoss.toFixed(1)}万 (${cur.bankLossPct.toFixed(0)}%)` : `安全 · 房主净值 +${cur.ownerEq.toFixed(1)}万`, w, P.l, P.r, col);
    }

    // Bind Tab 1
    document.querySelectorAll('[data-c08v1]').forEach(b => b.onclick = () => {
      view1 = b.dataset.c08v1;
      document.querySelectorAll('[data-c08v1]').forEach(el => el.classList.toggle('on', el === b));
      drawWaterfall();
    });
    [['c08-l4', 4], ['c08-l10', 10], ['c08-l13', 13], ['c08-l20', 20]].forEach(([id, v]) => {
      $(id).onclick = () => { $('c08-eq').value = 5; $('c08-mz').value = 15; $('c08-l').value = v; drawWaterfall(); };
    });
    ['c08-l', 'c08-eq', 'c08-mz'].forEach(id => $(id).oninput = drawWaterfall);

    // Bind Tab 2
    $('c08-sub').onclick = () => { $('c08-dp').value = 5; $('c08-dh').value = -25; $('c08-fc').value = 20; $('c08-ts').value = 8.5; drawHousing(); };
    $('c08-zero').onclick = () => { $('c08-dp').value = 0; $('c08-dh').value = -15; $('c08-fc').value = 25; $('c08-ts').value = 9.5; drawHousing(); };
    $('c08-safe').onclick = () => { $('c08-dp').value = 25; $('c08-dh').value = -20; $('c08-fc').value = 15; $('c08-ts').value = 5.0; drawHousing(); };
    ['c08-dh', 'c08-dp', 'c08-fc', 'c08-ts'].forEach(id => $(id).oninput = drawHousing);

    // Direct touch scrubbing
    bindChartScrub('c08-cv1', () => ({ padL: 48, padR: 18, min: 0, max: 35, step: 0.5 }), v => { $('c08-l').value = v; drawWaterfall(); });
    bindChartScrub('c08-cv2', () => ({ padL: 54, padR: 18, min: -45, max: 25, step: 1 }), v => { $('c08-dh').value = v; drawHousing(); });

    this.onResize = () => { drawWaterfall(); drawHousing(); };
    this.onResize();
  }
};
