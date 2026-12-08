/* Topic 4 — Optimization */
(function () {
  'use strict';

  /* ---------------- easy ---------------- */

  function maxProduct() {
    var S = 2 * Rand.int(4, 20);
    var value = S * S / 4;
    var half = S / 2;
    return {
      prompt: 'Two positive numbers have sum $' + S + '$. What is the largest possible value of their **product**?',
      hint: 'Write one number as $' + S + '-x$ and maximize $P=x(' + S + '-x)$.',
      answer: { kind: 'number', value: value },
      answerTex: 'P_{\\max}=' + value + '\\ \\text{(at }x=' + half + ',\\ y=' + half + ')',
      trap: 'The maximum product is ' + value + ', not ' + half + '. ' + half + ' is the *number*; the product is what was asked for.',
      solution: [
        Q.step('Name the variables', 'x+y=' + S + '\\;\\Rightarrow\\;y=' + S + '-x', 'The constraint lets you eliminate one variable.'),
        Q.step('Write the objective', 'P=x(' + S + '-x)=' + S + 'x-x^{2}', 'This is what you want to maximize — now it has one variable.'),
        Q.step('Differentiate and solve', 'P\'=' + S + '-2x=0\\;\\Rightarrow\\;x=' + half, 'Set the derivative to zero.'),
        Q.step('Confirm a maximum', 'P\'\'=-2<0', 'Concave down everywhere, so the critical point is the maximum.'),
        Q.step('Answer the actual question', 'P=' + half + '\\cdot' + half + '=' + value, 'Both numbers equal ' + half + '; the largest product is ' + value + '.')
      ]
    };
  }

  function maxRectArea() {
    var P = 2 * Rand.int(6, 30);
    var side = P / 4;
    var value = side * side;
    return {
      prompt: 'A rectangle has perimeter $' + P + '$ m. What is the largest possible **area**, in m²?',
      answer: { kind: 'number', value: value },
      answerTex: 'A_{\\max}=' + Fmt.tex(value) + '\\ \\text{(a square of side }' + Fmt.tex(side) + ')',
      solution: [
        Q.step('Constraint', '2x+2y=' + P + '\\;\\Rightarrow\\;y=' + Fmt.tex(P / 2) + '-x', 'Perimeter fixes one side in terms of the other.'),
        Q.step('Objective', 'A=xy=x\\left(' + Fmt.tex(P / 2) + '-x\\right)', 'Area in one variable.'),
        Q.step('Differentiate', 'A\'=' + Fmt.tex(P / 2) + '-2x=0\\;\\Rightarrow\\;x=' + Fmt.tex(side), 'Set to zero and solve.'),
        Q.step('Second derivative test', 'A\'\'=-2<0\\;\\Rightarrow\\;\\text{maximum}', 'Concave down, so this is the biggest area.'),
        Q.step('Evaluate', 'A=' + Fmt.tex(side) + '^{2}=' + Fmt.tex(value), 'The best rectangle is always a square; area ' + Fmt.tex(value) + ' m².')
      ]
    };
  }

  function minSumSquares() {
    var S = 2 * Rand.int(3, 15);
    var half = S / 2;
    var value = 2 * half * half;
    return {
      prompt: 'Two numbers have sum $' + S + '$. What is the **smallest** possible value of the sum of their squares?',
      hint: 'Minimize $x^{2}+(' + S + '-x)^{2}$.',
      answer: { kind: 'number', value: value },
      answerTex: 'x^{2}+y^{2}=' + value + '\\ \\text{when }x=y=' + half,
      solution: [
        Q.step('Eliminate a variable', 'y=' + S + '-x\\;\\Rightarrow\\;S=x^{2}+(' + S + '-x)^{2}', 'One constraint, one objective.'),
        Q.step('Differentiate', 'S\'=2x-2(' + S + '-x)=4x-' + (2 * S), 'Product/chain rule on the squared binomial.'),
        Q.step('Solve', '4x=' + (2 * S) + '\\;\\Rightarrow\\;x=' + half, 'The two numbers should be equal.'),
        Q.step('Confirm and evaluate', 'S\'\'=4>0,\\quad S=' + half + '^{2}+' + half + '^{2}=' + value, 'Concave up → minimum. Smallest sum of squares is ' + value + '.')
      ]
    };
  }

  function maxProductWithTwice() {
    var t = Rand.int(3, 12);
    var S = 4 * t;
    var value = S * S / 8;
    return {
      prompt: 'A number plus twice another number equals $' + S + '$. What is the largest possible **product** of the two numbers?',
      hint: 'Constraint $x+2y=' + S + '$, objective $P=xy$.',
      answer: { kind: 'number', value: value },
      answerTex: 'P_{\\max}=\\frac{' + S + '^{2}}{8}=' + value,
      solution: [
        Q.step('Constraint', 'x+2y=' + S + '\\;\\Rightarrow\\;x=' + S + '-2y', 'Solve for the variable without the coefficient — cleaner algebra.'),
        Q.step('Objective', 'P=(' + S + '-2y)y=' + S + 'y-2y^{2}', 'Product in one variable.'),
        Q.step('Differentiate', 'P\'=' + S + '-4y=0\\;\\Rightarrow\\;y=' + (S / 4), 'Set to zero.'),
        Q.step('Then $x$ and $P$', 'x=' + S + '-2\\left(' + (S / 4) + '\\right)=' + (S / 2) + ',\\quad P=' + (S / 2) + '\\cdot' + (S / 4) + '=' + value,
          'Careful: the two numbers are not equal here because the constraint is not symmetric.')
      ]
    };
  }

  /* ---------------- medium ---------------- */

  function fenceThreeSides() {
    var L = 4 * Rand.int(6, 18);
    var value = L * L / 8;
    return {
      prompt: 'A rectangular pen is built against a barn, so only three sides need fence. If $' + L +
        '$ m of fence is available, what is the largest possible **area**, in m²?',
      hint: 'The barn side needs no fence: $x+2y=' + L + '$.',
      answer: { kind: 'number', value: value },
      answerTex: 'A_{\\max}=\\frac{' + L + '^{2}}{8}=' + Fmt.tex(value) + '\\ \\text{m}^{2}',
      trap: 'The most common error is using $2x+2y=' + L + '$. Only three sides are fenced — check which side is free.',
      solution: [
        Q.step('Constraint', 'x+2y=' + L + '\\;\\Rightarrow\\;x=' + L + '-2y',
          '$x$ is the side parallel to the barn (one run of fence), and there are two ends of length $y$.'),
        Q.step('Objective', 'A=xy=(' + L + '-2y)y=' + L + 'y-2y^{2}', 'Area in one variable.'),
        Q.step('Differentiate and solve', 'A\'=' + L + '-4y=0\\;\\Rightarrow\\;y=' + Fmt.tex(L / 4) + ',\\; x=' + Fmt.tex(L / 2), 'Then substitute back for the other side.'),
        Q.step('Confirm', 'A\'\'=-4<0\\;\\Rightarrow\\;\\text{maximum}', 'Concave down.'),
        Q.step('Evaluate', 'A=' + Fmt.tex(L / 2) + '\\cdot' + Fmt.tex(L / 4) + '=' + Fmt.tex(value) + '\\ \\text{m}^{2}',
          'The pen is twice as wide as it is deep, and the free side is the long one.')
      ]
    };
  }

  function boxFromSheet() {
    var s = Rand.pick([6, 12, 18, 24]);
    var x = s / 6;
    var value = 2 * s * s * s / 27;
    return {
      prompt: 'An open-top box is made from a square sheet of side $' + s +
        '$ cm by cutting a square of side $x$ from each corner and folding up the sides. What is the largest possible **volume**, in cm³?',
      hint: '$V=x(' + s + '-2x)^{2}$ with $0<x<' + (s / 2) + '$.',
      answer: { kind: 'number', value: value },
      answerTex: 'x=' + x + ',\\quad V_{\\max}=' + Fmt.tex(value) + '\\ \\text{cm}^{3}',
      trap: 'The domain matters: $x$ must be less than half the sheet (' + (s / 2) + '), or the box has no bottom.',
      solution: [
        Q.step('Build the volume', 'V=x(' + s + '-2x)^{2}', 'Height $x$, and each base edge loses $2x$.'),
        Q.step('Differentiate with the product rule', "V'(x)=(" + s + '-2x)^{2}-4x(' + s + '-2x)',
          'Product rule, plus the chain rule on the squared factor.'),
        Q.step('Factor and solve', 'V\'=(' + s + '-2x)(' + s + '-6x)=0\\;\\Rightarrow\\;x=' + x + '\\ \\text{or }x=' + (s / 2),
          'Discard $x=' + (s / 2) + '$: it is the endpoint where the volume is 0.'),
        Q.step('Confirm it is a maximum', 'V(0)=0,\quad V\\left(' + (s / 2) + '\\right)=0,\quad V>0\\ \\text{inside}',
          'The volume is 0 at both ends of the domain and positive between them, so the single interior critical point must give the largest volume.'),
        Q.step('Evaluate', 'V=' + x + '(' + (s - 2 * x) + ')^{2}=' + Fmt.tex(value) + '\\ \\text{cm}^{3}', 'Cut ' + x + ' cm squares to maximize the volume.')
      ]
    };
  }

  function rectInSemicircle() {
    var R = Rand.int(2, 6);
    var value = R * R;
    return {
      prompt: 'A rectangle is inscribed in a semicircle of radius $' + R +
        '$ with its base on the diameter. What is the largest possible **area** of the rectangle?',
      hint: 'If the top-right corner is $(x,y)$, then $x^{2}+y^{2}=' + R + '^{2}$, and the area is $2xy$.',
      answer: { kind: 'number', value: value },
      answerTex: 'A_{\\max}=' + Fmt.tex(value),
      trap: 'Do not forget the $2$ in the width: the base runs from $-x$ to $x$.',
      solution: [
        Q.step('Constraint', 'x^{2}+y^{2}=' + R + '^{2}\\;\\Rightarrow\\;y=\\sqrt{' + R + '^{2}-x^{2}}',
          'The corner of the rectangle sits on the circle.'),
        Q.step('Objective', 'A=2xy=2x\\sqrt{' + R + '^{2}-x^{2}}', 'Width $2x$, height $y$.'),
        Q.step('Differentiate', 'A\'=2\\sqrt{' + R + '^{2}-x^{2}}-\\frac{2x^{2}}{\\sqrt{' + R + '^{2}-x^{2}}}=0',
          'Set the numerator to zero after putting both terms over a common denominator.'),
        Q.step('Solve', R + '^{2}-2x^{2}=0\\;\\Rightarrow\\;x=\\frac{' + R + '}{\\sqrt{2}},\\quad y=\\frac{' + R + '}{\\sqrt{2}}',
          'So the rectangle is $' + Fmt.tex(2 * R / Math.SQRT2) + '$ wide and $' + Fmt.tex(R / Math.SQRT2) + '$ tall.'),
        Q.step('Evaluate', 'A=2x y=' + Fmt.tex(value), 'Maximum area ' + Fmt.tex(value) + ' square units.')
      ]
    };
  }

  function minPerimeterFixedArea() {
    var side = Rand.pick([6, 8, 10, 12, 15]);
    var A = side * side;
    var value = 4 * side;
    return {
      prompt: 'A rectangular garden must have area $' + A +
        '$ m². What is the smallest possible **perimeter**, in m?',
      answer: { kind: 'number', value: value },
      answerTex: 'P_{\\min}=' + value + '\\ \\text{m (a square }' + side + '\\times' + side + ')',
      solution: [
        Q.step('Constraint', 'xy=' + A + '\\;\\Rightarrow\\;y=\\frac{' + A + '}{x}', 'Eliminate $y$.'),
        Q.step('Objective', 'P=2x+2y=2x+\\frac{' + (2 * A) + '}{x}', 'Perimeter in one variable.'),
        Q.step('Differentiate', 'P\'=2-\\frac{' + (2 * A) + '}{x^{2}}=0\\;\\Rightarrow\\;x^{2}=' + A + '\\;\\Rightarrow\\;x=' + side, 'Set to zero and solve.'),
        Q.step('Confirm a minimum', 'P\'\'=\\frac{' + (4 * A) + '}{x^{3}}>0\\ \\text{for }x>0', 'Concave up, so this is a minimum.'),
        Q.step('Evaluate', 'P=2(' + side + ')+2(' + side + ')=' + value + '\\ \\text{m}', 'Minimum perimeter when the garden is a square.')
      ]
    };
  }

  /* ---------------- hard ---------------- */

  function openBoxMinSurface() {
    var x = Rand.pick([4, 6, 8, 10]);
    var V = x * x * x / 2;
    var value = 3 * x * x;
    return {
      prompt: 'A box with a **square base and no top** must hold $' + Fmt.tex(V) + '$ cm³. What base side length gives the **smallest surface area**? (cm)',
      hint: 'Surface area $S=x^{2}+4xh$ with $h=\\frac{V}{x^{2}}$, so $S=x^{2}+\\frac{4V}{x}$.',
      answer: { kind: 'number', value: x },
      answerTex: 'x^{3}=2V\\;\\Rightarrow\\;x=\\sqrt[3]{' + Fmt.tex(2 * V) + '}=' + x,
      trap: 'No top means four sides, not five. An extra face changes the answer.',
      solution: [
        Q.step('Write the constraint', 'V=x^{2}h\\;\\Rightarrow\\;h=\\frac{' + Fmt.tex(V) + '}{x^{2}}', 'Volume fixes the height once the base is chosen.'),
        Q.step('Write the objective', 'S=x^{2}+4xh=x^{2}+\\frac{' + Fmt.tex(4 * V) + '}{x}', 'One base + four identical sides.'),
        Q.step('Differentiate', 'S\'=2x-\\frac{' + Fmt.tex(4 * V) + '}{x^{2}}=0\\;\\Rightarrow\\;x^{3}=' + Fmt.tex(2 * V), 'Multiply through by $x^{2}$.'),
        Q.step('Solve', 'x=' + x + '\\ \\text{cm}', 'The cube root of ' + Fmt.tex(2 * V) + '.'),
        Q.step('Confirm', 'S\'\'=2+\\frac{' + Fmt.tex(8 * V) + '}{x^{3}}>0', 'Concave up → a minimum. Minimum surface is ' + Fmt.tex(value) + ' cm².')
      ]
    };
  }

  function canMinRadius() {
    var r = Rand.int(1, 3);
    var Vcoef = 2 * r * r * r;
    return {
      prompt: 'A closed cylindrical can must hold $' + Vcoef + '\\pi$ cm³. What radius minimizes the amount of metal used? (cm)',
      hint: 'Closed can: $S=2\\pi r^{2}+2\\pi rh$ with $h=\\frac{V}{\\pi r^{2}}$.',
      answer: { kind: 'number', value: r },
      answerTex: 'r=\\left(\\frac{V}{2\\pi}\\right)^{1/3}=' + r + '\\ \\text{cm},\\quad h=' + (2 * r) + '\\ \\text{cm}',
      trap: 'Forgetting the two circular ends is the classic slip. Closed = 2 ends + a rectangle side.',
      solution: [
        Q.step('Constraint', 'V=\\pi r^{2}h=' + Vcoef + '\\pi\\;\\Rightarrow\\;h=\\frac{' + Vcoef + '}{r^{2}}', 'Solve the volume for $h$.'),
        Q.step('Objective', 'S=2\\pi r^{2}+2\\pi r h=2\\pi r^{2}+\\frac{' + (2 * Vcoef) + '\\pi}{r}',
          'Two circles plus the side (circumference × height).'),
        Q.step('Differentiate', 'S\'=4\\pi r-\\frac{' + (2 * Vcoef) + '\\pi}{r^{2}}=0\\;\\Rightarrow\\;r^{3}=' + (Vcoef / 2), 'Divide out $\\pi$ and clear the fraction.'),
        Q.step('Solve', 'r=' + r + '\\ \\text{cm}', 'Cube root. This gives $h=' + (2 * r) + '$ cm — height equals diameter.'),
        Q.step('Confirm', 'S\'\'>0\\ \\text{at }r=' + r, 'Concave up, so metal is minimized.')
      ]
    };
  }

  function costBox() {
    var b = 1;
    var a = 2 * Rand.int(1, 3);
    var x = Rand.pick([2, 3, 4]);
    var V = a * x * x * x / 2;
    return {
      prompt: 'An open-top box with a square base must hold $' + Fmt.tex(V) +
        '$ m³. The base material costs $' + a + '/m² and the side material costs $' + b +
        '/m². What base side length minimizes the cost? (m)',
      hint: 'Cost = $' + a + 'x^{2}+' + (4 * b) + 'xh$ with $h=\\frac{V}{x^{2}}$.',
      answer: { kind: 'number', value: x },
      answerTex: 'x^{3}=\\frac{2bV}{a}=' + Fmt.tex(2 * b * V / a) + '\\;\\Rightarrow\\;x=' + x,
      solution: [
        Q.step('Constraint', 'x^{2}h=' + Fmt.tex(V) + '\\;\\Rightarrow\\;h=\\frac{' + Fmt.tex(V) + '}{x^{2}}', 'Volume relation.'),
        Q.step('Cost function', 'C=' + a + 'x^{2}+4(' + b + ')x h=' + a + 'x^{2}+\\frac{' + Fmt.tex(4 * b * V) + '}{x}',
          'Base area times base price, plus four sides times side price.'),
        Q.step('Differentiate', 'C\'=2(' + a + ')x-\\frac{' + Fmt.tex(4 * b * V) + '}{x^{2}}=0\\;\\Rightarrow\\;x^{3}=\\frac{' + Fmt.tex(4 * b * V) + '}{' + (2 * a) + '}=' + Fmt.tex(2 * b * V / a),
          'Set to zero and multiply through.'),
        Q.step('Solve', 'x=' + x + '\\ \\text{m}', 'Cube root of ' + Fmt.tex(2 * b * V / a) + '.'),
        Q.step('Confirm', 'C\'\'>0\\ \\text{for }x>0', 'Concave up → cost is minimized.')
      ]
    };
  }

  function maxRectInTriangle() {
    var pair = Rand.pick([[3, 4], [6, 8], [5, 12], [8, 15]]);
    var a = pair[0], b = pair[1];
    var value = a * b / 4;
    return {
      prompt: 'A rectangle is inscribed in a right triangle with legs $' + a + '$ and $' + b +
        '$ (the rectangle shares the right angle). What is the largest possible **area** of the rectangle?',
      hint: 'Put the right angle at the origin. The far corner $(x,y)$ lies on the line $\\frac{x}{' + a + '}+\\frac{y}{' + b + '}=1$.',
      answer: { kind: 'number', value: value },
      answerTex: 'A_{\\max}=' + Fmt.tex(value),
      trap: 'The rectangle’s sides are $x$ and $y$, not the full legs. The corner slides along the hypotenuse.',
      solution: [
        Q.step('Hypotenuse as a line', '\\frac{x}{' + a + '}+\\frac{y}{' + b + '}=1\\;\\Rightarrow\\;y=' + b + '-\\frac{' + b + '}{' + a + '}x',
          'The rectangle’s outer corner sits on the hypotenuse.'),
        Q.step('Objective', 'A=xy=' + b + 'x-\\frac{' + b + '}{' + a + '}x^{2}', 'One variable.'),
        Q.step('Differentiate', 'A\'=' + b + '-\\frac{' + (2 * b) + '}{' + a + '}x=0\\;\\Rightarrow\\;x=\\frac{' + a + '}{2}',
          'Half the base — the corner sits at the midpoint of the hypotenuse.'),
        Q.step('Then $y$ and $A$', 'y=\\frac{' + b + '}{2},\\quad A=\\frac{' + a + '}{2}\\cdot\\frac{' + b + '}{2}=' + Fmt.tex(value), 'Maximum area ' + Fmt.tex(value) + '.')
      ]
    };
  }

  /* ---------------- register ---------------- */

  TB.register({
    id: 'optimization',
    title: 'Optimization',
    hook: 'One quantity to max or min, one constraint to kill the extra variable.',
    lesson: [
      {
        h: 'The idea',
        p: [
          'You want the biggest or smallest possible value of some quantity (area, volume, cost, product), but the variables are not free — ' +
          'a constraint ties them together. Use the constraint to get down to **one** variable, then do the usual critical-point analysis.'
        ]
      },
      {
        h: 'The 6-step method',
        list: [
          'Name the variables and write down what is being maximized/minimized — this is the **objective**.',
          'Write the constraint equation (perimeter, volume, sum, cost).',
          'Solve the constraint for one variable and substitute into the objective, so it depends on one letter.',
          'Write the realistic domain (lengths are positive; a cut cannot exceed half the sheet).',
          'Differentiate, set to zero, solve. Use the second derivative test or check the endpoints to confirm max vs min.',
          'Answer the exact question — dimensions or the maximum value? Include units.'
        ]
      },
      {
        h: 'When to use it',
        list: [
          '"Largest area", "smallest cost", "maximize volume", "least material".',
          'A fixed total appears: a length of fence, an amount of material, a fixed volume or sum.',
          'The words "inscribed", "against a wall", "open top", "closed can" all change the equations — read them carefully.'
        ]
      }
    ],
    shortcuts: {
      cues: [
        'Sum fixed, product wanted → the two numbers are **equal**. Sum $S$ ⇒ max product $\\frac{S^{2}}{4}$.',
        'Perimeter fixed, area wanted → a **square**. Perimeter $P$ ⇒ max area $\\frac{P^{2}}{16}$.',
        'Fence against a wall/barn (three sides) → the side parallel to the wall is **twice** the depth. Max area $\\frac{L^{2}}{8}$.',
        'Square sheet, cut corners, open box → cut $x=\\frac{s}{6}$, max volume $\\frac{2s^{3}}{27}$.',
        'Closed can with fixed volume → minimum metal when height = diameter, $h=2r$.',
        'Open-top box with fixed volume → $x^{3}=2V$ for the base side.',
        'Fixed area, minimize perimeter → a square. Fixed perimeter, maximize area → a square. Squares are greedy.',
        'Rectangle inscribed in a semicircle → corner at $45°$, area $=R^{2}$.'
      ],
      traps: [
        'Confusing objective with constraint. The fence length is fixed; the area is what you maximize.',
        'Forgetting a face: open top means 4 sides, closed can means 2 circular ends.',
        'Ignoring the domain. $x$ must be positive and, for the sheet problem, less than half the sheet.',
        'Answering with $x$ when the question asked for the maximum area (or the reverse). Re-read the final sentence.',
        'Using $2x+2y$ when only three sides are fenced.',
        'Skipping the confirmation step — say why the critical point is a max (second derivative, or endpoints give 0).'
      ],
      memory: [
        '**Objective = what you want. Constraint = what is fixed.** Write both, labelled, before touching any algebra.',
        'Substitute first, differentiate second. Never differentiate with two variables alive.',
        'Engineers’ rhyme: "for a fixed amount of stuff, the square/cube shape wastes the least."'
      ]
    },
    examples: [
      {
        title: 'The barn pen: 100 m of fence, three sides',
        prompt: 'A farmer has 100 m of fence and builds a rectangular pen against a barn, so only three sides need fence. What dimensions maximize the area?',
        steps: [
          Q.step('Name the variables', 'x=\\text{side parallel to barn},\\quad y=\\text{each end}',
            'The barn covers one long side for free, so only three sides cost fence.'),
          Q.step('Constraint', 'x+2y=100\\;\\Rightarrow\\;x=100-2y',
            'One run of $x$ plus two runs of $y$. Solve for $x$ because it has coefficient 1.'),
          Q.step('Objective', 'A=xy=(100-2y)y=100y-2y^{2}',
            'Now the area depends on a single variable, with domain $0<y<50$.'),
          Q.step('Differentiate and solve', 'A\'(y)=100-4y=0\\;\\Rightarrow\\;y=25',
            'Set the derivative to zero. $x=100-2(25)=50$ follows from the constraint.'),
          Q.step('Confirm the maximum', 'A\'\'(y)=-4<0',
            'Concave down everywhere, so $y=25$ gives the maximum — no endpoint check needed, though $A=0$ at both ends of the domain.'),
          Q.step('Answer the question', 'A=50\\cdot25=1250\\ \\text{m}^{2}\\quad(50\\text{ m by }25\\text{ m})',
            'The pen is twice as long as it is deep. State the dimensions **and** the area if the question allows.')
        ]
      }
    ],
    exam: [
      'Usually one word problem worth 12–15 points, often the highest-value question after the graphing one.',
      'Define your variables in words. Graders cannot award setup points for symbols that were never explained.',
      'State the domain and the justification (second derivative or endpoint values). Each is typically worth a point.',
      'Box the answer with units, and make sure it answers the question that was asked.'
    ],
    generators: {
      easy: [maxProduct, maxRectArea, minSumSquares, maxProductWithTwice],
      medium: [fenceThreeSides, boxFromSheet, rectInSemicircle, minPerimeterFixedArea],
      hard: [openBoxMinSurface, canMinRadius, costBox, maxRectInTriangle]
    }
  });
})();
