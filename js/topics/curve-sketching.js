/* Topic 3 — Critical points, derivative tests, concavity, graphing polynomials */
(function () {
  'use strict';

  var CUBIC_PAIRS = [[-1, 3], [-2, 2], [0, 2], [-3, 1], [-2, 4], [1, 3], [-4, 0], [0, 4], [2, 4], [-4, -2]];

  function cubicFromRoots(r1, r2, C) {
    var a = -1.5 * (r1 + r2);
    var b = 3 * r1 * r2;
    return {
      a: a, b: b, c: C,
      f: function (x) { return x * x * x + a * x * x + b * x + C; }
    };
  }

  function cubicLatex(k) {
    return Fmt.poly([[1, 3], [k.a, 2], [k.b, 1], [k.c, 0]]);
  }

  function shift(h) {
    return '(x' + (h >= 0 ? ' - ' + h : ' + ' + (-h)) + ')';
  }

  function infSpan(a, b) {
    return '(' + (a === -Infinity ? '-\\infty' : a) + ', ' + (b === Infinity ? '\\infty' : b) + ')';
  }

  /* ---------------- easy ---------------- */

  function criticalQuadX() {
    var m = Rand.nz(-3, 3);
    var b = 2 * m;
    var c = Rand.int(-6, 6);
    var value = -m;
    return {
      prompt: 'Find the $x$-coordinate of the critical point of $f(x)=' + Fmt.poly([[1, 2], [b, 1], [c, 0]]) + '$.',
      answer: { kind: 'number', value: value },
      answerTex: 'x=' + value,
      solution: [
        Q.step('Differentiate', 'f\'(x)=2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)), 'Power rule on each term; the constant dies.'),
        Q.step('Set it to zero', '2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + '=0\\;\\Rightarrow\\;x=' + value,
          'Critical numbers are where $f\'=0$ or $f\'$ does not exist. A polynomial always has $f\'$ defined.'),
        Q.step('Sanity check', 'f\'(x)=2' + shift(value) + '=0', 'A parabola has exactly one critical point, its vertex.')
      ]
    };
  }

  function quadMinValue() {
    var h = Rand.int(-3, 3);
    var k = Rand.int(-6, 6);
    var b = -2 * h;
    var c = h * h + k;
    return {
      prompt: 'Find the **minimum value** of $f(x)=' + Fmt.poly([[1, 2], [b, 1], [c, 0]]) + '$.',
      hint: 'Complete the square, or find the critical point and evaluate.',
      answer: { kind: 'number', value: k },
      answerTex: 'f(' + h + ')=' + k,
      solution: [
        Q.step('Find the critical point', 'f\'(x)=2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + '=0\\;\\Rightarrow\\;x=' + h, 'Vertex of the upward parabola.'),
        Q.step('Check it is a minimum', 'f\'\'(x)=2>0', 'Positive second derivative means concave up, so the critical point is a local (and here global) minimum.'),
        Q.step('Evaluate', 'f(' + h + ')=' + k, 'The minimum **value** is the $y$-coordinate, not the $x$-coordinate.')
      ]
    };
  }

  function quadIncInterval() {
    var m = Rand.nz(-3, 3);
    var b = 2 * m;
    var c = Rand.int(-5, 5);
    var vertex = -m;
    return {
      prompt: 'On what interval is $f(x)=' + Fmt.poly([[1, 2], [b, 1], [c, 0]]) +
        '$ increasing? Answer in interval notation, e.g. $(-\\infty, 2)$ or $(1, \\infty)$.',
      answer: { kind: 'interval', intervals: [{ lo: vertex, hi: Infinity }] },
      answerTex: infSpan(vertex, Infinity),
      trap: 'The critical point itself is usually written with an open bracket, and never included twice. Use open intervals unless your textbook says otherwise.',
      solution: [
        Q.step('Differentiate', 'f\'(x)=2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)), 'Power rule.'),
        Q.step('Solve $f\'(x)>0$', 'x>' + vertex, '$f$ increases exactly where its derivative is positive.'),
        Q.step('Write it as an interval', infSpan(vertex, Infinity), 'Open at the vertex: at that single point the function is neither increasing nor decreasing.')
      ]
    };
  }

  function cubicInflectionSimple() {
    var m = Rand.nz(-3, 3);
    var a = 3 * m;
    var b = Rand.int(-5, 5);
    var value = -m;
    return {
      prompt: 'Find the $x$-coordinate of the inflection point of $f(x)=' + Fmt.poly([[1, 3], [a, 2], [b, 1], [0, 0]]) + '$.',
      answer: { kind: 'number', value: value },
      answerTex: 'x=' + value,
      solution: [
        Q.step('Second derivative', 'f\'(x)=3x^{2}' + (a >= 0 ? '+' + (2 * a) + 'x' : '-' + Math.abs(2 * a) + 'x'), 'First derivative.'),
        Q.step('Differentiate again', 'f\'\'(x)=6x' + (2 * a >= 0 ? '+' + (2 * a) : '-' + Math.abs(2 * a)), 'A linear $f\'\'$ means exactly one possible inflection.'),
        Q.step('Solve and confirm a sign change', 'x=' + value + '\\quad\\text{and } f\'\'\\text{ changes sign}',
          '$f\'\'$ is linear with nonzero slope, so it really crosses zero — that makes it an inflection point, not just a zero of $f\'\'$.')
      ]
    };
  }

  /* ---------------- medium ---------------- */

  function cubicLocalMaxX() {
    var pair = Rand.pick(CUBIC_PAIRS);
    var r1 = Math.min(pair[0], pair[1]);
    var r2 = Math.max(pair[0], pair[1]);
    var k = cubicFromRoots(r1, r2, Rand.int(-4, 4));
    return {
      prompt: 'Find the $x$-coordinate of the **local maximum** of $f(x)=' + cubicLatex(k) + '$.',
      hint: 'Factor $f\'$; the sign pattern $+\\to-\\to+$ tells you which root is the max.',
      answer: { kind: 'number', value: r1 },
      answerTex: 'x=' + r1,
      trap: 'The larger critical number is the local **minimum** here. Do not swap them.',
      solution: [
        Q.step('Differentiate and factor', 'f\'(x)=3' + shift(r1) + shift(r2),
          'For a cubic built this way the derivative factors immediately. Critical numbers: $x=' + r1 + '$, $x=' + r2 + '$.'),
        Q.step('Sign chart for $f\'$', 'x<' + r1 + ': +\\quad\\; ' + r1 + '<x<' + r2 + ': -\\quad\\; x>' + r2 + ': +',
          'Test one number in each interval. $f\'$ goes from positive to negative at $x=' + r1 + '$.'),
        Q.step('Apply the first derivative test', '+\\to-\\ \\text{at }x=' + r1 + '\\;\\Rightarrow\\;\\text{local maximum}',
          'A derivative that switches from + to − means the function stops rising and starts falling.'),
        Q.step('Check with the second derivative (optional)', 'f\'\'(' + r1 + ')=3(' + r1 + '-' + r2 + ')<0',
          'Negative → concave down at the critical point → confirms a local maximum.')
      ]
    };
  }

  function cubicLocalMinX() {
    var pair = Rand.pick(CUBIC_PAIRS);
    var r1 = Math.min(pair[0], pair[1]);
    var r2 = Math.max(pair[0], pair[1]);
    var k = cubicFromRoots(r1, r2, Rand.int(-4, 4));
    return {
      prompt: 'Find the $x$-coordinate of the **local minimum** of $f(x)=' + cubicLatex(k) + '$.',
      answer: { kind: 'number', value: r2 },
      answerTex: 'x=' + r2,
      solution: [
        Q.step('Critical numbers', 'f\'(x)=3' + shift(r1) + shift(r2) + '=0\\;\\Rightarrow\\;x=' + r1 + ',\\;' + r2,
          'Set the factored derivative to zero.'),
        Q.step('Sign chart', 'f\':\\; +\\;\\text{on }(-\\infty,' + r1 + '),\\; -\\;\\text{on }(' + r1 + ',' + r2 + '),\\; +\\;\\text{on }(' + r2 + ',\\infty)',
          'The derivative is negative then positive around $x=' + r2 + '$.'),
        Q.step('First derivative test', '-\\to+\\ \\text{at }x=' + r2 + '\\;\\Rightarrow\\;\\text{local minimum}', 'Falling then rising = valley.'),
        Q.step('Second derivative check', 'f\'\'(' + r2 + ')>0', 'Concave up at a critical point also means local minimum.')
      ]
    };
  }

  function cubicInflectionGeneral() {
    var a = Rand.nz(-6, 6);
    var b = Rand.int(-6, 6);
    var c = Rand.int(-5, 5);
    var value = -a / 3;
    return {
      prompt: 'Find the $x$-coordinate of the inflection point of $f(x)=' + Fmt.poly([[1, 3], [a, 2], [b, 1], [c, 0]]) + '$.',
      answer: { kind: 'number', value: value },
      answerTex: 'x=' + Fmt.tex(value),
      solution: [
        Q.step('First derivative', 'f\'(x)=3x^{2}' + (2 * a >= 0 ? '+' + (2 * a) + 'x' : '-' + Math.abs(2 * a) + 'x') + (b >= 0 ? '+' + b : '-' + Math.abs(b)),
          'Needed only for completeness here — the inflection comes from $f\'\'$.'),
        Q.step('Second derivative', 'f\'\'(x)=6x' + (2 * a >= 0 ? '+' + (2 * a) : '-' + Math.abs(2 * a)), 'Differentiate again; the constant ' + b + ' disappears.'),
        Q.step('Solve $f\'\'=0$', '6x' + (2 * a >= 0 ? '+' + (2 * a) : '-' + Math.abs(2 * a)) + '=0\\;\\Rightarrow\\;x=' + Fmt.tex(value),
          'A cubic’s $f\'\'$ is linear, so it always changes sign at this one point.'),
        Q.step('Memory shortcut', 'x=-\\frac{b}{3a}\\ \\text{for } ax^{3}+bx^{2}+cx+d', 'With $a=1$ and $b=' + a + '$ this gives $' + Fmt.tex(value) + '$ immediately.')
      ]
    };
  }

  function cubicIncreasing() {
    var k = Rand.int(1, 4);
    // f(x) = x^3 - 3k^2 x ; f' = 3(x-k)(x+k)
    var value = k * k;
    return {
      prompt: 'On what intervals is $f(x)=' + Fmt.poly([[1, 3], [0, 2], [-3 * value, 1], [0, 0]]) +
        '$ increasing? Use interval notation, joining pieces with $\\cup$.',
      hint: 'Factor $f\'(x)=3x^{2}-' + (3 * value) + '$.',
      answer: { kind: 'interval', intervals: [{ lo: -Infinity, hi: -k }, { lo: k, hi: Infinity }] },
      answerTex: '(-\\infty, -' + k + ')\\cup(' + k + ',\\infty)',
      trap: 'The middle interval $(-' + k + ',' + k + ')$ is where $f$ is **decreasing** — do not include it.',
      solution: [
        Q.step('Differentiate and factor', 'f\'(x)=3x^{2}-' + (3 * value) + '=3' + shift(-k) + shift(k), 'Critical numbers $x=-' + k + '$ and $x=' + k + '$.'),
        Q.step('Sign chart', 'f\':\\; +\\;\\text{on }(-\\infty,-' + k + '),\\; -\\;\\text{on }(-' + k + ',' + k + '),\\; +\\;\\text{on }(' + k + ',\\infty)',
          'The leading cubic is increasing far to the left and far to the right.'),
        Q.step('Read off the increasing pieces', '(-\\infty, -' + k + ')\\cup(' + k + ',\\infty)', 'Only where $f\'(x)>0$.')
      ]
    };
  }

  /* ---------------- hard ---------------- */

  function quarticLocalMaxValue() {
    var k = Rand.int(1, 4);
    var C = Rand.int(-5, 5);
    var value = C;
    return {
      prompt: 'Find the **local maximum value** of $f(x)=' + Fmt.poly([[1, 4], [0, 3], [-2 * k * k, 2], [0, 1], [C, 0]]) + '$.',
      hint: '$f\'(x)=4x(x-' + k + ')(x+' + k + ')$.',
      answer: { kind: 'number', value: value },
      answerTex: 'f(0)=' + value,
      trap: 'A quartic can have a local max in the middle while going to $+\\infty$ at both ends — that is exactly what happens here.',
      solution: [
        Q.step('Differentiate and factor', 'f\'(x)=4x^{3}-' + (4 * k * k) + 'x=4x(x-' + k + ')(x+' + k + ')',
          'Critical numbers: $x=-' + k + '$, $0$, $' + k + '$.'),
        Q.step('Sign chart', 'f\':\\; -,\\; +,\\; -,\\; +\\ \\text{ across } -' + k + ',\\,0,\\,' + k,
          'Leading coefficient positive: the derivative starts negative on the far left.'),
        Q.step('Classify', '+\\to-\\ \\text{at }x=0\\;\\Rightarrow\\;\\text{local maximum}', 'The other two critical points are local minima.'),
        Q.step('Evaluate', 'f(0)=' + value, 'The middle critical point is the only local max; its value is ' + value + '.')
      ]
    };
  }

  function quarticInflectionNonzero() {
    var m = Rand.int(1, 4);
    var a = 2 * m;
    var value = -a / 2;
    return {
      prompt: 'The graph of $f(x)=' + Fmt.poly([[1, 4], [a, 3], [0, 2], [0, 1], [0, 0]]) +
        '$ has an inflection point at the origin. Find the $x$-coordinate of the **other** inflection point.',
      hint: '$f\'\'(x)=12x^{2}+' + (6 * a) + 'x=6x(2x+' + a + ')$.',
      answer: { kind: 'number', value: value },
      answerTex: 'x=' + Fmt.tex(value),
      solution: [
        Q.step('First derivative', 'f\'(x)=4x^{3}+' + (3 * a) + 'x^{2}', 'Power rule.'),
        Q.step('Second derivative', 'f\'\'(x)=12x^{2}+' + (6 * a) + 'x=6x(2x+' + a + ')', 'Factor to see both zeros.'),
        Q.step('Solve $f\'\'=0$', 'x=0\\quad\\text{or}\\quad x=' + Fmt.tex(value), 'Two candidates.'),
        Q.step('Confirm sign changes', '\\text{both roots are simple}',
          'A simple root of $f\'\'$ means the concavity flips there, so both are genuine inflection points. The non-origin one is $x=' + Fmt.tex(value) + '$.')
      ]
    };
  }

  function rationalIncreasing() {
    var k = Rand.int(1, 4);
    var c = k * k;
    return {
      prompt: 'On what interval is $f(x)=\\frac{x}{x^{2}+' + c + '}$ increasing?',
      hint: '$f\'(x)=\\frac{' + c + '-x^{2}}{(x^{2}+' + c + ')^{2}}$; the denominator is always positive.',
      answer: { kind: 'interval', intervals: [{ lo: -k, hi: k }] },
      answerTex: '(-' + k + ',' + k + ')',
      trap: 'The denominator never changes sign, so only the numerator decides. Even so, check that the function is defined on the whole interval — it is, since $x^{2}+' + c + '>0$.',
      solution: [
        Q.step('Quotient rule', 'f\'(x)=\\frac{1\\cdot(x^{2}+' + c + ')-x(2x)}{(x^{2}+' + c + ')^{2}}=\\frac{' + c + '-x^{2}}{(x^{2}+' + c + ')^{2}}',
          'Treat the denominator as positive and set it aside.'),
        Q.step('Sign analysis', c + '-x^{2}>0\\;\\Leftrightarrow\\;-' + k + '<x<' + k,
          'The numerator is a downward parabola, positive between its roots.'),
        Q.step('Answer', '(-' + k + ',' + k + ')', '$f$ is increasing exactly there; it decreases outside.')
      ]
    };
  }

  function quarticDecreasing() {
    var k = Rand.int(1, 4);
    return {
      prompt: 'On what intervals is $f(x)=' + Fmt.poly([[1, 4], [0, 3], [-2 * k * k, 2], [0, 1], [0, 0]]) +
        '$ decreasing? Use $\\cup$ to join pieces.',
      hint: '$f\'(x)=4x(x-' + k + ')(x+' + k + ')$.',
      answer: { kind: 'interval', intervals: [{ lo: -Infinity, hi: -k }, { lo: 0, hi: k }] },
      answerTex: '(-\\infty,-' + k + ')\\cup(0,' + k + ')',
      trap: 'It is easy to flip these. Build a full sign chart with four regions and test a number in each.',
      solution: [
        Q.step('Differentiate and factor', 'f\'(x)=4x(x-' + k + ')(x+' + k + ')', 'Critical numbers $- ' + k + '$, $0$, $' + k + '$.'),
        Q.step('Sign chart', 'x<-' + k + ': -\\quad -' + k + '<x<0: +\\quad 0<x<' + k + ': -\\quad x>' + k + ': +',
          'Three factors, three sign flips, so the sign alternates.'),
        Q.step('Pick the negative pieces', '(-\\infty,-' + k + ')\\cup(0,' + k + ')', 'Decreasing means $f\'<0$.')
      ]
    };
  }

  /* ---------------- register ---------------- */

  TB.register({
    id: 'curve-sketching',
    title: 'Shape of a Graph',
    hook: 'Critical points, first/second derivative tests, concavity, inflection — then draw the whole polynomial.',
    lesson: [
      {
        h: 'The two derivatives, and what each one tells you',
        p: [
          '$f\'$ controls **direction**: positive → rising, negative → falling, zero → flat. ' +
          '$f\'\'$ controls **bend**: positive → concave up (holds water), negative → concave down (spills).'
        ],
        tex: 'f\'\\;\\text{tells direction},\\qquad f\'\'\\;\\text{tells bend}'
      },
      {
        h: 'Critical points',
        p: [
          'A critical number is an $x$ where $f\'(x)=0$ **or** $f\'(x)$ does not exist, and $x$ is in the domain. ' +
          'For polynomials only the first case happens; for roots and fractions you must also check where the derivative blows up.'
        ]
      },
      {
        h: 'The full graphing procedure',
        list: [
          'Differentiate once. Factor $f\'$ and list the critical numbers.',
          'Make a sign chart for $f\'$ with those numbers. Read off increasing/decreasing and local max/min.',
          'Differentiate again. Factor $f\'\'$ and list where it is zero or undefined.',
          'Make a sign chart for $f\'\'$. Read off concave up/down and the inflection points.',
          'Evaluate $f$ at every interesting $x$ to get the actual points, then sketch: ends, turns, bends.'
        ]
      },
      {
        h: 'Reading the sign charts',
        list: [
          '$f\'$ changes $+ \\to -$: local **maximum** (hill).',
          '$f\'$ changes $- \\to +$: local **minimum** (valley).',
          'No sign change at a critical number (e.g. a double root of $f\'$): **no extremum**, just a flat spot.',
          '$f\'\'$ changes sign: **inflection point** (concavity flips).'
        ]
      }
    ],
    shortcuts: {
      cues: [
        '"Where is $f$ increasing?" → solve $f\'(x)>0$ and answer as intervals joined with $\\cup$.',
        '"Is this critical point a max or a min?" → sign change of $f\'$ is fastest; use $f\'\'(c)$ when the second derivative is easy.',
        'Cubic $f$ → $f\'$ quadratic → 2 critical numbers max, and exactly one inflection, at $x=-\\frac{b}{3a}$.',
        'Quartic $f$ → $f\'$ is cubic, $f\'\'$ is quadratic. Up to 3 critical numbers and 2 inflection points.',
        'Inflection points are where $f\'\'$ changes sign — factor $f\'\'$ first, then check the sign on both sides.',
        'If a factor appears squared in $f\'$, that critical number has **no** sign change and therefore no extremum.'
      ],
      traps: [
        '$f(x)=x^{4}$ has $f\'\'(0)=0$ but **no** inflection at $0$ — the concavity never changes. $f\'\'=0$ alone is not enough.',
        'Forgetting critical numbers where $f\'$ does not exist, e.g. $x=0$ for $f(x)=x^{1/3}$.',
        'Reporting the $x$-coordinate when the question asked for the value of the local max (or a full point $(x,f(x))$).',
        'Including a critical number *inside* an interval of increase. At that point the derivative is 0, so the interval must be split there.',
        'Using the second derivative test when $f\'\'(c)=0$ — that case is **inconclusive**; fall back to the first derivative test.',
        'Flattening the graph mentally: a cubic can rise, fall, then rise, so "it goes up forever" is not enough to locate extrema.'
      ],
      memory: [
        '$f\'$ = direction, $f\'\'$ = bend. "First derivative drives, second derivative bends."',
        '$+ \\to -$ is a max like the shape $\\cap$; $- \\to +$ is a min like $\\cup$.',
        'Concave **up** = smile = $f\'\'>0$ = holds water.',
        'Intervals: open, and joined with $\\cup$. The critical number splits the interval, it does not join it.'
      ]
    },
    examples: [
      {
        title: 'Complete analysis of $f(x)=x^{3}-3x^{2}+1$',
        prompt: 'Find the critical points, intervals of increase/decrease, local extrema, concavity, and inflection point. Then describe the graph.',
        steps: [
          Q.step('First derivative and critical numbers', 'f\'(x)=3x^{2}-6x=3x(x-2)',
            'Factor, do not just apply the quadratic formula — the factors give the sign chart for free. Critical numbers $x=0$ and $x=2$.'),
          Q.step('Sign chart for $f\'$', '(-\\infty,0): +\\qquad (0,2): -\\qquad (2,\\infty): +',
            'Test $x=-1$, $x=1$, $x=3$. So $f$ increases on $(-\\infty,0)$, decreases on $(0,2)$, increases on $(2,\\infty)$.'),
          Q.step('Classify the critical numbers', '+\\to-\\ \\text{at }0\\;\\Rightarrow\\;\\text{local max};\\qquad -\\to+\\ \\text{at }2\\;\\Rightarrow\\;\\text{local min}',
            'Sign changes are enough — no second derivative needed.'),
          Q.step('Second derivative', 'f\'\'(x)=6x-6=6(x-1)', 'Zero at $x=1$; the sign flips there, so an inflection point is guaranteed.'),
          Q.step('Concavity', 'f\'\'<0\\ \\text{on }(-\\infty,1)\\ (\\text{down}),\\qquad f\'\'>0\\ \\text{on }(1,\\infty)\\ (\\text{up})',
            'Concave down then up, so the graph is steep-falling-ish before $x=1$ and opens upward after.'),
          Q.step('Values for plotting', 'f(0)=1,\\quad f(1)=-1,\\quad f(2)=-3',
            'Local max $(0,1)$, inflection $(1,-1)$, local min $(2,-3)$.'),
          Q.step('Sketch', '\\text{up from } -\\infty,\\ \\text{turn at }(0,1),\\ \\text{flatten at }(1,-1),\\ \\text{turn at }(2,-3),\\ \\text{up forever}',
            'A cubic with positive leading coefficient always ends up-right and down-left.')
        ]
      }
    ],
    exam: [
      'Usually the biggest question on the exam: "graph $f$, showing all of the above" — worth 15–20 points.',
      'Show both sign charts. Each labeled interval and each classified point is worth points on its own.',
      'Every claim needs a reason attached: "$f\'\'>0$ on $(1,\\infty)$, so concave up".',
      'If they ask for the inflection point, give the point $(x,f(x))$, not just $x$.'
    ],
    generators: {
      easy: [criticalQuadX, quadMinValue, quadIncInterval, cubicInflectionSimple],
      medium: [cubicLocalMaxX, cubicLocalMinX, cubicInflectionGeneral, cubicIncreasing],
      hard: [quarticLocalMaxValue, quarticInflectionNonzero, rationalIncreasing, quarticDecreasing]
    }
  });
})();
