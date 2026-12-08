/* Topic 5 — Antiderivatives */
(function () {
  'use strict';

  var HINT_STD = 'Enter a function of $x$. Use ^ for powers (x^3), / for division, and include + C for indefinite integrals.';

  /* ---------------- easy ---------------- */

  function powerPlusConst() {
    var a = Rand.int(2, 6);
    var n = Rand.int(2, 4);
    var b = Rand.int(1, 9);
    var F = function (x) { return a * Math.pow(x, n + 1) / (n + 1) + b * x; };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(' + a + 'x^{' + n + '}+' + b + '\\right)dx$.',
      hint: HINT_STD,
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true },
      answerTex: '\\frac{' + a + '}{' + (n + 1) + '}x^{' + (n + 1) + '}+' + b + 'x+C',
      trap: 'Do not forget $+C$. An indefinite integral is a family of functions, and omitting the constant is the most commonly deducted point in this topic.',
      solution: [
        Q.step('Integrate term by term', '\\int ' + a + 'x^{' + n + '}dx+\\int ' + b + '\\,dx', 'The sum rule lets you handle each term separately.'),
        Q.step('Power rule on the first term', '\\int x^{' + n + '}dx=\\frac{x^{' + (n + 1) + '}}{' + (n + 1) + '}',
          'Raise the exponent by one, then divide by the new exponent: ' + n + ' → ' + (n + 1) + '.'),
        Q.step('Multiply by the coefficient', '\\int ' + a + 'x^{' + n + '}dx=\\frac{' + a + '}{' + (n + 1) + '}x^{' + (n + 1) + '}',
          'Constants slide through the integral sign.'),
        Q.step('Second term', '\\int ' + b + '\\,dx=' + b + 'x', 'The antiderivative of a constant $k$ is $kx$.'),
        Q.step('Add $+C$', '\\frac{' + a + '}{' + (n + 1) + '}x^{' + (n + 1) + '}+' + b + 'x+C',
          'Check by differentiating: you get back ' + a + 'x^{' + n + '}+' + b + '.')
      ]
    };
  }

  function linearIntegral() {
    var a = Rand.int(2, 8);
    var b = Rand.int(1, 9);
    var F = function (x) { return a * x * x / 2 + b * x; };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(' + a + 'x+' + b + '\\right)dx$.',
      hint: HINT_STD,
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true },
      answerTex: '\\frac{' + a + '}{2}x^{2}+' + b + 'x+C',
      solution: [
        Q.step('Power rule', '\\int ' + a + 'x\\,dx=\\frac{' + a + '}{2}x^{2}', 'Exponent 1 becomes 2, and you divide by 2.'),
        Q.step('Constant term', '\\int ' + b + '\\,dx=' + b + 'x', 'Constant integrates to constant times $x$.'),
        Q.step('Answer', '\\frac{' + a + '}{2}x^{2}+' + b + 'x+C', 'Differentiate to check: $' + a + 'x+' + b + '$.')
      ]
    };
  }

  function reciprocalSquare() {
    var a = Rand.int(2, 8);
    var F = function (x) { return -a / x; };
    return {
      prompt: 'Find $\\displaystyle\\int\\frac{' + a + '}{x^{2}}\\,dx$.',
      hint: HINT_STD,
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true },
      answerTex: '-\\frac{' + a + '}{x}+C',
      trap: 'This is **not** the $\\ln$ case. $\\frac{1}{x^{2}}=x^{-2}$ has exponent $-2\\neq -1$, so the power rule still applies.',
      solution: [
        Q.step('Rewrite as a power', '\\int ' + a + 'x^{-2}\\,dx', 'Never integrate a fraction as-is if you can turn it into $x^{n}$.'),
        Q.step('Power rule with $n=-2$', '\\int x^{-2}dx=\\frac{x^{-1}}{-1}=-\\frac{1}{x}', 'Raise to $-1$, divide by $-1$.'),
        Q.step('Answer', '-\\frac{' + a + '}{x}+C', 'Check: $\\frac{d}{dx}\\left(-' + a + 'x^{-1}\\right)=' + a + 'x^{-2}$.')
      ]
    };
  }

  function trigBasic() {
    var a = Rand.int(1, 5);
    var b = Rand.int(1, 5);
    var F = function (x) { return -a * Math.cos(x) + b * Math.sin(x); };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(' + a + '\\sin x+' + b + '\\cos x\\right)dx$.',
      hint: HINT_STD,
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true },
      answerTex: '-' + a + '\\cos x+' + b + '\\sin x+C',
      trap: 'The signs: $\\int\\sin x\\,dx=-\\cos x$ (minus!) but $\\int\\cos x\\,dx=\\sin x$ (plus).',
      solution: [
        Q.step('Integrate $\\sin$', '\\int ' + a + '\\sin x\\,dx=-' + a + '\\cos x', 'The derivative of $\\cos$ is $-\\sin$, so the antiderivative of $\\sin$ needs a minus.'),
        Q.step('Integrate $\\cos$', '\\int ' + b + '\\cos x\\,dx=' + b + '\\sin x', 'Derivative of $\\sin$ is $\\cos$ — same sign.'),
        Q.step('Answer', '-' + a + '\\cos x+' + b + '\\sin x+C', 'Differentiate to verify both signs.')
      ]
    };
  }

  /* ---------------- medium ---------------- */

  function mixedPolynomial() {
    var a = Rand.int(1, 4);
    var b = Rand.int(2, 6);
    var c = Rand.pick([3, 6]);
    var F = function (x) {
      return a * Math.pow(x, 3) / 3 + b * Math.log(Math.abs(x)) + (2 * c / 3) * Math.pow(x, 1.5);
    };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(' + a + 'x^{2}+\\frac{' + b + '}{x}+' + c + '\\sqrt{x}\\right)dx$.',
      hint: 'Rewrite $\\frac{' + b + '}{x}$ as $' + b + 'x^{-1}$ and $' + c + '\\sqrt{x}$ as $' + c + 'x^{1/2}$.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true, domain: 'positive' },
      answerTex: '\\frac{' + a + '}{3}x^{3}+' + b + '\\ln|x|+\\frac{' + (2 * c) + '}{3}x^{3/2}+C',
      trap: 'The $\\frac{1}{x}$ term is the exception: its antiderivative is $\\ln|x|$, **not** $\\frac{x^{0}}{0}$.',
      solution: [
        Q.step('Rewrite each term as a power', '\\int\\left(' + a + 'x^{2}+' + b + 'x^{-1}+' + c + 'x^{1/2}\\right)dx',
          'This is the step that makes the problem routine — get every term into $x^{n}$ form first.'),
        Q.step('Power rule on $x^{2}$', '\\int ' + a + 'x^{2}dx=\\frac{' + a + '}{3}x^{3}', 'Exponent 3, divide by 3.'),
        Q.step('The special case', '\\int\\frac{' + b + '}{x}dx=' + b + '\\ln|x|', 'Exponent $-1$ is the one case where the power rule fails.'),
        Q.step('Fractional power', '\\int ' + c + 'x^{1/2}dx=' + c + '\\cdot\\frac{x^{3/2}}{3/2}=\\frac{' + (2 * c) + '}{3}x^{3/2}',
          'Dividing by $\\frac{3}{2}$ is multiplying by $\\frac{2}{3}$.'),
        Q.step('Assemble', '\\frac{' + a + '}{3}x^{3}+' + b + '\\ln|x|+\\frac{' + (2 * c) + '}{3}x^{3/2}+C', 'All three terms plus the constant.')
      ]
    };
  }

  function negativePowers() {
    var a = Rand.int(2, 6);
    var b = Rand.int(2, 5);
    var c = Rand.int(1, 6);
    var F = function (x) { return -a / x + b * Math.log(Math.abs(x)) + c * x; };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(\\frac{' + a + '}{x^{2}}+\\frac{' + b + '}{x}+' + c + '\\right)dx$.',
      hint: 'Two different $1/x$-type terms: one is a power, the other is a log.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true, domain: 'positive' },
      answerTex: '-\\frac{' + a + '}{x}+' + b + '\\ln|x|+' + c + 'x+C',
      trap: 'Do not merge the two fraction terms. $\\frac{1}{x^{2}}$ → $-\\frac{1}{x}$, but $\\frac{1}{x}$ → $\\ln|x|$.',
      solution: [
        Q.step('Rewrite', '\\int\\left(' + a + 'x^{-2}+' + b + 'x^{-1}+' + c + '\\right)dx', 'Powers make the pattern obvious.'),
        Q.step('First term', '\\int ' + a + 'x^{-2}dx=-' + a + 'x^{-1}=-\\frac{' + a + '}{x}', 'Exponent $-2$ → $-1$, divide by $-1$.'),
        Q.step('Second term', '\\int\\frac{' + b + '}{x}dx=' + b + '\\ln|x|', 'The log case.'),
        Q.step('Third term', '\\int ' + c + 'dx=' + c + 'x', 'Constant → linear.'),
        Q.step('Answer', '-\\frac{' + a + '}{x}+' + b + '\\ln|x|+' + c + 'x+C', 'Four terms would be wrong; there are exactly three plus $C$.')
      ]
    };
  }

  function secTanIntegral() {
    var a = Rand.int(2, 5);
    var b = Rand.int(2, 5);
    var F = function (x) { return a * Math.tan(x) - b * Math.cos(x); };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(' + a + '\\sec^{2}x+' + b + '\\sin x\\right)dx$.',
      hint: 'Remember $\\frac{d}{dx}\\tan x=\\sec^{2}x$.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true, domain: 'positive' },
      answerTex: a + '\\tan x-' + b + '\\cos x+C',
      trap: '$\\sec^{2}$ is the friendly one: it is the derivative of $\\tan$. Do not invent a log here.',
      solution: [
        Q.step('$\\sec^{2}$ term', '\\int ' + a + '\\sec^{2}x\\,dx=' + a + '\\tan x', 'Recognize it instantly as the derivative of tangent.'),
        Q.step('$\\sin$ term', '\\int ' + b + '\\sin x\\,dx=-' + b + '\\cos x', 'Minus sign, because $\\frac{d}{dx}\\cos x=-\\sin x$.'),
        Q.step('Answer', a + '\\tan x-' + b + '\\cos x+C', 'Differentiate: $' + a + '\\sec^{2}x+' + b + '\\sin x$.')
      ]
    };
  }

  function expMix() {
    var a = Rand.int(2, 5);
    var b = Rand.int(2, 5);
    var F = function (x) { return a * Math.exp(x) + b * Math.log(Math.abs(x)); };
    return {
      prompt: 'Find $\\displaystyle\\int\\left(' + a + 'e^{x}+\\frac{' + b + '}{x}\\right)dx$.',
      hint: '$e^{x}$ is its own antiderivative.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true, domain: 'positive' },
      answerTex: a + 'e^{x}+' + b + '\\ln|x|+C',
      solution: [
        Q.step('$e^{x}$ term', '\\int ' + a + 'e^{x}dx=' + a + 'e^{x}', 'The exponential reproduces itself.'),
        Q.step('$1/x$ term', '\\int\\frac{' + b + '}{x}dx=' + b + '\\ln|x|', 'The one standard non-power case.'),
        Q.step('Answer', a + 'e^{x}+' + b + '\\ln|x|+C', 'Check by differentiating.')
      ]
    };
  }

  /* ---------------- hard ---------------- */

  function ivpQuadratic() {
    var a = Rand.int(1, 4);
    var b = Rand.int(1, 6);
    var x0 = 1;
    var y0 = Rand.int(2, 12);
    var C = y0 - a / 3 - b;
    var F = function (x) { return a * x * x * x / 3 + b * x + C; };
    return {
      prompt: 'Given $f\'(x)=' + a + 'x^{2}+' + b + '$ and $f(1)=' + y0 + '$, find $f(x)$.',
      hint: 'Integrate first, then use $f(1)=' + y0 + '$ to solve for $C$.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: false },
      answerTex: 'f(x)=\\frac{' + a + '}{3}x^{3}+' + b + 'x+' + Fmt.tex(C),
      trap: 'This time $C$ is **determined**, so do not write "$+C$" in the final answer — solve for it numerically.',
      solution: [
        Q.step('Integrate', 'f(x)=\\frac{' + a + '}{3}x^{3}+' + b + 'x+C',
          'Every antiderivative of $f\'$ looks like this; $C$ is a number to be found.'),
        Q.step('Substitute the data point', 'f(1)=\\frac{' + a + '}{3}+' + b + '+C=' + y0,
          'The initial condition is what picks out one member of the family.'),
        Q.step('Solve for $C$', 'C=' + y0 + '-\\frac{' + a + '}{3}-' + b + '=' + Fmt.tex(C),
          'Arithmetic only — no calculus left.'),
        Q.step('Final answer', 'f(x)=\\frac{' + a + '}{3}x^{3}+' + b + 'x+' + Fmt.tex(C),
          'Check: $f(1)=' + y0 + '$ and $f\'$ matches the given derivative.')
      ]
    };
  }

  function expandProduct() {
    var a = Rand.int(1, 5);
    var b = Rand.int(1, 5);
    var F = function (x) {
      return Math.pow(x, 3) / 3 + (a - b) * x * x / 2 - a * b * x;
    };
    return {
      prompt: 'Find $\\displaystyle\\int(x+' + a + ')(x-' + b + ')\\,dx$.',
      hint: 'There is no product rule for integrals — multiply it out first.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true },
      answerTex: '\\frac{x^{3}}{3}+\\frac{' + (a - b) + '}{2}x^{2}-' + (a * b) + 'x+C',
      trap: 'Multiplying the two antiderivatives together is a classic wrong answer. Expand first, then integrate term by term.',
      solution: [
        Q.step('Expand', '(x+' + a + ')(x-' + b + ')=x^{2}+(' + (a - b) + ')x-' + (a * b),
          'Multiply out before integrating.'),
        Q.step('Integrate each term', '\\int x^{2}dx=\\frac{x^{3}}{3},\\quad \\int ' + (a - b) + 'x\\,dx=\\frac{' + (a - b) + '}{2}x^{2},\\quad \\int-' + (a * b) + 'dx=-' + (a * b) + 'x',
          'Power rule on each piece.'),
        Q.step('Answer', '\\frac{x^{3}}{3}+\\frac{' + (a - b) + '}{2}x^{2}-' + (a * b) + 'x+C', 'Differentiate to confirm you recover the expanded integrand.')
      ]
    };
  }

  function squareBinomial() {
    var a = Rand.int(2, 5);
    var b = Rand.int(1, 6);
    var F = function (x) { return a * a * x * x * x / 3 + a * b * x * x + b * b * x; };
    return {
      prompt: 'Find $\\displaystyle\\int(' + a + 'x+' + b + ')^{2}\\,dx$.',
      hint: 'Expand $(ax+b)^{2}$ with the binomial square, then integrate.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: true },
      answerTex: '\\frac{' + (a * a) + '}{3}x^{3}+' + (a * b) + 'x^{2}+' + (b * b) + 'x+C',
      trap: 'There is no chain-rule shortcut for integrals here: $\\int(ax+b)^{2}dx\\neq\\frac{(ax+b)^{3}}{3a}$ … actually that one *is* correct. But for a product of two different binomials you must expand.',
      solution: [
        Q.step('Expand', '(' + a + 'x+' + b + ')^{2}=' + (a * a) + 'x^{2}+' + (2 * a * b) + 'x+' + (b * b),
          '$(' + a + 'x)^{2}=' + (a * a) + 'x^{2}$, the cross term is $2(' + a + ')(' + b + ')x$, and $' + b + '^{2}=' + (b * b) + '$.'),
        Q.step('Integrate term by term', '\\int ' + (a * a) + 'x^{2}dx=\\frac{' + (a * a) + '}{3}x^{3},\\;\\; \\int ' + (2 * a * b) + 'x\\,dx=' + (a * b) + 'x^{2},\\;\\; \\int ' + (b * b) + 'dx=' + (b * b) + 'x',
          'Power rule on each term.'),
        Q.step('Answer', '\\frac{' + (a * a) + '}{3}x^{3}+' + (a * b) + 'x^{2}+' + (b * b) + 'x+C', 'Check by differentiating.')
      ]
    };
  }

  function ivpTrig() {
    var a = Rand.int(2, 5);
    var b = Rand.int(1, 6);
    var y0 = Rand.int(2, 10);
    var F = function (x) { return a * Math.sin(x) + b * x + y0; };
    return {
      prompt: 'Given $f\'(x)=' + a + '\\cos x+' + b + '$ and $f(0)=' + y0 + '$, find $f(x)$.',
      hint: 'Integrate, then use $f(0)=' + y0 + '$. Note $\\sin 0=0$ and $\\cos 0=1$.',
      answer: { kind: 'expr', variable: 'x', f: F, constantTol: false },
      answerTex: 'f(x)=' + a + '\\sin x+' + b + 'x+' + y0,
      solution: [
        Q.step('Integrate', 'f(x)=' + a + '\\sin x+' + b + 'x+C', 'Antiderivative of $\\cos$ is $\\sin$; of a constant is that constant times $x$.'),
        Q.step('Use the initial condition', 'f(0)=' + a + '\\sin 0+0+C=C=' + y0, '$\\sin 0=0$, so $C$ is just the given value.'),
        Q.step('Answer', 'f(x)=' + a + '\\sin x+' + b + 'x+' + y0, 'No "$+C$" left — it has been determined.')
      ]
    };
  }

  /* ---------------- register ---------------- */

  TB.register({
    id: 'antiderivatives',
    title: 'Antiderivatives',
    hook: 'Undo the derivative: raise the power, divide, and never forget + C.',
    lesson: [
      {
        h: 'The idea',
        p: [
          'An antiderivative of $f$ is a function $F$ with $F\'=f$. Every function has infinitely many: they all differ by a constant, ' +
          'because a constant differentiates away. That is why indefinite integrals end in $+C$.'
        ],
        tex: '\\int f(x)\\,dx=F(x)+C\\quad\\Longleftrightarrow\\quad F\'(x)=f(x)'
      },
      {
        h: 'The power rule, backwards',
        p: [
          'Raise the exponent by one and divide by the new exponent — that undoes the "multiply by the exponent, drop it by one" of differentiation.'
        ],
        tex: '\\int x^{n}dx=\\frac{x^{n+1}}{n+1}+C\\quad(n\\neq -1),\\qquad \\int\\frac{1}{x}dx=\\ln|x|+C'
      },
      {
        h: 'The ones worth memorizing',
        list: [
          '$\\int \\sin x\\,dx=-\\cos x+C$ and $\\int \\cos x\\,dx=\\sin x+C$ — note the minus sign on sine.',
          '$\\int e^{x}dx=e^{x}+C$.',
          '$\\int \\sec^{2}x\\,dx=\\tan x+C$.',
          '$\\int k\\,dx=kx+C$ for a constant $k$.',
          '$\\int \\frac{1}{x}dx=\\ln|x|+C$ — the absolute value matters.'
        ]
      },
      {
        h: 'Rewrite before you integrate',
        p: [
          'Most exam integrals look harder than they are. Turn roots and fractions into powers first: $\\sqrt{x}=x^{1/2}$, $\\frac{1}{x^{3}}=x^{-3}$, ' +
          '$\\frac{x+1}{x}=1+\\frac{1}{x}$, and expand products like $(x+2)(x-3)$ before touching the integral sign.'
        ]
      },
      {
        h: 'Initial value problems',
        p: [
          'When you are given $f\'(x)$ and one point $f(x_0)=y_0$, integrate to get the family, then plug the point in to determine $C$. ' +
          'The final answer has a specific number there, not "$+C$".'
        ]
      }
    ],
    shortcuts: {
      cues: [
        'A plain polynomial → raise each power by one and divide. That is the whole method.',
        'A fraction with $x$ in the denominator → rewrite as a negative power, unless the power is exactly $-1$.',
        '$\\frac{1}{x}$ (or $\\frac{k}{x}$) → $k\\ln|x|$. This is the only exception to the power rule.',
        'A product of polynomials → expand first. There is no product rule for integrals.',
        'A perfect square like $(3x+1)^{2}$ → either expand, or use the reverse chain rule: $\\frac{(3x+1)^{3}}{9}$.',
        'Given $f\'$ and a point → integrate then substitute. $C=f(x_0)-F(x_0)$.',
        'Roots → fractional powers. $\\sqrt{x}=x^{1/2}$, so $\\int\\sqrt{x}\\,dx=\\frac{2}{3}x^{3/2}+C$.'
      ],
      traps: [
        'Forgetting $+C$. Easiest point on the exam to keep, easiest to lose.',
        'Trying the power rule on $x^{-1}$ and writing $\\frac{x^{0}}{0}$. That is division by zero — use $\\ln|x|$ instead.',
        'Sign errors on sine and cosine: the antiderivative of $\\sin$ has a minus sign.',
        'Writing $+C$ on an initial-value-problem answer where $C$ has already been determined.',
        'Integrating a product by multiplying the two antiderivatives. Expand or use a substitution-style reverse chain rule instead.',
        'Dividing by the *original* exponent instead of the new one. It is always the new exponent.'
      ],
      memory: [
        '"**Up one, divide by the new one**" — the whole power rule in five words.',
        '"**Plus C**" — say it out loud before you box the answer.',
        'Antiderivative of $\\sin$ is $-\\cos$: both start with a "s" sound like a minus. Derivatives of sine and cosine cycle; antiderivatives run the cycle backwards.'
      ]
    },
    examples: [
      {
        title: 'A mixed antiderivative, term by term',
        prompt: 'Find $\\displaystyle\\int\\left(6x^{2}-\\frac{4}{x}+5\\sqrt{x}\\right)dx$.',
        steps: [
          Q.step('Rewrite everything as a power', '\\int\\left(6x^{2}-4x^{-1}+5x^{1/2}\\right)dx',
            'This one move turns a scary expression into the standard form.'),
          Q.step('First term', '\\int 6x^{2}dx=6\\cdot\\frac{x^{3}}{3}=2x^{3}',
            'Raise the exponent to 3, divide by 3, then multiply by the 6.'),
          Q.step('Second term — the special case', '\\int -4x^{-1}dx=-4\\ln|x|',
            'Exponent $-1$: the power rule would divide by zero, so this is the logarithm term.'),
          Q.step('Third term', '\\int 5x^{1/2}dx=5\\cdot\\frac{x^{3/2}}{3/2}=\\frac{10}{3}x^{3/2}',
            'Dividing by $\\frac{3}{2}$ is multiplying by $\\frac{2}{3}$.'),
          Q.step('Assemble with the constant', '2x^{3}-4\\ln|x|+\\frac{10}{3}x^{3/2}+C',
            'Each term was integrated separately; one $+C$ covers the whole family.'),
          Q.step('Check by differentiating', '\\frac{d}{dx}\\left(2x^{3}-4\\ln|x|+\\frac{10}{3}x^{3/2}\\right)=6x^{2}-\\frac{4}{x}+5\\sqrt{x}\\;\\checkmark',
            'If you can differentiate back to the integrand, the answer is certainly right.')
        ]
      }
    ],
    exam: [
      'A handful of quick integrals (2–4 points each) plus one initial-value problem is the usual pattern.',
      'Show the rewrite step. It is worth partial credit and it keeps your work checkable.',
      'Every indefinite integral needs $+C$; the initial-value answer needs a determined constant instead.',
      'If you are stuck, differentiate your candidate. That check costs 15 seconds and catches most sign errors.'
    ],
    generators: {
      easy: [powerPlusConst, linearIntegral, reciprocalSquare, trigBasic],
      medium: [mixedPolynomial, negativePowers, secTanIntegral, expMix],
      hard: [ivpQuadratic, expandProduct, squareBinomial, ivpTrig]
    }
  });
})();
