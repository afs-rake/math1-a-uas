// Chapters 3.8 – 4.6: Antiderivatives, Differential Equations & The Definite Integral
// Varberg, Purcell, Rigdon — Calculus, 9th Edition (MA1101)

export const DATA_CH3_4 = [
  {
    id: 'ch-3-8',
    number: '3.8',
    chapter: 3,
    chapterTitle: 'Antiderivatives & Intro to ODEs',
    title: 'Antiderivatives',
    examWeight: 'Core Foundation',
    intuition: 'Antidifferentiation runs the derivative machine in reverse: given the instantaneous rate of change $f(x)$, recover the entire family of original functions $F(x) + C$ whose slopes match $f(x)$ everywhere.',
    formulas: [
      {
        id: 'f-3-8-power',
        title: 'Power Rule for Antiderivatives',
        latex: '\\int x^r\\,dx = \\frac{x^{r+1}}{r+1} + C \\quad (r \\neq -1)',
        note: 'Add 1 to the exponent and divide by the new exponent. Never use for $r = -1$ (that yields $\\ln|x| + C$ in Ch. 6.1).',
        tags: ['power rule', 'antiderivative', 'indefinite integral']
      },
      {
        id: 'f-3-8-gen-power',
        title: 'Generalized Power Rule (Chain Rule in Reverse)',
        latex: '\\int [g(x)]^r g\'(x)\\,dx = \\frac{[g(x)]^{r+1}}{r+1} + C \\quad (r \\neq -1)',
        note: 'Spotting the exact inner derivative $g\'(x)$ (up to a constant factor) lets you integrate composite powers without expanding.',
        tags: ['generalized power rule', 'substitution', 'chain rule']
      },
      {
        id: 'f-3-8-trig',
        title: 'Fundamental Trig Antiderivatives',
        latex: '\\int \\sin x\\,dx = -\\cos x + C, \\quad \\int \\cos x\\,dx = \\sin x + C, \\quad \\int \\sec^2 x\\,dx = \\tan x + C',
        note: 'Also memorize: $\\int \\csc^2 x\\,dx = -\\cot x + C$, $\\int \\sec x\\tan x\\,dx = \\sec x + C$, $\\int \\csc x\\cot x\\,dx = -\\csc x + C$.',
        tags: ['trigonometry', 'sin', 'cos', 'sec']
      },
      {
        id: 'f-3-8-linearity',
        title: 'Linearity of the Indefinite Integral',
        latex: '\\int [k\\,f(x) \\pm m\\,g(x)]\\,dx = k\\int f(x)\\,dx \\pm m\\int g(x)\\,dx',
        note: 'Constants factor outside, and sums/differences split term-by-term. Products and quotients NEVER split!',
        tags: ['linearity', 'indefinite integral']
      }
    ],
    theorems: [
      {
        name: 'Definition & Uniqueness up to a Constant',
        statement: '$F$ is an antiderivative of $f$ on an interval $I$ if $F\'(x) = f(x)$ for all $x \\in I$. If $F$ and $G$ are both antiderivatives of $f$ on an interval $I$, then $G(x) = F(x) + C$ for some constant $C$.',
        conditions: 'The domain $I$ must be a single connected interval (otherwise different connected components can carry different constants $C_1, C_2$).',
        insight: 'Always check your answer by differentiating it—if $\\frac{d}{dx}[\\text{answer}] = \\text{integrand}$, you have 100% certainty.'
      },
      {
        name: 'Indefinite Integral Operator Linearity',
        statement: 'The operator $D_x^{-1}$ (denoted $\\int \\cdots\\,dx$) is a linear operator on the space of functions possessing antiderivatives.',
        conditions: '$k$ and $m$ must be constants independent of the variable of integration $x$.',
        insight: 'You can pull a constant $3$ across $\\int$, but you can NEVER pull $x$ across $\\int$.'
      }
    ],
    traps: [
      {
        title: 'Forgetting the Constant of Integration $+C$',
        mistake: 'Writing $\\int 2x\\,dx = x^2$ on an indefinite integral or losing $+C$ midway through a multi-step problem.',
        fix: 'Write $+ C$ immediately the instant the $\\int$ sign disappears. MA1101 graders routinely deduct points for missing $+C$.'
      },
      {
        title: 'Integrating Products or Quotients Term-by-Term',
        mistake: 'Claiming $\\int x\\cos x\\,dx = \\left(\\frac{x^2}{2}\\right)(\\sin x) + C$ or $\\int \\frac{x^2+1}{x^2}\\,dx = \\frac{x^3/3 + x}{x^3/3}$.',
        fix: 'There is NO product or quotient rule for integrals. Expand algebraically first, split single-term denominators, or use substitution.'
      },
      {
        title: 'Sign Confusion on $\\sin x$ vs. $\\cos x$',
        mistake: 'Writing $\\int \\sin x\\,dx = \\cos x + C$ (mixing up derivative and antiderivative signs).',
        fix: 'Verify mentally: derivative of $-\\cos x$ is $-(-\\sin x) = +\\sin x$. Any antiderivative starting with "co-" ($\\cos, \\cot, \\csc$) gets a minus sign.'
      }
    ],
    examples: [
      {
        title: 'Generalized Power Rule with Trigonometric Composite',
        difficulty: 'UAS Standard',
        problem: 'Evaluate the indefinite integral: $$\\int \\sin^4(3x)\\cos(3x)\\,dx$$',
        hint: 'Identify the inner function $g(x) = \\sin(3x)$. What is $g\'(x)$, and what constant factor do you need to balance inside and outside the integral?',
        steps: [
          {
            label: 'Step 1 — Match Generalized Power Form',
            detail: 'Let $g(x) = \\sin(3x)$ and $r = 4$. Differentiating gives $g\'(x) = 3\\cos(3x)$.'
          },
          {
            label: 'Step 2 — Balance the Missing Constant Factor',
            detail: 'Insert $3$ inside and $\\frac{1}{3}$ outside using linearity: $$\\int \\sin^4(3x)\\cos(3x)\\,dx = \\frac{1}{3}\\int [\\sin(3x)]^4 \\cdot 3\\cos(3x)\\,dx$$'
          },
          {
            label: 'Step 3 — Apply Generalized Power Rule & Verify',
            detail: 'Apply $\\int [g(x)]^4 g\'(x)\\,dx = \\frac{[g(x)]^5}{5} + C$: $$\\frac{1}{3}\\cdot\\frac{\\sin^5(3x)}{5} + C = \\frac{1}{15}\\sin^5(3x) + C$$ Differentiating gives $\\frac{5}{15}\\sin^4(3x)\\cdot 3\\cos(3x) = \\sin^4(3x)\\cos(3x)$ ✓.'
          }
        ],
        finalAnswer: '$$\\frac{1}{15}\\sin^5(3x) + C$$'
      },
      {
        title: 'Algebraic Rewrite Before Power Rule',
        difficulty: 'UAS Classic',
        problem: 'Find the general antiderivative for $x > 0$: $$\\int \\frac{(2x^2 - 3)^2}{\\sqrt{x}}\\,dx$$',
        hint: 'Never integrate numerator and denominator separately! Expand the square first, then divide every term by $x^{1/2}$.',
        steps: [
          {
            label: 'Step 1 — Expand Numerator',
            detail: '$(2x^2 - 3)^2 = 4x^4 - 12x^2 + 9$.'
          },
          {
            label: 'Step 2 — Divide Term-by-Term by $x^{1/2}$',
            detail: '$$\\frac{4x^4 - 12x^2 + 9}{x^{1/2}} = 4x^{7/2} - 12x^{3/2} + 9x^{-1/2}$$'
          },
          {
            label: 'Step 3 — Integrate Using Linearity & Power Rule',
            detail: '$$\\int (4x^{7/2} - 12x^{3/2} + 9x^{-1/2})\\,dx = 4\\cdot\\frac{x^{9/2}}{9/2} - 12\\cdot\\frac{x^{5/2}}{5/2} + 9\\cdot\\frac{x^{1/2}}{1/2} + C$$ Simplify the complex fractions by inverting and multiplying.'
          }
        ],
        finalAnswer: '$$\\frac{8}{9}x^{9/2} - \\frac{24}{5}x^{5/2} + 18\\sqrt{x} + C$$'
      }
    ]
  },

  {
    id: 'ch-3-9',
    number: '3.9',
    chapter: 3,
    chapterTitle: 'Antiderivatives & Intro to ODEs',
    title: 'Introduction to Differential Equations',
    examWeight: 'High Yield',
    decisionMatrixId: 'ode',
    intuition: 'A differential equation relates a function to its own rate of change. Separation of variables cleanly gathers all $y$-terms on the left and all $x$-terms on the right so each side can be integrated directly; an initial condition pins down the exact curve out of an infinite family.',
    formulas: [
      {
        id: 'f-3-9-sep',
        title: 'Separable Differential Equation',
        latex: '\\frac{dy}{dx} = \\frac{g(x)}{h(y)} \\iff \\int h(y)\\,dy = \\int g(x)\\,dx',
        note: 'Collect every $y$ with $dy$ and every $x$ with $dx$, then integrate both sides. Only ONE combined constant $+C$ is needed.',
        tags: ['separable', 'ode', 'differential equation']
      },
      {
        id: 'f-3-9-ivp',
        title: 'Initial Value Problem (IVP)',
        latex: '\\frac{dy}{dx} = F(x, y), \\quad y(x_0) = y_0',
        note: 'Substitute $(x_0, y_0)$ right after integrating to solve for $C$, then isolate $y(x)$ using the sign branch matching $y(x_0) = y_0$.',
        tags: ['ivp', 'initial condition', 'particular solution']
      },
      {
        id: 'f-3-9-motion',
        title: 'Rectilinear Motion Chain',
        latex: 'v(t) = \\int a(t)\\,dt, \\qquad s(t) = \\int v(t)\\,dt',
        note: 'For free fall near Earth (upward positive): $a(t) = -g$ ($-32\\text{ ft/s}^2$ or $-9.8\\text{ m/s}^2$), giving $s(t) = -\\frac{1}{2}gt^2 + v_0 t + s_0$.',
        tags: ['motion', 'kinematics', 'falling body', 'velocity']
      }
    ],
    theorems: [
      {
        name: 'Method of Separation of Variables',
        statement: 'If a first-order ODE can be written in the factored form $h(y)\\,dy = g(x)\\,dx$, then any differentiable solution satisfies $H(y) = G(x) + C$, where $H\'(y) = h(y)$ and $G\'(x) = g(x)$.',
        conditions: 'Always check whether dividing by a factor $f(y)$ dropped constant (equilibrium) solutions where $f(y) = 0$.',
        insight: 'For $y\' = F(x,y)$ to be separable, the right-hand side MUST factor as a pure product $g(x)\\cdot p(y)$, never a sum like $x + y$.'
      }
    ],
    traps: [
      {
        title: 'Treating a Non-Separable Sum as Separable',
        mistake: 'Trying to separate $\\frac{dy}{dx} = x + y$ into $dy - y = x\\,dx$ (missing $dx$ on $y$!).',
        fix: 'Every term MUST be multiplied by a differential before integrating. Equations like $y\' - y = x$ are linear ODEs solved via integrating factor (Ch. 6.6).'
      },
      {
        title: 'Choosing the Wrong Square-Root Sign Branch in an IVP',
        mistake: 'Automatically writing $y = +\\sqrt{\\cdots}$ when solving $(y - k)^2 = G(x) + C$ without checking $y(x_0) = y_0$.',
        fix: 'Plug $x = x_0$ into both $+$ and $-$ branches; only the branch reproducing $y_0$ is valid.'
      },
      {
        title: 'Using Positive Gravity While Defining Upward as Positive',
        mistake: 'Setting $a(t) = +32\\text{ ft/s}^2$ when initial velocity $v_0 > 0$ points upward.',
        fix: 'Fix a coordinate axis at the start (usually upward = positive, ground = $0$), then $a(t) = -g$ consistently.'
      }
    ],
    examples: [
      {
        title: 'Separable IVP with Sign-Branch Selection',
        difficulty: 'Guaranteed UAS',
        problem: 'Solve the initial value problem explicitly for $y(x)$: $$\\frac{dy}{dx} = \\frac{3x^2 + 2}{2y - 4}, \\qquad y(1) = 0$$',
        hint: 'Multiply across to separate $(2y-4)\\,dy = (3x^2+2)\\,dx$, integrate, find $C$ immediately, then complete the square for $y$ and check which sign of $\\pm\\sqrt{\\cdot}$ yields $y(1)=0$.',
        steps: [
          {
            label: 'Step 1 — Separate Variables & Integrate',
            detail: '$$(2y - 4)\\,dy = (3x^2 + 2)\\,dx \\implies \\int (2y - 4)\\,dy = \\int (3x^2 + 2)\\,dx$$ $$y^2 - 4y = x^3 + 2x + C$$'
          },
          {
            label: 'Step 2 — Apply Initial Condition $y(1) = 0$',
            detail: '$$0^2 - 4(0) = 1^3 + 2(1) + C \\implies C = -3$$ Thus $y^2 - 4y = x^3 + 2x - 3$.'
          },
          {
            label: 'Step 3 — Complete the Square & Pick Correct Branch',
            detail: 'Add $4$ to both sides: $$(y - 2)^2 = x^3 + 2x + 1 \\implies y = 2 \\pm \\sqrt{x^3 + 2x + 1}$$ Testing $x = 1$: $2 \\pm \\sqrt{4} = 2 \\pm 2$. To match $y(1) = 0$, we MUST select the negative branch.'
          }
        ],
        finalAnswer: '$$y(x) = 2 - \\sqrt{x^3 + 2x + 1}$$'
      },
      {
        title: 'Vertical Projectile Motion from a Cliff',
        difficulty: 'UAS Classic',
        problem: 'A stone is thrown straight upward from the edge of a $64\\text{ ft}$ cliff with initial velocity $v_0 = 48\\text{ ft/s}$ (assume $a(t) = -32\\text{ ft/s}^2$). Find (a) the maximum height above the ground and (b) the impact velocity when it hits the ground.',
        hint: 'Integrate $a(t)$ twice, finding $C_1 = v(0)$ and $C_2 = s(0)$. Max height occurs at $v(t) = 0$; ground impact occurs at $s(t) = 0$.',
        steps: [
          {
            label: 'Step 1 — Recover $v(t)$ and $s(t)$',
            detail: '$$v(t) = \\int (-32)\\,dt = -32t + C_1 \\xrightarrow{v(0)=48} v(t) = -32t + 48$$ $$s(t) = \\int (-32t + 48)\\,dt = -16t^2 + 48t + C_2 \\xrightarrow{s(0)=64} s(t) = -16t^2 + 48t + 64$$'
          },
          {
            label: 'Step 2 — Maximum Height ($v(t) = 0$)',
            detail: '$-32t + 48 = 0 \\implies t = 1.5\\text{ s}$. Substituting into $s(t)$: $$s(1.5) = -16(2.25) + 48(1.5) + 64 = -36 + 72 + 64 = 100\\text{ ft}$$'
          },
          {
            label: 'Step 3 — Ground Impact ($s(t) = 0$)',
            detail: '$-16(t^2 - 3t - 4) = 0 \\implies -16(t - 4)(t + 1) = 0 \\implies t = 4\\text{ s}$ (since $t \\ge 0$). Velocity at impact: $$v(4) = -32(4) + 48 = -80\\text{ ft/s}$$'
          }
        ],
        finalAnswer: '(a) Max height $= 100\\text{ ft}$; (b) Impact velocity $= -80\\text{ ft/s}$ (downward at $80\\text{ ft/s}$).'
      }
    ]
  },

  {
    id: 'ch-4-1',
    number: '4.1',
    chapter: 4,
    chapterTitle: 'The Definite Integral',
    title: 'Introduction to Area & Sigma Notation',
    examWeight: 'High Yield',
    intuition: 'To measure curved area without guessing, slice the region into $n$ thin vertical rectangles (inscribed below or circumscribed above the curve), sum their areas cleanly with closed-form $\\Sigma$ identities, and let $n \\to \\infty$ so the jagged staircase melts into the exact curve.',
    formulas: [
      {
        id: 'f-4-1-linearity',
        title: 'Linearity of Sigma Notation',
        latex: '\\sum_{i=1}^{n} (c\\,a_i \\pm b_i) = c\\sum_{i=1}^{n} a_i \\pm \\sum_{i=1}^{n} b_i, \\qquad \\sum_{i=1}^{n} c = nc',
        note: 'The constant sum $\\sum_{i=1}^n c$ equals $nc$ (NOT $c$!). For lower bound $m$: $\\sum_{i=m}^n c = (n - m + 1)c$.',
        tags: ['sigma', 'summation', 'linearity']
      },
      {
        id: 'f-4-1-i',
        title: 'Sum of First $n$ Integers',
        latex: '\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}',
        note: 'Gauss trick: pair $1+n$, $2+(n-1)$, etc. Asymptotic leading term: $\\frac{1}{2}n^2$.',
        tags: ['sigma', 'power sums']
      },
      {
        id: 'f-4-1-i2',
        title: 'Sum of Squares',
        latex: '\\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6}',
        note: 'Guaranteed exam formula for quadratic Riemann sums. Leading term: $\\frac{1}{3}n^3$.',
        tags: ['sigma', 'sum of squares']
      },
      {
        id: 'f-4-1-i3',
        title: 'Sum of Cubes',
        latex: '\\sum_{i=1}^{n} i^3 = \\left[\\frac{n(n+1)}{2}\\right]^2 = \\frac{n^2(n+1)^2}{4}',
        note: 'Exact square of the $\\sum i$ formula! Leading term: $\\frac{1}{4}n^4$.',
        tags: ['sigma', 'sum of cubes']
      },
      {
        id: 'f-4-1-poly',
        title: 'Inscribed vs. Circumscribed Polygon Area',
        latex: 'A(R_n) = \\sum_{i=1}^{n} f(x_{i-1})\\Delta x \\le A \\le \\sum_{i=1}^{n} f(x_i)\\Delta x = A(S_n)',
        note: 'Inequality direction shown for a NON-DECREASING nonnegative function $f$ on $[a,b]$; reversed if $f$ is non-increasing.',
        tags: ['inscribed', 'circumscribed', 'area']
      }
    ],
    theorems: [
      {
        name: 'Telescoping Collapse Property',
        statement: '$\\sum_{i=1}^{n} (a_i - a_{i-1}) = a_n - a_0$.',
        conditions: 'Requires consecutive indices; useful for proving the power sum formulas and evaluating partial-fraction sums.',
        insight: 'All intermediate terms cancel pairwise, leaving only the top and bottom boundary values.'
      },
      {
        name: 'Squeeze Principle for Polygon Areas',
        statement: 'If $f$ is continuous and nonnegative on $[a,b]$, then $\\lim_{n\\to\\infty} A(\\text{inscribed}_n) = \\lim_{n\\to\\infty} A(\\text{circumscribed}_n) = A$.',
        conditions: 'Uniform mesh $\\Delta x = \\frac{b-a}{n} \\to 0$.',
        insight: 'Because both limits agree, choosing right endpoints $x_i = a + i\\Delta x$ is algebraically cleanest for proofs.'
      }
    ],
    traps: [
      {
        title: 'Applying Power Sum Formulas When Lower Index $\\neq 1$',
        mistake: 'Plugging $n=20$ directly into $\\frac{n(n+1)}{2}$ for $\\sum_{k=5}^{20} k$.',
        fix: 'Always split $\\sum_{k=m}^{n} a_k = \\sum_{k=1}^{n} a_k - \\sum_{k=1}^{m-1} a_k$ (note $m - 1$, NOT $m$!).'
      },
      {
        title: 'Forgetting $\\sum_{i=1}^n 1 = n$',
        mistake: 'Writing $\\sum_{i=1}^n (3i + 4) = 3\\frac{n(n+1)}{2} + 4$.',
        fix: 'The constant $4$ is added $n$ times, giving $+4n$, not $+4$.'
      },
      {
        title: 'Confusing Index Variable $i$ with Upper Limit $n$',
        mistake: 'Pulling $i$ outside $\\sum_{i=1}^n$ or summing over $n$.',
        fix: 'Only expressions independent of the summation index $i$ (such as $\\frac{1}{n^3}$) may be factored out of $\\sum_{i=1}^n$.'
      }
    ],
    examples: [
      {
        title: 'Shifted-Index Quadratic Summation',
        difficulty: 'UAS Standard',
        problem: 'Compute the exact numerical value of: $$\\sum_{k=5}^{20} (3k^2 - 2k + 4)$$',
        hint: 'Rewrite as $\\sum_{k=1}^{20} - \\sum_{k=1}^{4}$, then apply the closed-form formulas for $\\sum k^2$, $\\sum k$, and $\\sum c$.',
        steps: [
          {
            label: 'Step 1 — Write General Closed Form $S(n) = \\sum_{k=1}^n (3k^2 - 2k + 4)$',
            detail: '$$S(n) = 3\\cdot\\frac{n(n+1)(2n+1)}{6} - 2\\cdot\\frac{n(n+1)}{2} + 4n = \\frac{n(n+1)(2n+1)}{2} - n(n+1) + 4n$$'
          },
          {
            label: 'Step 2 — Evaluate $S(20)$ and $S(4)$',
            detail: '$$S(20) = \\frac{20(21)(41)}{2} - 20(21) + 80 = 8610 - 420 + 80 = 8270$$ $$S(4) = \\frac{4(5)(9)}{2} - 4(5) + 16 = 90 - 20 + 16 = 86$$'
          },
          {
            label: 'Step 3 — Subtract the Missing Head',
            detail: '$$\\sum_{k=5}^{20} = S(20) - S(4) = 8270 - 86 = 8184$$'
          }
        ],
        finalAnswer: '$$8184$$'
      },
      {
        title: 'Exact Curved Area by Limit of Circumscribed Polygons',
        difficulty: 'UAS Classic',
        problem: 'Using the definition of area as a limit of circumscribed polygons (do NOT use FTC II), find the exact area under $f(x) = x^2 + 2x$ on $[0, 3]$.',
        hint: 'Since $f$ is strictly increasing on $[0,3]$, right endpoints $x_i = \\frac{3i}{n}$ give circumscribed rectangles. Factor out powers of $n$ before taking $\\lim_{n\\to\\infty}$.',
        steps: [
          {
            label: 'Step 1 — Set Up Uniform Partition',
            detail: 'On $[0,3]$: $\\Delta x = \\frac{3 - 0}{n} = \\frac{3}{n}$ and right endpoints $x_i = 0 + i\\Delta x = \\frac{3i}{n}$. Because $f\'(x) = 2x + 2 > 0$ on $[0,3]$, the max on $[x_{i-1}, x_i]$ is $f(x_i)$.'
          },
          {
            label: 'Step 2 — Expand Area Sum $A_n$',
            detail: '$$A_n = \\sum_{i=1}^n f(x_i)\\Delta x = \\sum_{i=1}^n \\left(\\frac{9i^2}{n^2} + \\frac{6i}{n}\\right)\\frac{3}{n} = \\frac{27}{n^3}\\sum_{i=1}^n i^2 + \\frac{18}{n^2}\\sum_{i=1}^n i$$'
          },
          {
            label: 'Step 3 — Substitute Sigma Formulas & Take Limit',
            detail: '$$A_n = \\frac{27}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6} + \\frac{18}{n^2}\\cdot\\frac{n(n+1)}{2} = \\frac{9}{2}\\left(2 + \\frac{3}{n} + \\frac{1}{n^2}\\right) + 9\\left(1 + \\frac{1}{n}\\right)$$ Taking $n \\to \\infty$: $$A = \\frac{9}{2}(2) + 9(1) = 9 + 9 = 18$$'
          }
        ],
        finalAnswer: '$$A = 18$$'
      }
    ]
  },

  {
    id: 'ch-4-2',
    number: '4.2',
    chapter: 4,
    chapterTitle: 'The Definite Integral',
    title: 'The Definite Integral',
    examWeight: 'Guaranteed UAS',
    visualizer: 'riemann',
    intuition: 'The definite integral generalizes area to signed area (area above the $x$-axis minus area below). Unlike Ch. 4.1, partitions need not be uniform and sample points $\\bar{x}_i$ can lie anywhere inside each subinterval—as long as the widest subinterval norm $\\|P\\| \\to 0$.',
    formulas: [
      {
        id: 'f-4-2-riemann',
        title: 'Riemann Sum Definition of Definite Integral',
        latex: '\\int_a^b f(x)\\,dx = \\lim_{\\|P\\|\\to 0} \\sum_{i=1}^{n} f(\\bar{x}_i)\\,\\Delta x_i',
        note: '$\\|P\\| = \\max_i \\Delta x_i$ is the mesh norm and $\\bar{x}_i \\in [x_{i-1}, x_i]$ is any sample point.',
        tags: ['riemann sum', 'definite integral', 'partition']
      },
      {
        id: 'f-4-2-uniform',
        title: 'Uniform Partition Shortcut (When Integrable)',
        latex: '\\int_a^b f(x)\\,dx = \\lim_{n\\to\\infty} \\sum_{i=1}^{n} f(a + i\\Delta x)\\,\\Delta x, \\quad \\Delta x = \\frac{b-a}{n}',
        note: 'Once integrability is guaranteed, any uniform partition and right-endpoint choice yields the exact limit.',
        tags: ['uniform partition', 'limit of sum']
      },
      {
        id: 'f-4-2-bounds',
        title: 'Zero-Width & Reversed Limits',
        latex: '\\int_a^a f(x)\\,dx = 0, \\qquad \\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx',
        note: 'Swapping the upper and lower limits flips the sign of the definite integral.',
        tags: ['reversed limits', 'zero width']
      },
      {
        id: 'f-4-2-additivity',
        title: 'Interval Additivity Property',
        latex: '\\int_a^c f(x)\\,dx = \\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx',
        note: 'Holds for ANY ordering of $a, b, c$ (even if $b$ is outside $[a,c]$!), provided all three integrals exist.',
        tags: ['additivity', 'interval splitting']
      }
    ],
    theorems: [
      {
        name: 'Integrability Theorem (Purcell Theorem A)',
        statement: 'If $f$ is bounded on $[a,b]$ and continuous there except at a finite number of points, then $f$ is integrable on $[a,b]$. In particular, every continuous function on $[a,b]$ is integrable.',
        conditions: 'MUST be bounded on $[a,b]$! Unbounded functions like $f(x) = 1/x^2$ on $[-1,1]$ are NOT Riemann integrable (they become improper integrals in Calculus II).',
        insight: 'Jump discontinuities (like step functions) do NOT destroy integrability—only infinitely many discontinuities or vertical asymptotes can.'
      },
      {
        name: 'Signed Area Geometric Interpretation',
        statement: '$\\int_a^b f(x)\\,dx = A_{\\text{above}} - A_{\\text{below}}$ when $a < b$.',
        conditions: 'Requires $a < b$; if $a > b$, the sign flips.',
        insight: 'Always inspect for simple geometry (triangles, trapezoids, semicircles $\\sqrt{r^2 - x^2}$) before grinding algebra!'
      }
    ],
    traps: [
      {
        title: 'Confusing Definite Integral with Total Geometric Area',
        mistake: 'Claiming $\\int_{-1}^{1} x^3\\,dx$ is the geometric area between $y = x^3$ and the $x$-axis.',
        fix: 'Definite integrals give NET signed area ($0$ here). Total geometric area requires $\\int_{-1}^1 |x^3|\\,dx = \\frac{1}{2}$.'
      },
      {
        title: 'Forgetting the Sign Flip on Reversed Bounds $\\int_b^a$',
        mistake: 'Computing $\\int_3^1 4\\,dx = +8$ instead of $4(1-3) = -8$.',
        fix: 'Always check whether the lower limit is smaller than the upper limit; if not, factor out a minus sign first: $\\int_3^1 = -\\int_1^3$.'
      },
      {
        title: 'Misidentifying $\\Delta x$ When Converting a Limit to an Integral',
        mistake: 'Mapping $\\lim_{n\\to\\infty}\\sum_{i=1}^n \\frac{2}{n}\\left(1+\\frac{2i}{n}\\right)^3$ to $\\int_0^1 (1+2x)^3\\,dx$ without adjusting the factor $2$.',
        fix: 'Both $\\int_1^3 x^3\\,dx$ ($\\Delta x = 2/n$) and $2\\int_0^1 (1+2x)^3\\,dx$ ($\\Delta x = 1/n$) equal $20$, so make sure $dx$ matches the width factor outside!'
      }
    ],
    examples: [
      {
        title: 'Evaluating a Definite Integral Directly from Riemann Sum Limit',
        difficulty: 'Guaranteed UAS',
        problem: 'Express the limit $$L = \\lim_{n\\to\\infty} \\sum_{i=1}^{n} \\frac{2}{n}\\left(1 + \\frac{2i}{n}\\right)^3$$ as a definite integral on $[1, 3]$, and evaluate $L$ directly using sigma formulas.',
        hint: 'Match $\\Delta x = \\frac{2}{n}$ and $x_i = 1 + \\frac{2i}{n}$. Expand the cube $(1 + 2i/n)^3$ using the binomial theorem before summing.',
        steps: [
          {
            label: 'Step 1 — Identify the Definite Integral',
            detail: 'With $a = 1, b = 3$, we have $\\Delta x = \\frac{3-1}{n} = \\frac{2}{n}$ and $x_i = 1 + \\frac{2i}{n}$. Thus $L = \\int_1^3 x^3\\,dx$.'
          },
          {
            label: 'Step 2 — Expand Cube & Apply Sigma Identities',
            detail: '$$\\left(1 + \\frac{2i}{n}\\right)^3 = 1 + \\frac{6i}{n} + \\frac{12i^2}{n^2} + \\frac{8i^3}{n^3}$$ Multiply by $\\frac{2}{n}$ and sum from $i=1$ to $n$: $$S_n = \\frac{2}{n}(n) + \\frac{12}{n^2}\\cdot\\frac{n(n+1)}{2} + \\frac{24}{n^3}\\cdot\\frac{n(n+1)(2n+1)}{6} + \\frac{16}{n^4}\\cdot\\frac{n^2(n+1)^2}{4}$$'
          },
          {
            label: 'Step 3 — Simplify & Take $n \\to \\infty$',
            detail: '$$S_n = 2 + 6\\left(1 + \\frac{1}{n}\\right) + 4\\left(2 + \\frac{3}{n} + \\frac{1}{n^2}\\right) + 4\\left(1 + \\frac{2}{n} + \\frac{1}{n^2}\\right)$$ Taking $n \\to \\infty$: $$L = 2 + 6 + 8 + 4 = 20$$'
          }
        ],
        finalAnswer: '$$L = \\int_1^3 x^3\\,dx = 20$$'
      },
      {
        title: 'Interval Additivity, Linearity & Reversed Limits',
        difficulty: 'UAS Standard',
        problem: 'Suppose $\\int_1^5 f(x)\\,dx = 12$, $\\int_3^5 f(x)\\,dx = 5$, and $\\int_1^3 g(x)\\,dx = -4$. Compute: $$\\int_3^1 [2f(x) - 3g(x) + 4]\\,dx$$',
        hint: 'First solve for $\\int_1^3 f(x)\\,dx$ using additivity on $[1,5]$, then remember the reversed limits $\\int_3^1 = -\\int_1^3$ and the constant term $\\int_1^3 4\\,dx = 4(3-1)$.',
        steps: [
          {
            label: 'Step 1 — Use Additivity to Find $\\int_1^3 f(x)\\,dx$',
            detail: '$$\\int_1^5 f(x)\\,dx = \\int_1^3 f(x)\\,dx + \\int_3^5 f(x)\\,dx \\implies 12 = \\int_1^3 f(x)\\,dx + 5 \\implies \\int_1^3 f(x)\\,dx = 7$$'
          },
          {
            label: 'Step 2 — Flip Reversed Bounds & Apply Linearity',
            detail: '$$\\int_3^1 [2f(x) - 3g(x) + 4]\\,dx = -\\left[2\\int_1^3 f(x)\\,dx - 3\\int_1^3 g(x)\\,dx + \\int_1^3 4\\,dx\\right]$$'
          },
          {
            label: 'Step 3 — Substitute Known Values',
            detail: '$$= -[2(7) - 3(-4) + 4(3 - 1)] = -(14 + 12 + 8) = -34$$'
          }
        ],
        finalAnswer: '$$-34$$'
      }
    ]
  },

  {
    id: 'ch-4-3',
    number: '4.3',
    chapter: 4,
    chapterTitle: 'The Definite Integral',
    title: 'First Fundamental Theorem of Calculus (FTC I)',
    examWeight: 'Guaranteed UAS',
    intuition: 'If $A(x) = \\int_a^x f(t)\\,dt$ tracks the accumulated area up to moving right wall $x$, then nudging the wall by $dx$ adds a thin sliver of height $f(x)$ and width $dx$—so the rate of change of accumulated area is simply the current height $f(x)$!',
    formulas: [
      {
        id: 'f-4-3-ftc1',
        title: 'First Fundamental Theorem of Calculus (FTC I)',
        latex: '\\frac{d}{dx}\\left[\\int_a^x f(t)\\,dt\\right] = f(x)',
        note: 'Requires $f$ continuous on $[a,b]$ and constant lower limit $a$. Dummy variable $t$ disappears completely.',
        tags: ['ftc1', 'fundamental theorem', 'derivative of integral']
      },
      {
        id: 'f-4-3-leibniz',
        title: 'FTC I + Chain Rule (Both Limits Variable)',
        latex: '\\frac{d}{dx}\\left[\\int_{g(x)}^{h(x)} f(t)\\,dt\\right] = f(h(x))\\cdot h\'(x) - f(g(x))\\cdot g\'(x)',
        note: 'Top plugged in times derivative of top, MINUS bottom plugged in times derivative of bottom. Top-3 most tested MA1101 formula!',
        tags: ['ftc1', 'chain rule', 'leibniz rule']
      },
      {
        id: 'f-4-3-comparison',
        title: 'Comparison Property',
        latex: 'f(x) \\le g(x) \\text{ on } [a,b] \\implies \\int_a^b f(x)\\,dx \\le \\int_a^b g(x)\\,dx',
        note: 'Requires $a \\le b$. Integrals preserve inequalities!',
        tags: ['comparison', 'inequality']
      },
      {
        id: 'f-4-3-boundedness',
        title: 'Boundedness Property',
        latex: 'm \\le f(x) \\le M \\text{ on } [a,b] \\implies m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)',
        note: 'Used to prove upper and lower bounds on non-elementary integrals like $\\int e^{-x^2}\\,dx$ or $\\int \\frac{dx}{\\sqrt{x^2+1}}$.',
        tags: ['boundedness', 'integral estimation']
      }
    ],
    theorems: [
      {
        name: 'First Fundamental Theorem of Calculus',
        statement: 'Let $f$ be continuous on the closed interval $[a,b]$ and let $x$ be a variable point in $[a,b]$. Then $G(x) = \\int_a^x f(t)\\,dt$ is differentiable on $(a,b)$ and $G\'(x) = f(x)$.',
        conditions: '$f$ MUST be continuous at $x$. If the variable $x$ appears in the lower limit only ($\\int_x^a$), flip the bounds first to get $-f(x)$.',
        insight: 'For curve sketching of $G(x) = \\int_a^x f(t)\\,dt$: $G\'(x) = f(x)$ gives monotonicity/extrema, $G\'\'(x) = f\'(x)$ gives concavity/inflection points, and $G(a) = 0$ gives an exact anchor point.'
      }
    ],
    traps: [
      {
        title: 'Forgetting the Chain Rule Factor $h\'(x)$',
        mistake: 'Writing $\\frac{d}{dx}\\int_0^{x^3} \\cos(t^2)\\,dt = \\cos(x^6)$ and omitting $\\cdot 3x^2$.',
        fix: 'Whenever the upper/lower bound is not plain $x$, ALWAYS multiply by the derivative of that bound: $3x^2\\cos(x^6)$.'
      },
      {
        title: 'Forgetting the Minus Sign When $x$ Is in the Lower Limit',
        mistake: 'Writing $\\frac{d}{dx}\\int_x^5 f(t)\\,dt = +f(x)$.',
        fix: 'Flip first: $\\int_x^5 f(t)\\,dt = -\\int_5^x f(t)\\,dt$, so the derivative is $-f(x)$.'
      },
      {
        title: 'Differentiating an Integral with $x$ Inside the Integrand Blindly',
        mistake: 'Applying FTC I directly to $\\frac{d}{dx}\\int_0^x x\\sin(t)\\,dt$ without factoring $x$ out first.',
        fix: 'Since $x$ is constant with respect to $t$, pull it outside first: $x\\int_0^x \\sin(t)\\,dt$, then use the Product Rule + FTC I!'
      }
    ],
    examples: [
      {
        title: 'FTC I with Both Variable Bounds & Chain Rule',
        difficulty: 'Guaranteed UAS',
        problem: 'Let $F(x) = \\int_{x^2}^{\\sin x} \\sqrt{t^4 + 1}\\,dt$. Compute $F\'(x)$ and evaluate $F\'(0)$.',
        hint: 'Split at a convenient constant like $c = 0$: $\\int_{x^2}^{\\sin x} = \\int_0^{\\sin x} - \\int_0^{x^2}$, or apply the generalized FTC I + Chain Rule directly.',
        steps: [
          {
            label: 'Step 1 — Split at Constant $0$',
            detail: '$$F(x) = \\int_0^{\\sin x} \\sqrt{t^4 + 1}\\,dt - \\int_0^{x^2} \\sqrt{t^4 + 1}\\,dt$$ Note $f(t) = \\sqrt{t^4 + 1}$ is continuous everywhere.'
          },
          {
            label: 'Step 2 — Differentiate Each Integral via FTC I + Chain Rule',
            detail: '$$F\'(x) = \\sqrt{(\\sin x)^4 + 1}\\cdot\\frac{d}{dx}(\\sin x) - \\sqrt{(x^2)^4 + 1}\\cdot\\frac{d}{dx}(x^2)$$ $$F\'(x) = \\cos x\\sqrt{\\sin^4 x + 1} - 2x\\sqrt{x^8 + 1}$$'
          },
          {
            label: 'Step 3 — Evaluate at $x = 0$',
            detail: '$$F\'(0) = \\cos(0)\\sqrt{0 + 1} - 2(0)\\sqrt{0 + 1} = 1\\cdot 1 - 0 = 1$$'
          }
        ],
        finalAnswer: '$$F\'(x) = \\cos x\\sqrt{\\sin^4 x + 1} - 2x\\sqrt{x^8 + 1}, \\qquad F\'(0) = 1$$'
      },
      {
        title: 'Boundedness Proof & Shape Analysis of an Accumulation Function',
        difficulty: 'UAS Honor',
        problem: '(a) Use the Boundedness Property to prove that $$\\frac{2}{\\sqrt{5}} \\le \\int_0^2 \\frac{1}{\\sqrt{x^2 + 1}}\\,dx \\le 2$$ (b) Find the open intervals where $G(x) = \\int_1^x \\frac{t^2 - 4}{t^2 + 1}\\,dt$ is increasing and where it is concave up.',
        hint: 'For (a), bound $f(x) = (x^2+1)^{-1/2}$ on $[0,2]$. For (b), compute $G\'(x)$ via FTC I and $G\'\'(x)$ by the Quotient Rule.',
        steps: [
          {
            label: 'Step 1 — Part (a): Find Min $m$ and Max $M$ on $[0, 2]$',
            detail: 'For $0 \\le x \\le 2$: $0 \\le x^2 \\le 4 \\implies 1 \\le x^2 + 1 \\le 5 \\implies \\frac{1}{\\sqrt{5}} \\le \\frac{1}{\\sqrt{x^2+1}} \\le 1$. Multiply by $(b - a) = 2 - 0 = 2$: $$\\frac{2}{\\sqrt{5}} \\le \\int_0^2 \\frac{1}{\\sqrt{x^2+1}}\\,dx \\le 2$$'
          },
          {
            label: 'Step 2 — Part (b): Increasing Intervals ($G\'(x) > 0$)',
            detail: 'By FTC I, $G\'(x) = \\frac{x^2 - 4}{x^2 + 1}$. Since $x^2 + 1 > 0$ everywhere, $G\'(x) > 0 \\iff x^2 - 4 > 0 \\iff x \\in (-\\infty, -2) \\cup (2, \\infty)$.'
          },
          {
            label: 'Step 3 — Part (b): Concave Up Intervals ($G\'\'(x) > 0$)',
            detail: '$$G\'\'(x) = \\frac{2x(x^2+1) - (x^2-4)(2x)}{(x^2+1)^2} = \\frac{10x}{(x^2+1)^2}$$ Thus $G\'\'(x) > 0 \\iff x > 0$, so $G$ is concave up on $(0, \\infty)$.'
          }
        ],
        finalAnswer: '(a) Proven with $m=1/\\sqrt{5}, M=1, b-a=2$; (b) Increasing on $(-\\infty,-2) \\cup (2,\\infty)$, concave up on $(0,\\infty)$.'
      }
    ]
  },

  {
    id: 'ch-4-4',
    number: '4.4',
    chapter: 4,
    chapterTitle: 'The Definite Integral',
    title: 'Second Fundamental Theorem of Calculus (FTC II) & Substitution',
    examWeight: 'Guaranteed UAS',
    decisionMatrixId: 'integration',
    intuition: 'FTC II is the computational miracle of calculus: instead of summing infinitely many rectangles, just find ANY antiderivative $F$ and take $F(b) - F(a)$. When the integrand looks messy, $u$-substitution changes the coordinate system—and for definite integrals, updating the bounds $a \\to g(a), b \\to g(b)$ saves you from ever substituting back.',
    formulas: [
      {
        id: 'f-4-4-ftc2',
        title: 'Second Fundamental Theorem of Calculus (FTC II)',
        latex: '\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)',
        note: 'Where $F\'(x) = f(x)$ on $[a,b]$ and $f$ is continuous on $[a,b]$. Any choice of $+C$ cancels in $F(b) - F(a)$.',
        tags: ['ftc2', 'definite integral', 'evaluation']
      },
      {
        id: 'f-4-4-usub-indef',
        title: 'Substitution Rule (Indefinite)',
        latex: '\\int f(g(x))\\,g\'(x)\\,dx = \\int f(u)\\,du = F(u) + C = F(g(x)) + C',
        note: 'Set $u = g(x)$, $du = g\'(x)\\,dx$. Always convert back to $x$ at the very end for indefinite integrals!',
        tags: ['u-substitution', 'indefinite integral']
      },
      {
        id: 'f-4-4-usub-def',
        title: 'Substitution Rule (Definite — Change Bounds!)',
        latex: '\\int_a^b f(g(x))\\,g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du',
        note: 'Replace BOTH the integrand AND the limits $x = a \\mapsto u = g(a)$, $x = b \\mapsto u = g(b)$. Never mix $x$-limits with $u$!',
        tags: ['u-substitution', 'definite integral', 'change limits']
      }
    ],
    theorems: [
      {
        name: 'Second Fundamental Theorem of Calculus',
        statement: 'If $f$ is continuous on $[a,b]$ and $F$ is any antiderivative of $f$ on $[a,b]$, then $\\int_a^b f(x)\\,dx = F(b) - F(a)$.',
        conditions: '$f$ MUST be continuous across the ENTIRE interval $[a,b]$. Blindly applying FTC II across a vertical asymptote (like $\\int_{-1}^1 x^{-2}\\,dx$) yields a bogus negative answer $-2$ for a strictly positive integrand!',
        insight: 'Before evaluating $\\int_a^b$, do a 2-second domain scan for zeros in the denominator inside $[a,b]$.'
      },
      {
        name: 'Substitution Rule for Definite Integrals',
        statement: 'If $g\'$ is continuous on $[a,b]$ and $f$ is continuous on the range of $u = g(x)$, then $\\int_a^b f(g(x))g\'(x)\\,dx = \\int_{g(a)}^{g(b)} f(u)\\,du$.',
        conditions: 'The new lower bound $g(a)$ is allowed to be larger than $g(b)$; keep it in order (or flip and negate).',
        insight: 'If an extra $x$ remains after forming $du$, solve $u = g(x)$ algebraically for $x$ ("back-substitution twist").'
      }
    ],
    traps: [
      {
        title: 'Keeping Old $x$-Bounds Inside a $u$-Integral',
        mistake: 'Writing $\\int_0^3 x\\sqrt{x+1}\\,dx = \\int_0^3 (u-1)\\sqrt{u}\\,du$ (false equality!).',
        fix: 'Always update limits immediately: $x=0 \\Rightarrow u=1$ and $x=3 \\Rightarrow u=4$, giving $\\int_1^4 (u-1)\\sqrt{u}\\,du$.'
      },
      {
        title: 'Ignoring Absolute Value Sign Changes',
        mistake: 'Dropping absolute value bars or integrating $\\int_{-2}^3 |x^2 - 1|\\,dx$ without splitting at $x = \\pm 1$.',
        fix: 'Find all roots of the expression inside $|\\cdot|$ in $[a,b]$, split the integral at each root, and replace $|h(x)|$ with $+h(x)$ or $-h(x)$ on each subinterval.'
      },
      {
        title: 'Applying FTC II Over a Discontinuity',
        mistake: 'Writing $\\int_{-1}^2 \\frac{1}{x^2}\\,dx = \\left[-\\frac{1}{x}\\right]_{-1}^2 = -\\frac{3}{2}$.',
        fix: '$x = 0 \\in [-1,2]$ is an infinite discontinuity, so FTC II does NOT apply (the integral diverges).'
      }
    ],
    examples: [
      {
        title: 'Definite U-Substitution with Algebraic Back-Substitution',
        difficulty: 'Guaranteed UAS',
        problem: 'Evaluate the definite integral using substitution: $$\\int_0^3 x\\sqrt{x + 1}\\,dx$$',
        hint: 'Set $u = x + 1$, so $x = u - 1$ and $du = dx$. Transform the bounds from $x \\in [0,3]$ to $u \\in [1,4]$.',
        steps: [
          {
            label: 'Step 1 — Substitute & Change Bounds',
            detail: 'Let $u = x + 1 \\implies x = u - 1, \\; du = dx$. When $x = 0, u = 1$; when $x = 3, u = 4$. $$\\int_0^3 x\\sqrt{x+1}\\,dx = \\int_1^4 (u - 1)u^{1/2}\\,du$$'
          },
          {
            label: 'Step 2 — Expand & Antidifferentiate',
            detail: '$$\\int_1^4 (u^{3/2} - u^{1/2})\\,du = \\left[\\frac{2}{5}u^{5/2} - \\frac{2}{3}u^{3/2}\\right]_1^4$$'
          },
          {
            label: 'Step 3 — Evaluate via FTC II',
            detail: 'At $u = 4$ ($\\sqrt{4}=2$): $\\frac{2}{5}(32) - \\frac{2}{3}(8) = \\frac{64}{5} - \\frac{16}{3} = \\frac{112}{15}$. At $u = 1$: $\\frac{2}{5} - \\frac{2}{3} = -\\frac{4}{15}$. Subtract: $$\\frac{112}{15} - \\left(-\\frac{4}{15}\\right) = \\frac{116}{15}$$'
          }
        ],
        finalAnswer: '$$\\frac{116}{15}$$'
      },
      {
        title: 'Piecewise / Absolute Value Definite Integral',
        difficulty: 'UAS Classic',
        problem: 'Compute the exact value of: $$\\int_{-2}^{3} |x^2 - 1|\\,dx$$',
        hint: 'Factor $x^2 - 1 = (x-1)(x+1)$ to locate where the integrand changes sign inside $[-2, 3]$, then split into three subintervals.',
        steps: [
          {
            label: 'Step 1 — Sign Chart on $[-2, 3]$',
            detail: 'Zeros are $x = -1$ and $x = 1$. On $[-2, -1]$ and $[1, 3]$, $x^2 - 1 \\ge 0$. On $[-1, 1]$, $x^2 - 1 \\le 0$, so $|x^2 - 1| = 1 - x^2$.'
          },
          {
            label: 'Step 2 — Split and Compute Each Piece',
            detail: '$$I_1 = \\int_{-2}^{-1}(x^2-1)\\,dx = \\left[\\frac{x^3}{3}-x\\right]_{-2}^{-1} = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3}$$ $$I_2 = \\int_{-1}^{1}(1-x^2)\\,dx = \\left[x - \\frac{x^3}{3}\\right]_{-1}^{1} = \\frac{2}{3} - \\left(-\\frac{2}{3}\\right) = \\frac{4}{3}$$ $$I_3 = \\int_{1}^{3}(x^2-1)\\,dx = \\left[\\frac{x^3}{3}-x\\right]_{1}^{3} = 6 - \\left(-\\frac{2}{3}\\right) = \\frac{20}{3}$$'
          },
          {
            label: 'Step 3 — Sum All Three Pieces',
            detail: '$$I = \\frac{4}{3} + \\frac{4}{3} + \\frac{20}{3} = \\frac{28}{3}$$'
          }
        ],
        finalAnswer: '$$\\frac{28}{3}$$'
      }
    ]
  },

  {
    id: 'ch-4-5',
    number: '4.5',
    chapter: 4,
    chapterTitle: 'The Definite Integral',
    title: 'Mean Value Theorem for Integrals & Symmetry',
    examWeight: 'High Yield',
    intuition: 'Average value flattens a curved landscape into a level rectangle of identical area. Meanwhile, even/odd symmetry on $[-a,a]$ and periodicity are your sharpest exam speed-hacks—they annihilate terrifying-looking integrals in two lines.',
    formulas: [
      {
        id: 'f-4-5-avg',
        title: 'Average Value of a Function on $[a,b]$',
        latex: 'f_{\\text{avg}} = \\frac{1}{b-a}\\int_a^b f(x)\\,dx',
        note: 'Geometric meaning: height of the rectangle over $[a,b]$ with the exact same signed area as $f$.',
        tags: ['average value', 'mvt for integrals']
      },
      {
        id: 'f-4-5-mvt',
        title: 'Mean Value Theorem for Integrals',
        latex: '\\exists\\, c \\in (a,b) \\text{ such that } f(c) = \\frac{1}{b-a}\\int_a^b f(x)\\,dx',
        note: 'Equivalently, $\\int_a^b f(x)\\,dx = f(c)(b-a)$. Requires $f$ continuous on $[a,b]$.',
        tags: ['mean value theorem', 'mvt']
      },
      {
        id: 'f-4-5-even',
        title: 'Even Function Symmetry ($f(-x) = f(x)$)',
        latex: '\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx',
        note: 'Examples: $x^{2k}, \\cos x, |x|, \\frac{1}{1+x^2}$. Only valid on a SYMMETRIC interval $[-a, a]$!',
        tags: ['even function', 'symmetry']
      },
      {
        id: 'f-4-5-odd',
        title: 'Odd Function Symmetry ($f(-x) = -f(x)$)',
        latex: '\\int_{-a}^{a} f(x)\\,dx = 0',
        note: 'Examples: $x^{2k+1}, \\sin x, \\tan x, x^3\\cos x$. Parity rules: $(\\text{odd})(\\text{even}) = \\text{odd}$, $(\\text{odd})(\\text{odd}) = \\text{even}$.',
        tags: ['odd function', 'symmetry']
      },
      {
        id: 'f-4-5-periodic',
        title: 'Periodicity Shift Property ($f(x+p)=f(x)$)',
        latex: '\\int_{a+p}^{b+p} f(x)\\,dx = \\int_a^b f(x)\\,dx, \\qquad \\int_0^{np} f(x)\\,dx = n\\int_0^p f(x)\\,dx',
        note: 'Any integral over a full period $[c, c+p]$ has the exact same value regardless of where $c$ starts.',
        tags: ['periodic', 'periodicity']
      }
    ],
    theorems: [
      {
        name: 'Mean Value Theorem for Integrals',
        statement: 'If $f$ is continuous on $[a,b]$, there exists at least one number $c \\in (a,b)$ such that $\\int_a^b f(x)\\,dx = f(c)(b-a)$.',
        conditions: 'Continuity of $f$ on $[a,b]$ is mandatory; discontinuous step functions can skip their average value.',
        insight: 'Notice the connection to Differential MVT: applying MVT to $G(x) = \\int_a^x f(t)\\,dt$ immediately gives $G\'(c) = \\frac{G(b)-G(a)}{b-a} \\implies f(c) = f_{\\text{avg}}$.'
      },
      {
        name: 'Symmetry Theorem',
        statement: 'For an integrable function $f$ on $[-a, a]$: if $f$ is even, $\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx$; if $f$ is odd, $\\int_{-a}^a f(x)\\,dx = 0$.',
        conditions: 'Interval MUST be centered at $0$, i.e., $[-a, a]$, AND $f$ must be integrable (continuous/bounded) on $[-a,a]$.',
        insight: 'On exams, whenever you see bounds like $[-\\pi/2, \\pi/2]$ or $[-3, 3]$ paired with an ugly integrand, ALWAYS test parity first!'
      }
    ],
    traps: [
      {
        title: 'Using Odd Symmetry on a Non-Symmetric Interval',
        mistake: 'Claiming $\\int_{-1}^2 x^3\\,dx = 0$ because $x^3$ is odd.',
        fix: 'Split first: $\\int_{-1}^2 x^3\\,dx = \\int_{-1}^1 x^3\\,dx + \\int_1^2 x^3\\,dx = 0 + \\frac{15}{4} = \\frac{15}{4}$.'
      },
      {
        title: 'Misjudging Parity of a Sum',
        mistake: 'Saying $f(x) = x^3 + 1$ is odd and integrating it to $0$ on $[-2,2]$.',
        fix: 'A constant $1$ is EVEN! Split term-by-term: $\\int_{-2}^2 x^3\\,dx + \\int_{-2}^2 1\\,dx = 0 + 4 = 4$.'
      },
      {
        title: 'Keeping an Out-of-Range $c$ in an MVT Problem',
        mistake: 'Listing both roots $c = -2$ and $c = 8/3$ when the interval is $[1, 4]$.',
        fix: 'Always filter solutions of $f(c) = f_{\\text{avg}}$ to keep ONLY those lying inside $[a, b]$.'
      }
    ],
    examples: [
      {
        title: 'Exam Speed-Hack: Symmetry Decomposition',
        difficulty: 'Guaranteed UAS',
        problem: 'Evaluate without computing messy antiderivatives: $$\\int_{-\\pi/2}^{\\pi/2} \\left(x^5\\cos x + \\frac{x^3}{1 + x^4} + 3\\cos x\\right)\\,dx$$',
        hint: 'The interval $[-\\pi/2, \\pi/2]$ is symmetric about $0$. Test $g(-x)$ for each of the three terms separately.',
        steps: [
          {
            label: 'Step 1 — Check Continuity & Parity of Each Term',
            detail: 'All three terms are continuous on $[-\\pi/2, \\pi/2]$ (since $1 + x^4 \\ge 1 > 0$).<br>• $g_1(x) = x^5\\cos x$: $g_1(-x) = (-x)^5\\cos(-x) = -x^5\\cos x \\implies$ <strong>ODD</strong>.<br>• $g_2(x) = \\frac{x^3}{1+x^4}$: $g_2(-x) = \\frac{-x^3}{1+x^4} = -g_2(x) \\implies$ <strong>ODD</strong>.<br>• $g_3(x) = 3\\cos x$: $g_3(-x) = 3\\cos x \\implies$ <strong>EVEN</strong>.'
          },
          {
            label: 'Step 2 — Zero Out Odd Terms & Double the Even Term',
            detail: '$$\\int_{-\\pi/2}^{\\pi/2} g_1\\,dx = 0, \\quad \\int_{-\\pi/2}^{\\pi/2} g_2\\,dx = 0, \\quad \\int_{-\\pi/2}^{\\pi/2} 3\\cos x\\,dx = 2\\int_0^{\\pi/2} 3\\cos x\\,dx$$'
          },
          {
            label: 'Step 3 — Evaluate Remaining Simple Integral',
            detail: '$$6\\Big[\\sin x\\Big]_0^{\\pi/2} = 6(1 - 0) = 6$$'
          }
        ],
        finalAnswer: '$$6$$'
      },
      {
        title: 'MVT for Integrals & Periodicity Combo',
        difficulty: 'UAS Standard',
        problem: '(a) Find the average value of $f(x) = 3x^2 - 2x$ on $[1, 4]$ and determine the exact $c \\in (1, 4)$ guaranteed by the MVT for Integrals.<br>(b) Use periodicity to compute $\\int_0^{6\\pi} |\\sin x|\\,dx$.',
        hint: 'In (a), solve $3c^2 - 2c = f_{\\text{avg}}$ and discard roots outside $(1,4)$. In (b), note that $|\\sin x|$ repeats every $\\pi$ units (not $2\\pi$).',
        steps: [
          {
            label: 'Step 1 — Part (a): Compute Average Value',
            detail: '$$f_{\\text{avg}} = \\frac{1}{4-1}\\int_1^4 (3x^2 - 2x)\\,dx = \\frac{1}{3}\\Big[x^3 - x^2\\Big]_1^4 = \\frac{1}{3}[(64 - 16) - (1 - 1)] = 16$$'
          },
          {
            label: 'Step 2 — Part (a): Solve $f(c) = 16$ on $(1, 4)$',
            detail: '$$3c^2 - 2c - 16 = 0 \\implies (3c - 8)(c + 2) = 0 \\implies c = \\frac{8}{3} \\text{ or } c = -2$$ Since $-2 \\notin (1,4)$, the unique valid value is $c = \\frac{8}{3}$.'
          },
          {
            label: 'Step 3 — Part (b): Periodicity of $|\\sin x|$',
            detail: '$|\\sin(x + \\pi)| = |-\\sin x| = |\\sin x|$, so the period is $p = \\pi$, giving $6$ periods on $[0, 6\\pi]$: $$\\int_0^{6\\pi} |\\sin x|\\,dx = 6\\int_0^{\\pi} \\sin x\\,dx = 6\\Big[-\\cos x\\Big]_0^{\\pi} = 6(1 - (-1)) = 12$$'
          }
        ],
        finalAnswer: '(a) $f_{\\text{avg}} = 16$, $c = \\frac{8}{3}$; (b) $12$.'
      }
    ]
  },

  {
    id: 'ch-4-6',
    number: '4.6',
    chapter: 4,
    chapterTitle: 'The Definite Integral',
    title: 'Numerical Integration',
    examWeight: 'Guaranteed UAS',
    visualizer: 'riemann',
    intuition: 'Many real-world functions (like $e^{-x^2}$ or $\\frac{\\sin x}{x}$) have NO elementary antiderivative, or are known only from sensor data tables. Numerical integration approximates $\\int_a^b f(x)\\,dx$ using flat tops (Riemann), slanted lines (Trapezoidal), or fitted parabolas (Simpson\'s)—and error bounds tell you how many slices $n$ guarantee exam-specified accuracy.',
    formulas: [
      {
        id: 'f-4-6-riemann',
        title: 'Left, Right & Midpoint Riemann Rules',
        latex: 'L_n = h\\sum_{i=0}^{n-1} f(x_i), \\quad R_n = h\\sum_{i=1}^{n} f(x_i), \\quad M_n = h\\sum_{i=1}^{n} f\\!\\left(\\frac{x_{i-1}+x_i}{2}\\right)',
        note: 'Uniform step $h = \\frac{b-a}{n}$ and $x_i = a + ih$. Midpoint error is half the size of Trapezoidal error with opposite sign!',
        tags: ['riemann', 'midpoint', 'numerical']
      },
      {
        id: 'f-4-6-trap',
        title: 'Trapezoidal Rule (Pattern: 1, 2, 2, …, 2, 1)',
        latex: 'T_n = \\frac{h}{2}\\Big[f(x_0) + 2f(x_1) + 2f(x_2) + \\cdots + 2f(x_{n-1}) + f(x_n)\\Big]',
        note: 'Exact for all linear functions. Every interior point is weighted by $2$, endpoints by $1$.',
        tags: ['trapezoidal', 'numerical integration']
      },
      {
        id: 'f-4-6-trap-err',
        title: 'Trapezoidal Rule Error Bound',
        latex: '|E_T| \\le \\frac{(b-a)^3}{12n^2}\\max_{a \\le x \\le b}|f\'\'(x)|',
        note: 'Error shrinks as $O(1/n^2)$: doubling $n$ cuts the error by a factor of $4$.',
        tags: ['error bound', 'trapezoidal']
      },
      {
        id: 'f-4-6-simpson',
        title: 'Parabolic / Simpson\'s Rule (Pattern: 1, 4, 2, 4, …, 4, 1)',
        latex: 'S_n = \\frac{h}{3}\\Big[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \\cdots + 4f(x_{n-1}) + f(x_n)\\Big]',
        note: 'REQUIRES $n$ EVEN! Exact for all polynomials up to degree $3$ (cubics!).',
        tags: ['simpson', 'parabolic rule', 'numerical integration']
      },
      {
        id: 'f-4-6-simpson-err',
        title: 'Simpson\'s Rule Error Bound',
        latex: '|E_S| \\le \\frac{(b-a)^5}{180n^4}\\max_{a \\le x \\le b}|f^{(4)}(x)|',
        note: 'Error shrinks as $O(1/n^4)$: doubling $n$ slashes the error by a factor of $16$!',
        tags: ['error bound', 'simpson']
      }
    ],
    theorems: [
      {
        name: 'Error Bound Theorems (Purcell Section 4.6)',
        statement: 'If $f\'\'$ is continuous on $[a,b]$, there exists $c \\in (a,b)$ with $E_T = -\\frac{(b-a)^3}{12n^2}f\'\'(c)$. If $f^{(4)}$ is continuous on $[a,b]$ and $n$ is even, there exists $c \\in (a,b)$ with $E_S = -\\frac{(b-a)^5}{180n^4}f^{(4)}(c)$.',
        conditions: 'Simpson\'s Rule strictly requires $n$ to be an EVEN positive integer ($n = 2, 4, 6, \\dots$).',
        insight: 'Notice the minus sign in $E_T$: when $f\'\' > 0$ (concave up), trapezoids sit ABOVE the curve so $T_n$ overestimates and $E_T < 0$.'
      }
    ],
    traps: [
      {
        title: 'Picking an Odd $n$ for Simpson\'s Rule Error Bound',
        mistake: 'Solving $n \\ge 14.37$ and answering $n = 15$ for Simpson\'s Rule.',
        fix: 'Simpson\'s Rule pairs subintervals into parabolas, so $n$ MUST be even! Round $14.37$ UP to the next even integer: $n = 16$.'
      },
      {
        title: 'Messing Up the Simpson Coefficient Pattern',
        mistake: 'Writing $1, 4, 4, 2, 4, 1$ or dividing by $2$ instead of $3$ in $\\frac{h}{3}$.',
        fix: 'Odd-indexed interior nodes ($x_1, x_3, x_5, \\dots$) ALWAYS get weight $4$; even-indexed interior nodes ($x_2, x_4, \\dots$) get weight $2$; endpoints $x_0, x_n$ get $1$.'
      },
      {
        title: 'Forgetting to Take Absolute Value When Maximizing $|f\'\'(x)|$ or $|f^{(4)}(x)|$',
        mistake: 'Saying $\\max f\'\'(x) = -2$ when $f\'\'(x) \\in [-6, -2]$ on $[a,b]$.',
        fix: 'Error bounds use the maximum MAGNITUDE $\\max|f^{(k)}(x)|$, which here is $|-6| = 6$, never negative!'
      }
    ],
    examples: [
      {
        title: 'Trapezoidal vs. Simpson\'s Approximation ($n = 4$)',
        difficulty: 'Guaranteed UAS',
        problem: 'Approximate $\\int_1^3 \\frac{1}{x}\\,dx$ with $n = 4$ subintervals using (a) the Trapezoidal Rule $T_4$ and (b) Simpson\'s Rule $S_4$. Compare both with $\\ln 3 \\approx 1.0986$.',
        hint: 'Compute $h = \\frac{3-1}{4} = 0.5$ and list exact fractions for $f(1), f(1.5), f(2), f(2.5), f(3)$ to prevent rounding drift.',
        steps: [
          {
            label: 'Step 1 — Tabulate Grid Nodes ($h = 0.5$)',
            detail: '$x_0 = 1 \\Rightarrow 1$; $\\;x_1 = 1.5 \\Rightarrow \\frac{2}{3}$; $\\;x_2 = 2 \\Rightarrow \\frac{1}{2}$; $\\;x_3 = 2.5 \\Rightarrow \\frac{2}{5}$; $\\;x_4 = 3 \\Rightarrow \\frac{1}{3}$.'
          },
          {
            label: 'Step 2 — Apply Trapezoidal Rule ($1, 2, 2, 2, 1$)',
            detail: '$$T_4 = \\frac{0.5}{2}\\left[1 + 2\\left(\\frac{2}{3}\\right) + 2\\left(\\frac{1}{2}\\right) + 2\\left(\\frac{2}{5}\\right) + \\frac{1}{3}\\right] = \\frac{1}{4}\\left(2 + \\frac{5}{3} + \\frac{4}{5}\\right) = \\frac{67}{60} \\approx 1.1167$$'
          },
          {
            label: 'Step 3 — Apply Simpson\'s Rule ($1, 4, 2, 4, 1$)',
            detail: '$$S_4 = \\frac{0.5}{3}\\left[1 + 4\\left(\\frac{2}{3}\\right) + 2\\left(\\frac{1}{2}\\right) + 4\\left(\\frac{2}{5}\\right) + \\frac{1}{3}\\right] = \\frac{1}{6}\\left(2 + 3 + \\frac{8}{5}\\right) = \\frac{11}{10} = 1.1000$$ Notice $S_4$ is over $12\\times$ closer to $\\ln 3 \\approx 1.0986$ than $T_4$!'
          }
        ],
        finalAnswer: '(a) $T_4 = \\frac{67}{60} \\approx 1.1167$; (b) $S_4 = \\frac{11}{10} = 1.1000$.'
      },
      {
        title: 'Minimum Subintervals $n$ to Guarantee Error $\\le 10^{-4}$',
        difficulty: 'Guaranteed UAS',
        problem: 'Find the smallest valid number of subintervals $n$ needed to approximate $\\int_1^3 \\frac{1}{x}\\,dx$ with absolute error at most $10^{-4}$ using (a) Trapezoidal Rule and (b) Simpson\'s Rule.',
        hint: 'Differentiate $f(x) = x^{-1}$ four times, maximize $|f\'\'(x)|$ and $|f^{(4)}(x)|$ on $[1,3]$ (both peak at $x=1$), solve for $n$, and enforce $n$ EVEN for Simpson\'s!',
        steps: [
          {
            label: 'Step 1 — Compute Higher Derivatives & Bounds on $[1, 3]$',
            detail: '$f(x)=x^{-1}$, $f\'(x)=-x^{-2}$, $f\'\'(x)=2x^{-3}$, $f\'\'\'(x)=-6x^{-4}$, $f^{(4)}(x)=24x^{-5}$. On $[1,3]$, both $|f\'\'(x)|$ and $|f^{(4)}(x)|$ decrease, so their maxima occur at $x = 1$: $$K_2 = 2, \\qquad K_4 = 24$$'
          },
          {
            label: 'Step 2 — Solve for Trapezoidal $n$',
            detail: '$$|E_T| \\le \\frac{(3-1)^3 \\cdot 2}{12n^2} = \\frac{4}{3n^2} \\le 10^{-4} \\implies n^2 \\ge \\frac{40000}{3} \\approx 13333.33 \\implies n \\ge 115.47$$ Round up to the next integer: $n = 116$.'
          },
          {
            label: 'Step 3 — Solve for Simpson\'s $n$ (Must Be Even!)',
            detail: '$$|E_S| \\le \\frac{(3-1)^5 \\cdot 24}{180n^4} = \\frac{64}{15n^4} \\le 10^{-4} \\implies n^4 \\ge \\frac{640000}{15} \\approx 42666.67 \\implies n \\ge 14.37$$ Since $n$ must be EVEN for Simpson\'s Rule, we cannot choose $15$; the smallest valid choice is $n = 16$.'
          }
        ],
        finalAnswer: '(a) Trapezoidal: $n = 116$; (b) Simpson\'s: $n = 16$.'
      }
    ]
  }
];
