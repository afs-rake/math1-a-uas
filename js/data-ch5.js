// Chapters 5.1 – 5.7: Applications of the Definite Integral
// Varberg, Purcell, Rigdon — Calculus, 9th Edition (MA1101)

export const DATA_CH5 = [
  {
    id: 'ch-5-1',
    number: '5.1',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Area of a Plane Region',
    examWeight: 'Guaranteed UAS',
    intuition: 'Every Chapter 5 application obeys Purcell\'s four-word mantra: "Slice, Approximate, Integrate." For 2D area, choose whichever slice direction (vertical $dx$ or horizontal $dy$) keeps a single top/bottom or right/left boundary without forcing you to split the region unnecessarily.',
    formulas: [
      {
        id: 'f-5-1-vert',
        title: 'Vertical Slicing ($dx$ — Top minus Bottom)',
        latex: 'A = \\int_a^b \\Big[f_{\\text{top}}(x) - f_{\\text{bottom}}(x)\\Big]\\,dx',
        note: 'Use when curves are written cleanly as $y = f(x)$ and the same curve stays on top across $[a,b]$.',
        tags: ['area', 'vertical slice', 'dx']
      },
      {
        id: 'f-5-1-horiz',
        title: 'Horizontal Slicing ($dy$ — Right minus Left)',
        latex: 'A = \\int_c^d \\Big[g_{\\text{right}}(y) - g_{\\text{left}}(y)\\Big]\\,dy',
        note: 'Use when curves are given as $x = g(y)$ (e.g., sideways parabolas $x = y^2 - 2$) to avoid square roots and region splitting.',
        tags: ['area', 'horizontal slice', 'dy']
      },
      {
        id: 'f-5-1-cross',
        title: 'Crossing Curves Formula',
        latex: 'A = \\int_a^b |f(x) - g(x)|\\,dx = \\int_a^c (f - g)\\,dx + \\int_c^b (g - f)\\,dx',
        note: 'Solve $f(x) = g(x)$ first to find ALL crossing points $c$ inside $[a,b]$, then check which curve dominates on each subinterval.',
        tags: ['crossing curves', 'intersection', 'absolute value']
      }
    ],
    theorems: [
      {
        name: 'Choice of Integration Variable Heuristic',
        statement: 'The area of a planar region $R$ is independent of slicing orientation; however, choosing horizontal ($dy$) slicing eliminates multi-piece integrals whenever a vertical line hits the same curve twice.',
        conditions: 'Always sketch the region, label intersection points $(x_k, y_k)$, and draw ONE representative strip showing its length and thickness ($dx$ or $dy$).',
        insight: 'An exam grader awards major partial credit for a clean labeled sketch + correct strip setup $\\Delta A \\approx (\\text{length})\\Delta x$, even before evaluation.'
      }
    ],
    traps: [
      {
        title: 'Integrating $(f - g)$ Straight Through an Intersection Point',
        mistake: 'Writing $A = \\int_{-2}^2 [(x^3 - 3x) - x]\\,dx = 0$ for the area enclosed by $y = x^3 - 3x$ and $y = x$.',
        fix: 'Geometric area is ALWAYS strictly positive! When curves cross, the two loops cancel if you skip splitting at $x = 0$.'
      },
      {
        title: 'Using $x$-Bounds Inside a $dy$ Integral',
        mistake: 'Setting up horizontal strips $\\int_{-1}^{2} (y - (y^2 - 2))\\,dy$ but accidentally plugging in $x$-coordinates of intersections instead of $y$-coordinates.',
        fix: 'Write intersection coordinates as ordered pairs $(x, y)$ on your sketch, then explicitly read ONLY $x$-values for $dx$ or ONLY $y$-values for $dy$.'
      },
      {
        title: 'Subtracting Bottom minus Top (Negative Area)',
        mistake: 'Guessing which curve is higher without plugging in a test value.',
        fix: 'Always plug one interior test point (like $x = 1$ or $y = 0$) into both equations to guarantee $\\text{Top} \\ge \\text{Bottom}$ or $\\text{Right} \\ge \\text{Left}$.'
      }
    ],
    examples: [
      {
        title: 'Horizontal Slicing ($dy$) Beats Vertical Splitting',
        difficulty: 'Guaranteed UAS',
        problem: 'Find the exact area of the region enclosed by the sideways parabola $x = y^2 - 2$ and the line $y = x$.',
        hint: 'Express both boundaries as $x = g(y)$, equate them to find $y$-intersections, and integrate $(\\text{right} - \\text{left})\\,dy$ in a single integral.',
        steps: [
          {
            label: 'Step 1 — Find Intersection Points',
            detail: 'Set $x = y^2 - 2$ equal to $x = y$: $$y^2 - y - 2 = 0 \\implies (y - 2)(y + 1) = 0 \\implies y = -1, \\; y = 2$$ Intersection points are $(-1, -1)$ and $(2, 2)$.'
          },
          {
            label: 'Step 2 — Determine Right vs. Left Curve on $[-1, 2]$',
            detail: 'Test $y = 0$: the line gives $x = 0$, while the parabola gives $x = -2$. Since $0 > -2$, the line $x = y$ is on the RIGHT and $x = y^2 - 2$ is on the LEFT.'
          },
          {
            label: 'Step 3 — Integrate with Respect to $y$',
            detail: '$$A = \\int_{-1}^{2} [y - (y^2 - 2)]\\,dy = \\left[-\\frac{y^3}{3} + \\frac{y^2}{2} + 2y\\right]_{-1}^{2} = \\left(-\\frac{8}{3} + 2 + 4\\right) - \\left(\\frac{1}{3} + \\frac{1}{2} - 2\\right) = \\frac{10}{3} + \\frac{7}{6} = \\frac{9}{2}$$'
          }
        ],
        finalAnswer: '$$A = \\frac{9}{2}$$'
      },
      {
        title: 'Splitting a Region Where Curves Cross',
        difficulty: 'UAS Standard',
        problem: 'Find the total area bounded by the curves $y = x^3 - 3x$ and $y = x$.',
        hint: 'Find all three intersection points, check which curve is on top on $[-2,0]$ vs. $[0,2]$, and exploit symmetry to cut the calculation in half.',
        steps: [
          {
            label: 'Step 1 — Solve for Intersections',
            detail: '$$x^3 - 3x = x \\implies x^3 - 4x = 0 \\implies x(x - 2)(x + 2) = 0 \\implies x = -2, \\; 0, \\; 2$$'
          },
          {
            label: 'Step 2 — Check Dominance on Each Subinterval',
            detail: '• On $[-2, 0]$ (test $x = -1$): $y_{\\text{cubic}} = 2 > -1 = y_{\\text{line}}$, so top $-$ bottom $= x^3 - 4x$.<br>• On $[0, 2]$ (test $x = 1$): $y_{\\text{line}} = 1 > -2 = y_{\\text{cubic}}$, so top $-$ bottom $= 4x - x^3$.'
          },
          {
            label: 'Step 3 — Split & Evaluate',
            detail: '$$A = \\int_{-2}^{0} (x^3 - 4x)\\,dx + \\int_{0}^{2} (4x - x^3)\\,dx = 2\\int_{0}^{2} (4x - x^3)\\,dx = 2\\left[2x^2 - \\frac{x^4}{4}\\right]_0^2 = 2(8 - 4) = 8$$'
          }
        ],
        finalAnswer: '$$A = 8$$'
      }
    ]
  },

  {
    id: 'ch-5-2',
    number: '5.2',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Volumes of Solids (Slabs, Disks, Washers)',
    examWeight: 'Guaranteed UAS',
    visualizer: 'volume',
    decisionMatrixId: 'volume',
    intuition: 'If you know the 2D cross-sectional area $A(x)$ of every thin loaf slice along an axis, stacking those slices gives $V = \\int A(x)\\,dx$. When a planar region revolves around an axis PERPENDICULAR to your slices, each slice sweeps out a solid disk ($\\pi R^2$) or hollow washer ($\\pi(R^2 - r^2)$).',
    formulas: [
      {
        id: 'f-5-2-slab',
        title: 'General Known Cross-Sections (Slab Method)',
        latex: 'V = \\int_a^b A(x)\\,dx',
        note: 'Common shapes for base segment $s$: Square $A = s^2$; Equilateral triangle $A = \\frac{\\sqrt{3}}{4}s^2$; Semicircle (diameter $d$) $A = \\frac{\\pi}{8}d^2$; Isosceles right triangle (leg $s$) $A = \\frac{1}{2}s^2$.',
        tags: ['cross section', 'slab', 'volume']
      },
      {
        id: 'f-5-2-disk',
        title: 'Disk Method (Flush Against Axis)',
        latex: 'V = \\pi\\int_a^b [R(x)]^2\\,dx \\quad \\text{or} \\quad V = \\pi\\int_c^d [R(y)]^2\\,dy',
        note: 'Slice is PERPENDICULAR to the axis of revolution. $R$ is the perpendicular distance from the outer boundary to the axis.',
        tags: ['disk method', 'volume of revolution']
      },
      {
        id: 'f-5-2-washer',
        title: 'Washer Method (Gap Between Region & Axis)',
        latex: 'V = \\pi\\int_a^b \\Big([R(x)]^2 - [r(x)]^2\\Big)\\,dx',
        note: '$R$ = OUTER radius (farther from axis), $r$ = INNER radius (closer to axis). CRITICAL: $R^2 - r^2$, NEVER $(R - r)^2$!',
        tags: ['washer method', 'volume of revolution']
      },
      {
        id: 'f-5-2-shift',
        title: 'Shifted Axis of Revolution ($y = k$ or $x = k$)',
        latex: 'R = |f_{\\text{far}} - k|, \\qquad r = |f_{\\text{near}} - k|',
        note: 'If axis $y = k$ is ABOVE the region, the LOWER curve has the LARGER outer radius $R = k - f_{\\text{bottom}}$!',
        tags: ['shifted axis', 'washer']
      }
    ],
    theorems: [
      {
        name: 'Cavalieri\'s Principle & Cross-Sectional Volume',
        statement: 'If a solid lies between planes $x = a$ and $x = b$ and the cross-sectional area $A(x)$ perpendicular to the $x$-axis is integrable, then $V = \\int_a^b A(x)\\,dx$.',
        conditions: 'Always verify whether the problem gives a side length, diameter, or hypotenuse of the cross-section.',
        insight: 'For Disk/Washer: Horizontal axis ($y = k$) $\\implies$ vertical slice ($dx$). Vertical axis ($x = k$) $\\implies$ horizontal slice ($dy$).'
      }
    ],
    traps: [
      {
        title: 'The Fatal $(R - r)^2$ Washer Mistake',
        mistake: 'Writing $V = \\pi\\int_a^b [R(x) - r(x)]^2\\,dx$ instead of $\\pi\\int_a^b ([R(x)]^2 - [r(x)]^2)\\,dx$.',
        fix: 'A washer is Big Disk MINUS Small Hole: $\\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$.'
      },
      {
        title: 'Reversing Outer and Inner Radius When Axis Lies Above/Right of Region',
        mistake: 'Assuming the higher curve $y_{\\text{top}}$ is always the outer radius $R$ when revolving about $y = 5$.',
        fix: 'Draw an arrow from the axis $y = 5$ down to both curves: the BOTTOM curve is farther from $y = 5$, so $R = 5 - y_{\\text{bottom}}$ and $r = 5 - y_{\\text{top}}$!'
      },
      {
        title: 'Using Radius Instead of Diameter in Semicircle Cross-Sections',
        mistake: 'Writing $A = \\frac{1}{2}\\pi s^2$ when $s$ is the DIAMETER of the semicircle.',
        fix: 'If $d = s$, then radius $= s/2$, so $A = \\frac{1}{2}\\pi(s/2)^2 = \\frac{\\pi}{8}s^2$.'
      }
    ],
    examples: [
      {
        title: 'Washer Method Around a Shifted Horizontal Axis',
        difficulty: 'Guaranteed UAS',
        problem: 'Find the volume of the solid obtained by revolving the region bounded by $y = x^2$ and $y = 2x$ about the line $y = -1$.',
        hint: 'Axis $y = -1$ is horizontal and below the region, so vertical slices ($dx$) produce washers with $R(x) = 2x - (-1)$ and $r(x) = x^2 - (-1)$.',
        steps: [
          {
            label: 'Step 1 — Find Intersections & Slice Orientation',
            detail: '$x^2 = 2x \\implies x(x - 2) = 0 \\implies x = 0, \\; 2$. On $[0, 2]$, $2x \\ge x^2 \\ge 0 > -1$. Vertical slices ($dx$) are perpendicular to $y = -1$ (Washer Method).'
          },
          {
            label: 'Step 2 — Write Outer & Inner Radii from $y = -1$',
            detail: '$$R(x) = 2x - (-1) = 2x + 1, \\qquad r(x) = x^2 - (-1) = x^2 + 1$$ Compute $R^2 - r^2$: $$(2x+1)^2 - (x^2+1)^2 = (4x^2 + 4x + 1) - (x^4 + 2x^2 + 1) = -x^4 + 2x^2 + 4x$$'
          },
          {
            label: 'Step 3 — Integrate $V = \\pi\\int_0^2 (R^2 - r^2)\\,dx$',
            detail: '$$V = \\pi\\int_0^2 (-x^4 + 2x^2 + 4x)\\,dx = \\pi\\left[-\\frac{x^5}{5} + \\frac{2x^3}{3} + 2x^2\\right]_0^2 = \\pi\\left(-\\frac{32}{5} + \\frac{16}{3} + 8\\right) = \\frac{104\\pi}{15}$$'
          }
        ],
        finalAnswer: '$$V = \\frac{104\\pi}{15}$$'
      },
      {
        title: 'Solid with Known Equilateral-Triangle Cross-Sections',
        difficulty: 'UAS Standard',
        problem: 'The base of a solid is the region enclosed by $y = \\sqrt{x}$, the $x$-axis ($y = 0$), and $x = 4$. Every cross-section perpendicular to the $x$-axis is an equilateral triangle. Find the volume of the solid.',
        hint: 'At coordinate $x \\in [0,4]$, the base side length of the triangle is $s(x) = \\sqrt{x}$. Plug $s(x)$ into $A = \\frac{\\sqrt{3}}{4}s^2$ and integrate.',
        steps: [
          {
            label: 'Step 1 — Express Side Length $s(x)$',
            detail: 'A slice perpendicular to the $x$-axis at $x \\in [0,4]$ runs vertically from $y = 0$ to $y = \\sqrt{x}$, so $s(x) = \\sqrt{x}$.'
          },
          {
            label: 'Step 2 — Cross-Sectional Area Formula',
            detail: 'For an equilateral triangle of side $s$: $$A(x) = \\frac{\\sqrt{3}}{4}[s(x)]^2 = \\frac{\\sqrt{3}}{4}(\\sqrt{x})^2 = \\frac{\\sqrt{3}}{4}x$$'
          },
          {
            label: 'Step 3 — Integrate from $x = 0$ to $x = 4$',
            detail: '$$V = \\int_0^4 \\frac{\\sqrt{3}}{4}x\\,dx = \\frac{\\sqrt{3}}{4}\\left[\\frac{x^2}{2}\\right]_0^4 = \\frac{\\sqrt{3}}{4}(8) = 2\\sqrt{3}$$'
          }
        ],
        finalAnswer: '$$V = 2\\sqrt{3}$$'
      }
    ]
  },

  {
    id: 'ch-5-3',
    number: '5.3',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Volumes of Solids of Revolution (Shells)',
    examWeight: 'Guaranteed UAS',
    visualizer: 'volume',
    decisionMatrixId: 'volume',
    intuition: 'Instead of slicing perpendicular to the axis like coins (Washer), slice PARALLEL to the axis like Russian nesting dolls or onion layers! Unrolling a thin cylindrical shell gives a flat slab of volume $2\\pi(\\text{radius})(\\text{height})(\\text{thickness})$—saving you whenever inverting $y = f(x)$ into $x = g(y)$ is impossible or nasty.',
    formulas: [
      {
        id: 'f-5-3-shell-x',
        title: 'Cylindrical Shells About Vertical Axis ($dx$)',
        latex: 'V = 2\\pi\\int_a^b (\\text{radius})(\\text{height})\\,dx = 2\\pi\\int_a^b |x - k|\\,\\big(f_{\\text{top}}(x) - f_{\\text{bottom}}(x)\\big)\\,dx',
        note: 'Slice is PARALLEL to vertical axis $x = k$. If $k \\le a$, radius $= x - k$; if $k \\ge b$, radius $= k - x$.',
        tags: ['shell method', 'cylindrical shells', 'vertical axis']
      },
      {
        id: 'f-5-3-shell-y',
        title: 'Cylindrical Shells About Horizontal Axis ($dy$)',
        latex: 'V = 2\\pi\\int_c^d |y - k|\\,\\big(g_{\\text{right}}(y) - g_{\\text{left}}(y)\\big)\\,dy',
        note: 'Slice is PARALLEL to horizontal axis $y = k$. Often ideal when curves are given as $x = g(y)$.',
        tags: ['shell method', 'horizontal axis']
      }
    ],
    theorems: [
      {
        name: 'Shell vs. Washer Equivalence & Strategy',
        statement: 'Both the Washer Method and Cylindrical Shell Method yield the exact same volume for any solid of revolution, differing only by whether the representative slice is perpendicular (Washer) or parallel (Shell) to the rotation axis.',
        conditions: 'The rotation axis must not pass strictly through the interior of the region (otherwise parts overlap upon $360^\\circ$ rotation).',
        insight: 'Golden Rule for MA1101: Pick the slice variable ($dx$ or $dy$) that makes the region description easiest FIRST, then look at your axis—Perpendicular $\\implies$ Disk/Washer, Parallel $\\implies$ Shell!'
      }
    ],
    traps: [
      {
        title: 'Writing $r = x - k$ When the Axis $x = k$ Is to the RIGHT of the Region',
        mistake: 'Using radius $x - 2$ when $x \\in [0, 1]$ and axis is $x = 2$, yielding a negative volume.',
        fix: 'Radius is ALWAYS nonnegative distance: $\\text{right} - \\text{left}$. Here $2 > x$, so $r = 2 - x$.'
      },
      {
        title: 'Forgetting the Factor of $2$ in $2\\pi r h$',
        mistake: 'Writing $\\pi\\int r h\\,dx$ (mixing up Disk $\\pi$ with Shell $2\\pi$).',
        fix: 'Shell circumference is $2\\pi r$, NOT $\\pi r$. Remember: Washer has $\\pi$ and SQUARED radii; Shell has $2\\pi$ and LINEAR radius $\\times$ height.'
      },
      {
        title: 'Using Washer When Inverting $y = x - x^2$ or $y = \\sin(x^2)$',
        mistake: 'Wasting 15 minutes trying to solve $y = x - x^3$ for $x$ to revolve around the $y$-axis.',
        fix: 'Vertical axis + $y = f(x)$ equation $\\implies$ IMMEDIATELY reach for Cylindrical Shells ($dx$)!'
      }
    ],
    examples: [
      {
        title: 'Shifted Vertical Axis Where Shell Crushes Washer',
        difficulty: 'Guaranteed UAS',
        problem: 'Find the volume of the solid formed by revolving the region bounded by $y = x - x^2$ and $y = 0$ about the vertical line $x = 2$.',
        hint: 'Solving $y = x - x^2$ for $x$ requires ugly square roots. Use vertical strips ($dx$) parallel to $x = 2$ with radius $r = 2 - x$ and height $h = x - x^2$.',
        steps: [
          {
            label: 'Step 1 — Determine Bounds & Shell Dimensions',
            detail: 'Roots of $x - x^2 = x(1-x) = 0$ give $x \\in [0, 1]$. For any vertical strip at $x \\in [0, 1]$:<br>• Shell radius (distance to $x = 2$): $r(x) = 2 - x > 0$.<br>• Shell height: $h(x) = x - x^2$.'
          },
          {
            label: 'Step 2 — Set Up & Expand Shell Integral',
            detail: '$$V = 2\\pi\\int_0^1 (2 - x)(x - x^2)\\,dx = 2\\pi\\int_0^1 (2x - 3x^2 + x^3)\\,dx$$'
          },
          {
            label: 'Step 3 — Evaluate via FTC II',
            detail: '$$V = 2\\pi\\left[x^2 - x^3 + \\frac{x^4}{4}\\right]_0^1 = 2\\pi\\left(1 - 1 + \\frac{1}{4}\\right) = \\frac{\\pi}{2}$$'
          }
        ],
        finalAnswer: '$$V = \\frac{\\pi}{2}$$'
      },
      {
        title: 'Cylindrical Shells with Horizontal Strips ($dy$) + Washer Cross-Check',
        difficulty: 'UAS Standard',
        problem: 'Revolve the region bounded by $x = y^2$, $x = 0$, and $y = 2$ about the $x$-axis using the Cylindrical Shell Method (then verify with Washer).',
        hint: 'Horizontal slices ($dy$) run from $x = 0$ to $x = y^2$, parallel to the $x$-axis, with radius $y$ and shell length $y^2$.',
        steps: [
          {
            label: 'Step 1 — Shell Setup ($dy$, Parallel to $x$-Axis)',
            detail: 'For $y \\in [0, 2]$: radius $= y$, shell length $= y^2 - 0 = y^2$, thickness $= dy$. $$V = 2\\pi\\int_0^2 y(y^2)\\,dy = 2\\pi\\int_0^2 y^3\\,dy = 2\\pi\\left[\\frac{y^4}{4}\\right]_0^2 = 8\\pi$$'
          },
          {
            label: 'Step 2 — Independent Verification via Washer ($dx$)',
            detail: 'In $x \\in [0, 4]$: top is $y = 2$ ($R=2$), bottom is $y = \\sqrt{x}$ ($r = \\sqrt{x}$). $$V = \\pi\\int_0^4 (2^2 - (\\sqrt{x})^2)\\,dx = \\pi\\left[4x - \\frac{x^2}{2}\\right]_0^4 = \\pi(16 - 8) = 8\\pi \\; \\checkmark$$'
          }
        ],
        finalAnswer: '$$V = 8\\pi$$'
      }
    ]
  },

  {
    id: 'ch-5-4',
    number: '5.4',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Length of a Plane Curve & Surface Area',
    examWeight: 'High Yield',
    intuition: 'By the Pythagorean Theorem on an infinitesimal segment, arc length differential is $ds = \\sqrt{(dx)^2 + (dy)^2}$. Revolving that tiny slanted segment around an axis sweeps out a frustum (lamp-shade band) of area $2\\pi(\\text{radius})\\,ds$—NOT $2\\pi r\\,dx$!',
    formulas: [
      {
        id: 'f-5-4-ds',
        title: 'Arc Length Differential $ds$ (All 3 Forms)',
        latex: 'ds = \\sqrt{1 + \\left(\\frac{dy}{dx}\\right)^2}\\,dx = \\sqrt{1 + \\left(\\frac{dx}{dy}\\right)^2}\\,dy = \\sqrt{\\big(x\'(t)\\big)^2 + \\big(y\'(t)\\big)^2}\\,dt',
        note: 'Integrate $L = \\int ds$ over $[a,b]$, $[c,d]$, or $[t_1, t_2]$. Watch for hidden perfect squares inside the radical!',
        tags: ['arc length', 'ds', 'parametric']
      },
      {
        id: 'f-5-4-surf-x',
        title: 'Surface Area of Revolution About $x$-Axis',
        latex: 'S = 2\\pi\\int y\\,ds = 2\\pi\\int_a^b f(x)\\sqrt{1 + [f\'(x)]^2}\\,dx',
        note: 'Here $y$ is the perpendicular radius from the curve to the $x$-axis (must have $y \\ge 0$). Can also be written in $dy$ or $dt$!',
        tags: ['surface area', 'revolution']
      },
      {
        id: 'f-5-4-surf-y',
        title: 'Surface Area of Revolution About $y$-Axis',
        latex: 'S = 2\\pi\\int x\\,ds = 2\\pi\\int_c^d g(y)\\sqrt{1 + [g\'(y)]^2}\\,dy = 2\\pi\\int_a^b x\\sqrt{1 + [f\'(x)]^2}\\,dx',
        note: 'Radius is $x$ (for $x \\ge 0$). You are FREE to pick either $dx$ or $dy$ for $ds$—just express the radius $x$ in that same variable!',
        tags: ['surface area', 'y-axis']
      }
    ],
    theorems: [
      {
        name: 'Smoothness Requirement for Arc Length',
        statement: 'A curve $x = f(t), y = g(t)$ on $[a,b]$ is smooth if $f\'$ and $g\'$ are continuous on $[a,b]$ and not simultaneously zero on $(a,b)$. Then its arc length is $L = \\int_a^b \\sqrt{[f\'(t)]^2 + [g\'(t)]^2}\\,dt$.',
        conditions: 'The parametric curve must be traced ONCE without retracing over $[a,b]$; otherwise the integral counts retraced portions twice.',
        insight: 'UAS algebra secret: textbook arc-length functions like $y = \\frac{x^3}{6} + \\frac{1}{2x}$ or $y = \\frac{x^4}{8} + \\frac{1}{4x^2}$ are specially engineered so $1 + (y\')^2$ turns a $-\\frac{1}{2}$ cross-term into $+\\frac{1}{2}$, forming a PERFECT SQUARE!'
      }
    ],
    traps: [
      {
        title: 'Using $dx$ Instead of $ds$ for Surface Area',
        mistake: 'Writing $S = 2\\pi\\int_a^b y\\,dx$ (missing $\\sqrt{1 + (y\')^2}$).',
        fix: 'Cylinders ignore slant! Even for a straight cone, slanted side length $ds > dx$. Always multiply $2\\pi(\\text{radius})$ by the FULL $ds$.'
      },
      {
        title: 'Dropping the Square Root Incorrectly: $\\sqrt{1 + (y\')^2} \\neq 1 + y\'$',
        mistake: 'Simplifying $\\sqrt{1 + 9x^4}$ to $1 + 3x^2$.',
        fix: 'Square roots NEVER distribute over addition! Look for a trinomial perfect square $(A + B)^2$ or a clean $u$-substitution.'
      },
      {
        title: 'Forgetting to Cancel the Radical in Surface Area',
        mistake: 'Panicking when $ds = \\frac{2}{\\sqrt{4-x^2}}\\,dx$ looks non-elementary.',
        fix: 'Multiply $y \\cdot ds$ BEFORE integrating—in exam surface-area problems, $y$ frequently cancels the denominator of $ds$!'
      }
    ],
    examples: [
      {
        title: 'Arc Length via the Perfect-Square Radical Trick',
        difficulty: 'Guaranteed UAS',
        problem: 'Find the exact arc length of the curve $$y = \\frac{x^3}{6} + \\frac{1}{2x}, \\qquad 1 \\le x \\le 3$$',
        hint: 'Compute $y\'$, expand $(y\')^2$, then add $1$ to flip the middle term from $-\\frac{1}{2}$ to $+\\frac{1}{2}$ and refactor as a perfect square.',
        steps: [
          {
            label: 'Step 1 — Differentiate $y$',
            detail: '$$y\' = \\frac{3x^2}{6} - \\frac{1}{2x^2} = \\frac{x^2}{2} - \\frac{1}{2x^2}$$'
          },
          {
            label: 'Step 2 — Form $1 + (y\')^2$ as a Perfect Square',
            detail: '$$1 + (y\')^2 = 1 + \\left(\\frac{x^4}{4} - \\frac{1}{2} + \\frac{1}{4x^4}\\right) = \\frac{x^4}{4} + \\frac{1}{2} + \\frac{1}{4x^4} = \\left(\\frac{x^2}{2} + \\frac{1}{2x^2}\\right)^2$$ Since $x > 0$, $\\sqrt{1 + (y\')^2} = \\frac{x^2}{2} + \\frac{1}{2x^2}$.'
          },
          {
            label: 'Step 3 — Integrate over $[1, 3]$',
            detail: '$$L = \\int_1^3 \\left(\\frac{x^2}{2} + \\frac{1}{2}x^{-2}\\right)\\,dx = \\left[\\frac{x^3}{6} - \\frac{1}{2x}\\right]_1^3 = \\left(\\frac{27}{6} - \\frac{1}{6}\\right) - \\left(\\frac{1}{6} - \\frac{3}{6}\\right) = \\frac{26}{6} + \\frac{2}{6} = \\frac{14}{3}$$'
          }
        ],
        finalAnswer: '$$L = \\frac{14}{3}$$'
      },
      {
        title: 'Parametric Arc Length & Surface Area of a Spherical Zone',
        difficulty: 'UAS Classic',
        problem: '(a) Find the arc length of the parametric curve $x(t) = t^2, \\; y(t) = \\frac{2}{3}t^3$ for $0 \\le t \\le \\sqrt{3}$.<br>(b) Find the surface area generated by revolving $y = \\sqrt{4 - x^2}$ on $[-1, 1]$ about the $x$-axis.',
        hint: 'For (a), factor $4t^2$ out of the square root and use $u = 1 + t^2$. For (b), simplify $y\\sqrt{1+(y\')^2}$ completely before integrating.',
        steps: [
          {
            label: 'Step 1 — Part (a): Parametric $ds$ and U-Sub',
            detail: '$x\'(t) = 2t, \\; y\'(t) = 2t^2$. On $t \\ge 0$: $$ds = \\sqrt{4t^2 + 4t^4}\\,dt = 2t\\sqrt{1 + t^2}\\,dt$$ Let $u = 1 + t^2, \\; du = 2t\\,dt$ ($t=0 \\Rightarrow u=1; \\; t=\\sqrt{3} \\Rightarrow u=4$): $$L = \\int_1^4 u^{1/2}\\,du = \\left[\\frac{2}{3}u^{3/2}\\right]_1^4 = \\frac{2}{3}(8 - 1) = \\frac{14}{3}$$'
          },
          {
            label: 'Step 2 — Part (b): Compute $ds$ for $y = \\sqrt{4 - x^2}$',
            detail: '$y\' = \\frac{-x}{\\sqrt{4 - x^2}}$, so $1 + (y\')^2 = 1 + \\frac{x^2}{4 - x^2} = \\frac{4}{4 - x^2}$, hence $ds = \\frac{2}{\\sqrt{4 - x^2}}\\,dx$.'
          },
          {
            label: 'Step 3 — Part (b): Multiply $2\\pi y\\,ds$ & Integrate',
            detail: '$$S = 2\\pi\\int_{-1}^{1} \\sqrt{4 - x^2}\\cdot\\frac{2}{\\sqrt{4 - x^2}}\\,dx = 2\\pi\\int_{-1}^{1} 2\\,dx = 8\\pi$$'
          }
        ],
        finalAnswer: '(a) $L = \\frac{14}{3}$; (b) $S = 8\\pi$.'
      }
    ]
  },

  {
    id: 'ch-5-5',
    number: '5.5',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Work and Fluid Force',
    examWeight: 'Guaranteed UAS',
    intuition: 'Constant force gives $W = F \\cdot d$. When force varies (springs) or each slice travels a different distance (pumping liquid out of a tank) or feels a different water depth (submerged dam wall), slice the system into thin slabs where force/depth is nearly constant, write $\\Delta W$ or $\\Delta F$, and integrate.',
    formulas: [
      {
        id: 'f-5-5-work',
        title: 'Work Done by a Variable Force',
        latex: 'W = \\int_a^b F(x)\\,dx',
        note: 'SI units: Newtons $\\times$ meters $=$ Joules ($\\text{J}$). US units: pounds $\\times$ feet $= \\text{ft-lb}$.',
        tags: ['work', 'variable force']
      },
      {
        id: 'f-5-5-hooke',
        title: 'Hooke\'s Law (Springs)',
        latex: 'F(x) = k\\,x \\implies W = \\int_{a}^{b} k\\,x\\,dx = \\frac{1}{2}k(b^2 - a^2)',
        note: '$x$ is ALWAYS displacement FROM NATURAL (unstretched) LENGTH, NOT the total spring length!',
        tags: ['hooke law', 'spring', 'work']
      },
      {
        id: 'f-5-5-pump',
        title: 'Pumping Liquid Out of a Tank',
        latex: 'W = \\int_a^b \\delta \\cdot A(y) \\cdot d_{\\text{lift}}(y)\\,dy',
        note: '$\\delta = \\rho g$ = weight density (water: $9800\\text{ N/m}^3$ or $62.4\\text{ lb/ft}^3$); $A(y)$ = horizontal slice area; $[a,b]$ = bounds of LIQUID ONLY (not empty air!).',
        tags: ['pumping', 'tank', 'work', 'conical', 'hemispherical']
      },
      {
        id: 'f-5-5-fluid',
        title: 'Hydrostatic Fluid Force on a Vertical Plate',
        latex: 'F = \\int_a^b \\delta \\cdot h(y) \\cdot w(y)\\,dy',
        note: '$h(y)$ = vertical depth below the liquid surface; $w(y)$ = horizontal width of the submerged plate at level $y$. Bonus check: $F = \\delta \\cdot \\bar{h} \\cdot A_{\\text{plate}}$.',
        tags: ['fluid force', 'hydrostatic pressure', 'dam']
      }
    ],
    theorems: [
      {
        name: 'Pascal\'s Law & Hydrostatic Pressure',
        statement: 'Fluid pressure at depth $h$ below the free surface is $P = \\delta h = \\rho g h$, acting equally in all directions and perpendicular to any submerged surface.',
        conditions: 'Vertical plates require integration because depth $h(y)$ varies from top to bottom; horizontal plates at constant depth $h$ simply have $F = \\delta h A$.',
        insight: 'For cones, use similar triangles ($r/y = R/H$). For spheres/hemispheres of radius $R$ centered at origin, use Pythagoras ($r^2 = R^2 - y^2$).'
      }
    ],
    traps: [
      {
        title: 'Integrating Over the Entire Tank Height Instead of Liquid-Filled Height',
        mistake: 'Integrating from $y = 0$ to $y = 10$ when a $10\\text{ m}$ tank is only filled to $8\\text{ m}$.',
        fix: 'Limits $[a,b]$ track WHERE THE LIQUID SITS ($0$ to $8$); the lift distance $d(y) = 10 - y$ tracks WHERE IT GOES (top rim or spout height!).'
      },
      {
        title: 'Plugging Total Spring Length Into Hooke\'s Law',
        mistake: 'Integrating $\\int_{10}^{14} kx\\,dx$ when a $10\\text{ cm}$ natural-length spring is stretched from $10\\text{ cm}$ to $14\\text{ cm}$.',
        fix: 'Convert to extension from natural length FIRST: $x$ runs from $0$ to $0.04\\text{ m}$ (and watch cm $\\to$ m unit conversions!).'
      },
      {
        title: 'Using Mass Density $\\rho = 1000\\text{ kg/m}^3$ Without Multiplying by $g = 9.8$',
        mistake: 'Forgetting $g$ in SI pumping/fluid problems (missing a factor of $9.8$), OR multiplying US weight density $62.4\\text{ lb/ft}^3$ by $32$ (double-counting gravity!).',
        fix: 'SI: $\\delta = \\rho g = 1000(9.8) = 9800\\text{ N/m}^3$. US: $\\delta = 62.4\\text{ lb/ft}^3$ already includes gravity!'
      }
    ],
    examples: [
      {
        title: 'Pumping Water from a Partially Filled Conical Tank',
        difficulty: 'Guaranteed UAS',
        problem: 'An inverted right circular conical tank of height $10\\text{ m}$ and top radius $4\\text{ m}$ is filled with water ($\\delta = 9800\\text{ N/m}^3$) to a depth of $8\\text{ m}$. Find the exact work required to pump all the water over the top rim.',
        hint: 'Set $y = 0$ at the vertex and $y = 10$ at the top rim. Use similar triangles to get $r(y) = \\frac{2}{5}y$, lift distance $10 - y$, and integrate over liquid bounds $[0, 8]$.',
        steps: [
          {
            label: 'Step 1 — Coordinate Axis & Cross-Section Radius',
            detail: 'Place $y = 0$ at the bottom vertex, pointing up so top rim is $y = 10$ and water spans $y \\in [0, 8]$. By similar triangles: $$\\frac{r}{y} = \\frac{4}{10} \\implies r(y) = \\frac{2}{5}y, \\qquad A(y) = \\pi r^2 = \\frac{4\\pi}{25}y^2$$'
          },
          {
            label: 'Step 2 — Slice Weight & Lift Distance',
            detail: 'Weight of slice: $\\Delta F = 9800\\cdot\\frac{4\\pi}{25}y^2\\Delta y = 1568\\pi y^2\\Delta y$. Distance to top rim: $d(y) = 10 - y$.'
          },
          {
            label: 'Step 3 — Integrate Over Liquid Depth $[0, 8]$',
            detail: '$$W = \\int_0^8 1568\\pi y^2(10 - y)\\,dy = 1568\\pi\\left[\\frac{10}{3}y^3 - \\frac{y^4}{4}\\right]_0^8 = 1568\\pi\\left(\\frac{5120}{3} - 1024\\right) = \\frac{3{,}211{,}264\\pi}{3}\\text{ J} \\approx 3.36 \\times 10^6\\text{ J}$$'
          }
        ],
        finalAnswer: '$$W = \\frac{3{,}211{,}264\\pi}{3}\\text{ J} \\approx 3.363 \\times 10^6\\text{ J}$$'
      },
      {
        title: 'Hydrostatic Fluid Force on a Submerged Vertical Triangle',
        difficulty: 'UAS Classic',
        problem: 'A vertical triangular gate with horizontal top edge $6\\text{ ft}$ lying flush with the water surface and vertex $4\\text{ ft}$ below the surface holds back water ($\\delta = 62.4\\text{ lb/ft}^3$). Calculate the total fluid force on one face of the gate.',
        hint: 'Measure $y$ downward from the surface ($y=0$ to $y=4$). Then depth is $h(y) = y$, and width shrinks linearly from $6$ to $0$: $w(y) = \\frac{3}{2}(4-y)$.',
        steps: [
          {
            label: 'Step 1 — Express Depth $h(y)$ and Width $w(y)$',
            detail: 'Let $y = 0$ be the water surface, pointing downward to $y = 4$. At depth $y$: $h(y) = y$. By similar triangles, $\\frac{w(y)}{6} = \\frac{4 - y}{4} \\implies w(y) = \\frac{3}{2}(4 - y)$.'
          },
          {
            label: 'Step 2 — Set Up & Evaluate Force Integral',
            detail: '$$F = \\int_0^4 62.4 \\cdot y \\cdot \\frac{3}{2}(4 - y)\\,dy = 93.6\\int_0^4 (4y - y^2)\\,dy = 93.6\\left[2y^2 - \\frac{y^3}{3}\\right]_0^4 = 93.6\\left(32 - \\frac{64}{3}\\right) = 93.6\\cdot\\frac{32}{3} = 998.4\\text{ lb}$$'
          },
          {
            label: 'Step 3 — Fast Sanity Check via Centroid Formula',
            detail: 'Area $A = \\frac{1}{2}(6)(4) = 12\\text{ ft}^2$, triangle centroid depth $\\bar{h} = \\frac{1}{3}(4) = \\frac{4}{3}\\text{ ft}$. Check: $\\delta\\bar{h}A = 62.4\\cdot\\frac{4}{3}\\cdot 12 = 998.4\\text{ lb}$ ✓.'
          }
        ],
        finalAnswer: '$$F = 998.4\\text{ lb}$$'
      }
    ]
  },

  {
    id: 'ch-5-6',
    number: '5.6',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Moments, Center of Mass & Pappus\'s Theorem',
    examWeight: 'High Yield',
    intuition: 'Center of mass is the exact balance point where you could rest a wire or flat metal plate on a needle tip without tipping. For uniform density, mass cancels out leaving pure geometry (the centroid), and Pappus\'s Theorem turns any centroid into an instant 3D revolution volume!',
    formulas: [
      {
        id: 'f-5-6-discrete',
        title: 'Discrete Point Masses Center of Mass',
        latex: '\\bar{x} = \\frac{M_y}{m} = \\frac{\\sum_{i=1}^n m_i x_i}{\\sum_{i=1}^n m_i}, \\qquad \\bar{y} = \\frac{M_x}{m} = \\frac{\\sum_{i=1}^n m_i y_i}{\\sum_{i=1}^n m_i}',
        note: 'Careful with subscripts: $M_y$ (moment ABOUT the $y$-axis) uses $x$-distances, so $\\bar{x} = M_y / m$!',
        tags: ['discrete', 'center of mass', 'moments']
      },
      {
        id: 'f-5-6-rod',
        title: '1D Rod with Variable Density $\\delta(x)$',
        latex: 'm = \\int_a^b \\delta(x)\\,dx, \\qquad \\bar{x} = \\frac{1}{m}\\int_a^b x\\,\\delta(x)\\,dx',
        note: 'Weighted average of position $x$ using mass density $\\delta(x)$ as weight.',
        tags: ['rod', 'variable density', 'center of mass']
      },
      {
        id: 'f-5-6-lamina',
        title: '2D Homogeneous Lamina Centroid ($f(x) \\ge g(x)$)',
        latex: '\\bar{x} = \\frac{1}{A}\\int_a^b x\\,[f(x) - g(x)]\\,dx, \\qquad \\bar{y} = \\frac{1}{A}\\int_a^b \\frac{1}{2}\\Big([f(x)]^2 - [g(x)]^2\\Big)\\,dx',
        note: 'Why $\\frac{1}{2}(f^2 - g^2)$? Each vertical strip has midpoint height $\\frac{f+g}{2}$ times strip height $(f-g)$: $\\frac{f+g}{2}(f-g) = \\frac{1}{2}(f^2 - g^2)$!',
        tags: ['centroid', 'lamina', 'center of mass']
      },
      {
        id: 'f-5-6-pappus',
        title: 'Theorem of Pappus (Volume Cheat Code)',
        latex: 'V = 2\\pi\\,\\bar{r}\\,A',
        note: 'Volume equals (distance traveled by the centroid $2\\pi\\bar{r}$) $\\times$ (area of region $A$). Works in BOTH directions—find $V$ from centroid, OR find centroid from known $V$!',
        tags: ['pappus', 'volume', 'torus', 'centroid']
      }
    ],
    theorems: [
      {
        name: 'Theorem of Pappus (Purcell Theorem A)',
        statement: 'If a planar region $R$ of area $A$ lies completely on one side of a line $L$ in its plane and is revolved about $L$, the volume of the generated solid is $V = 2\\pi\\bar{r}A$, where $\\bar{r}$ is the perpendicular distance from the centroid of $R$ to $L$.',
        conditions: 'The line $L$ must NOT cut through the interior of $R$.',
        insight: 'Also use Pappus as a 10-second verification tool on Washer/Shell problems whenever the centroid is obvious by symmetry (circles, rectangles, symmetric parabolas)!'
      },
      {
        name: 'Symmetry Principle for Centroids',
        statement: 'If a homogeneous lamina is symmetric about a line $L$, its centroid $(\\bar{x}, \\bar{y})$ MUST lie on $L$.',
        conditions: 'Requires uniform (constant) density $\\delta$.',
        insight: 'Always check for symmetry axes BEFORE setting up integrals—it frequently gives $\\bar{x}$ or $\\bar{y}$ for free.'
      }
    ],
    traps: [
      {
        title: 'Swapping $M_x$ and $M_y$',
        mistake: 'Computing $\\bar{x} = M_x / m$ instead of $M_y / m$.',
        fix: 'Moment ABOUT the $y$-axis measures lever arm $x$ away from the $y$-axis $\\implies M_y$ gives $\\bar{x}$, and $M_x$ gives $\\bar{y}$.'
      },
      {
        title: 'Writing $(f - g)^2$ Instead of $(f^2 - g^2)$ in $M_x$',
        mistake: 'Using $\\frac{1}{2}\\int (f(x) - g(x))^2\\,dx$ for the moment about the $x$-axis.',
        fix: 'Midpoint of vertical strip is $\\frac{f + g}{2}$ and area is $(f - g)\\,dx$, whose product is $\\frac{1}{2}(f^2 - g^2)\\,dx$!'
      },
      {
        title: 'Not Checking Whether $(\\bar{x}, \\bar{y})$ Is Plausible Geometrically',
        mistake: 'Accepting $\\bar{y} = 12$ for a region whose height lies entirely inside $y \\in [0, 4]$.',
        fix: 'For convex regions, the centroid MUST lie strictly inside the bounding box of the region—use this instant sanity check on every exam.'
      }
    ],
    examples: [
      {
        title: 'Centroid of a Homogeneous Parabolic-Line Lamina',
        difficulty: 'Guaranteed UAS',
        problem: 'Find the centroid $(\\bar{x}, \\bar{y})$ of the homogeneous region bounded by $y = 4 - x^2$ and $y = x + 2$.',
        hint: 'Find intersections ($x = -2, 1$), compute $A$, then $M_y = \\int x(f-g)\\,dx$ and $M_x = \\frac{1}{2}\\int (f^2 - g^2)\\,dx$.',
        steps: [
          {
            label: 'Step 1 — Intersections & Area $A$',
            detail: '$4 - x^2 = x + 2 \\implies (x+2)(x-1) = 0 \\implies x \\in [-2, 1]$, with $f(x) = 4 - x^2 \\ge g(x) = x + 2$. $$A = \\int_{-2}^{1} (2 - x - x^2)\\,dx = \\left[2x - \\frac{x^2}{2} - \\frac{x^3}{3}\\right]_{-2}^{1} = \\frac{7}{6} - \\left(-\\frac{20}{6}\\right) = \\frac{9}{2}$$'
          },
          {
            label: 'Step 2 — Moment $M_y$ and $\\bar{x}$',
            detail: '$$M_y = \\int_{-2}^{1} x(2 - x - x^2)\\,dx = \\left[x^2 - \\frac{x^3}{3} - \\frac{x^4}{4}\\right]_{-2}^{1} = \\frac{5}{12} - \\frac{32}{12} = -\\frac{9}{4}$$ $$\\bar{x} = \\frac{M_y}{A} = \\frac{-9/4}{9/2} = -\\frac{1}{2}$$'
          },
          {
            label: 'Step 3 — Moment $M_x$ and $\\bar{y}$',
            detail: '$$M_x = \\frac{1}{2}\\int_{-2}^{1} [(4 - x^2)^2 - (x + 2)^2]\\,dx = \\frac{1}{2}\\int_{-2}^{1} (x^4 - 9x^2 - 4x + 12)\\,dx$$ $$= \\frac{1}{2}\\left[\\frac{x^5}{5} - 3x^3 - 2x^2 + 12x\\right]_{-2}^{1} = \\frac{1}{2}\\left(\\frac{36}{5} - \\left(-\\frac{72}{5}\\right)\\right) = \\frac{54}{5}$$ $$\\bar{y} = \\frac{M_x}{A} = \\frac{54/5}{9/2} = \\frac{12}{5}$$'
          }
        ],
        finalAnswer: '$$(\\bar{x}, \\bar{y}) = \\left(-\\frac{1}{2}, \\; \\frac{12}{5}\\right)$$'
      },
      {
        title: 'Theorem of Pappus — Torus Volume & Semicircle Centroid',
        difficulty: 'UAS Classic',
        problem: '(a) Use the Theorem of Pappus to find the volume of the torus formed by revolving the disk $(x - 5)^2 + y^2 \\le 4$ about the $y$-axis.<br>(b) Use Pappus in reverse to prove that the centroid of the upper semicircular disk $x^2 + y^2 \\le R^2, \\; y \\ge 0$ lies at $\\bar{y} = \\frac{4R}{3\\pi}$.',
        hint: 'For (a), read off disk center $(5,0)$ and radius $r=2$ directly. For (b), revolving the semicircle around the $x$-axis gives a sphere of known volume $\\frac{4}{3}\\pi R^3$.',
        steps: [
          {
            label: 'Step 1 — Part (a): Torus Volume',
            detail: 'The disk has radius $r = 2$, area $A = \\pi(2)^2 = 4\\pi$, and centroid at $(5, 0)$, so distance to the $y$-axis is $\\bar{r} = 5$. By Pappus: $$V = 2\\pi\\bar{r}A = 2\\pi(5)(4\\pi) = 40\\pi^2$$'
          },
          {
            label: 'Step 2 — Part (b): Reverse Pappus for Semicircle',
            detail: 'By symmetry about the $y$-axis, $\\bar{x} = 0$. Revolving the semicircle ($A = \\frac{1}{2}\\pi R^2$) around the $x$-axis generates a solid sphere of volume $V = \\frac{4}{3}\\pi R^3$: $$\\frac{4}{3}\\pi R^3 = 2\\pi \\bar{y}\\left(\\frac{1}{2}\\pi R^2\\right) = \\pi^2 R^2 \\bar{y} \\implies \\bar{y} = \\frac{4R}{3\\pi}$$'
          }
        ],
        finalAnswer: '(a) $V = 40\\pi^2$; (b) $(\\bar{x}, \\bar{y}) = \\left(0, \\frac{4R}{3\\pi}\\right)$.'
      }
    ]
  },

  {
    id: 'ch-5-7',
    number: '5.7',
    chapter: 5,
    chapterTitle: 'Applications of the Integral',
    title: 'Probability & Random Variables',
    examWeight: 'High Yield',
    intuition: 'A continuous Probability Density Function (PDF) $f(x)$ is just a 1D mass-density curve whose total mass is normalized to $1$: probability is area under $f(x)$, the mean $\\mu$ is literally its center of mass $\\bar{x}$, and variance $\\sigma^2$ measures how widely the mass spreads around $\\mu$.',
    formulas: [
      {
        id: 'f-5-7-pdf',
        title: 'Valid PDF Conditions',
        latex: 'f(x) \\ge 0 \\;\\; (\\forall x \\in \\mathbb{R}) \\qquad \\text{and} \\qquad \\int_{-\\infty}^{\\infty} f(x)\\,dx = 1',
        note: 'Note: $f(x)$ CAN exceed $1$ at a point (e.g., Uniform on $[0, 0.5]$ has $f(x) = 2$); only the total INTEGRAL must equal $1$!',
        tags: ['pdf', 'probability', 'normalization']
      },
      {
        id: 'f-5-7-prob',
        title: 'Interval Probability & Continuous Point Rule',
        latex: 'P(a \\le X \\le b) = \\int_a^b f(x)\\,dx = F(b) - F(a), \\qquad P(X = c) = 0',
        note: 'Because $P(X = c) = 0$ for continuous random variables, $<$ and $\\le$ give the EXACT same probability.',
        tags: ['probability', 'cdf']
      },
      {
        id: 'f-5-7-cdf',
        title: 'Cumulative Distribution Function (CDF)',
        latex: 'F(x) = P(X \\le x) = \\int_{-\\infty}^{x} f(t)\\,dt \\iff F\'(x) = f(x)',
        note: 'Always write $F(x)$ as a 3-piece piecewise function ($0$ below support, integral on support, $1$ above support)!',
        tags: ['cdf', 'ftc1', 'distribution']
      },
      {
        id: 'f-5-7-mean-var',
        title: 'Mean (Expectation) & Variance Shortcut',
        latex: '\\mu = E(X) = \\int_{-\\infty}^{\\infty} x\\,f(x)\\,dx, \\qquad \\sigma^2 = \\text{Var}(X) = E(X^2) - \\mu^2 = \\int_{-\\infty}^{\\infty} x^2 f(x)\\,dx - \\mu^2',
        note: 'The computational formula $E(X^2) - \\mu^2$ is much faster and less error-prone than integrating $(x - \\mu)^2 f(x)$. Standard deviation $\\sigma = \\sqrt{\\sigma^2}$.',
        tags: ['mean', 'expectation', 'variance', 'standard deviation']
      }
    ],
    theorems: [
      {
        name: 'Properties of a Continuous CDF $F(x)$',
        statement: '$F(x)$ is continuous, non-decreasing, $\\lim_{x\\to -\\infty} F(x) = 0$, $\\lim_{x\\to \\infty} F(x) = 1$, and $F\'(x) = f(x)$ wherever $f$ is continuous (by FTC I).',
        conditions: 'The median $m$ satisfies $F(m) = \\frac{1}{2}$, i.e., $\\int_{-\\infty}^{m} f(x)\\,dx = 0.5$.',
        insight: 'If an exam gives you $F(x)$ instead of $f(x)$, simply differentiate $f(x) = F\'(x)$ on the support to recover the PDF!'
      }
    ],
    traps: [
      {
        title: 'Forgetting the Piecewise Tails When Defining $F(x)$',
        mistake: 'Writing only $F(x) = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$ without specifying $F(x)=0$ for $x < 0$ and $F(x)=1$ for $x > 2$.',
        fix: 'A CDF is defined on ALL of $\\mathbb{R}$! Always write all three branches explicitly and verify continuity at the endpoints ($F(a)=0, F(b)=1$).'
      },
      {
        title: 'Squaring $E(X)$ Wrong or Forgetting to Subtract $\\mu^2$ in Variance',
        mistake: 'Reporting $E(X^2)$ as the variance $\\sigma^2$, or computing $[E(X)]^2$ inside the integral.',
        fix: 'Compute $\\mu = \\int x f(x)\\,dx$ and $E(X^2) = \\int x^2 f(x)\\,dx$ separately, then subtract: $\\sigma^2 = E(X^2) - \\mu^2$ (must always be $\\ge 0$!).'
      },
      {
        title: 'Forgetting to Check Non-Negativity $f(x) \\ge 0$',
        mistake: 'Finding a constant $k$ that makes $\\int f = 1$ without confirming $f(x) \\ge 0$ across the entire support.',
        fix: 'Briefly state why $f(x) \\ge 0$ on $[a,b]$ (e.g., $k = 3/4 > 0$ and $x(2-x) \\ge 0$ on $[0,2]$) to guarantee full rigor marks.'
      }
    ],
    examples: [
      {
        title: 'Normalizing a PDF, Building the Piecewise CDF & Computing Probability',
        difficulty: 'Guaranteed UAS',
        problem: 'A continuous random variable $X$ has probability density function $$f(x) = \\begin{cases} k\\,x(2 - x), & 0 \\le x \\le 2 \\\\ 0, & \\text{otherwise} \\end{cases}$$ Find (a) the constant $k$, (b) the complete CDF $F(x)$, and (c) $P(0.5 \\le X \\le 1.5)$.',
        hint: 'Normalize $\\int_0^2 kx(2-x)\\,dx = 1$, integrate from $0$ to $x$ for the middle branch of $F(x)$, then use $F(1.5) - F(0.5)$.',
        steps: [
          {
            label: 'Step 1 — Solve for $k$ via $\\int_0^2 f(x)\\,dx = 1$',
            detail: '$$\\int_0^2 k(2x - x^2)\\,dx = k\\left[x^2 - \\frac{x^3}{3}\\right]_0^2 = k\\left(4 - \\frac{8}{3}\\right) = \\frac{4}{3}k = 1 \\implies k = \\frac{3}{4}$$ Since $k > 0$ and $x(2-x) \\ge 0$ on $[0,2]$, $f(x) \\ge 0$ everywhere ✓.'
          },
          {
            label: 'Step 2 — Construct Complete Piecewise CDF $F(x)$',
            detail: 'For $0 \\le x \\le 2$: $$F(x) = \\int_0^x \\frac{3}{4}(2t - t^2)\\,dt = \\frac{3}{4}\\left[t^2 - \\frac{t^3}{3}\\right]_0^x = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$$ Check boundaries: $F(0) = 0$ and $F(2) = 3 - 2 = 1$ ✓. Hence: $$F(x) = \\begin{cases} 0, & x < 0 \\\\ \\frac{3}{4}x^2 - \\frac{1}{4}x^3, & 0 \\le x \\le 2 \\\\ 1, & x > 2 \\end{cases}$$'
          },
          {
            label: 'Step 3 — Evaluate $P(0.5 \\le X \\le 1.5) = F(1.5) - F(0.5)$',
            detail: '$$F\\!\\left(\\frac{3}{2}\\right) = \\frac{27}{16} - \\frac{27}{32} = \\frac{27}{32}, \\qquad F\\!\\left(\\frac{1}{2}\\right) = \\frac{3}{16} - \\frac{1}{32} = \\frac{5}{32}$$ $$P(0.5 \\le X \\le 1.5) = \\frac{27}{32} - \\frac{5}{32} = \\frac{22}{32} = \\frac{11}{16}$$'
          }
        ],
        finalAnswer: '(a) $k = \\frac{3}{4}$; (b) $F(x) = \\frac{3}{4}x^2 - \\frac{1}{4}x^3$ on $[0,2]$ ($0$ below, $1$ above); (c) $\\frac{11}{16} = 0.6875$.'
      },
      {
        title: 'Computing Mean $\\mu$, Variance $\\sigma^2$, and Standard Deviation $\\sigma$',
        difficulty: 'UAS Standard',
        problem: 'For the random variable $X$ with PDF $f(x) = \\frac{3}{4}x(2 - x)$ on $[0, 2]$ ($0$ elsewhere), compute the mean $\\mu = E(X)$, variance $\\sigma^2$, and standard deviation $\\sigma$.',
        hint: 'Use $E(X) = \\int_0^2 x f(x)\\,dx$, $E(X^2) = \\int_0^2 x^2 f(x)\\,dx$, and $\\sigma^2 = E(X^2) - \\mu^2$.',
        steps: [
          {
            label: 'Step 1 — Compute Mean $\\mu = E(X)$',
            detail: '$$\\mu = \\frac{3}{4}\\int_0^2 (2x^2 - x^3)\\,dx = \\frac{3}{4}\\left[\\frac{2x^3}{3} - \\frac{x^4}{4}\\right]_0^2 = \\frac{3}{4}\\left(\\frac{16}{3} - 4\\right) = \\frac{3}{4}\\cdot\\frac{4}{3} = 1$$ (Also confirmed instantly by symmetry of $f$ about $x = 1$!)'
          },
          {
            label: 'Step 2 — Compute Second Moment $E(X^2)$',
            detail: '$$E(X^2) = \\frac{3}{4}\\int_0^2 (2x^3 - x^4)\\,dx = \\frac{3}{4}\\left[\\frac{x^4}{2} - \\frac{x^5}{5}\\right]_0^2 = \\frac{3}{4}\\left(8 - \\frac{32}{5}\\right) = \\frac{3}{4}\\cdot\\frac{8}{5} = \\frac{6}{5}$$'
          },
          {
            label: 'Step 3 — Compute Variance $\\sigma^2$ & Standard Deviation $\\sigma$',
            detail: '$$\\sigma^2 = E(X^2) - \\mu^2 = \\frac{6}{5} - 1^2 = \\frac{1}{5} = 0.2, \\qquad \\sigma = \\sqrt{\\frac{1}{5}} = \\frac{\\sqrt{5}}{5} \\approx 0.4472$$'
          }
        ],
        finalAnswer: '$$\\mu = 1, \\qquad \\sigma^2 = \\frac{1}{5}, \\qquad \\sigma = \\frac{\\sqrt{5}}{5}$$'
      }
    ]
  }
];
