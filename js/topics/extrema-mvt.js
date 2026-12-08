/* Topic 2 — Absolute extrema, Rolle's Theorem, Mean Value Theorem */
(function () {
  'use strict';

  /* f(x) = A(x-h)^2 + k  ->  expanded coefficients */
  function quad(A, h, k) {
    return { a: A, b: -2 * A * h, c: A * h * h + k };
  }

  function qval(q, x) {
    return q.a * x * x + q.b * x + q.c;
  }

  function shiftLatex(h) {
    return '(x' + (h >= 0 ? '-' + h : '+' + (-h)) + ')';
  }

  var CUBIC_PAIRS = [[-1, 3], [-2, 2], [0, 2], [-3, 1], [-2, 4], [1, 3], [-4, 0], [0, 4], [2, 4], [-4, -2]];

  /* f'(x) = 3(x-r1)(x-r2) so f has integer coefficients when r1+r2 is even */
  function cubicFromRoots(r1, r2, C) {
    var a = -1.5 * (r1 + r2);
    var b = 3 * r1 * r2;
    return {
      a: a, b: b, c: C,
      f: function (x) { return x * x * x + a * x * x + b * x + C; }
    };
  }

  function cubicLatex(k, xName) {
    return Fmt.poly([[1, 3], [k.a, 2], [k.b, 1], [k.c, 0]], xName || 'x');
  }

  /* ---------------- easy ---------------- */

  function quadAbsMax() {
    var h = Rand.int(-3, 3);
    var k = Rand.int(1, 8);
    var q = quad(-1, h, k);
    var left = h - Rand.int(1, 4);
    var right = h + Rand.int(1, 4);
    var value = k;
    return {
      prompt: 'Find the **absolute maximum value** of $f(x)=' + Fmt.poly([[q.a, 2], [q.b, 1], [q.c, 0]]) +
        '$ on the closed interval $[' + left + ',' + right + ']$.',
      hint: 'A parabola opening downward has its peak at the vertex — but only if the vertex is inside the interval.',
      answer: { kind: 'number', value: value },
      answerTex: 'f(' + h + ')=' + value,
      trap: 'If the vertex had been outside $[' + left + ',' + right + ']$, the maximum would have been at an endpoint. On a closed interval, endpoints are always candidates.',
      solution: [
        Q.step('Check the hypotheses', 'f\\ \\text{is continuous on } [' + left + ',' + right + ']',
          'A polynomial is continuous everywhere, so the Extreme Value Theorem promises an absolute max and min.'),
        Q.step('Find the critical numbers', 'f\'(x)=-2' + shiftLatex(h) + '=0\\;\\Rightarrow\\;x=' + h,
          'Set the derivative to zero. A parabola has exactly one critical number, at its vertex.'),
        Q.step('Evaluate every candidate', 'f(' + left + ')=' + qval(q, left) + ',\\quad f(' + h + ')=' + qval(q, h) + ',\\quad f(' + right + ')=' + qval(q, right),
          'Candidates = critical numbers inside the interval + the two endpoints.'),
        Q.step('Compare', '\\max\\{' + qval(q, left) + ',\\ ' + qval(q, h) + ',\\ ' + qval(q, right) + '\\}=' + value,
          'The largest of the three values is the absolute maximum.')
      ]
    };
  }

  function quadAbsMin() {
    var h = Rand.int(-3, 3);
    var k = -Rand.int(1, 8);
    var q = quad(1, h, k);
    var left = h - Rand.int(1, 4);
    var right = h + Rand.int(1, 4);
    var value = k;
    return {
      prompt: 'Find the **absolute minimum value** of $f(x)=' + Fmt.poly([[q.a, 2], [q.b, 1], [q.c, 0]]) +
        '$ on the closed interval $[' + left + ',' + right + ']$.',
      answer: { kind: 'number', value: value },
      answerTex: 'f(' + h + ')=' + value,
      solution: [
        Q.step('Find the critical numbers', 'f\'(x)=2' + shiftLatex(h) + '=0\\;\\Rightarrow\\;x=' + h,
          'Derivative zero at the vertex of the upward parabola.'),
        Q.step('Evaluate the candidates', 'f(' + left + ')=' + qval(q, left) + ',\\quad f(' + h + ')=' + qval(q, h) + ',\\quad f(' + right + ')=' + qval(q, right),
          'Critical number (inside the interval) plus both endpoints — this is the EVT checklist.'),
        Q.step('Compare', '\\min\\{' + qval(q, left) + ',\\ ' + qval(q, h) + ',\\ ' + qval(q, right) + '\\}=' + value,
          'Smallest value wins. Note it is $f(' + h + ')$, the vertex, because the vertex lies inside the interval.')
      ]
    };
  }

  function rolleQuad() {
    var p = Rand.int(-4, 2);
    var q2 = p + Rand.int(2, 5);
    // f(x) = (x-p)(x-q2)
    var b = -(p + q2);
    var c = p * q2;
    var value = (p + q2) / 2;
    return {
      prompt: 'The function $f(x)=' + Fmt.poly([[1, 2], [b, 1], [c, 0]]) + '$ satisfies the hypotheses of Rolle’s Theorem on $[' + p + ',' + q2 +
        ']$. Find the value of $c$ that the theorem guarantees.',
      hint: 'Rolle says $f\'(c)=0$. You never need $f(a)$ and $f(b)$ values beyond noticing they are equal.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=' + Fmt.tex(value),
      trap: 'If the critical point you find were outside $(' + p + ',' + q2 + ')$, Rolle would not apply — always check the interval.',
      solution: [
        Q.step('Check Rolle’s hypotheses', 'f(' + p + ')=0=f(' + q2 + ')',
          'A polynomial is continuous and differentiable everywhere, and the two endpoint heights match. Rolle applies.'),
        Q.step('Write the condition Rolle gives', 'f\'(c)=0', 'The tangent is horizontal at the guaranteed point.'),
        Q.step('Differentiate and solve', 'f\'(x)=2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + '=0\\;\\Rightarrow\\;x=' + Fmt.tex(-b / 2),
          'The only critical number is the vertex of the parabola.'),
        Q.step('Confirm it is inside', 'c=' + Fmt.tex(value) + '\\in(' + p + ',' + q2 + ')', 'It is the midpoint here, so yes.')
      ]
    };
  }

  function mvtQuad() {
    var m = Rand.int(-3, 3);
    var a = Rand.int(-2, 1);
    var b = a + Rand.int(2, 4);
    var value = (a + b) / 2;
    return {
      prompt: 'For $f(x)=' + Fmt.poly([[1, 2], [m, 1], [0, 0]]) + '$, find the value $c$ guaranteed by the Mean Value Theorem on $[' + a + ',' + b + ']$.',
      hint: 'MVT: solve $f\'(c)=\\frac{f(b)-f(a)}{b-a}$ — the tangent slope equals the secant slope.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=' + Fmt.tex(value),
      solution: [
        Q.step('Compute the secant slope', '\\frac{f(' + b + ')-f(' + a + ')}{' + b + '-' + a + '}=\\frac{' + (b * b + m * b) + '-(' + (a * a + m * a) + ')}{' + (b - a) + '}=' + (a + b + m),
          'This is the average rate of change over the interval.'),
        Q.step('Set $f\'(c)$ equal to it', '2c' + (m >= 0 ? '+' + m : '-' + Math.abs(m)) + '=' + (a + b + m),
          'MVT promises at least one $c$ in $(' + a + ',' + b + ')$ where the instantaneous rate matches the average.'),
        Q.step('Solve', 'c=' + Fmt.tex(value), 'For a parabola the guaranteed point is always the midpoint — convenient but not true in general.'),
        Q.step('Confirm it is inside', 'c=' + Fmt.tex(value) + '\\in(' + a + ',' + b + ')\\;\\checkmark', 'A $c$ outside the interval does not count.')
      ]
    };
  }

  /* ---------------- medium ---------------- */

  function cubicAbsMax() {
    var pair = Rand.pick(CUBIC_PAIRS);
    var r1 = Math.min(pair[0], pair[1]);
    var r2 = Math.max(pair[0], pair[1]);
    var C = Rand.int(-4, 4);
    var k = cubicFromRoots(r1, r2, C);
    var left = r1 - Rand.int(1, 2);
    var right = r2 + Rand.int(1, 2);
    var cands = [left, right, r1, r2];
    var best = Math.max.apply(null, cands.map(k.f));
    var bestAt = cands.filter(function (x) { return Math.abs(k.f(x) - best) < 1e-9; });
    return {
      prompt: 'Find the **absolute maximum value** of $f(x)=' + cubicLatex(k) + '$ on $[' + left + ',' + right + ']$.',
      hint: 'Differentiate, factor, then evaluate at every critical number *and* both endpoints.',
      answer: { kind: 'number', value: best },
      answerTex: 'f(' + bestAt.join(')=') + ')=' + best,
      trap: 'Students often report the local maximum and forget the endpoints. Here the winner is at $x=' + bestAt[0] + '$ — check which kind of point that is.',
      solution: [
        Q.step('Find the critical numbers', 'f\'(x)=3(x-' + r1 + ')(x-' + r2 + ')',
          'Differentiate and factor. Critical numbers: $x=' + r1 + '$ and $x=' + r2 + '$.'),
        Q.step('List all candidates', 'x=' + left + ',\\; ' + r1 + ',\\; ' + r2 + ',\\; ' + right,
          'Critical numbers inside $[' + left + ',' + right + ']$ plus the two endpoints. Missing one is the classic error.'),
        Q.step('Evaluate', 'f(' + left + ')=' + k.f(left) + ',\\; f(' + r1 + ')=' + k.f(r1) + ',\\; f(' + r2 + ')=' + k.f(r2) + ',\\; f(' + right + ')=' + k.f(right),
          'Plain arithmetic. Keep the values lined up with their x’s.'),
        Q.step('Take the largest', 'f(' + bestAt[0] + ')=' + best,
          'The absolute maximum value is ' + best + ', at $x=' + bestAt[0] + '$.')
      ]
    };
  }

  function cubicAbsMin() {
    var pair = Rand.pick(CUBIC_PAIRS);
    var r1 = Math.min(pair[0], pair[1]);
    var r2 = Math.max(pair[0], pair[1]);
    var C = Rand.int(-4, 4);
    var k = cubicFromRoots(r1, r2, C);
    var left = r1 - Rand.int(1, 2);
    var right = r2 + Rand.int(1, 2);
    var cands = [left, right, r1, r2];
    var best = Math.min.apply(null, cands.map(k.f));
    var bestAt = cands.filter(function (x) { return Math.abs(k.f(x) - best) < 1e-9; });
    return {
      prompt: 'Find the **absolute minimum value** of $f(x)=' + cubicLatex(k) + '$ on $[' + left + ',' + right + ']$.',
      answer: { kind: 'number', value: best },
      answerTex: 'f(' + bestAt.join(')=') + ')=' + best,
      solution: [
        Q.step('Critical numbers', 'f\'(x)=3(x-' + r1 + ')(x-' + r2 + ')',
          'Set $f\'=0$ and factor. Both roots are inside the interval.'),
        Q.step('Candidates', 'x=' + left + ',\\; ' + r1 + ',\\; ' + r2 + ',\\; ' + right,
          'Two endpoints plus two critical numbers — four values to compute, none optional.'),
        Q.step('Evaluate', 'f(' + left + ')=' + k.f(left) + ',\\; f(' + r1 + ')=' + k.f(r1) + ',\\; f(' + r2 + ')=' + k.f(r2) + ',\\; f(' + right + ')=' + k.f(right),
          'Note the local minimum at $x=' + r2 + '$ is not automatically the absolute minimum.'),
        Q.step('Take the smallest', 'f(' + bestAt[0] + ')=' + best,
          'Absolute minimum value ' + best + ', at $x=' + bestAt[0] + '$.')
      ]
    };
  }

  function mvtCubic() {
    var m = Rand.int(-3, 3);
    var a = Rand.int(0, 2);
    var b = a + Rand.int(1, 3);
    var value = Math.sqrt((a * a + a * b + b * b) / 3);
    return {
      prompt: 'For $f(x)=' + Fmt.poly([[1, 3], [m, 1], [0, 0]]) + '$, find the value $c$ in $(' + a + ',' + b +
        ')$ guaranteed by the Mean Value Theorem. (Round to 3 decimals or type an exact form like sqrt(3).)',
      hint: 'Secant slope first, then solve $3c^{2}+' + m + '=\\text{slope}$.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=\\sqrt{\\frac{' + a + '^{2}+' + a + '\\cdot' + b + '+' + b + '^{2}}{3}}=\\sqrt{\\frac{' + (a * a + a * b + b * b) + '}{3}}\\approx ' + Fmt.plain(value, 3),
      solution: [
        Q.step('Secant slope', '\\frac{f(' + b + ')-f(' + a + ')}{' + b + '-' + a + '}=\\frac{' + (Math.pow(b, 3) + m * b) + '-(' + (Math.pow(a, 3) + m * a) + ')}{' + (b - a) + '}=' + (a * a + a * b + b * b + m),
          'The $' + m + 'x$ terms still contribute — do not drop them.'),
        Q.step('Set the derivative equal to it', '3c^{2}' + (m >= 0 ? '+' + m : '-' + Math.abs(m)) + '=' + (a * a + a * b + b * b + m) + '\\;\\Rightarrow\\;c^{2}=\\frac{' + (a * a + a * b + b * b) + '}{3}',
          'The $' + m + '$ cancels neatly.'),
        Q.step('Solve and choose the root inside', 'c\\approx ' + Fmt.plain(value, 3),
          'The negative root is outside $(' + a + ',' + b + ')$, so MVT’s point is the positive one.'),
        Q.step('Confirm', 'c\\approx ' + Fmt.plain(value, 3) + '\\in(' + a + ',' + b + ')\\;\\checkmark', 'Always state the interval check.')
      ]
    };
  }

  function mvtReciprocal() {
    var a = Rand.int(1, 3);
    var b = a + Rand.int(1, 3);
    var value = Math.sqrt(a * b);
    return {
      prompt: 'For $f(x)=\\frac{1}{x}$ on $[' + a + ',' + b + ']$, find the value $c$ guaranteed by the Mean Value Theorem.',
      hint: 'The secant slope is negative, and so is $f\'(c)=-\\frac{1}{c^{2}}$.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=\\sqrt{' + a + '\\cdot' + b + '}=\\sqrt{' + (a * b) + '}\\approx ' + Fmt.plain(value, 3),
      solution: [
        Q.step('Secant slope', '\\frac{\\frac{1}{' + b + '}-\\frac{1}{' + a + '}}{' + b + '-' + a + '}=\\frac{' + a + '-' + b + '}{' + (a * b) + '(' + (b - a) + ')}=-\\frac{1}{' + (a * b) + '}',
          'Combine the fractions carefully; the sign matters.'),
        Q.step('Set $f\'(c)$ equal to it', '-\\frac{1}{c^{2}}=-\\frac{1}{' + (a * b) + '}\\;\\Rightarrow\\;c^{2}=' + (a * b),
          'Now solve for the positive root.'),
        Q.step('Choose the inside root', 'c=\\sqrt{' + (a * b) + '}\\approx ' + Fmt.plain(value, 3),
          '$c$ must lie in $(' + a + ',' + b + ')$, which the positive root does.')
      ]
    };
  }

  /* ---------------- hard ---------------- */

  function rolleCubicEndpoint() {
    var k = Rand.int(1, 3);
    // f(x) = x^3 - 3k^2 x on [-2k, k]:  f(-2k) = f(k) = -2k^3
    var a = -2 * k, b = k;
    var value = -k;
    return {
      prompt: 'Rolle’s Theorem applies to $f(x)=' + Fmt.poly([[1, 3], [0, 2], [-3 * k * k, 1], [0, 0]]) + '$ on $[' + a + ',' + b +
        ']$. Find the value of $c$ it guarantees. (There may be more than one candidate — only one counts.)',
      hint: 'Check $f(' + a + ')$ and $f(' + b + ')$ first; then solve $f\'(c)=0$ and keep roots strictly inside.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=' + value,
      trap: 'The other critical number $x=' + k + '$ is an **endpoint**, not inside $(' + a + ',' + b + ')$, so it does not count.',
      solution: [
        Q.step('Verify the hypotheses', 'f(' + a + ')=-2(' + k + ')^{3}=-2(' + Math.pow(k, 3) + ')=f(' + b + ')',
          'Polynomial → continuous and differentiable; equal endpoint heights → Rolle applies.'),
        Q.step('Differentiate', 'f\'(x)=3x^{2}-' + (3 * k * k) + '=3(x-' + k + ')(x+' + k + ')',
          'Critical numbers at $x=' + k + '$ and $x=' + value + '$.'),
        Q.step('Keep only the interior root', 'c=' + value,
          '$x=' + k + '$ IS the right endpoint $b$, so the theorem’s $c$ must be the other one.'),
        Q.step('Check', 'f\'(' + value + ')=0\\;\\checkmark\\quad ' + value + '\\in(' + a + ',' + k + ')', 'Done — one guaranteed point.')
      ]
    };
  }

  function mvtSqrt() {
    var A = Rand.int(1, 4);
    var B = A + Rand.int(1, 3);
    var a = A * A, b = B * B;
    var value = Math.pow((A + B) / 2, 2);
    return {
      prompt: 'For $f(x)=\\sqrt{x}$ on $[' + a + ',' + b + ']$, find the value of $c$ guaranteed by the Mean Value Theorem.',
      hint: 'The secant slope simplifies because $' + a + '$ and $' + b + '$ are perfect squares.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=\\left(\\frac{' + A + '+' + B + '}{2}\\right)^{2}=' + Fmt.tex(value),
      solution: [
        Q.step('Secant slope', '\\frac{\\sqrt{' + b + '}-\\sqrt{' + a + '}}{' + b + '-' + a + '}=\\frac{' + B + '-' + A + '}{' + b + '-' + a + '}=\\frac{1}{' + (A + B) + '}',
          'Factor $b-a=(' + B + '-' + A + ')(' + B + '+' + A + ')$ and cancel.'),
        Q.step('Set $f\'(c)$ equal to it', '\\frac{1}{2\\sqrt{c}}=\\frac{1}{' + (A + B) + '}\\;\\Rightarrow\\;\\sqrt{c}=\\frac{' + A + '+' + B + '}{2}',
          'Cross-multiply, then square.'),
        Q.step('Solve', 'c=' + Fmt.tex(value) + '\\approx ' + Fmt.plain(value, 3),
          'A perfect square in this case, so the answer is exact.')
      ]
    };
  }

  function mvtLn() {
    var a = Rand.int(2, 5);
    var b = a + Rand.int(2, 4);
    var value = (b - a) / Math.log(b / a);
    return {
      prompt: 'For $f(x)=\\ln x$ on $[' + a + ',' + b + ']$, find the value of $c$ guaranteed by the Mean Value Theorem. (3 decimals)',
      hint: 'Secant slope $=\\frac{\\ln ' + b + '-\\ln ' + a + '}{' + b + '-' + a + '}$, and $f\'(c)=\\frac{1}{c}$.',
      answer: { kind: 'number', value: value },
      answerTex: 'c=\\frac{' + (b - a) + '}{\\ln(' + b + '/' + a + ')}\\approx ' + Fmt.plain(value, 3),
      solution: [
        Q.step('Secant slope', '\\frac{\\ln ' + b + '-\\ln ' + a + '}{' + b + '-' + a + '}=\\frac{\\ln(' + b + '/' + a + ')}{' + (b - a) + '}',
          'Use $\\ln b-\\ln a=\\ln(b/a)$ to keep it compact.'),
        Q.step('Set $f\'(c)$ equal to it', '\\frac{1}{c}=\\frac{\\ln(' + b + '/' + a + ')}{' + (b - a) + '}',
          'Derivative of $\\ln x$ is $1/x$.'),
        Q.step('Solve', 'c=\\frac{' + (b - a) + '}{\\ln(' + b + '/' + a + ')}\\approx ' + Fmt.plain(value, 3),
          'This is a number between ' + a + ' and ' + b + ', exactly where MVT says it must be.')
      ]
    };
  }

  function rationalAbsMax() {
    var k = Rand.int(1, 4);
    var c = k * k;
    var b = k + Rand.int(1, 3);
    var value = 1 / (2 * k);
    return {
      prompt: 'Find the **absolute maximum value** of $f(x)=\\frac{x}{x^{2}+' + c + '}$ on $[0,' + b + ']$.',
      hint: 'Quotient rule: $f\'(x)=\\frac{' + c + '-x^{2}}{(x^{2}+' + c + ')^{2}}$.',
      answer: { kind: 'number', value: value },
      answerTex: 'f(' + k + ')=\\frac{' + k + '}{' + (2 * c) + '}=' + Fmt.tex(value),
      trap: 'Do not forget $x=0$ and $x=' + b + '$: on a closed interval the endpoints can still win. Here they do not, but you must say so.',
      solution: [
        Q.step('Differentiate with the quotient rule', 'f\'(x)=\\frac{1\\cdot(x^{2}+' + c + ')-x(2x)}{(x^{2}+' + c + ')^{2}}=\\frac{' + c + '-x^{2}}{(x^{2}+' + c + ')^{2}}',
          'The denominator is always positive, so the sign of $f\'$ is the sign of the numerator.'),
        Q.step('Critical numbers', c + '-x^{2}=0\\;\\Rightarrow\\;x=\\pm ' + k,
          'Only $x=' + k + '$ is inside $[0,' + b + ']$.'),
        Q.step('Evaluate the candidates', 'f(0)=0,\\quad f(' + k + ')=\\frac{' + k + '}{' + (2 * c) + '}=' + Fmt.tex(value) + ',\\quad f(' + b + ')=\\frac{' + b + '}{' + (b * b + c) + '}\\approx ' + Fmt.plain(b / (b * b + c), 3),
          'Three candidates: one interior critical number and both endpoints.'),
        Q.step('Compare', '\\text{absolute maximum }=' + Fmt.tex(value) + '\\text{ at }x=' + k,
          'The endpoint values are smaller, so the interior critical point wins.')
      ]
    };
  }

  /* ---------------- register ---------------- */

  TB.register({
    id: 'extrema-mvt',
    title: 'Absolute Extrema · Rolle · MVT',
    hook: 'Guaranteed points: where the biggest and smallest values live, and where the tangent goes flat or parallel.',
    lesson: [
      {
        h: 'One theme, three theorems',
        p: [
          'All three answers the same question: **what is guaranteed** about a function on a closed interval? ' +
          'The Extreme Value Theorem guarantees the biggest and smallest values exist; Rolle guarantees a horizontal tangent; ' +
          'the Mean Value Theorem guarantees a tangent parallel to the secant line.'
        ]
      },
      {
        h: 'Absolute (global) extrema on $[a,b]$ — the procedure',
        list: [
          'Check $f$ is continuous on $[a,b]$ so the Extreme Value Theorem applies.',
          'Find every critical number inside $(a,b)$: solve $f\'(x)=0$, and include where $f\'$ does not exist.',
          'Evaluate $f$ at those critical numbers **and at both endpoints**.',
          'Compare the values. Largest = absolute max, smallest = absolute min.'
        ],
        tex: '\\text{candidates}=\\big\\{\\,\\text{critical numbers in }(a,b)\\,\\big\\}\\cup\\{a,b\\}'
      },
      {
        h: 'Rolle’s Theorem',
        p: [
          'If $f$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $f(a)=f(b)$, then there is at least one $c$ in $(a,b)$ with $f\'(c)=0$.',
          'Picture: both ends are at the same height, so the graph has to turn around somewhere in between.'
        ],
        tex: 'f(a)=f(b)\\;\\Longrightarrow\\;\\exists\\,c\\in(a,b):\\;f\'(c)=0'
      },
      {
        h: 'Mean Value Theorem',
        p: [
          'Same hypotheses but without the equal heights: there is at least one $c$ in $(a,b)$ where the instantaneous rate of change equals the average rate of change over the whole interval.',
          'That is exactly "somewhere the tangent is parallel to the secant line". Rolle is the special case where the secant is horizontal.'
        ],
        tex: 'f\'(c)=\\frac{f(b)-f(a)}{b-a}'
      },
      {
        h: 'When to use which',
        list: [
          '"Find the absolute maximum/minimum on $[a,b]$" → EVT checklist.',
          '"Show that $f\'(c)=0$ for some $c$" or "$f(a)=f(b)$" → Rolle.',
          '"Find $c$" with a slope given → MVT.',
          '"How many values of $c$ satisfy…" → MVT, then count only the roots strictly inside $(a,b)$.'
        ]
      }
    ],
    shortcuts: {
      cues: [
        'Closed interval + the word **absolute** → always evaluate the endpoints. In textbook problems the absolute max is very often at an endpoint.',
        'Cubic $f$ → $f\'$ is a quadratic → up to 2 critical numbers. Quadratic $f$ → exactly 1.',
        'Rolle: you only ever solve $f\'(c)=0$. The endpoint values are just a yes/no hypothesis check.',
        'MVT: compute the secant slope first, then set $f\'(c)$ equal to it. Checking $a<c<b$ at the end is a free mark.',
        'The word **guaranteed** or **must exist** means do not solve for the value — quote the theorem.',
        'For $f(x)=ax^{3}+bx^{2}+cx+d$ the only inflection point is at $x=-\\frac{b}{3a}$ — useful when the MVT slope looks ugly.'
      ],
      traps: [
        'Forgetting the endpoints. This is the single most common lost point on EVT problems.',
        'Counting a root at an endpoint. The theorem promises $c$ strictly inside $(a,b)$.',
        'Quoting Rolle without checking $f(a)=f(b)$ first.',
        'Claiming MVT gives the midpoint. That happens only for parabolas.',
        'Answering with the $x$-value when the question asked for the maximum **value** (or the reverse). Read the last line twice.',
        'Saying "no absolute minimum" on a closed interval for a continuous function. The EVT forbids that.'
      ],
      memory: [
        '**C + E**: Critical numbers and Endpoints. Nothing else can be an absolute extremum.',
        'Rolle = "roll back to the same height" = MVT with slope 0.',
        'Secant slope is the average; MVT says some instant reproduces the average.'
      ]
    },
    examples: [
      {
        title: 'Absolute extrema of a cubic on a closed interval',
        prompt: 'Find the absolute maximum and minimum of $f(x)=x^{3}-3x^{2}+1$ on $[-1,4]$.',
        steps: [
          Q.step('Hypotheses', 'f\\ \\text{continuous and differentiable everywhere}',
            'A polynomial, so the Extreme Value Theorem promises both an absolute max and an absolute min on the closed interval.'),
          Q.step('Critical numbers', 'f\'(x)=3x^{2}-6x=3x(x-2)=0\\;\\Rightarrow\\;x=0,\\;2',
            'Factor rather than using the quadratic formula — it is faster and shows the sign pattern.'),
          Q.step('Build the candidate list', 'x=-1,\\;0,\\;2,\\;4',
            'Two critical numbers inside $(-1,4)$ plus the two endpoints. Four candidates, no more.'),
          Q.step('Evaluate all four', 'f(-1)=-3,\\quad f(0)=1,\\quad f(2)=-3,\\quad f(4)=17',
            'Substitute each candidate. $f(-1)=-1-3+1=-3$ and $f(4)=64-48+1=17$.'),
          Q.step('Compare', '\\max=17\\ \\text{at }x=4,\\qquad \\min=-3\\ \\text{at }x=-1\\ \\text{and }x=2',
            'The largest is an endpoint value; the smallest is shared by an endpoint and a critical point. Ties are fine — say both.')
        ]
      },
      {
        title: 'Mean Value Theorem on a cubic',
        prompt: 'Verify MVT for $f(x)=x^{3}$ on $[0,3]$ and find $c$.',
        steps: [
          Q.step('Check the hypotheses', 'f\\ \\text{is a polynomial}',
            'Continuous on $[0,3]$, differentiable on $(0,3)$. MVT applies.'),
          Q.step('Secant slope', '\\frac{f(3)-f(0)}{3-0}=\\frac{27-0}{3}=9',
            'Average rate of change over the interval: 9 units of $y$ per unit of $x$.'),
          Q.step('Set $f\'(c)$ equal to the slope', '3c^{2}=9\\;\\Rightarrow\\;c^{2}=3',
            'MVT says some instant has this instantaneous rate.'),
          Q.step('Solve and check the interval', 'c=\\sqrt{3}\\approx 1.732\\in(0,3)\\;\\checkmark',
            'The root $c=-\\sqrt{3}$ is outside the interval, so it is thrown away.'),
          Q.step('Interpret', '\\text{at }x\\approx 1.732\\text{ the tangent is parallel to the secant}',
            'One sentence showing you know what $c$ means earns the reasoning point.')
        ]
      }
    ],
    exam: [
      'Usually 1–2 questions: one "absolute extrema on a closed interval", one "find $c$" for Rolle or MVT.',
      'Write the candidate list explicitly before evaluating. Graders give points per candidate.',
      'State the interval membership of $c$ out loud: "$c=\\sqrt{3}$ lies in $(0,3)$".',
      'If a "does the theorem apply" true/false appears, name the failed hypothesis (often differentiability at a cusp, or $f(a)\\neq f(b)$ for Rolle).'
    ],
    generators: {
      easy: [quadAbsMax, quadAbsMin, rolleQuad, mvtQuad],
      medium: [cubicAbsMax, cubicAbsMin, mvtCubic, mvtReciprocal],
      hard: [rolleCubicEndpoint, mvtSqrt, mvtLn, rationalAbsMax]
    }
  });
})();
