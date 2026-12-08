/* Topic 6 — L'Hôpital's Rule */
(function () {
  'use strict';

  /* ---------------- easy ---------------- */

  function diffSquares() {
    var a = Rand.int(1, 6);
    var value = 2 * a;
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to ' + a + '}\\frac{x^{2}-' + (a * a) + '}{x-' + a + '}$.',
      hint: 'Plug in first: you should get $\\frac{0}{0}$.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to ' + a + '}\\frac{2x}{1}=' + value,
      solution: [
        Q.step('Check the form', '\\frac{' + (a * a) + '-' + (a * a) + '}{' + a + '-' + a + '}=\\frac{0}{0}',
          'Only an indeterminate form allows L’Hôpital. Always plug in first.'),
        Q.step('Differentiate top and bottom separately', '\\frac{\\frac{d}{dx}(x^{2}-' + (a * a) + ')}{\\frac{d}{dx}(x-' + a + ')}=\\frac{2x}{1}',
          'Not the quotient rule — derivative of the top over derivative of the bottom.'),
        Q.step('Substitute', '\\frac{2(' + a + ')}{1}=' + value, 'Now the limit is a plain substitution.'),
        Q.step('Optional check by factoring', '\\frac{(x-' + a + ')(x+' + a + ')}{x-' + a + '}=x+' + a + '\\to ' + value,
          'Factoring gives the same answer — a good way to verify.')
      ]
    };
  }

  function diffCubes() {
    var a = Rand.int(1, 4);
    var value = 3 * a * a;
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to ' + a + '}\\frac{x^{3}-' + (a * a * a) + '}{x-' + a + '}$.',
      hint: '0/0 form. Differentiate top and bottom.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to ' + a + '}\\frac{3x^{2}}{1}=' + value,
      solution: [
        Q.step('Check the form', '\\frac{' + (a * a * a) + '-' + (a * a * a) + '}{0}=\\frac{0}{0}', 'Indeterminate, so L’Hôpital applies.'),
        Q.step('Apply L’Hôpital once', '\\frac{3x^{2}}{1}', 'Differentiate the top and the bottom separately.'),
        Q.step('Substitute', '3(' + a + ')^{2}=' + value, 'One application was enough.')
      ]
    };
  }

  function factorLinear() {
    var r = Rand.int(-3, 3);
    var s = r + Rand.nz(2, 5);
    var b = -(r + s);
    var c = r * s;
    var value = r - s;
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to ' + r + '}\\frac{x^{2}' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + 'x' + (c >= 0 ? '+' + c : '-' + Math.abs(c)) + '}{x' + (r >= 0 ? '-' + r : '+' + (-r)) + '}$.',
      hint: 'The denominator vanishes at $x=' + r + '$, and so does the numerator.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to ' + r + '}\\frac{2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + '}{1}=' + value,
      solution: [
        Q.step('Check the form', '\\frac{0}{0}', 'Substituting $x=' + r + '$ gives zero over zero.'),
        Q.step('Differentiate top and bottom', '\\frac{2x' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + '}{1}', 'Separate derivatives.'),
        Q.step('Substitute', '2(' + r + ')' + (b >= 0 ? '+' + b : '-' + Math.abs(b)) + '=' + value, 'The limit is the value of the new ratio.'),
        Q.step('Why it makes sense', '\\frac{(x-' + r + ')(x-' + s + ')}{x-' + r + '}=x-' + s + '\\to ' + value,
          'The shared factor is the reason the original fraction was $0/0$.')
      ]
    };
  }

  function linearOverX() {
    var k = Rand.nz(-6, 6);
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{x^{2}' + (k >= 0 ? '+' + k + 'x' : '-' + Math.abs(k) + 'x') + '}{x}$.',
      hint: '$\\frac{0}{0}$ at $x=0$.',
      answer: { kind: 'number', value: k },
      answerTex: '\\lim_{x\\to 0}\\frac{2x' + (k >= 0 ? '+' + k : '-' + Math.abs(k)) + '}{1}=' + k,
      solution: [
        Q.step('Check the form', '\\frac{0}{0}', 'Both numerator and denominator vanish.'),
        Q.step('L’Hôpital once', '\\frac{2x' + (k >= 0 ? '+' + k : '-' + Math.abs(k)) + '}{1}', 'Derivative of the top over derivative of the bottom.'),
        Q.step('Substitute $x=0$', k, 'The answer is just the constant term.')
      ]
    };
  }

  /* ---------------- medium ---------------- */

  function sinOverX() {
    var k = Rand.int(2, 9);
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{\\sin(' + k + 'x)}{x}$.',
      hint: '0/0. Chain rule on the top: the derivative of $\\sin(' + k + 'x)$ is $' + k + '\\cos(' + k + 'x)$.',
      answer: { kind: 'number', value: k },
      answerTex: '\\lim_{x\\to 0}\\frac{' + k + '\\cos(' + k + 'x)}{1}=' + k,
      trap: 'Do not forget the chain-rule factor $' + k + '$. Writing $\\cos(' + k + 'x)$ alone gives 1 and loses the point.',
      solution: [
        Q.step('Check the form', '\\frac{\\sin 0}{0}=\\frac{0}{0}', 'Indeterminate.'),
        Q.step('Differentiate top and bottom', '\\frac{' + k + '\\cos(' + k + 'x)}{1}', 'Chain rule on the inside function $' + k + 'x$.'),
        Q.step('Substitute', k + '\\cos 0=' + k, '$\\cos 0=1$.'),
        Q.step('Pattern to remember', '\\lim_{x\\to 0}\\frac{\\sin(kx)}{x}=k', 'Worth memorizing — this exact limit shows up constantly.')
      ]
    };
  }

  function expMinusOne() {
    var k = Rand.int(2, 9);
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{e^{' + k + 'x}-1}{x}$.',
      hint: '$\\frac{d}{dx}e^{' + k + 'x}=' + k + 'e^{' + k + 'x}$.',
      answer: { kind: 'number', value: k },
      answerTex: '\\lim_{x\\to 0}\\frac{' + k + 'e^{' + k + 'x}}{1}=' + k,
      solution: [
        Q.step('Check the form', '\\frac{e^{0}-1}{0}=\\frac{0}{0}', 'Indeterminate.'),
        Q.step('L’Hôpital', '\\frac{' + k + 'e^{' + k + 'x}}{1}', 'Derivative of the top is $' + k + 'e^{' + k + 'x}$; the bottom is 1.'),
        Q.step('Substitute', k + 'e^{0}=' + k, '$e^{0}=1$.'),
        Q.step('Pattern', '\\lim_{x\\to 0}\\frac{e^{kx}-1}{x}=k', 'The same shape as $\\frac{\\sin(kx)}{x}\\to k$.')
      ]
    };
  }

  function oneMinusCos() {
    var k = Rand.int(1, 4);
    var value = 1 / (2 * k);
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos x}{' + (k === 1 ? '' : k) + 'x^{2}}$.',
      hint: 'It is still $0/0$ after one application — apply L’Hôpital twice.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to 0}\\frac{\\cos x}{' + (2 * k) + '}=' + Fmt.tex(value),
      trap: 'You must check the form again after each application. Stopping at $\\frac{\\sin x}{2x}$ leaves you with $\\frac{0}{0}$ and no answer.',
      solution: [
        Q.step('Check the form', '\\frac{1-1}{0}=\\frac{0}{0}', 'Indeterminate.'),
        Q.step('L’Hôpital once', '\\frac{\\sin x}{' + (2 * k) + 'x}', 'Derivative of $1-\\cos x$ is $\\sin x$; derivative of $' + (k === 1 ? '' : k) + 'x^{2}$ is $' + (2 * k) + 'x$.'),
        Q.step('Still $0/0$? Check', '\\frac{\\sin 0}{0}=\\frac{0}{0}', 'Yes — so apply it again.'),
        Q.step('L’Hôpital twice', '\\frac{\\cos x}{' + (2 * k) + '}', 'Derivative of $\\sin x$ is $\\cos x$.'),
        Q.step('Substitute', '\\frac{1}{' + (2 * k) + '}=' + Fmt.tex(value), 'A finite answer at last.')
      ]
    };
  }

  function lnOnePlus() {
    var k = Rand.int(2, 9);
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{\\ln(1+' + k + 'x)}{x}$.',
      hint: '$\\frac{d}{dx}\\ln(1+' + k + 'x)=\\frac{' + k + '}{1+' + k + 'x}$.',
      answer: { kind: 'number', value: k },
      answerTex: '\\lim_{x\\to 0}\\frac{' + k + '}{1+' + k + 'x}=' + k,
      solution: [
        Q.step('Check the form', '\\frac{\\ln 1}{0}=\\frac{0}{0}', 'Indeterminate.'),
        Q.step('L’Hôpital', '\\frac{\\frac{' + k + '}{1+' + k + 'x}}{1}', 'Chain rule on the log.'),
        Q.step('Substitute', '\\frac{' + k + '}{1+0}=' + k, 'The limit is ' + k + '.'),
        Q.step('Pattern', '\\lim_{x\\to 0}\\frac{\\ln(1+kx)}{x}=k', 'Same family as the previous two.')
      ]
    };
  }

  function sqrtMinusOne() {
    var k = Rand.pick([2, 4, 6, 8]);
    var value = k / 2;
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{\\sqrt{1+' + k + 'x}-1}{x}$.',
      hint: 'The derivative of $\\sqrt{1+' + k + 'x}$ is $\\frac{' + k + '}{2\\sqrt{1+' + k + 'x}}$.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to 0}\\frac{' + k + '}{2\\sqrt{1+' + k + 'x}}=' + Fmt.tex(value),
      solution: [
        Q.step('Check the form', '\\frac{1-1}{0}=\\frac{0}{0}', 'Indeterminate.'),
        Q.step('L’Hôpital', '\\frac{\\frac{' + k + '}{2\\sqrt{1+' + k + 'x}}}{1}', 'Chain rule on the square root.'),
        Q.step('Substitute $x=0$', '\\frac{' + k + '}{2\\sqrt{1}}=' + Fmt.tex(value), 'The answer is $\\frac{' + k + '}{2}$.'),
        Q.step('Alternative', '\\text{multiply by the conjugate }\\frac{\\sqrt{1+' + k + 'x}+1}{\\sqrt{1+' + k + 'x}+1}',
          'Both routes give $' + Fmt.tex(value) + '$.')
      ]
    };
  }

  /* ---------------- hard ---------------- */

  function expDominates() {
    var n = Rand.int(2, 5);
    var poly = n === 2 ? 'x^{2}' : 'x^{' + n + '}';
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\frac{' + poly + '}{e^{x}}$.',
      hint: 'Apply L’Hôpital until the numerator becomes a constant.',
      answer: { kind: 'number', value: 0 },
      answerTex: '\\lim_{x\\to\\infty}\\frac{' + poly + '}{e^{x}}=0',
      trap: 'The form is $\\frac{\\infty}{\\infty}$, which is allowed. Do not try to "plug in infinity" term by term.',
      solution: [
        Q.step('Check the form', '\\frac{\\infty}{\\infty}', 'Allowed indeterminate form for L’Hôpital.'),
        Q.step('Apply it ' + n + ' times', '\\frac{' + n + '!}{e^{x}}\\ \\text{ after } ' + n + '\\text{ applications}',
          'Each application drops the power of $x$ by one while $e^{x}$ stays $e^{x}$.'),
        Q.step('Evaluate', '\\frac{\\text{constant}}{\\infty}=0', 'An exponential eventually crushes any polynomial.'),
        Q.step('Growth order', '\\ln x\\ll x^{n}\\ll e^{x}', 'Useful to quote: exponentials beat powers beat logs.')
      ]
    };
  }

  function lnOverPower() {
    var p = Rand.int(1, 3);
    var pow = p === 1 ? 'x' : 'x^{' + p + '}';
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\frac{\\ln x}{' + pow + '}$.',
      answer: { kind: 'number', value: 0 },
      answerTex: '\\lim_{x\\to\\infty}\\frac{\\ln x}{' + pow + '}=0',
      solution: [
        Q.step('Check the form', '\\frac{\\infty}{\\infty}', 'Allowed.'),
        Q.step('L’Hôpital', '\\frac{\\frac{1}{x}}{' + (p === 1 ? '1' : p + 'x^{' + (p - 1) + '}') + '}',
          'Derivative of $\\ln x$ is $\\frac{1}{x}$; derivative of $x^{' + (p === 1 ? '1' : p) + '}$ is $' + (p === 1 ? '1' : p + 'x^{' + (p - 1) + '}') + '$.'),
        Q.step('Simplify', '\\frac{1}{' + p + 'x^{' + p + '}}\\to 0', 'The denominator still blows up, so the fraction goes to 0.'),
        Q.step('Remember', '\\text{logs lose to every positive power}', 'Even $\\frac{\\ln x}{x^{0.001}}\\to 0$.')
      ]
    };
  }

  function xLnX() {
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0^{+}} x\\ln x$.',
      hint: 'This is $0\\cdot(-\\infty)$ — rewrite it as a fraction before applying L’Hôpital.',
      answer: { kind: 'number', value: 0 },
      answerTex: '\\lim_{x\\to 0^{+}}\\frac{\\ln x}{1/x}=\\lim_{x\\to 0^{+}}(-x)=0',
      trap: '$0\\cdot\\infty$ is **not** a form L’Hôpital can take directly. Rewrite as $\\frac{\\ln x}{1/x}$ first.',
      solution: [
        Q.step('Identify the form', '0\\cdot(-\\infty)', 'Indeterminate, but not yet a fraction.'),
        Q.step('Rewrite as a quotient', 'x\\ln x=\\frac{\\ln x}{1/x}', 'Putting $\\ln x$ on top and $x$ in the denominator creates $\\frac{-\\infty}{\\infty}$.'),
        Q.step('Check the form', '\\frac{-\\infty}{\\infty}', 'Now L’Hôpital is legal.'),
        Q.step('Apply it', '\\frac{1/x}{-1/x^{2}}=-x', 'Simplify by multiplying by $x^{2}$.'),
        Q.step('Evaluate', '\\lim_{x\\to 0^{+}}(-x)=0', 'The limit is 0 — the log grows slowly enough to be beaten by $x$.')
      ]
    };
  }

  function tanMinusX() {
    var value = 1 / 3;
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{\\tan x-x}{x^{3}}$.',
      hint: 'You will need L’Hôpital three times. Keep checking the form each time.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to 0}\\frac{\\tan x-x}{x^{3}}=\\frac{1}{3}',
      solution: [
        Q.step('Check the form', '\\frac{0-0}{0}=\\frac{0}{0}', 'Allowed.'),
        Q.step('First application', '\\frac{\\sec^{2}x-1}{3x^{2}}', 'Derivative of $\\tan x$ is $\\sec^{2}x$.'),
        Q.step('Still $0/0$? Yes', '\\frac{1-1}{0}', 'Apply again.'),
        Q.step('Second application', '\\frac{2\\sec^{2}x\\tan x}{6x}', 'Derivative of $\\sec^{2}x$ is $2\\sec^{2}x\\tan x$.'),
        Q.step('Third application', '\\frac{2\\sec^{4}x+4\\sec^{2}x\\tan^{2}x}{6}', 'Still $0/0$ before this step, so apply once more.'),
        Q.step('Evaluate at $0$', '\\frac{2+0}{6}=\\frac{1}{3}', '$\\sec 0=1$, $\\tan 0=0$.')
      ]
    };
  }

  function sqrtDiff() {
    var k = Rand.pick([2, 4, 6, 8]);
    var value = k / 2;
    return {
      prompt: 'Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\left(\\sqrt{x^{2}+' + k + 'x}-x\\right)$.',
      hint: 'This is $\\infty-\\infty$: multiply by the conjugate to turn it into a fraction.',
      answer: { kind: 'number', value: value },
      answerTex: '\\lim_{x\\to\\infty}\\frac{' + k + 'x}{\\sqrt{x^{2}+' + k + 'x}+x}=' + Fmt.tex(value),
      trap: 'You cannot apply L’Hôpital to $\\infty-\\infty$ directly. The conjugate turns it into $\\frac{\\infty}{\\infty}$, which is allowed.',
      solution: [
        Q.step('Identify the form', '\\infty-\\infty', 'Indeterminate, but not a fraction.'),
        Q.step('Multiply by the conjugate', '\\frac{\\left(\\sqrt{x^{2}+' + k + 'x}-x\\right)\\left(\\sqrt{x^{2}+' + k + 'x}+x\\right)}{\\sqrt{x^{2}+' + k + 'x}+x}',
          'This uses $(a-b)(a+b)=a^{2}-b^{2}$ to remove the square root.'),
        Q.step('Simplify the numerator', '\\frac{' + k + 'x}{\\sqrt{x^{2}+' + k + 'x}+x}', 'The $x^{2}$ terms cancel.'),
        Q.step('Divide top and bottom by $x$', '\\frac{' + k + '}{\\sqrt{1+\\frac{' + k + '}{x}}+1}', 'Each term is now a constant or something going to 0.'),
        Q.step('Evaluate', '\\frac{' + k + '}{1+1}=' + Fmt.tex(value), 'The limit is ' + Fmt.tex(value) + '.')
      ]
    };
  }

  /* ---------------- register ---------------- */

  TB.register({
    id: 'lhopital',
    title: "L'Hôpital's Rule",
    hook: "Indeterminate limits, killed by differentiating top and bottom — separately.",
    lesson: [
      {
        h: 'The rule',
        p: [
          'If a limit gives $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, you may replace the fraction by the fraction of the derivatives. ' +
          'This is **not** the quotient rule: differentiate the top alone and the bottom alone.'
        ],
        tex: '\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)},\\qquad \\text{when the form is }\\frac{0}{0}\\ \\text{or}\\ \\frac{\\infty}{\\infty}'
      },
      {
        h: 'When to use it',
        list: [
          'Substituting gives $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$.',
          'You can differentiate both pieces easily.',
          'After one application the limit is still indeterminate — then repeat. Stop as soon as substituting works.'
        ]
      },
      {
        h: 'The other indeterminate forms need a rewrite first',
        list: [
          '$0\\cdot\\infty$: put one factor in the denominator, e.g. $x\\ln x=\\frac{\\ln x}{1/x}$.',
          '$\\infty-\\infty$: common denominator, or multiply by the conjugate.',
          '$1^{\\infty}$, $0^{0}$, $\\infty^{0}$: take $\\ln$ of the expression, find that limit, then exponentiate.'
        ]
      },
      {
        h: 'When you may NOT use it',
        p: [
          'If substitution gives a finite number, that is the answer — no derivatives needed. If it gives $\\frac{1}{0}$, the limit is ' +
          '$+\\infty$, $-\\infty$, or does not exist, depending on the sides. Applying L’Hôpital there produces a wrong answer.'
        ]
      }
    ],
    shortcuts: {
      cues: [
        'Always plug in first. Three seconds of substitution saves a page of derivatives.',
        '$\\frac{\\sin(kx)}{x}\\to k$ and $\\frac{e^{kx}-1}{x}\\to k$ as $x\\to 0$ — memorize both.',
        '$\\frac{1-\\cos x}{x^{2}}\\to\\frac{1}{2}$. With $kx^{2}$ in the denominator the limit is $\\frac{1}{2k}$.',
        '$\\frac{\\ln(1+kx)}{x}\\to k$.',
        '$\\frac{\\sqrt{1+kx}-1}{x}\\to\\frac{k}{2}$ — the conjugate gives the same answer.',
        'Polynomial over polynomial at $\\infty$: compare leading terms. Do not waste time on L’Hôpital.',
        'Anything with $e^{x}$ on the bottom at $\\infty$ → 0. Anything with $\\ln x$ on top over a power → 0.',
        '$0\\cdot\\infty$ or $\\infty-\\infty$ → rewrite as a single fraction, then L’Hôpital.'
      ],
      traps: [
        'Using the quotient rule. L’Hôpital differentiates the top and the bottom separately.',
        'Applying it to a form that is not indeterminate, e.g. $\\frac{x+1}{x}$ at $x\\to 0$ is $\\frac{1}{0}$ (blows up), but L’Hôpital would wrongly give 1.',
        'Stopping one step early while the form is still $\\frac{0}{0}$.',
        'Forgetting the chain-rule factor: $\\frac{d}{dx}\\sin(kx)=k\\cos(kx)$, and dropping the $k$ changes the answer.',
        'Sign slips on $\\frac{d}{dx}\\cos x=-\\sin x$ and $\\frac{d}{dx}(1-\\cos x)=\\sin x$.',
        'Treating $0\\cdot\\infty$ as zero. It is indeterminate — rewrite it.'
      ],
      memory: [
        '**"0/0 or ∞/∞ only. Top over bottom. Check again. Simplify."**',
        'L’Hôpital is a *hospital*: only for the two sick forms. A healthy limit does not go to the hospital.',
        'Growth ladder: $\\ln x \\ll x^{p} \\ll e^{x}$ — logs lose, exponentials win.'
      ]
    },
    examples: [
      {
        title: 'A limit that needs two applications',
        prompt: 'Evaluate $\\displaystyle\\lim_{x\\to 0}\\frac{1-\\cos x}{x^{2}}$.',
        steps: [
          Q.step('Substitute first', '\\frac{1-\\cos 0}{0^{2}}=\\frac{0}{0}',
            'Never differentiate before confirming the form. This one is indeterminate, so the rule is allowed.'),
          Q.step('Differentiate top and bottom separately', '\\frac{\\sin x}{2x}',
            'Derivative of $1-\\cos x$ is $\\sin x$; derivative of $x^{2}$ is $2x$. No quotient rule.'),
          Q.step('Check the form again', '\\frac{\\sin 0}{0}=\\frac{0}{0}',
            'Still indeterminate — the rule applies a second time.'),
          Q.step('Apply it again', '\\frac{\\cos x}{2}',
            'Derivative of $\\sin x$ is $\\cos x$; derivative of $2x$ is 2.'),
          Q.step('Substitute', '\\frac{\\cos 0}{2}=\\frac{1}{2}',
            'Finite value, so stop. The limit is $\\frac{1}{2}$.'),
          Q.step('Sanity check with the pattern', '\\frac{1-\\cos x}{x^{2}}\\to\\frac{1}{2}',
            'This is one of the standard limits — recognizing it turns a 4-step problem into a 1-step one.')
        ]
      }
    ],
    exam: [
      'Several small limit questions plus one harder indeterminate form. They are fast points if the forms are recognized.',
      'Write "form: $\\frac{0}{0}$" before applying the rule — many graders require the check to be shown.',
      'If you apply L’Hôpital twice, say so each time. An unsimplified final expression can lose the last point.',
      'For $0\\cdot\\infty$ or $\\infty-\\infty$, show the rewrite. That is usually the point being tested.'
    ],
    generators: {
      easy: [diffSquares, diffCubes, factorLinear, linearOverX],
      medium: [sinOverX, expMinusOne, oneMinusCos, lnOnePlus, sqrtMinusOne],
      hard: [expDominates, lnOverPower, xLnX, tanMinusX, sqrtDiff]
    }
  });
})();
