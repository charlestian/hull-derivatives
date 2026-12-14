// 第16章：雇员股票期权（提前行权倍数模型估值对比 + 股权稀释效应模拟器）
window.LAB_CHAPTERS.ch16 = {
  badge: "2个实验",
  shortTitle: "第16章 · 雇员股票期权",
  html: `
  <div class="ch-banner">
    <h2>第16章 · 雇员股票期权（ESO）</h2>
    <p>为什么员工总爱提前行权？用 Hull-White 二叉树直击“早变现”带来的价值折价，并量化新发期权对股价的稀释冲击</p>
  </div>
  <div class="tabs">
    <button class="tab on" data-t="c16-p1">① 提前行权倍数模型对比（16.4）</button>
    <button class="tab" data-t="c16-p2">② 股权稀释效应模拟器（16.4.5）</button>
  </div>

  <!-- TAB 1: HULL-WHITE EXERCISE MULTIPLE MODEL -->
  <section id="c16-p1" class="pane on">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>标准 10 年 BSM 价值 vs 真实 ESO 估值（S₀=K=$40）</h3>
          <span class="scrub-chip">👆 左右滑动提前行权倍数 M</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">标准10年BSM价</div><div class="nm" id="c16-kbsm">$18.88</div></div>
          <div class="metric"><div class="lb">真实ESO估值</div><div class="nm b" id="c16-keso">$12.40</div></div>
          <div class="metric"><div class="lb">提前行权+离职折价</div><div class="nm r" id="c16-kdisc">-34.3%</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c16-cv1"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>标准 10 年欧式 BSM 价值（假设绝不提前行权）</span>
          <span><i class="dot" style="background:#1a73e8"></i>Hull-White 真实 ESO 估值（随倍数 M 变化）</span>
          <span><i class="dot" style="background:rgba(197,34,31,.25)"></i>不可转让导致的价值折损</span>
        </div>
        <div class="insight" id="c16-story1"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>🏢 Hull-White 二叉树模型调参（10年期平值期权）</h3></div>
        <div class="chips">
          <button class="chip play" id="c16-pre1">📘 典型员工 (M=2.0, 归属3年)</button>
          <button class="chip" id="c16-pre2">💸 急于变现买房 (M=1.3)</button>
          <button class="chip" id="c16-pre3">💎 坚定长期持有 (M=3.0, 低离职)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>🎯 提前行权触发倍数 M（股价≥M·K即行权）</span><span class="val-pill" id="c16-mv">2.00 倍 ($80)</span></div><input type="range" id="c16-m" min="1.2" max="3.0" step="0.05" value="2.00"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🔒 归属期 / 等待期（年内不可行权）</span><span class="val-pill" id="c16-vv">3.0 年</span></div><input type="range" id="c16-v" min="0" max="5" step="0.5" value="3.0"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🚪 员工年化离职率 e</span><span class="val-pill" id="c16-ev">5%</span></div><input type="range" id="c16-e" min="0" max="15" step="1" value="5"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>🌪️ 股票年化波动率 σ</span><span class="val-pill" id="c16-sigv">30%</span></div><input type="range" id="c16-sig" min="15" max="60" step="1" value="30"></div>
        <div class="step-card"><div class="step-badge">!</div><div><b>直觉要点：</b>普通期权越晚行权越值钱；但员工不能把 ESO 卖给市场，为了落袋为安和分散风险，往往在股价涨到 <b>M = 1.5–2.2 倍</b>时就提前行权，导致公司真实授予成本远低于 10 年期标准 BSM！</div></div>
      </div>
    </div>
  </section>

  <!-- TAB 2: EQUITY DILUTION SIMULATOR -->
  <section id="c16-p2" class="pane">
    <div class="g-grid">
      <div class="card">
        <div class="card-hd">
          <h3>稀释因子 N/(N+M) 对单份期权与股价的压缩效应</h3>
          <span class="scrub-chip">👆 左右滑动新发期权占比 M/N</span>
        </div>
        <div class="metrics">
          <div class="metric"><div class="lb">稀释因子 N/(N+M)</div><div class="nm a" id="c16-dfac">83.3%</div></div>
          <div class="metric"><div class="lb">稀释后单份期权价</div><div class="nm b" id="c16-dopt">$5.87</div></div>
          <div class="metric"><div class="lb">公告后预期股价</div><div class="nm g" id="c16-dstk">$38.83</div></div>
        </div>
        <div class="canvas-wrap"><canvas id="c16-cv2"></canvas></div>
        <div class="legend">
          <span><i class="dot" style="background:#9aa0a6"></i>未考虑稀释的标准 BSM 单份价值</span>
          <span><i class="dot" style="background:#1a73e8"></i>考虑增发稀释后的真实单份成本 N/(N+M)·c</span>
        </div>
        <div class="insight" id="c16-story2"></div>
      </div>

      <div class="card">
        <div class="card-hd"><h3>📉 新发权证 / ESO 股权稀释模拟器</h3></div>
        <div class="chips">
          <button class="chip play" id="c16-dpre1">📘 书例 15-7 (M/N=20%, K=$60)</button>
          <button class="chip" id="c16-dpre2">🚀 创业公司大期权池 (M/N=35%, 平值)</button>
          <button class="chip" id="c16-dpre3">🏛️ 成熟蓝筹小激励 (M/N=5%)</button>
        </div>
        <div class="ctrl"><div class="ctrl-hd"><span>📊 新发期权占原股本比例 M/N</span><span class="val-pill" style="background:#fef7e0;color:#b06000" id="c16-ratv">20%</span></div><input type="range" id="c16-rat" min="0" max="50" step="1" value="20"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>💵 公告前原股价 S₀（原总股本 N=100万股）</span><span class="val-pill" id="c16-dsv">$40.0</span></div><input type="range" id="c16-ds" min="20" max="80" step="1" value="40"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>📌 期权执行价格 K</span><span class="val-pill" id="c16-dkv">$60.0</span></div><input type="range" id="c16-dk" min="20" max="80" step="1" value="60"></div>
        <div class="ctrl"><div class="ctrl-hd"><span>⏱️ 期权有效期 T（年，r=3%, σ=30%）</span><span class="val-pill" id="c16-dtv">5.0 年</span></div><input type="range" id="c16-dt" min="1" max="10" step="0.5" value="5.0"></div>
      </div>
    </div>
  </section>
  `,
  init() {
    const $ = id => document.getElementById(id);

    function normCDF(x) {
      const a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
      const sign = x < 0 ? -1 : 1;
      const z = Math.abs(x) / Math.SQRT2;
      const t = 1 / (1 + p * z);
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return 0.5 * (1 + sign * y);
    }
    function bsmCall(S, K, r, sig, T) {
      if (T <= 1e-6) return Math.max(0, S - K);
      const sqrtT = Math.sqrt(T);
      const d1 = (Math.log(S / K) + (r + 0.5 * sig * sig) * T) / (sig * sqrtT);
      const d2 = d1 - sig * sqrtT;
      return S * normCDF(d1) - K * Math.exp(-r * T) * normCDF(d2);
    }

    // Hull-White Binomial Tree for ESO with vesting, exit rate e, and exercise multiple M
    function esoTree(S0, K, r, sig, T, vest, M, exitRate, steps = 64) {
      const dt = T / steps;
      const u = Math.exp(sig * Math.sqrt(dt));
      const d = 1 / u;
      const a = Math.exp(r * dt);
      const p = (a - d) / (u - d);
      const disc = Math.exp(-r * dt);
      const pExit = Math.min(0.95, 1 - Math.exp(-exitRate * dt));

      const vals = new Float64Array(steps + 1);
      for (let j = 0; j <= steps; j++) {
        const S = S0 * Math.pow(u, j) * Math.pow(d, steps - j);
        vals[j] = Math.max(0, S - K);
      }
      for (let i = steps - 1; i >= 0; i--) {
        const t = i * dt;
        const vested = t >= vest - 1e-9;
        for (let j = 0; j <= i; j++) {
          const S = S0 * Math.pow(u, j) * Math.pow(d, i - j);
          const cont = disc * (p * vals[j + 1] + (1 - p) * vals[j]);
          if (!vested) {
            vals[j] = (1 - pExit) * cont; // forfeited on exit during vesting
          } else {
            const exVal = Math.max(0, S - K);
            if (S >= M * K) {
              vals[j] = exVal; // voluntary early exercise at multiple M
            } else {
              vals[j] = (1 - pExit) * cont + pExit * exVal; // forced exercise on exit
            }
          }
        }
      }
      return vals[0];
    }

    // ===== TAB 1: HULL-WHITE EXERCISE MULTIPLE =====
    function drawESO() {
      const M = +$('c16-m').value, vest = +$('c16-v').value, exitRate = +$('c16-e').value / 100, sig = +$('c16-sig').value / 100;
      ['c16-m', 'c16-v', 'c16-e', 'c16-sig'].forEach(id => paintRange($(id)));

      const S0 = 40, K = 40, r = 0.05, T = 10;
      const bsmVal = bsmCall(S0, K, r, sig, T);
      const esoVal = esoTree(S0, K, r, sig, T, vest, M, exitRate, 64);
      const discPct = ((esoVal - bsmVal) / bsmVal) * 100;

      $('c16-mv').textContent = `${M.toFixed(2)} 倍 ($${(M * K).toFixed(0)})`;
      $('c16-vv').textContent = `${vest.toFixed(1)} 年`;
      $('c16-ev').textContent = `${(exitRate * 100).toFixed(0)}%`;
      $('c16-sigv').textContent = `${(sig * 100).toFixed(0)}%`;

      $('c16-kbsm').textContent = '$' + bsmVal.toFixed(2);
      $('c16-keso').textContent = '$' + esoVal.toFixed(2);
      $('c16-kdisc').textContent = `${discPct.toFixed(1)}%`;
      $('c16-kdisc').className = 'nm ' + (discPct < -25 ? 'r' : 'a');

      const st = $('c16-story1');
      st.className = 'insight ' + (M <= 1.5 ? 'r' : (M >= 2.5 ? 'g' : 'a'));
      st.innerHTML = `<b>估值拆解：</b>若按普通 10 年欧式期权算，每份值 <b>$${bsmVal.toFixed(2)}</b>；但考虑 <b>${vest.toFixed(1)} 年归属期</b>、每年 <b>${(exitRate * 100).toFixed(0)}% 离职率</b>，以及股价涨到 <b>$${(M * K).toFixed(0)}（${M.toFixed(2)}倍）</b>就提前行权后，真实 ESO 估值降至 <b>$${esoVal.toFixed(2)}</b>（比 BSM 缩水 <b>${Math.abs(discPct).toFixed(1)}%</b>）！<br>试着把归属期调长：如果离职率高，长归属期会显著压低价值；但如果离职率为 0%，长归属期反而强迫员工晚行权、保护了时间价值！`;

      const { ctx: x, w, h: H } = prepCanvas('c16-cv1'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const mMin = 1.2, mMax = 3.0;
      const pts = [];
      for (let i = 0; i <= 36; i++) {
        const mv = mMin + (mMax - mMin) * i / 36;
        pts.push({ mv, ev: esoTree(S0, K, r, sig, T, vest, mv, exitRate, 50) });
      }
      const yMin = 0, yMax = Math.max(bsmVal * 1.18, 12);
      const X = v => P.l + (v - mMin) / (mMax - mMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(0), P.l - 6, yy + 4);
      }
      [1.2, 1.6, 2.0, 2.5, 3.0].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v.toFixed(1) + 'x', X(v), H - P.b + 16);
      });

      // Shaded discount region between BSM and ESO
      x.fillStyle = 'rgba(197,34,31,.11)';
      x.beginPath();
      x.moveTo(X(mMin), Y(bsmVal)); x.lineTo(X(mMax), Y(bsmVal));
      for (let i = pts.length - 1; i >= 0; i--) x.lineTo(X(pts[i].mv), Y(pts[i].ev));
      x.closePath(); x.fill();

      // BSM horizontal line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(P.l, Y(bsmVal)); x.lineTo(w - P.r, Y(bsmVal)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`标准10年BSM = $${bsmVal.toFixed(2)}`, P.l + 6, Y(bsmVal) - 6);

      // ESO curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      pts.forEach((p, i) => i ? x.lineTo(X(p.mv), Y(p.ev)) : x.moveTo(X(p.mv), Y(p.ev)));
      x.stroke();

      // Current M highlight
      const cx = X(M), cyE = Y(esoVal), cyB = Y(bsmVal);
      x.strokeStyle = 'rgba(197,34,31,.65)'; x.lineWidth = 2.8;
      x.beginPath(); x.moveTo(cx, cyB); x.lineTo(cx, cyE); x.stroke();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cyE, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cyE, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cyE, `M=${M.toFixed(2)}x → ESO $${esoVal.toFixed(2)} (${discPct.toFixed(0)}%)`, w, P.l, P.r, '#1a73e8');
    }

    // ===== TAB 2: EQUITY DILUTION SIMULATOR =====
    function drawDilution() {
      const ratPct = +$('c16-rat').value, S0 = +$('c16-ds').value, K = +$('c16-dk').value, T = +$('c16-dt').value;
      const r = 0.03, sig = 0.30, N = 1_000_000;
      ['c16-rat', 'c16-ds', 'c16-dk', 'c16-dt'].forEach(id => paintRange($(id)));

      const ratio = ratPct / 100; // M / N
      const M = N * ratio;
      const cBSM = bsmCall(S0, K, r, sig, T);
      const factor = 1 / (1 + ratio); // N / (N + M)
      const cDil = factor * cBSM;
      const totCost = M * cDil;
      const sAfter = S0 - (totCost / N);

      $('c16-ratv').textContent = `${ratPct}% (${(M / 1e4).toFixed(0)}万份)`;
      $('c16-dsv').textContent = '$' + S0.toFixed(1);
      $('c16-dkv').textContent = '$' + K.toFixed(1);
      $('c16-dtv').textContent = T.toFixed(1) + ' 年';

      $('c16-dfac').textContent = (factor * 100).toFixed(1) + '%';
      $('c16-dopt').textContent = '$' + cDil.toFixed(2);
      $('c16-dstk').textContent = '$' + sAfter.toFixed(2);
      $('c16-dstk').className = 'nm ' + (S0 - sAfter > 2 ? 'r' : 'g');

      const st = $('c16-story2');
      st.className = 'insight ' + (ratPct >= 25 ? 'a' : 'g');
      st.innerHTML = `<b>股权稀释明细：</b>未稀释的普通欧式看涨价为 <b>$${cBSM.toFixed(2)}</b>。当公司新发占原股本 <b>${ratPct}%</b>（${(M / 1e4).toFixed(0)} 万份）的期权时，稀释因子 N/(N+M) = <b>${(factor * 100).toFixed(1)}%</b>，单份期权真实成本压缩至 <b>$${cDil.toFixed(2)}</b>，总发行成本 <b>$${(totCost / 1e4).toFixed(1)} 万</b>。<br>有效市场会立刻把这笔成本摊到原有 100 万股上，公告瞬间股价预计从 <b>$${S0.toFixed(2)}</b> 回落至 <b>$${sAfter.toFixed(2)}</b>（每股摊薄 -$${(S0 - sAfter).toFixed(2)}）！`;

      const { ctx: x, w, h: H } = prepCanvas('c16-cv2'), P = { l: 52, r: 16, t: 22, b: 32 }, pw = w - P.l - P.r, ph = H - P.t - P.b;
      const xMin = 0, xMax = 50;
      const yMin = 0, yMax = Math.max(cBSM * 1.22, 6);
      const X = v => P.l + (v - xMin) / (xMax - xMin) * pw;
      const Y = v => P.t + (yMax - v) / (yMax - yMin) * ph;

      x.strokeStyle = '#edf2f7'; x.font = '11px -apple-system, sans-serif';
      for (let i = 0; i <= 4; i++) {
        const yy = P.t + ph * i / 4, v = yMax - (yMax - yMin) * i / 4;
        x.beginPath(); x.moveTo(P.l, yy); x.lineTo(w - P.r, yy); x.stroke();
        x.fillStyle = '#747775'; x.textAlign = 'right'; x.fillText('$' + v.toFixed(1), P.l - 6, yy + 4);
      }
      [0, 10, 20, 30, 40, 50].forEach(v => {
        x.fillStyle = '#747775'; x.textAlign = 'center'; x.fillText(v + '%', X(v), H - P.b + 16);
      });

      // Shaded dilution compression region
      x.fillStyle = 'rgba(242,153,0,.13)';
      x.beginPath();
      x.moveTo(X(0), Y(cBSM)); x.lineTo(X(50), Y(cBSM));
      for (let i = 50; i >= 0; i--) x.lineTo(X(i), Y(cBSM / (1 + i / 100)));
      x.closePath(); x.fill();

      // Undiluted BSM line
      x.strokeStyle = '#9aa0a6'; x.lineWidth = 2; x.setLineDash([5, 4]);
      x.beginPath(); x.moveTo(P.l, Y(cBSM)); x.lineTo(w - P.r, Y(cBSM)); x.stroke(); x.setLineDash([]);
      x.fillStyle = '#747775'; x.textAlign = 'left'; x.fillText(`未稀释期权价 = $${cBSM.toFixed(2)}`, P.l + 6, Y(cBSM) - 6);

      // Diluted curve
      x.strokeStyle = '#1a73e8'; x.lineWidth = 3; x.beginPath();
      for (let i = 0; i <= 50; i++) {
        const val = cBSM / (1 + i / 100);
        i ? x.lineTo(X(i), Y(val)) : x.moveTo(X(i), Y(val));
      }
      x.stroke();

      // Current ratio marker
      const cx = X(ratPct), cyD = Y(cDil), cyU = Y(cBSM);
      x.strokeStyle = '#e37400'; x.lineWidth = 2.8;
      x.beginPath(); x.moveTo(cx, cyU); x.lineTo(cx, cyD); x.stroke();
      x.fillStyle = 'rgba(26,115,232,.2)'; x.beginPath(); x.arc(cx, cyD, 12, 0, 6.29); x.fill();
      x.fillStyle = '#1a73e8'; x.beginPath(); x.arc(cx, cyD, 6.2, 0, 6.29); x.fill();
      x.strokeStyle = '#fff'; x.lineWidth = 2.2; x.stroke();
      drawPill(x, cx, cyD, `M/N=${ratPct}% → 单份 $${cDil.toFixed(2)} (股价$${sAfter.toFixed(1)})`, w, P.l, P.r, '#1a73e8');
    }

    // Bind Tab 1
    $('c16-pre1').onclick = () => { $('c16-m').value = 2.00; $('c16-v').value = 3.0; $('c16-e').value = 5; $('c16-sig').value = 30; drawESO(); };
    $('c16-pre2').onclick = () => { $('c16-m').value = 1.30; $('c16-v').value = 2.0; $('c16-e').value = 8; $('c16-sig').value = 30; drawESO(); };
    $('c16-pre3').onclick = () => { $('c16-m').value = 3.00; $('c16-v').value = 3.0; $('c16-e').value = 1; $('c16-sig').value = 30; drawESO(); };
    ['c16-m', 'c16-v', 'c16-e', 'c16-sig'].forEach(id => $(id).oninput = drawESO);

    // Bind Tab 2
    $('c16-dpre1').onclick = () => { $('c16-rat').value = 20; $('c16-ds').value = 40; $('c16-dk').value = 60; $('c16-dt').value = 5.0; drawDilution(); };
    $('c16-dpre2').onclick = () => { $('c16-rat').value = 35; $('c16-ds').value = 40; $('c16-dk').value = 40; $('c16-dt').value = 6.0; drawDilution(); };
    $('c16-dpre3').onclick = () => { $('c16-rat').value = 5; $('c16-ds').value = 50; $('c16-dk').value = 50; $('c16-dt').value = 5.0; drawDilution(); };
    ['c16-rat', 'c16-ds', 'c16-dk', 'c16-dt'].forEach(id => $(id).oninput = drawDilution);

    // Direct touch scrubbing
    bindChartScrub('c16-cv1', () => ({ padL: 52, padR: 16, min: 1.2, max: 3.0, step: 0.05 }), v => { $('c16-m').value = v.toFixed(2); drawESO(); });
    bindChartScrub('c16-cv2', () => ({ padL: 52, padR: 16, min: 0, max: 50, step: 1 }), v => { $('c16-rat').value = v; drawDilution(); });

    this.onResize = () => { drawESO(); drawDilution(); };
    this.onResize();
  }
};
