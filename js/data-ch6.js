// Chapters 6.1 – 6.6: Transcendental Functions & First-Order Linear ODEs
// Varberg, Purcell, Rigdon — Calculus, 9th Edition (MA1101)

export const DATA_CH6 = [
  {
    id: 'ch-6-1',
    number: '6.1',
    chapter: 6,
    chapterTitle: 'Transcendental Functions & Linear ODEs',
    title: 'The Natural Logarithm Function',
    examWeight: 'Guaranteed UAS',
    intuition: 'The Power Rule $\\int x^r\\,dx$ had a glaring hole at $r = -1$. Purcell fills that hole by DEFINING $\\ln x$ as the exact accumulated area under $y = 1/t$ from $1$ to $x$! From this single integral definition, every log identity, derivative, and $\\int \\frac{du}{u}$ formula drops out automatically.',
    formulas: [
      {
        id: 'f-6-1-def',
        title: 'Integral Definition of Natural Logarithm',
        latex: '\\ln x = \\int_1^x \\frac{1}{t}\\,dt \\qquad (x > 0)',
        note: 'Immediate consequences: $\\ln 1 = 0$, $\\ln x > 0$ for $x > 1$, $\\ln x < 0$ for $0 < x < 1$, and $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$ by FTC I.',
        tags: ['natural log', 'ln', 'definition', 'ftc1']
      },
      {
        id: 'f-6-1-props',
        title: 'Algebraic Log Laws ($a, b > 0$)',
        latex: '\\ln(ab) = \\ln a + \\ln b, \\quad \\ln\\!\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b, \\quad \\ln(a^r) = r\\ln a',
        note: 'Use these BEFORE differentiating to turn giant products, quotients, and roots into effortless sums!',
        tags: ['log laws', 'properties']
      },
      {
        id: 'f-6-1-deriv',
        title: 'Derivative of $\\ln|u|$ (Chain Rule)',
        latex: '\\frac{d}{dx}\\big(\\ln|u|\\big) = \\frac{u\'}{u} \\qquad (u \\neq 0)',
        note: 'Applies equally to $\\ln u$ ($u > 0$) and $\\ln|u|$ ($u \\neq 0$).',
        tags: ['derivative', 'ln', 'chain rule']
      },
      {
        id: 'f-6-1-int',
        title: 'Logarithmic Integration Formula',
        latex: '\\int \\frac{1}{u}\\,du = \\ln|u| + C, \\qquad \\int \\frac{g\'(x)}{g(x)}\\,dx = \\ln|g(x)| + C',
        note: 'NEVER drop the absolute value bars $|u|$ in an indefinite integral unless $u > 0$ is guaranteed everywhere!',
        tags: ['integration', 'ln|u|', 'du/u']
      },
      {
        id: 'f-6-1-logdiff',
        title: 'Logarithmic Differentiation Recipe',
        latex: 'y = \\frac{A^p B^q}{C^r} \\implies \\frac{y\'}{y} = p\\frac{A\'}{A} + q\\frac{B\'}{B} - r\\frac{C\'}{C}',
        note: 'Take $\\ln$ of both sides, expand with log laws, differentiate implicitly, then multiply by the original $y$.',
        tags: ['logarithmic differentiation']
      }
    ],
    theorems: [
      {
        name: 'Shape & Range of $\\ln x$',
        statement: '$f(x) = \\ln x$ has domain $(0, \\infty)$, range $(-\\infty, \\infty)$, is strictly increasing ($f\'(x) = 1/x > 0$), and is strictly concave down ($f\'\'(x) = -1/x^2 < 0$).',
        conditions: 'Vertical asymptote at $x = 0^+$ ($\\lim_{x\\to 0^+} \\ln x = -\\infty$) and $\\lim_{x\\to\\infty} \\ln x = +\\infty$.',
        insight: 'Because $\\ln x$ is continuous and strictly increasing with range $\\mathbb{R}$, there is a UNIQUE number $e \\approx 2.71828$ such that $\\ln e = 1$.'
      }
    ],
    traps: [
      {
        title: 'Omitting Absolute Value Bars in $\\int \\frac{1}{u}\\,du = \\ln|u| + C$',
        mistake: 'Writing $\\int_{-3}^{-1} \\frac{1}{x}\\,dx = [\\ln x]_{-3}^{-1}$ (undefined for negative $x$!).',
        fix: 'With absolute values: $[\\ln|x|]_{-3}^{-1} = \\ln 1 - \\ln 3 = -\\ln 3$, which is completely valid since $0 \\notin [-3,-1]$.'
      },
      {
        title: 'Inventing Fake Log Identities for Sums',
        mistake: 'Claiming $\\ln(a + b) = \\ln a + \\ln b$ or $\\frac{\\ln a}{\\ln b} = \\ln(a - b)$.',
        fix: 'Logs ONLY split products ($\\ln(ab)$) and quotients ($\\ln(a/b)$), NEVER sums or differences inside the argument!'
      },
      {
        title: 'Forgetting to Multiply Back by $y$ in Logarithmic Differentiation',
        mistake: 'Stopping at $\\frac{y\'}{y} = \\frac{6x}{x^2+1} + \\cdots$ and presenting that as $y\'$.',
        fix: 'Always finish by multiplying the entire right-hand side by the original expression $y(x)$!'
      }
    ],
    examples: [
      {
        title: 'Logarithmic Differentiation of a Complex Product-Quotient',
        difficulty: 'Guaranteed UAS',
        problem: 'Use logarithmic differentiation to find $\\frac{dy}{dx}$ for $x > \\frac{1}{2}$: $$y = \\frac{(x^2 + 1)^3\\sqrt{2x - 1}}{(3x + 4)^5}$$',
        hint: 'Take $\\ln$ of both sides, split into three simple terms using log laws, differentiate term-by-term to find $y\'/y$, then multiply by $y$.',
        steps: [
          {
            label: 'Step 1 — Take $\\ln$ & Expand Using Log Laws',
            detail: 'Since $x > \\frac{1}{2}$, all factors are strictly positive: $$\\ln y = 3\\ln(x^2 + 1) + \\frac{1}{2}\\ln(2x - 1) - 5\\ln(3x + 4)$$'
          },
          {
            label: 'Step 2 — Differentiate Implicitly w.r.t. $x$',
            detail: '$$\\frac{y\'}{y} = 3\\cdot\\frac{2x}{x^2 + 1} + \\frac{1}{2}\\cdot\\frac{2}{2x - 1} - 5\\cdot\\frac{3}{3x + 4} = \\frac{6x}{x^2 + 1} + \\frac{1}{2x - 1} - \\frac{15}{3x + 4}$$'
          },
          {
            label: 'Step 3 — Multiply Both Sides by Original $y$',
            detail: '$$\\frac{dy}{dx} = \\frac{(x^2 + 1)^3\\sqrt{2x - 1}}{(3x + 4)^5}\\left(\\frac{6x}{x^2 + 1} + \\frac{1}{2x - 1} - \\frac{15}{3x + 4}\\right)$$'
          }
        ],
        finalAnswer: '$$y\' = \\frac{(x^2 + 1)^3\\sqrt{2x - 1}}{(3x + 4)^5}\\left(\\frac{6x}{x^2 + 1} + \\frac{1}{2x - 1} - \\frac{15}{3x + 4}\\right)$$'
      },
      {
        title: 'Logarithmic Integration: Polynomial Long Division & U-Sub',
        difficulty: 'UAS Standard',
        problem: 'Evaluate both integrals: (a) $\\displaystyle\\int \\frac{2x^2 + 3x + 5}{x + 1}\\,dx$ and (b) $\\displaystyle\\int_e^{e^2} \\frac{1}{x\\ln x}\\,dx$.',
        hint: 'In (a), degree of numerator $\\ge$ degree of denominator, so do polynomial long division FIRST! In (b), try $u = \\ln x$.',
        steps: [
          {
            label: 'Step 1 — Part (a): Long Division First',
            detail: 'Dividing $2x^2 + 3x + 5$ by $x + 1$ gives quotient $2x + 1$ and remainder $4$: $$\\frac{2x^2 + 3x + 5}{x + 1} = 2x + 1 + \\frac{4}{x + 1}$$ Integrate term by term: $$\\int \\left(2x + 1 + \\frac{4}{x+1}\\right)\\,dx = x^2 + x + 4\\ln|x + 1| + C$$'
          },
          {
            label: 'Step 2 — Part (b): Substitute $u = \\ln x$ & Change Bounds',
            detail: 'Let $u = \\ln x \\implies du = \\frac{1}{x}\\,dx$. Bounds: $x = e \\Rightarrow u = 1$; $x = e^2 \\Rightarrow u = 2$. $$\\int_e^{e^2} \\frac{1}{x\\ln x}\\,dx = \\int_1^2 \\frac{du}{u} = \\Big[\\ln|u|\\Big]_1^2 = \\ln 2 - \\ln 1 = \\ln 2$$'
          }
        ],
        finalAnswer: '(a) $x^2 + x + 4\\ln|x + 1| + C$; (b) $\\ln 2$.'
      }
    ]
  },

  {
    id: 'ch-6-2',
    number: '6.2',
    chapter: 6,
    chapterTitle: 'Transcendental Functions & Linear ODEs',
    title: 'Inverse Functions and Their Derivatives',
    examWeight: 'Guaranteed UAS',
    intuition: 'Reflecting a graph across the line $y = x$ swaps $(a, b)$ with $(b, a)$ and swaps rise/run with run/rise! That is why the slope of $f^{-1}$ at $b$ is simply the RECIPROCAL of the slope of $f$ at $a$—meaning you NEVER have to solve for $f^{-1}(x)$ algebraically.',
    formulas: [
      {
        id: 'f-6-2-cancel',
        title: 'Inverse Cancellation Identities',
        latex: 'f^{-1}(f(x)) = x \\;\\; (x \\in \\text{Dom } f), \\qquad f(f^{-1}(y)) = y \\;\\; (y \\in \\text{Ran } f)',
        note: 'Domain of $f^{-1} =$ Range of $f$, and Range of $f^{-1} =$ Domain of $f$. Graph is the reflection across $y = x$.',
        tags: ['inverse function', 'reflection']
      },
      {
        id: 'f-6-2-mono',
        title: 'Strict Monotonicity Invertibility Test',
        latex: 'f\'(x) > 0 \\;\\; (\\forall x \\in I) \\quad \\text{or} \\quad f\'(x) < 0 \\;\\; (\\forall x \\in I) \\implies f \\text{ is 1-to-1 and invertible on } I',
        note: 'Fastest way on exams to prove $f^{-1}$ exists without trying to invert a quintic or integral function!',
        tags: ['monotonicity', 'one-to-one', 'invertible']
      },
      {
        id: 'f-6-2-deriv',
        title: 'Inverse Function Derivative Theorem',
        latex: '(f^{-1})\'(b) = \\frac{1}{f\'(a)} \\qquad \\text{where } f(a) = b \\iff a = f^{-1}(b)',
        note: 'DO NOT compute $f^{-1}(x)$! Instead, inspect/guess the simple number $a$ solving $f(a) = b$ (try $a = 0, \\pm 1, \\pm 2, \\pi/2$, or the lower limit of an integral!), then return $1/f\'(a)$.',
        tags: ['inverse derivative', 'guaranteed uas']
      }
    ],
    theorems: [
      {
        name: 'Inverse Function Theorem (Purcell Theorem B)',
        statement: 'Let $f$ be differentiable and strictly monotonic on an interval $I$. If $f\'(a) \\neq 0$ at a point $a \\in I$, then $f^{-1}$ is differentiable at $b = f(a)$ and $(f^{-1})\'(b) = \\frac{1}{f\'(a)}$.',
        conditions: 'Requires $f\'(a) \\neq 0$! If $f\'(a) = 0$ (horizontal tangent on $f$), then $f^{-1}$ has a vertical tangent at $b = f(a)$ and is NOT differentiable there (e.g., $y = x^3$ at $x=0$).',
        insight: 'Exam professors LOVE combining Ch. 4.3 (FTC I) with Ch. 6.2: e.g., $f(x) = \\int_2^x \\sqrt{t^3+1}\\,dt$, ask for $(f^{-1})\'(0)$. You instantly spot $f(2) = 0 \\implies a = 2$!'
      }
    ],
    traps: [
      {
        title: 'Plugging $b$ Into $f\'$ Instead of $a = f^{-1}(b)$',
        mistake: 'Computing $(f^{-1})\'(8) = \\frac{1}{f\'(8)}$ instead of solving $f(a) = 8$ first.',
        fix: 'ALWAYS write two lines explicitly: Line 1: "Find $a$ such that $f(a) = b$." Line 2: "$(f^{-1})\'(b) = 1/f\'(a)$."'
      },
      {
        title: 'Confusing Inverse Function $f^{-1}(x)$ with Reciprocal $[f(x)]^{-1} = \\frac{1}{f(x)}$',
        mistake: 'Differentiating $\\frac{1}{f(x)}$ using the Quotient Rule when asked for $(f^{-1})\'(b)$.',
        fix: '$f^{-1}$ denotes functional inverse ($f^{-1}(f(x))=x$), NEVER multiplicative reciprocal $1/f(x)$.'
      },
      {
        title: 'Forgetting to Prove Invertibility When Asked',
        mistake: 'Jumping straight to $(f^{-1})\'(b)$ when part (a) asks "Show that $f$ has an inverse."',
        fix: 'Compute $f\'(x)$ and explicitly show $f\'(x) > 0$ (or $f\'(x) < 0$) on the domain, concluding $f$ is strictly monotonic $\\implies$ one-to-one $\\implies$ $f^{-1}$ exists.'
      }
    ],
    examples: [
      {
        title: 'Proving Invertibility & Finding $(f^{-1})\'(b)$ Without Inverting',
        difficulty: 'Guaranteed UAS',
        problem: 'Let $f(x) = x^3 + 2x + 5$. (a) Prove that $f$ has an inverse function $f^{-1}$ on $\\mathbb{R}$. (b) Compute $(f^{-1})\'(8)$ without finding an explicit formula for $f^{-1}(x)$.',
        hint: 'Show $f\'(x) > 0$ everywhere for (a). For (b), solve $a^3 + 2a + 5 = 8$ by inspecting small integers, then compute $1/f\'(a)$.',
        steps: [
          {
            label: 'Step 1 — Part (a): Strict Monotonicity Proof',
            detail: '$$f\'(x) = 3x^2 + 2 \\ge 2 > 0 \\quad \\forall x \\in \\mathbb{R}$$ Because $f\'(x) > 0$ everywhere, $f$ is strictly increasing on $\\mathbb{R}$, hence one-to-one, so $f^{-1}$ exists.'
          },
          {
            label: 'Step 2 — Part (b): Find $a$ Such That $f(a) = 8$',
            detail: 'Solve $a^3 + 2a + 5 = 8 \\iff a^3 + 2a - 3 = 0$. Testing $a = 1$: $1^3 + 2(1) - 3 = 0$ ✓. Because $f$ is one-to-one, $a = 1$ is the UNIQUE solution ($f^{-1}(8) = 1$).'
          },
          {
            label: 'Step 3 — Apply Inverse Function Derivative Theorem',
            detail: 'Evaluate $f\'(1) = 3(1)^2 + 2 = 5 \\neq 0$. Thus: $$(f^{-1})\'(8) = \\frac{1}{f\'(1)} = \\frac{1}{5}$$'
          }
        ],
        finalAnswer: '(a) $f\'(x) = 3x^2 + 2 > 0 \\implies$ strictly increasing $\\implies$ invertible; (b) $(f^{-1})\'(8) = \\frac{1}{5}$.'
      },
      {
        title: 'MA1101 Signature Mashup: FTC I + Inverse Function Derivative',
        difficulty: 'UAS Honor',
        problem: 'Let $f(x) = \\int_2^x \\sqrt{t^3 + 1}\\,dt$ for $x \\ge 0$. Prove that $f$ is invertible on $[0, \\infty)$ and calculate $(f^{-1})\'(0)$.',
        hint: 'Use FTC I to find $f\'(x)$. What value of $x$ makes an integral from $2$ to $x$ automatically equal $0$?',
        steps: [
          {
            label: 'Step 1 — Prove Invertibility via FTC I',
            detail: 'By FTC I, $f\'(x) = \\sqrt{x^3 + 1}$. For all $x \\ge 0$, $x^3 + 1 \\ge 1 \\implies f\'(x) \\ge 1 > 0$. Thus $f$ is strictly increasing on $[0, \\infty)$ and has an inverse $f^{-1}$.'
          },
          {
            label: 'Step 2 — Spot $a$ Such That $f(a) = 0$',
            detail: 'By the zero-width integral property, $f(2) = \\int_2^2 \\sqrt{t^3 + 1}\\,dt = 0$, so $a = 2$ (unique by strict monotonicity).'
          },
          {
            label: 'Step 3 — Compute $(f^{-1})\'(0) = 1/f\'(2)$',
            detail: '$$f\'(2) = \\sqrt{2^3 + 1} = \\sqrt{9} = 3 \\implies (f^{-1})\'(0) = \\frac{1}{f\'(2)} = \\frac{1}{3}$$'
          }
        ],
        finalAnswer: '$$(f^{-1})\'(0) = \\frac{1}{3}$$'
      }
    ]
  },

  {
    id: 'ch-6-3',
    number: '6.3',
    chapter: 6,
    chapterTitle: 'Transcendental Functions & Linear ODEs',
    title: 'The Natural Exponential Function',
    examWeight: 'Core Foundation',
    intuition: 'Defined as the inverse of $\\ln x$, the function $e^x$ is the unique (up to scaling) function that equals its own slope at every single point! Because $e^u > 0$ always, it never introduces zeros or sign changes when analyzing critical points.',
    formulas: [
      {
        id: 'f-6-3-def',
        title: 'Inverse Definition & Cancellation Laws',
        latex: 'y = e^x \\iff x = \\ln y; \\qquad \\ln(e^x) = x \\; (\\forall x \\in \\mathbb{R}), \\quad e^{\\ln y} = y \\; (y > 0)',
        note: 'Domain of $e^x$: $(-\\infty, \\infty)$; Range: $(0, \\infty)$. Strictly increasing and strictly concave up everywhere.',
        tags: ['exponential', 'exp', 'inverse', 'cancellation']
      },
      {
        id: 'f-6-3-deriv',
        title: 'Derivative of $e^u$ (Chain Rule)',
        latex: '\\frac{d}{dx}(e^x) = e^x, \\qquad \\frac{d}{dx}(e^u) = e^u \\cdot \\frac{du}{dx}',
        note: 'Copy the exponential verbatim, then multiply by the derivative of the exponent!',
        tags: ['derivative', 'e^u']
      },
      {
        id: 'f-6-3-int',
        title: 'Integral of $e^u$',
        latex: '\\int e^x\\,dx = e^x + C, \\qquad \\int e^u\\,du = e^u + C',
        note: 'For linear exponent $ax + b$: $\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C$.',
        tags: ['integral', 'e^u']
      },
      {
        id: 'f-6-3-limits',
        title: 'Asymptotic Behavior & Exponent Laws',
        latex: '\\lim_{x\\to -\\infty} e^x = 0, \\quad \\lim_{x\\to \\infty} e^x = \\infty, \\quad e^{a+b} = e^a e^b, \\quad e^{a-b} = \\frac{e^a}{e^b}',
        note: 'Exponential growth eventually dominates every polynomial $x^n$ as $x \\to \\infty$.',
        tags: ['limits', 'exponent laws']
      }
    ],
    theorems: [
      {
        name: 'Proof of $\\frac{d}{dx}(e^x) = e^x$ via Inverse Theorem',
        statement: 'Since $f(x) = \\ln x$ has $f\'(y) = 1/y$ and $y = e^x \\iff x = \\ln y$, the Inverse Function Derivative Theorem gives $\\frac{d}{dx}(e^x) = \\frac{1}{f\'(e^x)} = \\frac{1}{1/e^x} = e^x$.',
        conditions: 'Valid for all $x \\in \\mathbb{R}$.',
        insight: 'Always factor $e^{g(x)}$ OUTSIDE when finding critical points or inflection points of $P(x)e^{g(x)}$—since $e^{g(x)} > 0$ never vanishes, you only need to solve $P_{\\text{new}}(x) = 0$!'
      }
    ],
    traps: [
      {
        title: 'Applying Power Rule to $e^x$',
        mistake: 'Writing $\\frac{d}{dx}(e^x) = x e^{x-1}$ or $\\int e^x\\,dx = \\frac{e^{x+1}}{x+1} + C$.',
        fix: 'The base $e$ is a CONSTANT and the variable $x$ is in the EXPONENT—never apply the Power Rule!'
      },
      {
        title: 'Assuming $e^0 = 0$ When Evaluating Definite Integrals',
        mistake: 'Dropping the lower limit term in $\\Big[e^x\\Big]_0^2$ and writing $e^2$ instead of $e^2 - 1$.',
        fix: '$e^0 = 1$, NOT $0$! Always plug in the lower limit explicitly when exponentials or cosines appear.'
      },
      {
        title: 'Forgetting the Chain Rule Factor in $\\frac{d}{dx}(e^{u(x)})$',
        mistake: 'Writing $\\frac{d}{dx}(e^{-x^2/2}) = e^{-x^2/2}$ without multiplying by $-x$.',
        fix: 'Write $\\frac{d}{dx}(e^{\\Box}) = e^{\\Box}\\cdot (\\Box)\'$ every single time.'
      }
    ],
    examples: [
      {
        title: 'Extrema & Inflection Points of a Gaussian-Type Product',
        difficulty: 'UAS Standard',
        problem: 'Find all local extreme values and inflection points of $f(x) = x\\,e^{-x^2/2}$.',
        hint: 'Use the Product Rule + Chain Rule for $f\'$ and $f\'\'$, factoring out the strictly positive factor $e^{-x^2/2}$ immediately at each step.',
        steps: [
          {
            label: 'Step 1 — Compute $f\'(x)$ & Find Critical Points',
            detail: '$$f\'(x) = 1\\cdot e^{-x^2/2} + x\\cdot(-x)e^{-x^2/2} = (1 - x^2)e^{-x^2/2}$$ Since $e^{-x^2/2} > 0$, $f\'(x) = 0 \\iff x = \\pm 1$. Sign chart: $f\' < 0$ on $(-\\infty,-1)$, $f\' > 0$ on $(-1,1)$, $f\' < 0$ on $(1,\\infty)$.<br>• Local minimum: $f(-1) = -e^{-1/2}$.<br>• Local maximum: $f(1) = e^{-1/2}$.'
          },
          {
            label: 'Step 2 — Compute $f\'\'(x)$ & Find Inflection Points',
            detail: '$$f\'\'(x) = (-2x)e^{-x^2/2} + (1 - x^2)(-x)e^{-x^2/2} = (x^3 - 3x)e^{-x^2/2} = x(x^2 - 3)e^{-x^2/2}$$ Setting $f\'\'(x) = 0$ gives $x = 0, \\; \\pm\\sqrt{3}$; since all three are simple roots, $f\'\'$ changes sign at every one of them.'
          }
        ],
        finalAnswer: 'Local min $(-1, -e^{-1/2})$, local max $(1, e^{-1/2})$; inflection points at $x = 0, \\; \\pm\\sqrt{3}$.'
      },
      {
        title: 'Definite Integrals Involving $e^u$ Substitution',
        difficulty: 'UAS Classic',
        problem: 'Evaluate: (a) $\\displaystyle\\int_0^{\\ln 2} \\frac{e^x}{1 + e^x}\\,dx$ and (b) $\\displaystyle\\int_1^4 \\frac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx$.',
        hint: 'For (a), notice the numerator is the exact derivative of the denominator! For (b), let $u = \\sqrt{x}$ and watch the factor of $2$ in $du$.',
        steps: [
          {
            label: 'Step 1 — Part (a): $u = 1 + e^x$ with Changed Bounds',
            detail: 'Let $u = 1 + e^x, \\; du = e^x\\,dx$. Bounds: $x = 0 \\Rightarrow u = 1 + e^0 = 2$; $x = \\ln 2 \\Rightarrow u = 1 + e^{\\ln 2} = 3$. $$\\int_2^3 \\frac{du}{u} = \\Big[\\ln|u|\\Big]_2^3 = \\ln 3 - \\ln 2 = \\ln\\!\\left(\\frac{3}{2}\\right)$$'
          },
          {
            label: 'Step 2 — Part (b): $u = \\sqrt{x}$ with Changed Bounds',
            detail: 'Let $u = \\sqrt{x} \\implies du = \\frac{1}{2\\sqrt{x}}\\,dx \\implies \\frac{dx}{\\sqrt{x}} = 2\\,du$. Bounds: $x = 1 \\Rightarrow u = 1$; $x = 4 \\Rightarrow u = 2$. $$2\\int_1^2 e^u\\,du = 2\\Big[e^u\\Big]_1^2 = 2(e^2 - e)$$'
          }
        ],
        finalAnswer: '(a) $\\ln(3/2)$; (b) $2(e^2 - e)$.'
      }
    ]
  },

  {
    id: 'ch-6-4',
    number: '6.4',
    chapter: 6,
    chapterTitle: 'Transcendental Functions & Linear ODEs',
    title: 'General Exponential and Logarithmic Functions',
    examWeight: 'Guaranteed UAS',
    decisionMatrixId: 'derivatives',
    intuition: 'Every non-$e$ exponential $a^x$ and general logarithm $\\log_a x$ is just a rescaled version of $e^x$ and $\\ln x$ carrying a conversion factor $\\ln a$. And when BOTH base and exponent contain $x$—like $x^{\\sin x}$—neither the Power Rule nor the Exponential Rule applies: take $\\ln$ of both sides (or rewrite as $e^{g(x)\\ln f(x)}$)!',
    formulas: [
      {
        id: 'f-6-4-def',
        title: 'Base-$e$ Conversions ($a > 0, a \\neq 1$)',
        latex: 'a^x = e^{x\\ln a}, \\qquad \\log_a x = \\frac{\\ln x}{\\ln a} \\quad (x > 0)',
        note: 'These two conversions let you re-derive every general-base formula in 3 seconds if you ever blank out in an exam.',
        tags: ['change of base', 'general exponential', 'general log']
      },
      {
        id: 'f-6-4-ax-deriv',
        title: 'Derivative & Integral of $a^x$',
        latex: '\\frac{d}{dx}(a^x) = a^x \\ln a, \\qquad \\int a^x\\,dx = \\frac{a^x}{\\ln a} + C',
        note: 'Derivative MULTIPLIES by $\\ln a$; Integral DIVIDES by $\\ln a$. Check: setting $a = e$ gives $\\ln e = 1$.',
        tags: ['a^x', 'derivative', 'integral']
      },
      {
        id: 'f-6-4-loga-deriv',
        title: 'Derivative of $\\log_a |u|$',
        latex: '\\frac{d}{dx}(\\log_a x) = \\frac{1}{x\\ln a}, \\qquad \\frac{d}{dx}(\\log_a |u|) = \\frac{u\'}{u\\ln a}',
        note: 'Direct consequence of $\\log_a u = \\frac{1}{\\ln a}\\ln u$.',
        tags: ['log_a', 'derivative']
      },
      {
        id: 'f-6-4-fg',
        title: 'Variable Base & Variable Exponent: $y = [f(x)]^{g(x)}$',
        latex: '\\ln y = g(x)\\ln f(x) \\implies y\' = [f(x)]^{g(x)}\\left(g\'(x)\\ln f(x) + g(x)\\frac{f\'(x)}{f(x)}\\right)',
        note: 'DO NOT memorize the final formula blindly—always perform the 3-line logarithmic differentiation procedure!',
        tags: ['logarithmic differentiation', 'f(x)^g(x)', 'x^sin(x)']
      }
    ],
    theorems: [
      {
        name: 'Four-Way Classification of Powers & Exponentials',
        statement: 'Always identify where the variable $x$ lives BEFORE differentiating: (1) $a^b$ (const/const $\\to 0$); (2) $x^n$ (var/const $\\to n x^{n-1}$); (3) $a^x$ (const/var $\\to a^x\\ln a$); (4) $[f(x)]^{g(x)}$ (var/var $\\to$ Logarithmic Differentiation).',
        conditions: 'For $[f(x)]^{g(x)}$, require $f(x) > 0$.',
        insight: 'Notice $\\frac{d}{dx}(e^\\pi) = 0$ and $\\frac{d}{dx}(\\pi^e) = 0$—classic 1-line UAS trick questions!'
      }
    ],
    traps: [
      {
        title: 'Applying Power Rule OR Exponential Rule Alone to $x^{\\sin x}$',
        mistake: 'Writing $\\frac{d}{dx}(x^{\\sin x}) = (\\sin x)x^{\\sin x - 1}$ (treats exponent as constant) or $x^{\\sin x}\\ln x\\cos x$ (treats base as constant).',
        fix: 'The true derivative is actually the SUM of both partial effects—which logarithmic differentiation produces automatically!'
      },
      {
        title: 'Multiplying Instead of Dividing by $\\ln a$ When Integrating $a^x$',
        mistake: 'Writing $\\int 2^x\\,dx = 2^x\\ln 2 + C$.',
        fix: 'Differentiate your answer to check: $\\frac{d}{dx}\\left(\\frac{2^x}{\\ln 2}\\right) = \\frac{2^x\\ln 2}{\\ln 2} = 2^x$ ✓.'
      },
      {
        title: 'Differentiating Constants Like $e^2$ or $\\pi^e$ as Non-Zero',
        mistake: 'Writing $\\frac{d}{dx}(e^2) = 2e$ or $e^2$.',
        fix: 'No $x$ appears anywhere in $e^2$ or $\\pi^e$, so the derivative is strictly $0$!'
      }
    ],
    examples: [
      {
        title: 'Logarithmic Differentiation of $y = x^{\\sin x}$ & Tangent Line',
        difficulty: 'Guaranteed UAS',
        problem: 'Let $y = x^{\\sin x}$ for $x > 0$. Find $\\frac{dy}{dx}$ and determine the equation of the tangent line to the curve at $x = \\frac{\\pi}{2}$.',
        hint: 'Take $\\ln$ of both sides to pull $\\sin x$ down in front, differentiate implicitly with the Product Rule, multiply by $x^{\\sin x}$, then plug in $x = \\pi/2$.',
        steps: [
          {
            label: 'Step 1 — Take Natural Log of Both Sides',
            detail: '$$\\ln y = \\ln(x^{\\sin x}) = (\\sin x)(\\ln x)$$'
          },
          {
            label: 'Step 2 — Differentiate Implicitly & Solve for $y\'$',
            detail: '$$\\frac{y\'}{y} = (\\cos x)(\\ln x) + (\\sin x)\\left(\\frac{1}{x}\\right) \\implies \\frac{dy}{dx} = x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right)$$'
          },
          {
            label: 'Step 3 — Tangent Line at $x = \\frac{\\pi}{2}$',
            detail: 'Point: $y\\!\\left(\\frac{\\pi}{2}\\right) = \\left(\\frac{\\pi}{2}\\right)^{\\sin(\\pi/2)} = \\frac{\\pi}{2}$. Slope: $m = \\frac{\\pi}{2}\\left(0\\cdot\\ln\\frac{\\pi}{2} + \\frac{1}{\\pi/2}\\right) = 1$. Tangent line: $$y - \\frac{\\pi}{2} = 1\\left(x - \\frac{\\pi}{2}\\right) \\implies y = x$$'
          }
        ],
        finalAnswer: '$$y\' = x^{\\sin x}\\left(\\cos x\\ln x + \\frac{\\sin x}{x}\\right), \\qquad \\text{Tangent line: } y = x$$'
      },
      {
        title: 'General-Base Derivative & Definite Exponential Integral',
        difficulty: 'UAS Standard',
        problem: '(a) Compute $\\displaystyle\\frac{d}{dx}\\Big[\\log_3(x^2 + 4) + 5^{2x}\\Big]$.<br>(b) Evaluate $\\displaystyle\\int_0^1 x\\cdot 2^{x^2}\\,dx$.',
        hint: 'In (a), remember both the Chain Rule and the $\\ln 3$, $\\ln 5$ base factors. In (b), let $u = x^2$ and divide by $\\ln 2$ when integrating $2^u$.',
        steps: [
          {
            label: 'Step 1 — Part (a): Differentiate Each Term',
            detail: '$$\\frac{d}{dx}\\big[\\log_3(x^2+4)\\big] = \\frac{2x}{(x^2 + 4)\\ln 3}, \\qquad \\frac{d}{dx}\\big[5^{2x}\\big] = 5^{2x}(\\ln 5)(2) = 2(\\ln 5)\\,5^{2x}$$'
          },
          {
            label: 'Step 2 — Part (b): Substitute $u = x^2$',
            detail: 'Let $u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{1}{2}\\,du$. Bounds: $x=0 \\Rightarrow u=0$, $x=1 \\Rightarrow u=1$. $$\\int_0^1 x\\cdot 2^{x^2}\\,dx = \\frac{1}{2}\\int_0^1 2^u\\,du = \\frac{1}{2}\\left[\\frac{2^u}{\\ln 2}\\right]_0^1 = \\frac{2 - 1}{2\\ln 2} = \\frac{1}{2\\ln 2}$$'
          }
        ],
        finalAnswer: '(a) $\\frac{2x}{(x^2+4)\\ln 3} + 2(\\ln 5)5^{2x}$; (b) $\\frac{1}{2\\ln 2}$.'
      }
    ]
  },

  {
    id: 'ch-6-5',
    number: '6.5',
    chapter: 6,
    chapterTitle: 'Transcendental Functions & Linear ODEs',
    title: 'Exponential Growth and Decay',
    examWeight: 'Guaranteed UAS',
    visualizer: 'cooling',
    decisionMatrixId: 'ode',
    intuition: 'Whenever a quantity\'s growth rate is proportional to its current size (bacteria, radioactive atoms, continuous interest), or its cooling rate is proportional to its temperature gap from the room (Newton\'s Cooling), the exact solution is an exponential curve racing exponentially away from zero or gliding asymptotically toward ambient temperature $T_m$.',
    formulas: [
      {
        id: 'f-6-5-exp',
        title: 'Natural Growth / Decay ODE & Solution',
        latex: '\\frac{dy}{dt} = k\\,y \\iff y(t) = y_0\\,e^{kt}',
        note: '$k > 0$: exponential growth; $k < 0$: exponential decay; $y_0 = y(0)$ is initial amount.',
        tags: ['exponential growth', 'decay', 'ode']
      },
      {
        id: 'f-6-5-halflife',
        title: 'Half-Life & Doubling Time',
        latex: 'T_{1/2} = \\frac{\\ln 2}{|k|} = -\\frac{\\ln 2}{k} \\; (k < 0), \\qquad T_{\\text{double}} = \\frac{\\ln 2}{k} \\; (k > 0)',
        note: 'Equivalently, $y(t) = y_0\\left(\\frac{1}{2}\\right)^{t / T_{1/2}}$. Crucial for Carbon-14 dating ($T_{1/2} \\approx 5730\\text{ yr}$).',
        tags: ['half-life', 'doubling time', 'carbon-14']
      },
      {
        id: 'f-6-5-cooling',
        title: 'Newton\'s Law of Cooling / Heating',
        latex: '\\frac{dT}{dt} = k(T - T_m) \\iff T(t) = T_m + (T_0 - T_m)e^{kt} \\quad (k < 0)',
        note: '$T_m$ = constant ambient (medium) temperature, $T_0 = T(0)$ = initial object temperature. As $t \\to \\infty$, $T(t) \\to T_m$ asymptotically.',
        tags: ['newton cooling', 'temperature', 'asymptote']
      },
      {
        id: 'f-6-5-interest',
        title: 'Discrete vs. Continuous Compound Interest',
        latex: 'A_{\\text{discrete}}(t) = A_0\\left(1 + \\frac{r}{n}\\right)^{nt} \\xrightarrow{n\\to\\infty} A_{\\text{continuous}}(t) = A_0\\,e^{rt}',
        note: '$r$ = annual nominal interest rate (as decimal, e.g., $6\\% = 0.06$), $n$ = compoundings per year, $t$ = years.',
        tags: ['compound interest', 'continuous compounding']
      }
    ],
    theorems: [
      {
        name: 'Reduction of Newton\'s Cooling via Shifted Variable',
        statement: 'Setting $u(t) = T(t) - T_m$ converts $\\frac{dT}{dt} = k(T - T_m)$ directly into $\\frac{du}{dt} = k u$, yielding $u(t) = u_0 e^{kt} \\implies T(t) = T_m + (T_0 - T_m)e^{kt}$.',
        conditions: 'Requires constant ambient temperature $T_m$. If $T_m(t)$ varies with time, the ODE becomes a Ch. 6.6 first-order linear ODE!',
        insight: 'Exam precision hack: NEVER round $k$ to 2 decimal places midway—keep $k$ exact as a logarithm (or write $e^{kt} = (r)^{t/t_1}$) until the very final calculator step!'
      }
    ],
    traps: [
      {
        title: 'Using $T(t) = T_0 e^{kt}$ Instead of $T(t) = T_m + (T_0 - T_m)e^{kt}$',
        mistake: 'Forgetting to subtract ambient temperature $T_m$ in Newton\'s Law of Cooling (which implies coffee cools to $0^\\circ\\text{C}$!).',
        fix: 'Only the TEMPERATURE EXCESS $(T - T_m)$ decays exponentially—never raw $T$ itself.'
      },
      {
        title: 'Confusing "Remaining Amount" with "Decayed Amount" in Radiocarbon Dating',
        mistake: 'Plugging $0.80$ when a problem says "$80\\%$ has decayed" instead of $0.20$ remaining.',
        fix: 'Always read carefully: "$80\\%$ decayed" means $20\\%$ REMAINS ($y/y_0 = 0.20$); "$20\\%$ remains" also means $y/y_0 = 0.20$.'
      },
      {
        title: 'Prematurely Rounding $k$',
        mistake: 'Rounding $k = -0.067294\\dots$ to $-0.07$, causing a $4\\%$ error in the final time $t$.',
        fix: 'Keep $k$ in exact symbolic form (e.g., $k = \\frac{1}{5}\\ln(5/7)$) and compute the ratio of logs at the final step!'
      }
    ],
    examples: [
      {
        title: 'Newton\'s Law of Cooling — Two-Stage Temperature Prediction',
        difficulty: 'Guaranteed UAS',
        problem: 'A cup of coffee at $95^\\circ\\text{C}$ is placed in a room held at a constant $25^\\circ\\text{C}$. After $5$ minutes, the coffee has cooled to $75^\\circ\\text{C}$. Find (a) the temperature function $T(t)$ and (b) the exact time when the coffee reaches $50^\\circ\\text{C}$.',
        hint: 'Write $T(t) = 25 + 70e^{kt}$, plug in $T(5) = 75$ to find $e^{5k} = 5/7$ (keep exact!), then solve $T(t) = 50$.',
        steps: [
          {
            label: 'Step 1 — Set Up Newton\'s Cooling Model',
            detail: 'Here $T_m = 25$ and $T_0 = 95$, so $T_0 - T_m = 70$: $$T(t) = 25 + 70e^{kt}$$'
          },
          {
            label: 'Step 2 — Use $T(5) = 75$ to Determine $k$ Exactly',
            detail: '$$75 = 25 + 70e^{5k} \\implies 50 = 70e^{5k} \\implies e^{5k} = \\frac{5}{7} \\implies k = \\frac{1}{5}\\ln\\!\\left(\\frac{5}{7}\\right) \\approx -0.06729\\text{ min}^{-1}$$ Equivalently, $T(t) = 25 + 70\\left(\\frac{5}{7}\\right)^{t/5}$.'
          },
          {
            label: 'Step 3 — Solve $T(t) = 50$',
            detail: '$$50 = 25 + 70e^{kt} \\implies e^{kt} = \\frac{25}{70} = \\frac{5}{14} \\implies t = \\frac{\\ln(5/14)}{k} = 5\\,\\frac{\\ln(5/14)}{\\ln(5/7)} \\approx 15.30\\text{ min}$$'
          }
        ],
        finalAnswer: '(a) $T(t) = 25 + 70(5/7)^{t/5}$; (b) $t = 5\\frac{\\ln(5/14)}{\\ln(5/7)} \\approx 15.30\\text{ minutes}$.'
      },
      {
        title: 'Carbon-14 Dating & Compound Interest Comparison',
        difficulty: 'UAS Standard',
        problem: '(a) Carbon-14 has a half-life of $5730$ years. A fossil bone contains $20\\%$ of its original C-14. Estimate its age.<br>(b) Compare the value of $\\$1000$ invested for $10$ years at $6\\%$ annual interest compounded quarterly ($n=4$) vs. continuously.',
        hint: 'In (a), $k = -\\frac{\\ln 2}{5730}$ and $e^{kt} = 0.20 = 1/5$. In (b), use $A_0(1+r/n)^{nt}$ vs. $A_0 e^{rt}$ with $r = 0.06$.',
        steps: [
          {
            label: 'Step 1 — Part (a): Radiocarbon Age Formula',
            detail: 'With $k = -\\frac{\\ln 2}{5730}$, set $0.20\\,y_0 = y_0 e^{kt} \\implies kt = \\ln(1/5) = -\\ln 5$: $$t = \\frac{-\\ln 5}{-\\ln 2 / 5730} = 5730\\,\\frac{\\ln 5}{\\ln 2} \\approx 5730(2.32193) \\approx 13{,}305\\text{ years}$$'
          },
          {
            label: 'Step 2 — Part (b): Quarterly vs. Continuous Compounding',
            detail: '• Quarterly ($n = 4$): $A = 1000\\left(1 + \\frac{0.06}{4}\\right)^{4(10)} = 1000(1.015)^{40} \\approx \\$1814.02$.<br>• Continuous: $A = 1000\\,e^{0.06(10)} = 1000\\,e^{0.6} \\approx \\$1822.12$.<br>Continuous compounding yields $\\$8.10$ more over 10 years.'
          }
        ],
        finalAnswer: '(a) $\\approx 13{,}305\\text{ years}$; (b) Quarterly $\\$1814.02$ vs. Continuous $\\$1822.12$.'
      }
    ]
  },

  {
    id: 'ch-6-6',
    number: '6.6',
    chapter: 6,
    chapterTitle: 'Transcendental Functions & Linear ODEs',
    title: 'First-Order Linear Differential Equations',
    examWeight: 'Guaranteed UAS',
    decisionMatrixId: 'ode',
    intuition: 'A linear ODE $y\' + P(x)y = Q(x)$ looks impossible to separate, UNTIL you multiply by the magic integrating factor $\\mu(x) = e^{\\int P(x)\\,dx}$—which deliberately turns the left-hand side into an EXACT Product Rule derivative $\\frac{d}{dx}[\\mu(x)y]$ so you can integrate both sides in one stroke!',
    formulas: [
      {
        id: 'f-6-6-std',
        title: 'Standard Form (MUST Normalize Coefficient of $y\'$ to $1$!)',
        latex: '\\frac{dy}{dx} + P(x)\\,y = Q(x)',
        note: 'If given $a(x)y\' + b(x)y = c(x)$, DIVIDE EVERY TERM by $a(x)$ FIRST before reading $P(x)$ and $Q(x)$!',
        tags: ['linear ode', 'standard form']
      },
      {
        id: 'f-6-6-if',
        title: 'Integrating Factor & General Solution',
        latex: '\\mu(x) = e^{\\int P(x)\\,dx} \\implies \\frac{d}{dx}\\big[\\mu(x)\\,y\\big] = \\mu(x)\\,Q(x) \\implies y(x) = \\frac{1}{\\mu(x)}\\left(\\int \\mu(x)\\,Q(x)\\,dx + C\\right)',
        note: 'Omit $+C$ when computing $\\int P(x)\\,dx$ for $\\mu(x)$, BUT NEVER forget $+C$ when integrating $\\int \\mu Q\\,dx$—and remember $C$ gets divided by $\\mu(x)$ too!',
        tags: ['integrating factor', 'linear ode', 'guaranteed uas']
      },
      {
        id: 'f-6-6-tank',
        title: 'Mixing Tank Model (Including Changing Volume $V(t)$)',
        latex: '\\frac{dy}{dt} = (\\text{rate in}) - (\\text{rate out}) = c_{\\text{in}} r_{\\text{in}} - \\frac{y(t)}{V(t)} r_{\\text{out}}, \\qquad V(t) = V_0 + (r_{\\text{in}} - r_{\\text{out}})t',
        note: '$y(t)$ = TOTAL amount of dissolved salt (kg or lb), NOT concentration! Rearranging puts $\\frac{r_{\\text{out}}}{V(t)}y$ on the left as $P(t)y$.',
        tags: ['mixing tank', 'brine', 'changing volume']
      },
      {
        id: 'f-6-6-rl',
        title: 'RL Electrical Circuit Model',
        latex: 'L\\frac{dI}{dt} + R\\,I = E(t) \\iff \\frac{dI}{dt} + \\frac{R}{L}I = \\frac{E(t)}{L}',
        note: 'Inductance $L$ (henrys), resistance $R$ (ohms), voltage $E(t)$ (volts). Integrating factor is $\\mu(t) = e^{(R/L)t}$. For constant $E_0$ and $I(0)=0$: $I(t) = \\frac{E_0}{R}\\left(1 - e^{-(R/L)t}\\right)$.',
        tags: ['rl circuit', 'current', 'electrical']
      }
    ],
    theorems: [
      {
        name: 'Existence & Uniqueness for First-Order Linear IVPs',
        statement: 'If $P(x)$ and $Q(x)$ are continuous on an open interval $I$ containing $x_0$, then the linear IVP $y\' + P(x)y = Q(x), \\; y(x_0) = y_0$ has a UNIQUE solution defined on the entire interval $I$.',
        conditions: 'Always verify the Product Rule collapse: check that $\\frac{d}{dx}[\\mu(x)y]$ genuinely expands back to $\\mu(x)y\' + \\mu(x)P(x)y$!',
        insight: 'Notice $e^{\\ln(g(x))} = g(x)$ (for $g(x) > 0$) and $e^{-\\ln(g(x))} = \\frac{1}{g(x)}$—ALWAYS simplify $\\mu(x)$ completely using log/exp cancellation before multiplying!'
      }
    ],
    traps: [
      {
        title: 'Forgetting to Divide by the Leading Coefficient of $y\'$',
        mistake: 'Taking $P(x) = 2$ instead of $P(x) = \\frac{2}{x}$ in $x y\' + 2y = 4x^2$.',
        fix: 'Step 0 of EVERY linear ODE: ensure the coefficient in front of $y\'$ is literally $1$!'
      },
      {
        title: 'Forgetting to Divide $+C$ by $\\mu(x)$',
        mistake: 'Writing $x^2 y = x^4 + C \\implies y = x^2 + C$ instead of $y = x^2 + \\frac{C}{x^2}$.',
        fix: 'Divide the ENTIRE right-hand side—including $C$—by $\\mu(x)$!'
      },
      {
        title: 'Ignoring Changing Tank Volume $V(t)$ When $r_{\\text{in}} \\neq r_{\\text{out}}$',
        mistake: 'Writing $\\text{rate out} = \\frac{y}{100}\\cdot 2$ when inflow is $4\\text{ L/min}$ and outflow is $2\\text{ L/min}$.',
        fix: 'Tank gains $2\\text{ L}$ every minute, so $V(t) = 100 + 2t$ and $\\text{rate out} = \\frac{y}{100 + 2t}\\cdot 2 = \\frac{y}{50 + t}$!'
      },
      {
        title: 'Sign Error in $e^{-\\ln x}$',
        mistake: 'Simplifying $e^{-\\ln x}$ to $-x$ instead of $e^{\\ln(x^{-1})} = \\frac{1}{x}$.',
        fix: 'Move the negative sign INSIDE the log as an exponent FIRST: $e^{-k\\ln x} = e^{\\ln(x^{-k})} = x^{-k}$.'
      }
    ],
    examples: [
      {
        title: 'First-Order Linear IVP with Leading-Coefficient Normalization',
        difficulty: 'Guaranteed UAS',
        problem: 'Solve the initial value problem for $x > 0$: $$x\\frac{dy}{dx} + 2y = 4x^2, \\qquad y(1) = 3$$',
        hint: 'Divide the entire equation by $x$ FIRST to get standard form! Then compute $\\mu(x) = e^{\\int (2/x)\\,dx}$, integrate, and remember $+C$ gets divided by $\\mu(x)$ too.',
        steps: [
          {
            label: 'Step 1 — Normalize to Standard Form ($y\' + P(x)y = Q(x)$)',
            detail: 'Divide by $x > 0$: $$y\' + \\frac{2}{x}y = 4x \\implies P(x) = \\frac{2}{x}, \\quad Q(x) = 4x$$'
          },
          {
            label: 'Step 2 — Compute & Simplify Integrating Factor $\\mu(x)$',
            detail: '$$\\mu(x) = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln x} = e^{\\ln(x^2)} = x^2 \\qquad (x > 0)$$'
          },
          {
            label: 'Step 3 — Multiply, Collapse Product Rule & Integrate',
            detail: '$$x^2 y\' + 2xy = 4x^3 \\iff \\frac{d}{dx}\\big(x^2 y\\big) = 4x^3 \\implies x^2 y = \\int 4x^3\\,dx = x^4 + C$$ Divide EVERYTHING by $x^2$: $$y(x) = x^2 + \\frac{C}{x^2}$$'
          },
          {
            label: 'Step 4 — Apply Initial Condition $y(1) = 3$',
            detail: '$$3 = 1^2 + \\frac{C}{1^2} \\implies C = 2 \\implies y(x) = x^2 + \\frac{2}{x^2}$$ Quick check: $x(2x - 4x^{-3}) + 2(x^2 + 2x^{-2}) = 4x^2$ ✓.'
          }
        ],
        finalAnswer: '$$y(x) = x^2 + \\frac{2}{x^2}$$'
      },
      {
        title: 'Mixing Tank with Variable Volume $V(t)$',
        difficulty: 'Guaranteed UAS',
        problem: 'A tank initially contains $100\\text{ L}$ of pure water. Brine with salt concentration $0.5\\text{ kg/L}$ flows in at $4\\text{ L/min}$, while the well-stirred mixture flows out at $2\\text{ L/min}$. Find the amount of salt $y(t)$ (in kg) in the tank at time $t$ (before overflow).',
        hint: 'Track the changing volume $V(t) = 100 + (4-2)t = 100 + 2t$. Write $\\frac{dy}{dt} = \\text{rate in} - \\text{rate out}$, move the $y$-term to the left, and use $\\mu(t) = 50 + t$.',
        steps: [
          {
            label: 'Step 1 — Model Volume & Rate Balance',
            detail: 'Volume at time $t$: $V(t) = 100 + (4 - 2)t = 100 + 2t\\text{ L}$.<br>• Rate in $= (0.5\\text{ kg/L})(4\\text{ L/min}) = 2\\text{ kg/min}$.<br>• Rate out $= \\left(\\frac{y}{100 + 2t}\\right)(2\\text{ L/min}) = \\frac{y}{50 + t}\\text{ kg/min}$.<br>Standard linear ODE with $y(0) = 0$: $$\\frac{dy}{dt} + \\frac{1}{50 + t}\\,y = 2$$'
          },
          {
            label: 'Step 2 — Integrating Factor $\\mu(t)$',
            detail: '$$\\mu(t) = e^{\\int \\frac{1}{50 + t}\\,dt} = e^{\\ln(50 + t)} = 50 + t \\qquad (t \\ge 0)$$'
          },
          {
            label: 'Step 3 — Multiply, Integrate & Apply $y(0) = 0$',
            detail: '$$\\frac{d}{dt}\\big[(50 + t)y\\big] = 2(50 + t) = 100 + 2t \\implies (50 + t)y = 100t + t^2 + C$$ Applying $y(0) = 0$ gives $0 = 0 + C \\implies C = 0$. Therefore: $$y(t) = \\frac{100t + t^2}{50 + t} = (50 + t) - \\frac{2500}{50 + t}\\text{ kg}$$'
          }
        ],
        finalAnswer: '$$y(t) = \\frac{t(100 + t)}{50 + t}\\text{ kg}$$'
      }
    ]
  }
];
