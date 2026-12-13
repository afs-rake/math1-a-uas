// Interactive Decision Matrices, Active-Recall Flashcards, Trap Quiz & Mock UAS Sets
// MA1101 Calculus I (Chapters 3.8 – 6.6)

export const DECISION_MATRICES = {
  integration: {
    id: 'integration',
    title: 'Integration Method Selector (Ch. 3.8, 4.4, 4.5, 6.1, 6.3–6.4)',
    subtitle: 'Follow this 4-tier exam checklist top-to-bottom before touching algebra.',
    toggles: [
      { id: 'all', label: 'All Methods' },
      { id: 'symmetry', label: 'Symmetric Bounds [-a, a]' },
      { id: 'direct', label: 'Direct / Rewrite' },
      { id: 'usub', label: 'U-Substitution' },
      { id: 'triglog', label: 'Log / Exp / Trig' }
    ],
    columns: ['Method', 'Visual Signal / Trigger', 'Exact Action & Formula', 'Classic Exam Trap'],
    rows: [
      {
        tag: 'symmetry',
        method: '1. Symmetry / Periodicity (Ch. 4.5)',
        signal: 'Definite integral on $[-a, a]$ or over $[0, np]$ with messy integrand.',
        action: 'Test $f(-x)$: ODD $\\implies 0$; EVEN $\\implies 2\\int_0^a f(x)\\,dx$. Split mixed sums term-by-term.',
        trap: 'Assuming $x^3 + 1$ is odd (constant $1$ is even!) or applying symmetry on $[-1, 2]$.'
      },
      {
        tag: 'direct',
        method: '2. Direct Table / Algebraic Rewrite (Ch. 3.8)',
        signal: 'Single-term denominator, expandable product, or improper rational fraction ($\\deg N \\ge \\deg D$).',
        action: 'Expand powers, divide term-by-term, or perform polynomial long division FIRST, then integrate directly.',
        trap: 'Integrating numerator and denominator separately or forgetting $+C$ on indefinite integrals.'
      },
      {
        tag: 'usub',
        method: '3. U-Substitution + Back-Sub (Ch. 4.4)',
        signal: 'Composite $f(g(x))$ paired with $g\'(x)$ (up to constant), OR $x\\sqrt{ax+b}$.',
        action: 'Set $u = g(x), \\; du = g\'(x)\\,dx$. For definite integrals, ALWAYS update bounds $a \\to g(a), \\; b \\to g(b)$.',
        trap: 'Writing old $x$-limits on a $du$ integral or failing to solve $x = u - 1$ for leftover $x$.'
      },
      {
        tag: 'triglog',
        method: '4. Log / Exp / Trig Forms (Ch. 6.1, 6.3–6.4)',
        signal: 'Fraction $\\frac{g\'(x)}{g(x)}$, exponential $e^{u(x)}u\'(x)$, $a^u u\'$, or $\\tan x = \\frac{\\sin x}{\\cos x}$.',
        action: '$\\int \\frac{du}{u} = \\ln|u|+C$; $\\int e^u du = e^u+C$; $\\int a^u du = \\frac{a^u}{\\ln a}+C$.',
        trap: 'Dropping $|\\cdot|$ in $\\ln|u|$ or multiplying by $\\ln a$ instead of dividing when integrating $a^x$.'
      }
    ]
  },

  volume: {
    id: 'volume',
    title: 'Volume Method Selector: Cross-Section vs. Washer vs. Shell (Ch. 5.2–5.3)',
    subtitle: 'Toggle slicing direction ($dx$ vs. $dy$) to instantly match axis orientation to Washer or Shell.',
    toggles: [
      { id: 'all', label: 'Compare All' },
      { id: 'dx', label: 'Vertical Slicing (dx)' },
      { id: 'dy', label: 'Horizontal Slicing (dy)' },
      { id: 'slab', label: 'Non-Revolution (Cross-Sections)' }
    ],
    columns: ['Method & Slice', 'Axis / Geometry', 'Core Integral Formula', 'When It Wins'],
    rows: [
      {
        tag: 'slab',
        method: 'Known Cross-Sections (Slab)',
        signal: 'Not revolved; cross-sections perpendicular to $x$-axis (or $y$-axis) are squares, triangles, semicircles.',
        action: '$V = \\int_a^b A(x)\\,dx$ ($s^2$, $\\frac{\\sqrt{3}}{4}s^2$, $\\frac{\\pi}{8}d^2$).',
        trap: 'Using $\\frac{1}{2}\\pi d^2$ instead of $\\frac{\\pi}{8}d^2$ when base segment is the DIAMETER.'
      },
      {
        tag: 'dx',
        method: 'Disk / Washer — Vertical Slice ($dx$)',
        signal: 'Horizontal axis $y = k$ (slice $\\perp$ axis). Curves given as $y = f(x)$.',
        action: '$V = \\pi\\int_a^b (R^2 - r^2)\\,dx$, where $R = |y_{\\text{far}} - k|$, $r = |y_{\\text{near}} - k|$.',
        trap: 'Writing $(R - r)^2$ instead of $R^2 - r^2$, or swapping $R$ and $r$ when $y = k$ is ABOVE the region.'
      },
      {
        tag: 'dx',
        method: 'Cylindrical Shells — Vertical Slice ($dx$)',
        signal: 'Vertical axis $x = k$ (slice $\\parallel$ axis). Curves given as $y = f(x)$ (hard to invert!).',
        action: '$V = 2\\pi\\int_a^b |x - k|\\,(f_{\\text{top}} - f_{\\text{bottom}})\\,dx$.',
        trap: 'Writing $x - k$ when $k$ is to the RIGHT of $[a,b]$ (must be $k - x > 0$), or using $\\pi$ instead of $2\\pi$.'
      },
      {
        tag: 'dy',
        method: 'Disk / Washer — Horizontal Slice ($dy$)',
        signal: 'Vertical axis $x = k$ (slice $\\perp$ axis). Curves cleanly written as $x = g(y)$.',
        action: '$V = \\pi\\int_c^d (R^2 - r^2)\\,dy$, where $R = |x_{\\text{far}} - k|$, $r = |x_{\\text{near}} - k|$.',
        trap: 'Plugging $x$-intersection limits into a $dy$ integral!'
      },
      {
        tag: 'dy',
        method: 'Cylindrical Shells — Horizontal Slice ($dy$)',
        signal: 'Horizontal axis $y = k$ (slice $\\parallel$ axis). Curves cleanly written as $x = g(y)$.',
        action: '$V = 2\\pi\\int_c^d |y - k|\\,(g_{\\text{right}} - g_{\\text{left}})\\,dy$.',
        trap: 'Subtracting left minus right instead of right minus left.'
      }
    ]
  },

  derivatives: {
    id: 'derivatives',
    title: 'Derivative of Powers & Exponentials Matrix (Ch. 6.3–6.4)',
    subtitle: 'Identify where the variable $x$ lives BEFORE taking a single derivative!',
    toggles: [
      { id: 'all', label: 'Show All 4 Cases' },
      { id: 'const', label: 'Case 1: a^b (Const^Const)' },
      { id: 'power', label: 'Case 2: x^n (Var^Const)' },
      { id: 'exp', label: 'Case 3: a^x (Const^Var)' },
      { id: 'varvar', label: 'Case 4: f(x)^g(x) (Var^Var)' }
    ],
    columns: ['Pattern', 'Where is $x$?', 'Exact Derivative Rule', 'Concrete Example'],
    rows: [
      {
        tag: 'const',
        method: '$y = a^b$ (e.g., $e^\\pi$, $\\pi^e$, $2^3$)',
        signal: 'Constant base, constant exponent (NO $x$ anywhere).',
        action: '$\\displaystyle\\frac{d}{dx}(a^b) = 0$',
        trap: '$\\frac{d}{dx}(e^\\pi) = 0$ — NOT $\\pi e^{\\pi - 1}$ and NOT $e^\\pi$!'
      },
      {
        tag: 'power',
        method: '$y = [f(x)]^n$ (e.g., $x^e$, $(x^2+1)^\\pi$)',
        signal: 'Variable base, constant exponent.',
        action: 'Power + Chain Rule: $n\\,[f(x)]^{n-1} f\'(x)$',
        trap: '$\\frac{d}{dx}(x^e) = e\\,x^{e-1}$ — NOT $x^e \\ln x$!'
      },
      {
        tag: 'exp',
        method: '$y = a^{g(x)}$ (e.g., $2^{3x}$, $e^{x^2}$)',
        signal: 'Constant base ($a > 0$), variable exponent.',
        action: 'Exponential + Chain Rule: $a^{g(x)} (\\ln a)\\, g\'(x)$',
        trap: '$\\frac{d}{dx}(3^{x^2}) = 3^{x^2}(\\ln 3)(2x)$ — do NOT forget $\\ln 3$!'
      },
      {
        tag: 'varvar',
        method: '$y = [f(x)]^{g(x)}$ (e.g., $x^{\\sin x}$, $(1+x)^{1/x}$)',
        signal: 'Variable in BOTH base AND exponent.',
        action: 'Logarithmic Differentiation: $\\ln y = g(x)\\ln f(x) \\implies y\' = y\\left(g\'\\ln f + g\\frac{f\'}{f}\\right)$',
        trap: '$\\frac{d}{dx}(x^x) = x^x(\\ln x + 1)$ — NEVER $x\\cdot x^{x-1}$!'
      }
    ]
  },

  ode: {
    id: 'ode',
    title: 'First-Order ODE Solver Selector (Ch. 3.9, 6.5, 6.6)',
    subtitle: 'Classify the differential equation in 5 seconds and pick the exact guaranteed method.',
    toggles: [
      { id: 'all', label: 'All ODE Types' },
      { id: 'sep', label: 'Separable (Ch. 3.9)' },
      { id: 'growth', label: 'Growth / Cooling (Ch. 6.5)' },
      { id: 'linear', label: '1st-Order Linear (Ch. 6.6)' }
    ],
    columns: ['ODE Type', 'Canonical Form', 'Exact Solution Pipeline', 'Signature Applications & Traps'],
    rows: [
      {
        tag: 'sep',
        method: 'Separable ODE (Ch. 3.9)',
        signal: '$\\displaystyle\\frac{dy}{dx} = \\frac{g(x)}{h(y)}$ (pure product/quotient of $x$ and $y$).',
        action: 'Separate $h(y)\\,dy = g(x)\\,dx$, integrate both sides, add ONE $+C$, apply IVP & verify sign branch.',
        trap: 'Rectilinear motion, implicit curves. Trap: trying to separate a sum like $y\' = x + y$.'
      },
      {
        tag: 'growth',
        method: 'Exponential Growth / Decay & Cooling (Ch. 6.5)',
        signal: '$\\displaystyle\\frac{dy}{dt} = ky$ or $\\displaystyle\\frac{dT}{dt} = k(T - T_m)$.',
        action: 'Direct formula: $y = y_0 e^{kt}$ or $T = T_m + (T_0 - T_m)e^{kt}$; keep $k$ exact as a logarithm!',
        trap: 'C-14 dating ($k = -\\frac{\\ln 2}{T_{1/2}}$), cooling coffee, continuous interest. Trap: forgetting $T_m$ shift.'
      },
      {
        tag: 'linear',
        method: 'First-Order Linear ODE (Ch. 6.6)',
        signal: '$a(x)y\' + b(x)y = c(x) \\xrightarrow{\\div a(x)} y\' + P(x)y = Q(x)$.',
        action: 'Normalize $y\'$ coeff to $1$; compute $\\mu = e^{\\int P\\,dx}$; integrate $\\mu y = \\int \\mu Q\\,dx + C$; divide ALL by $\\mu$.',
        trap: 'Mixing tanks ($V(t) = V_0 + (r_{\\text{in}}-r_{\\text{out}})t$) & RL circuits ($L I\' + R I = E(t)$). Trap: forgetting to divide $C$ by $\\mu(x)$!'
      }
    ]
  }
};

export const FLASHCARDS = [
  { id: 'fc-1', section: '4.1', front: 'Exact closed-form formulas for $\\sum_{i=1}^n i$, $\\sum_{i=1}^n i^2$, and $\\sum_{i=1}^n i^3$?', back: '$$\\sum i = \\frac{n(n+1)}{2}, \\quad \\sum i^2 = \\frac{n(n+1)(2n+1)}{6}, \\quad \\sum i^3 = \\left[\\frac{n(n+1)}{2}\\right]^2$$' },
  { id: 'fc-2', section: '4.3', front: 'State FTC I + Chain Rule when BOTH limits are functions of $x$: $\\frac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt$.', back: '$$f\\big(h(x)\\big)\\cdot h\'(x) - f\\big(g(x)\\big)\\cdot g\'(x)$$ (Requires $f$ continuous and $g, h$ differentiable.)' },
  { id: 'fc-3', section: '4.3', front: 'State the Boundedness Property for $\\int_a^b f(x)\\,dx$ when $m \\le f(x) \\le M$ on $[a,b]$.', back: '$$m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a) \\qquad (a \\le b)$$' },
  { id: 'fc-4', section: '4.5', front: 'What is the Mean Value Theorem for Integrals and Average Value $f_{\\text{avg}}$ on $[a,b]$?', back: 'If $f$ is continuous on $[a,b]$, $\\exists\\, c \\in (a,b)$ with $$f(c) = f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx$$' },
  { id: 'fc-5', section: '4.6', front: 'Write the Trapezoidal Rule error bound $|E_T|$ and Simpson\'s Rule error bound $|E_S|$ (plus Simpson\'s $n$-constraint!).', back: '$$|E_T| \\le \\frac{(b-a)^3}{12n^2}\\max|f\'\'(x)|, \\qquad |E_S| \\le \\frac{(b-a)^5}{180n^4}\\max|f^{(4)}(x)|$$ Simpson\'s Rule strictly requires <strong>$n$ EVEN</strong>!' },
  { id: 'fc-6', section: '4.6', front: 'What are the coefficient weight patterns for Trapezoidal Rule vs. Simpson\'s Rule?', back: 'Trapezoidal ($\\frac{h}{2}$): $1, 2, 2, \\dots, 2, 1$.<br>Simpson\'s ($\\frac{h}{3}$, $n$ even): $1, 4, 2, 4, 2, \\dots, 4, 1$.' },
  { id: 'fc-7', section: '5.2', front: 'Area formulas for cross-sections of base length $s$: Square, Equilateral Triangle, Semicircle (diameter $s$).', back: 'Square: $A = s^2$<br>Equilateral triangle: $A = \\frac{\\sqrt{3}}{4}s^2$<br>Semicircle (diameter $s$): $A = \\frac{\\pi}{8}s^2$' },
  { id: 'fc-8', section: '5.2', front: 'Washer Method formula about a horizontal axis $y = k$ vs. the #1 fatal error?', back: '$$V = \\pi\\int_a^b \\big([R(x)]^2 - [r(x)]^2\\big)\\,dx$$ Never write $(R - r)^2$! If $y=k$ is above the region, the bottom curve gives outer radius $R$.' },
  { id: 'fc-9', section: '5.3', front: 'Cylindrical Shell Method formula about a vertical axis $x = k$, and how to decide Shell vs. Washer?', back: '$$V = 2\\pi\\int_a^b |x - k|\\,(f_{\\text{top}} - f_{\\text{bottom}})\\,dx$$ Slice <strong>parallel</strong> to axis $\\implies$ Shell; slice <strong>perpendicular</strong> to axis $\\implies$ Disk/Washer.' },
  { id: 'fc-10', section: '5.4', front: 'All 3 forms of arc length differential $ds$, and Surface Area of Revolution about the $x$-axis?', back: '$$ds = \\sqrt{1+(y\')^2}\\,dx = \\sqrt{1+(x\')^2}\\,dy = \\sqrt{(x\'(t))^2+(y\'(t))^2}\\,dt$$ Surface area about $x$-axis: $S = 2\\pi\\int y\\,ds$ (NEVER $2\\pi\\int y\\,dx$!).' },
  { id: 'fc-11', section: '5.5', front: 'Pumping tank work integral and hydrostatic fluid force integral on a vertical plate?', back: 'Pumping: $W = \\int_a^b \\delta \\cdot A(y) \\cdot d_{\\text{lift}}(y)\\,dy$ (integrate over LIQUID bounds only!).<br>Fluid Force: $F = \\int_a^b \\delta \\cdot h(y) \\cdot w(y)\\,dy$ (check: $F = \\delta\\bar{h}A$).' },
  { id: 'fc-12', section: '5.6', front: 'Centroid $(\\bar{x}, \\bar{y})$ formulas for a homogeneous lamina between $y=f(x)$ and $y=g(x)$ on $[a,b]$?', back: '$$\\bar{x} = \\frac{1}{A}\\int_a^b x(f - g)\\,dx, \\qquad \\bar{y} = \\frac{1}{A}\\int_a^b \\frac{1}{2}(f^2 - g^2)\\,dx$$' },
  { id: 'fc-13', section: '5.6', front: 'State the Theorem of Pappus and its key condition.', back: '$$V = 2\\pi\\bar{r}A$$ Volume equals (path circumference of centroid $2\\pi\\bar{r}$) $\\times$ (area $A$), provided the rotation axis does NOT cross the interior of the region.' },
  { id: 'fc-14', section: '5.7', front: 'Two conditions for a valid PDF $f(x)$, plus mean $\\mu$ and computational variance $\\sigma^2$?', back: '1) $f(x) \\ge 0$ everywhere; 2) $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$.<br>$$\\mu = \\int_{-\\infty}^\\infty x f(x)\\,dx, \\qquad \\sigma^2 = \\int_{-\\infty}^\\infty x^2 f(x)\\,dx - \\mu^2$$' },
  { id: 'fc-15', section: '6.1', front: 'Integral definition of $\\ln x$ and the exact indefinite integral $\\int \\frac{1}{u}\\,du$?', back: '$$\\ln x = \\int_1^x \\frac{1}{t}\\,dt \\;\\; (x>0), \\qquad \\int \\frac{1}{u}\\,du = \\ln|u| + C$$ Always include the absolute value bars $|u|$!' },
  { id: 'fc-16', section: '6.2', front: 'Inverse Function Derivative Theorem: How do you find $(f^{-1})\'(b)$ without computing $f^{-1}(x)$?', back: 'Step 1: Inspect/guess the unique $a$ solving $f(a) = b$.<br>Step 2: Compute $$(f^{-1})\'(b) = \\frac{1}{f\'(a)} \\qquad (f\'(a) \\neq 0)$$' },
  { id: 'fc-17', section: '6.4', front: 'Derivative and integral of general exponential $a^x$, and derivative of $\\log_a x$?', back: '$$\\frac{d}{dx}(a^x) = a^x\\ln a, \\qquad \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C, \\qquad \\frac{d}{dx}(\\log_a x) = \\frac{1}{x\\ln a}$$' },
  { id: 'fc-18', section: '6.4', front: 'How do you differentiate $y = [f(x)]^{g(x)}$ (e.g., $x^{\\sin x}$)?', back: 'Use <strong>Logarithmic Differentiation</strong>: take $\\ln y = g(x)\\ln f(x)$, differentiate $\\frac{y\'}{y} = g\'\\ln f + g\\frac{f\'}{f}$, then multiply by $y = [f(x)]^{g(x)}$.' },
  { id: 'fc-19', section: '6.5', front: 'Newton\'s Law of Cooling solution & Half-Life decay constant $k$?', back: '$$T(t) = T_m + (T_0 - T_m)e^{kt} \\;\\; (k < 0), \\qquad k = -\\frac{\\ln 2}{T_{1/2}}$$' },
  { id: 'fc-20', section: '6.6', front: 'Complete 4-step pipeline for a First-Order Linear ODE $a(x)y\' + b(x)y = c(x)$?', back: '1) Divide by $a(x)$ to get $y\' + P(x)y = Q(x)$.<br>2) Compute $\\mu(x) = e^{\\int P(x)\\,dx}$.<br>3) Integrate $\\mu(x)y = \\int \\mu(x)Q(x)\\,dx + C$.<br>4) Divide EVERY term (including $C$!) by $\\mu(x)$.' }
];

export const DIAGNOSTIC_QUIZ = [
  {
    id: 'dq-1',
    section: '4.3',
    question: 'Compute $\\displaystyle\\frac{d}{dx}\\int_{x^2}^{5} \\cos(t^3)\\,dt$.',
    options: [
      '$\\cos(x^6)$',
      '$2x\\cos(x^6)$',
      '$-2x\\cos(x^6)$',
      '$-\\cos(x^6)$'
    ],
    answer: 2,
    explanation: 'Flip the limits first: $-\\int_5^{x^2} \\cos(t^3)\\,dt$. By FTC I + Chain Rule, the derivative is $-\\cos((x^2)^3)\\cdot(2x) = -2x\\cos(x^6)$.'
  },
  {
    id: 'dq-2',
    section: '4.5',
    question: 'Evaluate $\\displaystyle\\int_{-2}^{2} (x^5\\cos x + x^3 + 3)\\,dx$.',
    options: ['$0$', '$6$', '$12$', '$24$'],
    answer: 2,
    explanation: '$x^5\\cos x$ and $x^3$ are ODD on symmetric $[-2, 2]$, so both integrate to $0$. The constant $3$ is EVEN: $\\int_{-2}^2 3\\,dx = 3(2 - (-2)) = 12$.'
  },
  {
    id: 'dq-3',
    section: '4.6',
    question: 'Using the Simpson\'s Rule error bound, you find $n \\ge 12.15$ guarantees error $\\le 10^{-4}$. What is the smallest valid $n$?',
    options: ['$n = 12$', '$n = 13$', '$n = 14$', '$n = 16$'],
    answer: 2,
    explanation: 'You must round UP (so $12$ is too small) AND Simpson\'s Rule requires $n$ to be EVEN (so $13$ is invalid). The smallest valid integer is $n = 14$.'
  },
  {
    id: 'dq-4',
    section: '5.2',
    question: 'The region between $y = x^2$ and $y = 4$ on $[0, 2]$ is revolved about $y = 5$. Which washer integrand is correct?',
    options: [
      '$\\pi\\big[(4 - x^2)^2\\big]$',
      '$\\pi\\big[(5 - x^2)^2 - (5 - 4)^2\\big]$',
      '$\\pi\\big[(5 - 4)^2 - (5 - x^2)^2\\big]$',
      '$\\pi\\big[(x^2 + 5)^2 - (4 + 5)^2\\big]$'
    ],
    answer: 1,
    explanation: 'Axis $y = 5$ lies ABOVE the region! The lower curve $y = x^2$ is FARTHER from $y = 5$, so outer radius $R = 5 - x^2$ and inner radius $r = 5 - 4 = 1$.'
  },
  {
    id: 'dq-5',
    section: '5.3',
    question: 'Revolving the region under $y = \\sin(x^2)$ on $[0, \\sqrt{\\pi}]$ about the $y$-axis gives which exact setup?',
    options: [
      '$\\pi\\int_0^{\\sqrt{\\pi}} \\sin^2(x^2)\\,dx$',
      '$2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx$',
      '$2\\pi\\int_0^{\\sqrt{\\pi}} \\sin(x^2)\\,dx$',
      '$\\pi\\int_0^{\\sqrt{\\pi}} x^2\\sin(x^2)\\,dx$'
    ],
    answer: 1,
    explanation: 'Vertical slices ($dx$) are parallel to the $y$-axis $\\implies$ Cylindrical Shells! Radius $= x$, height $= \\sin(x^2)$, giving $2\\pi\\int_0^{\\sqrt{\\pi}} x\\sin(x^2)\\,dx$ (which even evaluates easily via $u = x^2$ to $2\\pi$!).'
  },
  {
    id: 'dq-6',
    section: '5.5',
    question: 'A $10\\text{ m}$ tall tank is filled with water ONLY up to $y = 6\\text{ m}$. When pumping all water over the top rim ($y = 10$), what are the integration bounds and lift distance?',
    options: [
      'Bounds $[0, 10]$, lift $10 - y$',
      'Bounds $[0, 6]$, lift $6 - y$',
      'Bounds $[0, 6]$, lift $10 - y$',
      'Bounds $[4, 10]$, lift $10 - y$'
    ],
    answer: 2,
    explanation: 'Integration bounds cover ONLY where the water actually sits ($[0, 6]$), while the lift distance reaches all the way to the top rim ($10 - y$).'
  },
  {
    id: 'dq-7',
    section: '5.6',
    question: 'A circle of radius $3$ centered at $(7, 2)$ is revolved about the $y$-axis. By Pappus\'s Theorem, its volume is:',
    options: ['$42\\pi^2$', '$126\\pi^2$', '$36\\pi^2$', '$84\\pi^2$'],
    answer: 1,
    explanation: 'Area $A = \\pi(3)^2 = 9\\pi$. Distance from centroid $(7,2)$ to the $y$-axis is $\\bar{r} = 7$. Thus $V = 2\\pi(7)(9\\pi) = 126\\pi^2$.'
  },
  {
    id: 'dq-8',
    section: '6.1',
    question: 'Which is the exact value of $\\displaystyle\\int_{-e}^{-1} \\frac{1}{x}\\,dx$?',
    options: ['Undefined because $\\ln(-1)$ does not exist', '$1$', '$-1$', '$e - 1$'],
    answer: 2,
    explanation: '$\\frac{1}{x}$ is continuous on $[-e, -1]$ (does not cross $0$!). Using $\\ln|x|$: $[\\ln|x|]_{-e}^{-1} = \\ln(1) - \\ln(e) = 0 - 1 = -1$.'
  },
  {
    id: 'dq-9',
    section: '6.2',
    question: 'Let $f(x) = x^5 + x + 2$. What is $(f^{-1})\'(4)$?',
    options: ['$\\frac{1}{6}$', '$\\frac{1}{1281}$', '$\\frac{1}{4}$', '$6$'],
    answer: 0,
    explanation: 'First solve $f(a) = 4 \\implies a^5 + a + 2 = 4 \\implies a = 1$. Then $f\'(x) = 5x^4 + 1 \\implies f\'(1) = 6$, so $(f^{-1})\'(4) = \\frac{1}{6}$.'
  },
  {
    id: 'dq-10',
    section: '6.4',
    question: 'Compute $\\displaystyle\\frac{d}{dx}\\Big(e^\\pi + x^\\pi + \\pi^x\\Big)$.',
    options: [
      '$e^\\pi + \\pi x^{\\pi - 1} + x\\pi^{x-1}$',
      '$\\pi x^{\\pi - 1} + \\pi^x \\ln\\pi$',
      '$\\pi e^{\\pi - 1} + \\pi x^{\\pi - 1} + \\pi^x \\ln\\pi$',
      '$\\pi x^{\\pi - 1} + \\frac{\\pi^x}{\\ln\\pi}$'
    ],
    answer: 1,
    explanation: '$e^\\pi$ is constant ($\\to 0$); $x^\\pi$ uses Power Rule ($\\pi x^{\\pi-1}$); $\\pi^x$ uses Exponential Rule ($\\pi^x\\ln\\pi$).'
  },
  {
    id: 'dq-11',
    section: '6.5',
    question: 'A substance has half-life $T_{1/2} = 10$ hours. Its exact decay constant $k$ in $y(t) = y_0 e^{kt}$ is:',
    options: ['$k = \\frac{\\ln 2}{10}$', '$k = -\\frac{\\ln 2}{10}$', '$k = -\\frac{10}{\\ln 2}$', '$k = -\\frac{1}{20}$'],
    answer: 1,
    explanation: '$\\frac{1}{2}y_0 = y_0 e^{10k} \\implies 10k = \\ln(1/2) = -\\ln 2 \\implies k = -\\frac{\\ln 2}{10}$.'
  },
  {
    id: 'dq-12',
    section: '6.6',
    question: 'What is the simplified integrating factor $\\mu(x)$ for $x^2 y\' - 2xy = 5x^4$ ($x > 0$)?',
    options: ['$e^{-x^2}$', '$x^2$', '$x^{-2}$', '$-2x$'],
    answer: 2,
    explanation: 'FIRST divide by $x^2$: $y\' - \\frac{2}{x}y = 5x^2$, so $P(x) = -\\frac{2}{x}$. Then $\\mu(x) = e^{\\int (-2/x)\\,dx} = e^{-2\\ln x} = e^{\\ln(x^{-2})} = x^{-2}$.'
  }
];

export const MOCK_EXAMS = [
  {
    id: 'mock-a',
    title: 'Mock UAS Set A — Standard MA1101 Final',
    durationMinutes: 90,
    difficulty: 'Exam Standard',
    description: 'Balanced 4-question essay exam mirroring real MA1101 UAS topic weights: FTC I & Symmetry, Dual-Method Volumes, Inverse/Log Differentiation, and First-Order Linear ODEs.',
    questions: [
      {
        id: 'ma-q1',
        points: 25,
        chapters: 'Ch. 4.3 & 4.5',
        prompt: '(a) [13 pts] Find $F\'(x)$ and evaluate $F\'(0)$ if $$F(x) = \\int_{2x}^{x^2} \\frac{\\sin t}{t^2 + 1}\\,dt$$ (b) [12 pts] Use symmetry to evaluate $$\\int_{-1}^{1} \\left(x^3\\sqrt{x^2 + 4} + 3x^2 + 2\\right)\\,dx$$',
        rubric: [
          { pts: 8, text: 'Correctly applies FTC I + Chain Rule to BOTH bounds with minus sign on lower bound' },
          { pts: 5, text: 'Evaluates $F\'(0) = 0$ cleanly' },
          { pts: 6, text: 'Explicitly justifies $x^3\\sqrt{x^2+4}$ is odd ($\\to 0$) and $3x^2+2$ is even on $[-1,1]$' },
          { pts: 6, text: 'Computes $2\\int_0^1 (3x^2+2)\\,dx = 6$' }
        ],
        solutionSteps: [
          { label: 'Part (a)', detail: 'By FTC I + Chain Rule: $$F\'(x) = \\frac{\\sin(x^2)}{x^4 + 1}\\cdot(2x) - \\frac{\\sin(2x)}{4x^2 + 1}\\cdot 2$$ Plugging $x = 0$: $F\'(0) = 0 - \\frac{0}{1}\\cdot 2 = 0$.' },
          { label: 'Part (b)', detail: 'Interval $[-1,1]$ is symmetric about $0$. Let $g_1(x) = x^3\\sqrt{x^2+4}$: $g_1(-x) = -g_1(x)$ (ODD $\\implies \\int_{-1}^1 g_1\\,dx = 0$). Let $g_2(x) = 3x^2 + 2$: $g_2(-x) = g_2(x)$ (EVEN). Thus: $$2\\int_0^1 (3x^2 + 2)\\,dx = 2\\Big[x^3 + 2x\\Big]_0^1 = 2(1 + 2) = 6$$' }
        ],
        finalAnswer: '(a) $F\'(x) = \\frac{2x\\sin(x^2)}{x^4+1} - \\frac{2\\sin(2x)}{4x^2+1}$, $F\'(0) = 0$; (b) $6$.'
      },
      {
        id: 'ma-q2',
        points: 25,
        chapters: 'Ch. 5.2 & 5.3',
        prompt: 'Let $R$ be the first-quadrant region enclosed by $y = x^2$ and $y = \\sqrt{x}$.<br>(a) [17 pts] Compute the exact volume when $R$ is revolved about the line $x = -1$ using the <strong>Cylindrical Shell Method</strong>.<br>(b) [8 pts] Set up (do not evaluate) an equivalent integral for the exact same solid using the <strong>Washer Method</strong>.',
        rubric: [
          { pts: 4, text: 'Finds intersections $(0,0)$ and $(1,1)$ with $\\sqrt{x} \\ge x^2$ on $[0,1]$' },
          { pts: 6, text: 'Sets up Shell radius $r = x - (-1) = x + 1$ and height $h = \\sqrt{x} - x^2$' },
          { pts: 7, text: 'Expands and integrates accurately to $V = \\frac{29\\pi}{30}$' },
          { pts: 8, text: 'Correct Washer setup in $dy$: $\\pi\\int_0^1 [(\\sqrt{y}+1)^2 - (y^2+1)^2]\\,dy$' }
        ],
        solutionSteps: [
          { label: 'Part (a) — Shell Setup ($dx$)', detail: 'Intersections: $x^2 = \\sqrt{x} \\implies x = 0, 1$. For $x \\in [0,1]$, radius to $x = -1$ is $r(x) = x + 1$, height is $h(x) = x^{1/2} - x^2$. $$V = 2\\pi\\int_0^1 (x+1)(x^{1/2}-x^2)\\,dx = 2\\pi\\int_0^1 (x^{3/2} - x^3 + x^{1/2} - x^2)\\,dx$$' },
          { label: 'Part (a) — Evaluation', detail: '$$V = 2\\pi\\left[\\frac{2}{5}x^{5/2} - \\frac{x^4}{4} + \\frac{2}{3}x^{3/2} - \\frac{x^3}{3}\\right]_0^1 = 2\\pi\\left(\\frac{2}{5} - \\frac{1}{4} + \\frac{1}{3}\\right) = 2\\pi\\cdot\\frac{29}{60} = \\frac{29\\pi}{30}$$' },
          { label: 'Part (b) — Washer Setup ($dy$)', detail: 'Horizontal strips on $y \\in [0, 1]$ run from $x = y^2$ (near $x=-1$) to $x = \\sqrt{y}$ (far from $x=-1$): $$V = \\pi\\int_0^1 \\Big[(\\sqrt{y} + 1)^2 - (y^2 + 1)^2\\Big]\\,dy$$' }
        ],
        finalAnswer: '(a) $V = \\frac{29\\pi}{30}$; (b) $V = \\pi\\int_0^1 [(\\sqrt{y}+1)^2 - (y^2+1)^2]\\,dy$.'
      },
      {
        id: 'ma-q3',
        points: 25,
        chapters: 'Ch. 6.2 & 6.4',
        prompt: '(a) [13 pts] Let $f(x) = e^{2x} + 3x$. Show that $f$ is invertible on $\\mathbb{R}$ and find $(f^{-1})\'(1)$.<br>(b) [12 pts] Find $\\frac{dy}{dx}$ for $y = (\\ln x)^x$ ($x > 1$).',
        rubric: [
          { pts: 5, text: 'Proves $f\'(x) = 2e^{2x} + 3 > 0 \\implies$ strictly increasing $\\implies$ invertible' },
          { pts: 8, text: 'Identifies $f(0) = 1 \\implies a = 0$ and computes $(f^{-1})\'(1) = 1/f\'(0) = 1/5$' },
          { pts: 6, text: 'Takes $\\ln y = x\\ln(\\ln x)$ and differentiates implicitly via Product & Chain Rules' },
          { pts: 6, text: 'Multiplies back by $y = (\\ln x)^x$ cleanly' }
        ],
        solutionSteps: [
          { label: 'Part (a)', detail: '$f\'(x) = 2e^{2x} + 3 \\ge 3 > 0$ for all $x \\in \\mathbb{R}$, so $f$ is strictly increasing and invertible. By inspection, $f(0) = e^0 + 0 = 1$, so $a = 0$. Therefore: $$(f^{-1})\'(1) = \\frac{1}{f\'(0)} = \\frac{1}{2e^0 + 3} = \\frac{1}{5}$$' },
          { label: 'Part (b)', detail: 'Take natural log: $\\ln y = x\\ln(\\ln x)$. Differentiate implicitly: $$\\frac{y\'}{y} = 1\\cdot\\ln(\\ln x) + x\\cdot\\frac{1/x}{\\ln x} = \\ln(\\ln x) + \\frac{1}{\\ln x}$$ Multiply by $y$: $$y\' = (\\ln x)^x\\left(\\ln(\\ln x) + \\frac{1}{\\ln x}\\right)$$' }
        ],
        finalAnswer: '(a) $(f^{-1})\'(1) = \\frac{1}{5}$; (b) $y\' = (\\ln x)^x\\left(\\ln(\\ln x) + \\frac{1}{\\ln x}\\right)$.'
      },
      {
        id: 'ma-q4',
        points: 25,
        chapters: 'Ch. 6.6',
        prompt: 'Solve the initial value problem on $(-\\frac{\\pi}{2}, \\frac{\\pi}{2})$: $$\\frac{dy}{dx} + (\\tan x)\\,y = \\cos^2 x, \\qquad y(0) = 2$$',
        rubric: [
          { pts: 7, text: 'Computes integrating factor $\\mu(x) = e^{\\int \\tan x\\,dx} = \\sec x$' },
          { pts: 7, text: 'Collapses LHS to $\\frac{d}{dx}[(\\sec x)y] = \\cos x$' },
          { pts: 6, text: 'Integrates to $(\\sec x)y = \\sin x + C$ and multiplies through by $\\cos x$ (including $C$!)' },
          { pts: 5, text: 'Applies $y(0) = 2$ to get $C = 2$ and final explicit solution' }
        ],
        solutionSteps: [
          { label: 'Step 1 — Integrating Factor', detail: 'Already in standard form with $P(x) = \\tan x$. On $(-\\pi/2, \\pi/2)$, $\\cos x > 0$, so: $$\\mu(x) = e^{\\int \\frac{\\sin x}{\\cos x}\\,dx} = e^{-\\ln(\\cos x)} = e^{\\ln(\\sec x)} = \\sec x$$' },
          { label: 'Step 2 — Multiply & Integrate', detail: '$$\\frac{d}{dx}\\big[(\\sec x)y\\big] = \\sec x\\cdot\\cos^2 x = \\cos x \\implies (\\sec x)y = \\sin x + C$$ Multiply both sides by $\\cos x$: $$y(x) = \\sin x\\cos x + C\\cos x$$' },
          { label: 'Step 3 — Initial Condition $y(0) = 2$', detail: '$2 = \\sin(0)\\cos(0) + C\\cos(0) \\implies C = 2$.' }
        ],
        finalAnswer: '$$y(x) = \\sin x\\cos x + 2\\cos x$$'
      }
    ]
  },

  {
    id: 'mock-b',
    title: 'Mock UAS Set B — High-Difficulty / Honor Final',
    durationMinutes: 90,
    difficulty: 'Honor Challenge',
    description: 'Tougher synthesis questions combining Riemann limits, Simpson error bounds, arc length perfect squares, hemispherical pumping work, and integral equations.',
    questions: [
      {
        id: 'mb-q1',
        points: 25,
        chapters: 'Ch. 4.2 & 4.6',
        prompt: '(a) [12 pts] Evaluate the exact limit by recognizing it as a definite integral: $$\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{i=1}^{n} \\frac{1}{1 + \\frac{i}{n}}$$ (b) [13 pts] Find the smallest valid integer $n$ so Simpson\'s Rule approximates $\\int_0^2 e^{x/2}\\,dx$ with absolute error at most $10^{-3}$ (you may use $e < 3$).',
        rubric: [
          { pts: 6, text: 'Identifies $\\Delta x = 1/n$ and converts limit to $\\int_0^1 \\frac{1}{1+x}\\,dx$ (or $\\int_1^2 \\frac{1}{x}\\,dx$)' },
          { pts: 6, text: 'Evaluates integral cleanly to $\\ln 2$' },
          { pts: 7, text: 'Computes $f^{(4)}(x) = \\frac{1}{16}e^{x/2}$ and maximizes on $[0,2]$ to get $K_4 = e/16 < 3/16$' },
          { pts: 6, text: 'Solves $n^4 \\ge 33.33 \\implies n \\ge 2.40$ and rounds up to smallest EVEN integer $n = 4$' }
        ],
        solutionSteps: [
          { label: 'Part (a)', detail: 'On $[0, 1]$, $\\Delta x = \\frac{1}{n}$ and $x_i = \\frac{i}{n}$, so the sum is the right Riemann sum for $f(x) = \\frac{1}{1+x}$: $$\\int_0^1 \\frac{1}{1+x}\\,dx = \\Big[\\ln(1+x)\\Big]_0^1 = \\ln 2 - \\ln 1 = \\ln 2$$' },
          { label: 'Part (b)', detail: '$f^{(4)}(x) = \\frac{1}{16}e^{x/2}$ is increasing on $[0,2]$, so $K_4 = \\frac{e}{16} < \\frac{3}{16}$. By Simpson\'s error bound: $$|E_S| \\le \\frac{(2-0)^5}{180n^4}\\cdot\\frac{3}{16} = \\frac{1}{30n^4} \\le 10^{-3} \\implies n^4 \\ge \\frac{1000}{30} \\approx 33.33 \\implies n \\ge 2.40$$ Note $n=2$ gives $2^4 = 16 < 30.2$ (even with exact $e$), so the smallest valid EVEN integer is $n = 4$.' }
        ],
        finalAnswer: '(a) $\\ln 2$; (b) $n = 4$.'
      },
      {
        id: 'mb-q2',
        points: 25,
        chapters: 'Ch. 5.4 & 5.6',
        prompt: '(a) [15 pts] Find the exact arc length of $y = \\frac{x^4}{8} + \\frac{1}{4x^2}$ for $1 \\le x \\le 2$.<br>(b) [10 pts] Use the Theorem of Pappus to find the volume formed by revolving the triangle with vertices $(2,0)$, $(5,0)$, and $(2,6)$ about the $y$-axis.',
        rubric: [
          { pts: 8, text: 'Computes $y\' = \\frac{x^3}{2} - \\frac{1}{2x^3}$ and factors $1 + (y\')^2 = \\left(\\frac{x^3}{2} + \\frac{1}{2x^3}\\right)^2$' },
          { pts: 7, text: 'Integrates cleanly on $[1,2]$ to obtain $L = \\frac{33}{16}$' },
          { pts: 5, text: 'Finds triangle area $A = 9$ and centroid $\\bar{x} = (2+5+2)/3 = 3$' },
          { pts: 5, text: 'Applies Pappus $V = 2\\pi\\bar{r}A = 54\\pi$' }
        ],
        solutionSteps: [
          { label: 'Part (a)', detail: '$y\' = \\frac{x^3}{2} - \\frac{1}{2x^3}$, so $1 + (y\')^2 = 1 + \\frac{x^6}{4} - \\frac{1}{2} + \\frac{1}{4x^6} = \\left(\\frac{x^3}{2} + \\frac{1}{2x^3}\\right)^2$. On $[1,2]$: $$L = \\int_1^2 \\left(\\frac{x^3}{2} + \\frac{1}{2}x^{-3}\\right)\\,dx = \\left[\\frac{x^4}{8} - \\frac{1}{4x^2}\\right]_1^2 = \\left(2 - \\frac{1}{16}\\right) - \\left(\\frac{1}{8} - \\frac{1}{4}\\right) = \\frac{33}{16}$$' },
          { label: 'Part (b)', detail: 'Base $= 3$, height $= 6 \\implies A = \\frac{1}{2}(3)(6) = 9$. Centroid of any triangle is the average of its vertices: $\\bar{x} = \\frac{2+5+2}{3} = 3$, so $\\bar{r} = 3$. By Pappus: $$V = 2\\pi(3)(9) = 54\\pi$$' }
        ],
        finalAnswer: '(a) $L = \\frac{33}{16}$; (b) $V = 54\\pi$.'
      },
      {
        id: 'mb-q3',
        points: 25,
        chapters: 'Ch. 5.5',
        prompt: 'A hemispherical tank of radius $3\\text{ m}$ (with its flat circular opening at the top) is completely full of water ($\\delta = 9800\\text{ N/m}^3$). Calculate the exact work required to pump all of the water over the top rim.',
        rubric: [
          { pts: 6, text: 'Defines coordinate axis clearly (e.g., $y=0$ at top rim, pointing down to $y=3$)' },
          { pts: 7, text: 'Uses Pythagoras to find slice radius squared $r^2 = 9 - y^2$' },
          { pts: 6, text: 'Sets up correct work integral $W = 9800\\pi\\int_0^3 y(9 - y^2)\\,dy$' },
          { pts: 6, text: 'Evaluates accurately to $198{,}450\\pi\\text{ J}$' }
        ],
        solutionSteps: [
          { label: 'Step 1 — Coordinate Axis & Pythagoras', detail: 'Set $y = 0$ at the top rim and measure $y$ downward to the bottom $y = 3$. At depth $y \\in [0,3]$, $r^2 + y^2 = 3^2 \\implies r^2 = 9 - y^2$, so slice area $A(y) = \\pi(9 - y^2)$ and lift distance $d(y) = y$.' },
          { label: 'Step 2 — Integrate Work', detail: '$$W = \\int_0^3 9800\\pi(9 - y^2)\\,y\\,dy = 9800\\pi\\left[\\frac{9}{2}y^2 - \\frac{y^4}{4}\\right]_0^3 = 9800\\pi\\left(\\frac{81}{2} - \\frac{81}{4}\\right) = 9800\\pi\\cdot\\frac{81}{4} = 198{,}450\\pi\\text{ J}$$' }
        ],
        finalAnswer: '$$W = 198{,}450\\pi\\text{ J} \\approx 6.235 \\times 10^5\\text{ J}$$'
      },
      {
        id: 'mb-q4',
        points: 25,
        chapters: 'Ch. 4.3, 6.2 & 6.3',
        prompt: 'Find a continuous function $f(x)$ and the unique constant $a$ such that for all $x \\in \\mathbb{R}$: $$\\int_a^x f(t)\\,dt = e^{2x} + 3x - 1$$ Then compute the exact value of $\\displaystyle\\int_0^{\\ln 2} f(x)\\,dx$.',
        rubric: [
          { pts: 8, text: 'Differentiates both sides via FTC I to get $f(x) = 2e^{2x} + 3$' },
          { pts: 9, text: 'Plugs $x = a$ into original equation ($e^{2a} + 3a - 1 = 0$), finds $a = 0$, and notes uniqueness since $f(x) > 0$' },
          { pts: 8, text: 'Evaluates $\\int_0^{\\ln 2} f(x)\\,dx = 3 + 3\\ln 2$ cleanly using $e^{2\\ln 2} = 4$' }
        ],
        solutionSteps: [
          { label: 'Step 1 — Differentiate via FTC I', detail: 'Differentiating both sides w.r.t. $x$ yields $f(x) = 2e^{2x} + 3$.' },
          { label: 'Step 2 — Solve for $a$ via Zero-Width Property', detail: 'Plug $x = a$: $0 = \\int_a^a f(t)\\,dt = e^{2a} + 3a - 1$. Testing $a = 0$ gives $1 + 0 - 1 = 0$. Since the RHS has derivative $2e^{2x} + 3 > 0$, it is strictly increasing, making $a = 0$ unique!' },
          { label: 'Step 3 — Evaluate Definite Integral', detail: 'Directly from the given identity with $a = 0$: $$\\int_0^{\\ln 2} f(x)\\,dx = e^{2\\ln 2} + 3\\ln 2 - 1 = e^{\\ln 4} + 3\\ln 2 - 1 = 3 + 3\\ln 2$$' }
        ],
        finalAnswer: '$f(x) = 2e^{2x} + 3$, $a = 0$, and $\\int_0^{\\ln 2} f(x)\\,dx = 3 + 3\\ln 2$.'
      }
    ]
  },

  {
    id: 'mock-c',
    title: 'Mock UAS Set C — Applications, Probability & ODE Gauntlet',
    durationMinutes: 90,
    difficulty: 'Application Heavy',
    description: 'Pure Chapter 5–6 mastery: Cross-section volumes, Continuous PDF/CDF & Median, Newton\'s Cooling forensics, and RL Electrical Circuits.',
    questions: [
      {
        id: 'mc-q1',
        points: 25,
        chapters: 'Ch. 5.1 & 5.2',
        prompt: 'Let $R$ be the region bounded by $y = 4 - x^2$ and the $x$-axis.<br>(a) [8 pts] Find the area of $R$.<br>(b) [17 pts] Find the exact volume of the solid whose base is $R$ and whose cross-sections perpendicular to the $x$-axis are <strong>semicircles</strong> with diameters lying in $R$.',
        rubric: [
          { pts: 8, text: 'Finds roots $x = \\pm 2$ and computes area $A = \\frac{32}{3}$' },
          { pts: 7, text: 'Correctly writes semicircle area $A(x) = \\frac{\\pi}{8}d^2 = \\frac{\\pi}{8}(4 - x^2)^2$ (NOT $\\frac{\\pi}{2}d^2$!)' },
          { pts: 10, text: 'Expands, uses even symmetry on $[-2,2]$, and evaluates accurately to $V = \\frac{64\\pi}{15}$' }
        ],
        solutionSteps: [
          { label: 'Part (a)', detail: 'Roots $4 - x^2 = 0 \\implies x = \\pm 2$. By even symmetry: $$A = 2\\int_0^2 (4 - x^2)\\,dx = 2\\left[4x - \\frac{x^3}{3}\\right]_0^2 = 2\\left(8 - \\frac{8}{3}\\right) = \\frac{32}{3}$$' },
          { label: 'Part (b)', detail: 'Diameter $d(x) = 4 - x^2 \\implies$ radius $= \\frac{4 - x^2}{2} \\implies A(x) = \\frac{\\pi}{8}(4 - x^2)^2$. By even symmetry: $$V = 2\\cdot\\frac{\\pi}{8}\\int_0^2 (16 - 8x^2 + x^4)\\,dx = \\frac{\\pi}{4}\\left[16x - \\frac{8}{3}x^3 + \\frac{x^5}{5}\\right]_0^2 = \\frac{\\pi}{4}\\left(32 - \\frac{64}{3} + \\frac{32}{5}\\right) = \\frac{64\\pi}{15}$$' }
        ],
        finalAnswer: '(a) $A = \\frac{32}{3}$; (b) $V = \\frac{64\\pi}{15}$.'
      },
      {
        id: 'mc-q2',
        points: 25,
        chapters: 'Ch. 5.7 & 6.3',
        prompt: 'A continuous random variable $X$ has PDF $f(x) = c\\,e^{-2x}$ for $0 \\le x \\le \\ln 2$, and $f(x) = 0$ otherwise.<br>(a) [9 pts] Find the constant $c$.<br>(b) [8 pts] Write the complete piecewise CDF $F(x)$.<br>(c) [8 pts] Find the exact median $m$ satisfying $P(X \\le m) = \\frac{1}{2}$.',
        rubric: [
          { pts: 9, text: 'Integrates $\\int_0^{\\ln 2} c e^{-2x}\\,dx = \\frac{3}{8}c = 1 \\implies c = \\frac{8}{3}$' },
          { pts: 8, text: 'Writes all 3 branches of $F(x)$ ($0$, $\\frac{4}{3}(1 - e^{-2x})$, and $1$)' },
          { pts: 8, text: 'Solves $\\frac{4}{3}(1 - e^{-2m}) = \\frac{1}{2}$ cleanly for $m = \\frac{1}{2}\\ln(8/5)$' }
        ],
        solutionSteps: [
          { label: 'Part (a)', detail: '$$\\int_0^{\\ln 2} c\\,e^{-2x}\\,dx = c\\left[-\\frac{1}{2}e^{-2x}\\right]_0^{\\ln 2} = -\\frac{c}{2}\\left(\\frac{1}{4} - 1\\right) = \\frac{3c}{8} = 1 \\implies c = \\frac{8}{3}$$' },
          { label: 'Part (b)', detail: 'For $0 \\le x \\le \\ln 2$: $F(x) = \\int_0^x \\frac{8}{3}e^{-2t}\\,dt = \\frac{4}{3}(1 - e^{-2x})$. Piecewise: $F(x) = 0$ for $x < 0$; $\\frac{4}{3}(1-e^{-2x})$ on $[0, \\ln 2]$; $1$ for $x > \\ln 2$.' },
          { label: 'Part (c)', detail: '$$\\frac{4}{3}(1 - e^{-2m}) = \\frac{1}{2} \\implies 1 - e^{-2m} = \\frac{3}{8} \\implies e^{-2m} = \\frac{5}{8} \\implies m = \\frac{1}{2}\\ln\\!\\left(\\frac{8}{5}\\right) \\approx 0.235$$' }
        ],
        finalAnswer: '(a) $c = \\frac{8}{3}$; (b) $F(x) = \\frac{4}{3}(1 - e^{-2x})$ on $[0,\\ln 2]$; (c) $m = \\frac{1}{2}\\ln(8/5)$.'
      },
      {
        id: 'mc-q3',
        points: 25,
        chapters: 'Ch. 6.5',
        prompt: 'An object is discovered at $t = 0$ with temperature $30^\\circ\\text{C}$ inside a room held at $20^\\circ\\text{C}$. One hour later ($t = 1$), its temperature has fallen to $26^\\circ\\text{C}$. Assuming Newton\'s Law of Cooling and that the object started at $37^\\circ\\text{C}$, how many hours before discovery ($t = 0$) did cooling begin?',
        rubric: [
          { pts: 7, text: 'Writes $T(t) = 20 + 10e^{kt}$ with ambient $T_m = 20$ and $T(0) = 30$' },
          { pts: 8, text: 'Finds exact $e^k = 3/5 \\implies k = \\ln(3/5)$ from $T(1) = 26$' },
          { pts: 10, text: 'Solves $37 = 20 + 10e^{kt}$ to get $t = \\frac{\\ln(1.7)}{\\ln(0.6)} \\approx -1.04\\text{ hr}$' }
        ],
        solutionSteps: [
          { label: 'Step 1 — Fit Model to $t = 0$ and $t = 1$', detail: '$T(t) = 20 + (30 - 20)e^{kt} = 20 + 10e^{kt}$. Using $T(1) = 26$: $$26 = 20 + 10e^k \\implies e^k = \\frac{6}{10} = \\frac{3}{5} \\implies k = \\ln(0.6)$$' },
          { label: 'Step 2 — Back-Solve for $T(t) = 37$', detail: '$$37 = 20 + 10e^{kt} \\implies e^{kt} = 1.7 \\implies t = \\frac{\\ln(1.7)}{\\ln(0.6)} \\approx -1.039\\text{ hours}$$ Cooling began roughly $1.04$ hours ($62.3$ minutes) prior to discovery.' }
        ],
        finalAnswer: '$$\\left|\\frac{\\ln(1.7)}{\\ln(0.6)}\\right| \\approx 1.04\\text{ hours before discovery}$$'
      },
      {
        id: 'mc-q4',
        points: 25,
        chapters: 'Ch. 6.6',
        prompt: 'An RL electrical circuit with inductance $L = 2\\text{ H}$, resistance $R = 10\\,\\Omega$, and constant voltage $E(t) = 40\\text{ V}$ starts with zero current $I(0) = 0\\text{ A}$.<br>(a) [17 pts] Set up and solve the linear IVP $L\\frac{dI}{dt} + RI = E(t)$ for $I(t)$.<br>(b) [8 pts] Find the steady-state current $\\lim_{t\\to\\infty} I(t)$ and the exact time $t$ when $I(t)$ reaches $90\\%$ of steady state.',
        rubric: [
          { pts: 5, text: 'Divides by $L = 2$ to get standard form $I\' + 5I = 20$' },
          { pts: 7, text: 'Uses integrating factor $\\mu(t) = e^{5t}$ and integrates to $I(t) = 4 + Ce^{-5t}$' },
          { pts: 5, text: 'Applies $I(0) = 0$ to obtain $I(t) = 4(1 - e^{-5t})$' },
          { pts: 8, text: 'Finds steady state $4\\text{ A}$ and $90\\%$ time $t = \\frac{\\ln 10}{5} \\approx 0.461\\text{ s}$' }
        ],
        solutionSteps: [
          { label: 'Part (a) — Linear ODE Solution', detail: 'Divide $2I\' + 10I = 40$ by $2$: $I\' + 5I = 20$. Integrating factor $\\mu(t) = e^{5t}$: $$\\frac{d}{dt}\\big[e^{5t}I\\big] = 20e^{5t} \\implies e^{5t}I = 4e^{5t} + C \\implies I(t) = 4 + Ce^{-5t}$$ Applying $I(0) = 0$ gives $C = -4$, so $I(t) = 4(1 - e^{-5t})\\text{ A}$.' },
          { label: 'Part (b) — Steady State & $90\\%$ Time', detail: 'As $t \\to \\infty$, $e^{-5t} \\to 0 \\implies I_{\\text{steady}} = 4\\text{ A}$. Set $4(1 - e^{-5t}) = 0.90(4)$: $$1 - e^{-5t} = 0.90 \\implies e^{-5t} = 0.10 \\implies -5t = -\\ln 10 \\implies t = \\frac{\\ln 10}{5} \\approx 0.4605\\text{ s}$$' }
        ],
        finalAnswer: '(a) $I(t) = 4(1 - e^{-5t})\\text{ A}$; (b) Steady state $= 4\\text{ A}$, reaches $90\\%$ at $t = \\frac{\\ln 10}{5} \\approx 0.461\\text{ s}$.'
      }
    ]
  }
];
