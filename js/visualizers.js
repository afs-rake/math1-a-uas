// Interactive HTML5 Canvas Visualizers for MA1101 Calculus I
// 1. Riemann Sum & Numerical Integration Playground (Ch. 4.2 & 4.6)
// 2. Disk/Washer vs. Cylindrical Shell Slicing Explorer (Ch. 5.2 & 5.3)
// 3. Newton's Law of Cooling / Exponential Curve Explorer (Ch. 6.5)

function getThemeColors() {
  const cs = getComputedStyle(document.documentElement);
  return {
    bg: cs.getPropertyValue('--canvas-bg').trim() || '#0D111A',
    grid: cs.getPropertyValue('--canvas-grid').trim() || 'rgba(148,163,184,0.12)',
    axis: cs.getPropertyValue('--canvas-axis').trim() || 'rgba(226,232,240,0.5)',
    label: cs.getPropertyValue('--canvas-label').trim() || '#94A3B8',
    indigo: cs.getPropertyValue('--indigo').trim() || '#6366F1',
    emerald: cs.getPropertyValue('--emerald').trim() || '#10B981',
    amber: cs.getPropertyValue('--amber').trim() || '#F59E0B',
    rose: cs.getPropertyValue('--rose').trim() || '#F43F5E',
    cyan: cs.getPropertyValue('--cyan').trim() || '#06B6D4',
    text: cs.getPropertyValue('--text').trim() || '#F1F5F9'
  };
}

function setupCanvas(canvas) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(300, Math.floor(rect.width || 720));
  const h = Math.max(240, Math.floor(rect.height || 310));
  if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function drawGridAndAxes(ctx, w, h, pad, xMin, xMax, yMin, yMax, c) {
  const toX = (x) => pad.l + ((x - xMin) / (xMax - xMin)) * (w - pad.l - pad.r);
  const toY = (y) => h - pad.b - ((y - yMin) / (yMax - yMin)) * (h - pad.t - pad.b);

  ctx.fillStyle = c.bg;
  ctx.fillRect(0, 0, w, h);

  // Grid lines
  ctx.strokeStyle = c.grid;
  ctx.lineWidth = 1;
  const xStep = (xMax - xMin) / 6;
  const yStep = (yMax - yMin) / 5;

  ctx.font = '11px "JetBrains Mono", monospace';
  ctx.fillStyle = c.label;

  for (let i = 0; i <= 6; i++) {
    const xv = xMin + i * xStep;
    const px = toX(xv);
    ctx.beginPath();
    ctx.moveTo(px, pad.t);
    ctx.lineTo(px, h - pad.b);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText(xv.toFixed(1).replace(/\.0$/, ''), px, h - pad.b + 16);
  }

  for (let j = 0; j <= 5; j++) {
    const yv = yMin + j * yStep;
    const py = toY(yv);
    ctx.beginPath();
    ctx.moveTo(pad.l, py);
    ctx.lineTo(w - pad.r, py);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(yv.toFixed(1).replace(/\.0$/, ''), pad.l - 8, py + 4);
  }

  // Primary axes
  ctx.strokeStyle = c.axis;
  ctx.lineWidth = 1.5;
  if (yMin <= 0 && yMax >= 0) {
    const y0 = toY(0);
    ctx.beginPath();
    ctx.moveTo(pad.l, y0);
    ctx.lineTo(w - pad.r, y0);
    ctx.stroke();
  }
  if (xMin <= 0 && xMax >= 0) {
    const x0 = toX(0);
    ctx.beginPath();
    ctx.moveTo(x0, pad.t);
    ctx.lineTo(x0, h - pad.b);
    ctx.stroke();
  }

  return { toX, toY };
}

// ============================================================================
// 1. RIEMANN SUM & NUMERICAL INTEGRATION PLAYGROUND (Ch. 4.2 & 4.6)
// ============================================================================
const RIEMANN_FUNCS = {
  inv: {
    label: 'f(x) = 1/x on [1, 3]',
    f: (x) => 1 / x,
    a: 1,
    b: 3,
    yMin: 0,
    yMax: 1.25,
    exact: Math.log(3),
    exactTex: '\\ln 3'
  },
  quad: {
    label: 'f(x) = x² + 1 on [0, 2]',
    f: (x) => x * x + 1,
    a: 0,
    b: 2,
    yMin: 0,
    yMax: 5.6,
    exact: 14 / 3,
    exactTex: '\\frac{14}{3}'
  },
  sine: {
    label: 'f(x) = sin(x) + 1.2 on [0, π]',
    f: (x) => Math.sin(x) + 1.2,
    a: 0,
    b: Math.PI,
    yMin: 0,
    yMax: 2.6,
    exact: 2 + 1.2 * Math.PI,
    exactTex: '2 + 1.2\\pi'
  },
  parabola: {
    label: 'f(x) = 4 − x² on [−1, 2]',
    f: (x) => 4 - x * x,
    a: -1,
    b: 2,
    yMin: 0,
    yMax: 4.6,
    exact: 9,
    exactTex: '9'
  }
};

export function mountRiemannVisualizer(container, renderMath) {
  container.innerHTML = `
    <div class="visualizer-card" data-viz="riemann">
      <div class="viz-header">
        <h3>
          <span class="badge badge-indigo">Interactive Canvas</span>
          Riemann Sum &amp; Numerical Integration Playground
        </h3>
        <span class="muted mono" style="font-size:0.76rem">Ch. 4.2 &amp; 4.6</span>
      </div>

      <div class="viz-controls">
        <div class="control-group">
          <label for="rv-fn">Test Function</label>
          <select id="rv-fn">
            ${Object.entries(RIEMANN_FUNCS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join('')}
          </select>
        </div>
        <div class="control-group">
          <label for="rv-method">Approximation Rule</label>
          <select id="rv-method">
            <option value="left">Left Riemann Sum (Lₙ)</option>
            <option value="right">Right Riemann Sum (Rₙ)</option>
            <option value="midpoint">Midpoint Rule (Mₙ)</option>
            <option value="trapezoid" selected>Trapezoidal Rule (Tₙ)</option>
            <option value="simpson">Simpson's Rule (Sₙ, even n)</option>
          </select>
        </div>
        <div class="control-group">
          <label for="rv-n"><span>Subintervals $n$</span> <span id="rv-n-val" class="mono">6</span></label>
          <input type="range" id="rv-n" min="2" max="30" step="2" value="6">
        </div>
      </div>

      <div class="viz-canvas-wrap">
        <canvas class="viz-canvas" aria-label="Interactive Riemann sum and numerical integration graph"></canvas>
      </div>

      <div class="viz-readout-grid">
        <div class="viz-stat">
          <div class="viz-stat-label">Approximation</div>
          <div class="viz-stat-val" id="rv-approx" style="color:var(--indigo-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Exact Integral</div>
          <div class="viz-stat-val" id="rv-exact" style="color:var(--emerald-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Absolute Error</div>
          <div class="viz-stat-val" id="rv-err" style="color:var(--amber-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Step Width h</div>
          <div class="viz-stat-val" id="rv-h">—</div>
        </div>
      </div>
    </div>
  `;

  const fnSel = container.querySelector('#rv-fn');
  const methodSel = container.querySelector('#rv-method');
  const nSlider = container.querySelector('#rv-n');
  const nValEl = container.querySelector('#rv-n-val');
  const approxEl = container.querySelector('#rv-approx');
  const exactEl = container.querySelector('#rv-exact');
  const errEl = container.querySelector('#rv-err');
  const hEl = container.querySelector('#rv-h');
  const canvas = container.querySelector('canvas');

  function draw() {
    const cfg = RIEMANN_FUNCS[fnSel.value];
    const method = methodSel.value;
    let n = parseInt(nSlider.value, 10);
    if (method === 'simpson' && n % 2 !== 0) {
      n += 1;
      nSlider.value = String(n);
    }
    nSlider.step = method === 'simpson' ? '2' : '1';
    nValEl.textContent = String(n);

    const { a, b, f, yMin, yMax, exact } = cfg;
    const h = (b - a) / n;
    const xPad = (b - a) * 0.12;
    const xMin = a - xPad;
    const xMax = b + xPad;
    const c = getThemeColors();
    const { ctx, w, height } = (() => {
      const s = setupCanvas(canvas);
      return { ctx: s.ctx, w: s.w, height: s.h };
    })();

    const pad = { l: 46, r: 22, t: 20, b: 34 };
    const { toX, toY } = drawGridAndAxes(ctx, w, height, pad, xMin, xMax, yMin, yMax, c);

    // Compute approximation & draw shaded shapes
    let approx = 0;
    const y0 = toY(0);

    ctx.fillStyle = 'rgba(99, 102, 241, 0.26)';
    ctx.strokeStyle = c.indigo;
    ctx.lineWidth = 1.4;

    if (method === 'left' || method === 'right' || method === 'midpoint') {
      for (let i = 0; i < n; i++) {
        const xl = a + i * h;
        const xr = xl + h;
        const xs = method === 'left' ? xl : method === 'right' ? xr : (xl + xr) / 2;
        const fv = f(xs);
        approx += fv * h;

        const px1 = toX(xl);
        const px2 = toX(xr);
        const py = toY(fv);
        ctx.beginPath();
        ctx.rect(px1, Math.min(py, y0), px2 - px1, Math.abs(y0 - py));
        ctx.fill();
        ctx.stroke();

        // Highlight sample dot
        ctx.fillStyle = c.amber;
        ctx.beginPath();
        ctx.arc(toX(xs), py, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(99, 102, 241, 0.26)';
      }
    } else if (method === 'trapezoid') {
      for (let i = 0; i < n; i++) {
        const xl = a + i * h;
        const xr = xl + h;
        const fl = f(xl);
        const fr = f(xr);
        approx += 0.5 * (fl + fr) * h;

        ctx.beginPath();
        ctx.moveTo(toX(xl), y0);
        ctx.lineTo(toX(xl), toY(fl));
        ctx.lineTo(toX(xr), toY(fr));
        ctx.lineTo(toX(xr), y0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (method === 'simpson') {
      // Fit Lagrange quadratic on each pair [x_{2k}, x_{2k+1}, x_{2k+2}]
      for (let k = 0; k < n; k += 2) {
        const x0 = a + k * h;
        const x1 = x0 + h;
        const x2 = x0 + 2 * h;
        const f0 = f(x0);
        const f1 = f(x1);
        const f2 = f(x2);
        approx += (h / 3) * (f0 + 4 * f1 + f2);

        const lagrange = (x) =>
          f0 * ((x - x1) * (x - x2)) / ((x0 - x1) * (x0 - x2)) +
          f1 * ((x - x0) * (x - x2)) / ((x1 - x0) * (x1 - x2)) +
          f2 * ((x - x0) * (x - x1)) / ((x2 - x0) * (x2 - x1));

        ctx.beginPath();
        ctx.moveTo(toX(x0), y0);
        const steps = 28;
        for (let s = 0; s <= steps; s++) {
          const xx = x0 + (2 * h * s) / steps;
          ctx.lineTo(toX(xx), toY(lagrange(xx)));
        }
        ctx.lineTo(toX(x2), y0);
        ctx.closePath();
        ctx.fillStyle = 'rgba(6, 182, 212, 0.25)';
        ctx.strokeStyle = c.cyan;
        ctx.fill();
        ctx.stroke();
      }
    }

    // Draw exact smooth curve f(x) on top
    ctx.strokeStyle = c.emerald;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    const samples = 220;
    for (let s = 0; s <= samples; s++) {
      const xx = xMin + ((xMax - xMin) * s) / samples;
      if (fnSel.value === 'inv' && xx <= 0.15) continue;
      const yy = f(xx);
      if (s === 0) ctx.moveTo(toX(xx), toY(yy));
      else ctx.lineTo(toX(xx), toY(yy));
    }
    ctx.stroke();

    // Update readouts
    const absErr = Math.abs(approx - exact);
    approxEl.textContent = approx.toFixed(6);
    exactEl.textContent = exact.toFixed(6);
    errEl.textContent = absErr < 1e-6 ? '< 0.000001' : absErr.toFixed(6);
    hEl.textContent = h.toFixed(4);
  }

  fnSel.addEventListener('change', draw);
  methodSel.addEventListener('change', draw);
  nSlider.addEventListener('input', draw);

  if (renderMath) renderMath(container);
  draw();
  return draw;
}

// ============================================================================
// 2. DISK/WASHER VS. CYLINDRICAL SHELL SLICING EXPLORER (Ch. 5.2 & 5.3)
// ============================================================================
export function mountVolumeVisualizer(container, renderMath) {
  container.innerHTML = `
    <div class="visualizer-card" data-viz="volume">
      <div class="viz-header">
        <h3>
          <span class="badge badge-cyan">Interactive Canvas</span>
          Disk/Washer vs. Cylindrical Shell Slicing Explorer
        </h3>
        <span class="muted mono" style="font-size:0.76rem">Region: y = √x &amp; y = x² on [0, 1]</span>
      </div>

      <div class="viz-controls">
        <div class="control-group">
          <label for="vv-slice">Representative Slice</label>
          <select id="vv-slice">
            <option value="dx" selected>Vertical Strip (dx)</option>
            <option value="dy">Horizontal Strip (dy)</option>
          </select>
        </div>
        <div class="control-group">
          <label for="vv-axis">Axis of Revolution</label>
          <select id="vv-axis">
            <option value="y=0">x-axis (y = 0)</option>
            <option value="x=0">y-axis (x = 0)</option>
            <option value="y=-0.5">Shifted Horizontal (y = −0.5)</option>
            <option value="x=1.5">Shifted Vertical (x = 1.5)</option>
          </select>
        </div>
        <div class="control-group">
          <label for="vv-pos"><span>Strip Position</span> <span id="vv-pos-val" class="mono">0.50</span></label>
          <input type="range" id="vv-pos" min="0.12" max="0.88" step="0.02" value="0.50">
        </div>
      </div>

      <div class="viz-canvas-wrap">
        <canvas class="viz-canvas" aria-label="Interactive Washer vs Shell slicing diagram"></canvas>
      </div>

      <div class="viz-readout-grid">
        <div class="viz-stat">
          <div class="viz-stat-label">Resulting Method</div>
          <div class="viz-stat-val" id="vv-method" style="color:var(--cyan-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Slice vs. Axis</div>
          <div class="viz-stat-val" id="vv-rel">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Exact Volume</div>
          <div class="viz-stat-val" id="vv-vol" style="color:var(--emerald-text)">—</div>
        </div>
      </div>

      <div class="viz-formula-strip" id="vv-formula"></div>
    </div>
  `;

  const sliceSel = container.querySelector('#vv-slice');
  const axisSel = container.querySelector('#vv-axis');
  const posSlider = container.querySelector('#vv-pos');
  const posValEl = container.querySelector('#vv-pos-val');
  const methodEl = container.querySelector('#vv-method');
  const relEl = container.querySelector('#vv-rel');
  const volEl = container.querySelector('#vv-vol');
  const formulaEl = container.querySelector('#vv-formula');
  const canvas = container.querySelector('canvas');

  const META = {
    'dx|y=0': {
      method: 'Washer Method',
      rel: 'Perpendicular (⊥)',
      vol: '3π/10 ≈ 0.9425',
      tex: '$$V = \\pi\\int_0^1 \\Big[(\\sqrt{x})^2 - (x^2)^2\\Big]\\,dx = \\frac{3\\pi}{10}$$'
    },
    'dy|y=0': {
      method: 'Cylindrical Shells',
      rel: 'Parallel (∥)',
      vol: '3π/10 ≈ 0.9425',
      tex: '$$V = 2\\pi\\int_0^1 y\\,(\\sqrt{y} - y^2)\\,dy = \\frac{3\\pi}{10}$$'
    },
    'dx|x=0': {
      method: 'Cylindrical Shells',
      rel: 'Parallel (∥)',
      vol: '3π/10 ≈ 0.9425',
      tex: '$$V = 2\\pi\\int_0^1 x\\,(\\sqrt{x} - x^2)\\,dx = \\frac{3\\pi}{10}$$'
    },
    'dy|x=0': {
      method: 'Washer Method',
      rel: 'Perpendicular (⊥)',
      vol: '3π/10 ≈ 0.9425',
      tex: '$$V = \\pi\\int_0^1 \\Big[(\\sqrt{y})^2 - (y^2)^2\\Big]\\,dy = \\frac{3\\pi}{10}$$'
    },
    'dx|y=-0.5': {
      method: 'Washer (Shifted)',
      rel: 'Perpendicular (⊥)',
      vol: '19π/30 ≈ 1.9897',
      tex: '$$V = \\pi\\int_0^1 \\Big[(\\sqrt{x} + 0.5)^2 - (x^2 + 0.5)^2\\Big]\\,dx = \\frac{19\\pi}{30}$$'
    },
    'dy|y=-0.5': {
      method: 'Shells (Shifted)',
      rel: 'Parallel (∥)',
      vol: '19π/30 ≈ 1.9897',
      tex: '$$V = 2\\pi\\int_0^1 (y + 0.5)\\,(\\sqrt{y} - y^2)\\,dy = \\frac{19\\pi}{30}$$'
    },
    'dx|x=1.5': {
      method: 'Shells (Shifted)',
      rel: 'Parallel (∥)',
      vol: '7π/10 ≈ 2.1991',
      tex: '$$V = 2\\pi\\int_0^1 (1.5 - x)\\,(\\sqrt{x} - x^2)\\,dx = \\frac{7\\pi}{10}$$'
    },
    'dy|x=1.5': {
      method: 'Washer (Shifted)',
      rel: 'Perpendicular (⊥)',
      vol: '7π/10 ≈ 2.1991',
      tex: '$$V = \\pi\\int_0^1 \\Big[(1.5 - y^2)^2 - (1.5 - \\sqrt{y})^2\\Big]\\,dy = \\frac{7\\pi}{10}$$'
    }
  };

  function draw() {
    const slice = sliceSel.value;
    const axis = axisSel.value;
    const t = parseFloat(posSlider.value);
    posValEl.textContent = t.toFixed(2);

    const c = getThemeColors();
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = { l: 46, r: 28, t: 22, b: 34 };
    const { toX, toY } = drawGridAndAxes(ctx, w, h, pad, -0.3, 1.8, -0.7, 1.3, c);

    // Fill bounded region between y = x^2 and y = sqrt(x)
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) {
      const x = i / 80;
      const px = toX(x);
      const py = toY(Math.sqrt(x));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    for (let i = 80; i >= 0; i--) {
      const x = i / 80;
      ctx.lineTo(toX(x), toY(x * x));
    }
    ctx.closePath();
    ctx.fillStyle = 'rgba(99, 102, 241, 0.20)';
    ctx.fill();

    // Curve strokes
    ctx.strokeStyle = c.indigo;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      if (i === 0) ctx.moveTo(toX(x), toY(Math.sqrt(x)));
      else ctx.lineTo(toX(x), toY(Math.sqrt(x)));
    }
    ctx.stroke();

    ctx.strokeStyle = c.emerald;
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const x = i / 100;
      if (i === 0) ctx.moveTo(toX(x), toY(x * x));
      else ctx.lineTo(toX(x), toY(x * x));
    }
    ctx.stroke();

    // Draw Axis of Revolution
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = c.rose;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    if (axis === 'y=0') {
      ctx.moveTo(pad.l, toY(0));
      ctx.lineTo(w - pad.r, toY(0));
    } else if (axis === 'y=-0.5') {
      ctx.moveTo(pad.l, toY(-0.5));
      ctx.lineTo(w - pad.r, toY(-0.5));
    } else if (axis === 'x=0') {
      ctx.moveTo(toX(0), pad.t);
      ctx.lineTo(toX(0), h - pad.b);
    } else {
      ctx.moveTo(toX(1.5), pad.t);
      ctx.lineTo(toX(1.5), h - pad.b);
    }
    ctx.stroke();
    ctx.restore();

    // Draw representative strip & radius indicator
    ctx.fillStyle = 'rgba(6, 182, 212, 0.65)';
    ctx.strokeStyle = c.cyan;
    ctx.lineWidth = 2;

    if (slice === 'dx') {
      const yLow = t * t;
      const yHigh = Math.sqrt(t);
      const px = toX(t);
      const stripW = 9;
      ctx.fillRect(px - stripW / 2, toY(yHigh), stripW, toY(yLow) - toY(yHigh));
      ctx.strokeRect(px - stripW / 2, toY(yHigh), stripW, toY(yLow) - toY(yHigh));

      // Show distance line to axis
      ctx.strokeStyle = c.amber;
      ctx.lineWidth = 1.8;
      if (axis.startsWith('x=')) {
        const ax = axis === 'x=0' ? 0 : 1.5;
        const midY = toY((yLow + yHigh) / 2);
        ctx.beginPath();
        ctx.moveTo(toX(ax), midY);
        ctx.lineTo(px, midY);
        ctx.stroke();
        ctx.fillStyle = c.amber;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('r (shell)', (toX(ax) + px) / 2, midY - 6);
      } else {
        const ay = axis === 'y=0' ? 0 : -0.5;
        ctx.beginPath();
        ctx.moveTo(px + 10, toY(ay));
        ctx.lineTo(px + 10, toY(yHigh));
        ctx.stroke();
        ctx.fillStyle = c.amber;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('R', px + 14, (toY(ay) + toY(yHigh)) / 2);
      }
    } else {
      const xLeft = t * t;
      const xRight = Math.sqrt(t);
      const py = toY(t);
      const stripH = 9;
      ctx.fillRect(toX(xLeft), py - stripH / 2, toX(xRight) - toX(xLeft), stripH);
      ctx.strokeRect(toX(xLeft), py - stripH / 2, toX(xRight) - toX(xLeft), stripH);

      ctx.strokeStyle = c.amber;
      ctx.lineWidth = 1.8;
      if (axis.startsWith('y=')) {
        const ay = axis === 'y=0' ? 0 : -0.5;
        const midX = toX((xLeft + xRight) / 2);
        ctx.beginPath();
        ctx.moveTo(midX, toY(ay));
        ctx.lineTo(midX, py);
        ctx.stroke();
        ctx.fillStyle = c.amber;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'left';
        ctx.fillText('r (shell)', midX + 6, (toY(ay) + py) / 2);
      } else {
        const ax = axis === 'x=0' ? 0 : 1.5;
        ctx.beginPath();
        ctx.moveTo(toX(ax), py - 10);
        ctx.lineTo(toX(ax === 0 ? xRight : xLeft), py - 10);
        ctx.stroke();
        ctx.fillStyle = c.amber;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('R', (toX(ax) + toX(ax === 0 ? xRight : xLeft)) / 2, py - 15);
      }
    }

    // Legend labels
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = c.indigo;
    ctx.fillText('y = √x', toX(0.32), toY(0.75));
    ctx.fillStyle = c.emerald;
    ctx.fillText('y = x²', toX(0.70), toY(0.35));
    ctx.fillStyle = c.rose;
    ctx.fillText(`Axis: ${axis}`, pad.l + 8, pad.t + 14);

    // Update info & KaTeX formula
    const info = META[`${slice}|${axis}`];
    methodEl.textContent = info.method;
    relEl.textContent = info.rel;
    volEl.textContent = info.vol;
    formulaEl.innerHTML = info.tex;
    if (renderMath) renderMath(formulaEl);
  }

  sliceSel.addEventListener('change', draw);
  axisSel.addEventListener('change', draw);
  posSlider.addEventListener('input', draw);
  draw();
  return draw;
}

// ============================================================================
// 3. NEWTON'S LAW OF COOLING / EXPONENTIAL CURVE EXPLORER (Ch. 6.5)
// ============================================================================
export function mountCoolingVisualizer(container, renderMath) {
  container.innerHTML = `
    <div class="visualizer-card" data-viz="cooling">
      <div class="viz-header">
        <h3>
          <span class="badge badge-emerald">Interactive Canvas</span>
          Newton's Law of Cooling &amp; Exponential Curve Explorer
        </h3>
        <span class="muted mono" style="font-size:0.76rem">Ch. 6.5 Asymptotic Behavior</span>
      </div>

      <div class="viz-controls">
        <div class="control-group">
          <label for="cv-t0"><span>Initial $T_0$ (°C)</span> <span id="cv-t0-val" class="mono">95</span></label>
          <input type="range" id="cv-t0" min="0" max="120" step="1" value="95">
        </div>
        <div class="control-group">
          <label for="cv-tm"><span>Ambient $T_m$ (°C)</span> <span id="cv-tm-val" class="mono">25</span></label>
          <input type="range" id="cv-tm" min="0" max="100" step="1" value="25">
        </div>
        <div class="control-group">
          <label for="cv-k"><span>Rate Constant $k$</span> <span id="cv-k-val" class="mono">-0.10</span></label>
          <input type="range" id="cv-k" min="-0.35" max="-0.02" step="0.01" value="-0.10">
        </div>
      </div>

      <div class="viz-canvas-wrap">
        <canvas class="viz-canvas" aria-label="Interactive Newton's Law of Cooling curve with horizontal asymptote"></canvas>
      </div>

      <div class="viz-readout-grid">
        <div class="viz-stat">
          <div class="viz-stat-label">Behavior Mode</div>
          <div class="viz-stat-val" id="cv-mode" style="color:var(--cyan-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Initial Rate T'(0)</div>
          <div class="viz-stat-val" id="cv-rate" style="color:var(--amber-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Half-Gap Time t₁/₂</div>
          <div class="viz-stat-val" id="cv-half" style="color:var(--emerald-text)">—</div>
        </div>
        <div class="viz-stat">
          <div class="viz-stat-label">Limit as t → ∞</div>
          <div class="viz-stat-val" id="cv-lim" style="color:var(--rose-text)">—</div>
        </div>
      </div>

      <div class="viz-formula-strip" id="cv-formula"></div>
    </div>
  `;

  const t0Slider = container.querySelector('#cv-t0');
  const tmSlider = container.querySelector('#cv-tm');
  const kSlider = container.querySelector('#cv-k');
  const t0Val = container.querySelector('#cv-t0-val');
  const tmVal = container.querySelector('#cv-tm-val');
  const kVal = container.querySelector('#cv-k-val');
  const modeEl = container.querySelector('#cv-mode');
  const rateEl = container.querySelector('#cv-rate');
  const halfEl = container.querySelector('#cv-half');
  const limEl = container.querySelector('#cv-lim');
  const formulaEl = container.querySelector('#cv-formula');
  const canvas = container.querySelector('canvas');

  function draw() {
    const T0 = parseFloat(t0Slider.value);
    const Tm = parseFloat(tmSlider.value);
    const k = parseFloat(kSlider.value);
    t0Val.textContent = String(T0);
    tmVal.textContent = String(Tm);
    kVal.textContent = k.toFixed(2);

    const diff = T0 - Tm;
    const T = (t) => Tm + diff * Math.exp(k * t);
    const tMax = 40;
    const yMin = 0;
    const yMax = 130;

    const c = getThemeColors();
    const { ctx, w, h } = setupCanvas(canvas);
    const pad = { l: 46, r: 24, t: 22, b: 34 };
    const { toX, toY } = drawGridAndAxes(ctx, w, h, pad, 0, tMax, yMin, yMax, c);

    // Horizontal asymptote T = Tm
    ctx.save();
    ctx.setLineDash([6, 5]);
    ctx.strokeStyle = c.rose;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(pad.l, toY(Tm));
    ctx.lineTo(w - pad.r, toY(Tm));
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = c.rose;
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`Asymptote T = ${Tm}°C`, w - pad.r - 6, toY(Tm) - 6);

    // Shaded gap between T(t) and asymptote
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const t = (tMax * i) / 140;
      const px = toX(t);
      const py = toY(T(t));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.lineTo(toX(tMax), toY(Tm));
    ctx.lineTo(toX(0), toY(Tm));
    ctx.closePath();
    ctx.fillStyle = diff >= 0 ? 'rgba(99, 102, 241, 0.16)' : 'rgba(6, 182, 212, 0.16)';
    ctx.fill();

    // Main curve T(t)
    ctx.strokeStyle = diff >= 0 ? c.indigo : c.cyan;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const t = (tMax * i) / 140;
      const px = toX(t);
      const py = toY(T(t));
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Half-gap time marker
    const tHalf = Math.log(2) / Math.abs(k);
    if (tHalf <= tMax && Math.abs(diff) > 0.5) {
      const yHalf = Tm + diff / 2;
      const hx = toX(tHalf);
      const hy = toY(yHalf);
      ctx.strokeStyle = c.emerald;
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(hx, toY(0));
      ctx.lineTo(hx, hy);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = c.emerald;
      ctx.beginPath();
      ctx.arc(hx, hy, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`t₁/₂ = ${tHalf.toFixed(1)}m (${yHalf.toFixed(1)}°C)`, hx + 8, hy - 6);
    }

    // Initial point T0
    ctx.fillStyle = c.amber;
    ctx.beginPath();
    ctx.arc(toX(0), toY(T0), 5, 0, Math.PI * 2);
    ctx.fill();

    // Readouts
    modeEl.textContent = diff > 0 ? 'Cooling ↓' : diff < 0 ? 'Warming ↑' : 'Equilibrium';
    rateEl.textContent = `${(k * diff).toFixed(2)} °C/min`;
    halfEl.textContent = `${tHalf.toFixed(2)} min`;
    limEl.textContent = `${Tm} °C`;

    const signStr = diff >= 0 ? `+ ${diff}` : `- ${Math.abs(diff)}`;
    formulaEl.innerHTML = `$$T(t) = ${Tm} ${signStr}\\,e^{${k.toFixed(2)}t}$$`;
    if (renderMath) renderMath(formulaEl);
  }

  t0Slider.addEventListener('input', draw);
  tmSlider.addEventListener('input', draw);
  kSlider.addEventListener('input', draw);
  if (renderMath) renderMath(container);
  draw();
  return draw;
}
