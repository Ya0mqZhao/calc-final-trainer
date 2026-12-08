/* Topic 1 — Related Rates */
(function () {
  'use strict';

  /* ---------------- generators ---------------- */

  function circleArea() {
    var r = Rand.int(3, 12);
    var rate = Rand.int(2, 6);
    var value = 2 * Math.PI * r * rate;
    return {
      prompt: 'A circular puddle is spreading on a table. At the instant its radius is $r=' + r +
        '$ cm, the radius is growing at $' + rate + '$ cm/s. How fast is the **area** growing at that instant, in cm²/s?',
      hint: 'Write $A$ in terms of $r$ first, then differentiate with respect to $t$.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}=2\\pi(' + r + ')(' + rate + ')\\approx ' + Fmt.plain(value, 2),
      trap: 'Plugging in $r=' + r + '$ before differentiating would make $A$ a constant, so $\\frac{dA}{dt}$ would come out $0$.',
      solution: [
        Q.step('Relate the quantities', 'A=\\pi r^{2}', 'The area depends on the radius. This is the equation that links them.'),
        Q.step('Differentiate both sides with respect to $t$', '\\frac{dA}{dt}=2\\pi r\\,\\frac{dr}{dt}',
          'Chain rule: $r$ is a function of time, so the derivative of $r^{2}$ is $2r\\cdot\\frac{dr}{dt}$. $\\pi$ is a constant.'),
        Q.step('Substitute the snapshot', '\\frac{dA}{dt}=2\\pi(' + r + ')(' + rate + ')',
          'Only now do you put in $r=' + r + '$. At this instant the radius has that value, but it is still changing.'),
        Q.step('Answer with units', '\\frac{dA}{dt}\\approx ' + Fmt.plain(value, 2) + '\\ \\text{cm}^{2}/\\text{s}',
          'Area per time: square centimetres per second.')
      ]
    };
  }

  function squareArea() {
    var s = Rand.int(2, 10);
    var rate = Rand.int(1, 4);
    var value = 2 * s * rate;
    return {
      prompt: 'A square plate is being heated. Its side length is $s=' + s + '$ cm and is increasing at $' + rate +
        '$ cm/s. How fast is its **area** increasing at that instant, in cm²/s?',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dA}{dt}=2s\\frac{ds}{dt}=2(' + s + ')(' + rate + ')=' + value,
      solution: [
        Q.step('Relate', 'A=s^{2}', 'Area of a square in terms of its side.'),
        Q.step('Differentiate', '\\frac{dA}{dt}=2s\\,\\frac{ds}{dt}', 'Chain rule on $s^{2}$; the 2 comes down and $\\frac{ds}{dt}$ tags along.'),
        Q.step('Substitute', '\\frac{dA}{dt}=2(' + s + ')(' + rate + ')=' + value, 'Both numbers are values *at* the instant being asked about.'),
        Q.step('Units', '\\frac{dA}{dt}=' + value + '\\ \\text{cm}^{2}/\\text{s}', 'Area is cm², time is seconds.')
      ]
    };
  }

  function cubeVolume() {
    var s = Rand.int(2, 9);
    var rate = Rand.int(1, 3);
    var value = 3 * s * s * rate;
    return {
      prompt: 'A metal cube is expanding. At the moment its edge is $s=' + s + '$ cm, each edge is growing at $' + rate +
        '$ cm/s. How fast is the **volume** growing, in cm³/s?',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dV}{dt}=3s^{2}\\frac{ds}{dt}=3(' + s + ')^{2}(' + rate + ')=' + value,
      solution: [
        Q.step('Relate', 'V=s^{3}', 'Volume of a cube from one edge length.'),
        Q.step('Differentiate', '\\frac{dV}{dt}=3s^{2}\\,\\frac{ds}{dt}', 'Power rule plus chain rule: $s$ is a function of $t$.'),
        Q.step('Substitute', '\\frac{dV}{dt}=3(' + s + ')^{2}(' + rate + ')=' + value, 'Same instant for both: $s=' + s + '$ and $\\frac{ds}{dt}=' + rate + '$.'),
        Q.step('Units', '\\frac{dV}{dt}=' + value + '\\ \\text{cm}^{3}/\\text{s}', 'Volume per time.')
      ]
    };
  }

  function sphereVolume() {
    var r = Rand.int(2, 6);
    var rate = Rand.int(1, 3);
    var value = 4 * Math.PI * r * r * rate;
    return {
      prompt: 'A spherical balloon is being inflated. When its radius is $r=' + r + '$ cm, the radius is growing at $' + rate +
        '$ cm/s. How fast is the **volume** growing, in cm³/s?',
      hint: '$V=\\frac{4}{3}\\pi r^{3}$, so $\\frac{dV}{dt}=4\\pi r^{2}\\frac{dr}{dt}$ — surface area times radius rate.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dV}{dt}=4\\pi r^{2}\\frac{dr}{dt}=4\\pi(' + r + ')^{2}(' + rate + ')\\approx ' + Fmt.plain(value, 2),
      solution: [
        Q.step('Relate', 'V=\\frac{4}{3}\\pi r^{3}', 'Volume of a sphere.'),
        Q.step('Differentiate', '\\frac{dV}{dt}=4\\pi r^{2}\\frac{dr}{dt}',
          'The $\\frac{4}{3}$ and the $3$ from $r^{3}$ cancel, leaving the surface area $4\\pi r^{2}$ times $\\frac{dr}{dt}$.'),
        Q.step('Substitute', '\\frac{dV}{dt}=4\\pi(' + r + ')^{2}(' + rate + ')',
          'Instant values only: $r=' + r + '$ and $\\frac{dr}{dt}=' + rate + '$.'),
        Q.step('Answer', '\\frac{dV}{dt}\\approx ' + Fmt.plain(value, 2) + '\\ \\text{cm}^{3}/\\text{s}', 'Volume per time.')
      ]
    };
  }

  var TRIPLES = [[6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];

  function ladder() {
    var t = Rand.pick(TRIPLES);
    var a = t[0], b = t[1], c = t[2];
    var speed = Rand.int(1, 3);
    var value = (a / b) * speed;
    return {
      prompt: 'A $' + c + '$-ft ladder leans against a wall. The bottom is pulled away from the wall at $' + speed +
        '$ ft/s. How fast is the top sliding **down** at the instant the bottom is $' + a + '$ ft from the wall? (Give a positive speed, ft/s.)',
      hint: 'Pythagoras links the two distances; the ladder length is constant.',
      answer: { kind: 'number', value: value },
      answerTex: '\\left|\\frac{dy}{dt}\\right|=\\frac{x}{y}\\cdot\\frac{dx}{dt}=\\frac{' + a + '}{' + b + '}(' + speed + ')\\approx ' + Fmt.plain(value, 3),
      trap: 'The constant ' + c + ' ft is constant, so $\\frac{d}{dt}\\left(' + c + '^{2}\\right)=0$. Do not write $2(' + c + ')\\frac{d\\ell}{dt}$.',
      solution: [
        Q.step('Name the changing quantities', 'x=\\text{bottom distance},\\quad y=\\text{height of the top}',
          'Both change with time. The ladder length is fixed at $' + c + '$ ft.'),
        Q.step('Relate them', 'x^{2}+y^{2}=' + c + '^{2}', 'The wall, the floor and the ladder form a right triangle.'),
        Q.step('Find the missing side', 'y=\\sqrt{' + c + '^{2}-' + a + '^{2}}=' + b,
          'You need *both* legs at the instant before you can substitute anything.'),
        Q.step('Differentiate with respect to $t$', '2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0',
          'Chain rule on each square. The constant ' + c + '² differentiates to 0 — that is why the two rates are forced to oppose each other.'),
        Q.step('Solve for the unknown rate', '\\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}=-\\frac{' + a + '}{' + b + '}(' + speed + ')\\approx -' + Fmt.plain(value, 3),
          'Isolate first, then substitute $x=' + a + '$, $y=' + b + '$, $\\frac{dx}{dt}=' + speed + '$.'),
        Q.step('Interpret the sign', '\\text{top slides down at }' + Fmt.plain(value, 3) + '\\ \\text{ft/s}',
          'Negative means $y$ is shrinking. "Sliding down" asks for the speed, so report the positive number.')
      ]
    };
  }

  function balloonRadius() {
    var r = Rand.int(2, 6);
    var q = Rand.pick([0.5, 1, 1.5, 2]);
    var coef = 4 * r * r * q; // dV/dt = coef * pi
    var value = q;
    return {
      prompt: 'Air is pumped into a spherical balloon at a constant rate of $' + Fmt.tex(coef) + '\\pi$ cm³/s. How fast is the radius growing when $r=' + r +
        '$ cm? (cm/s)',
      hint: 'This is the sphere relation solved for $\\frac{dr}{dt}$ instead of $\\frac{dV}{dt}$.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dr}{dt}=\\frac{1}{4\\pi r^{2}}\\frac{dV}{dt}=\\frac{' + Fmt.tex(coef) + '\\pi}{4\\pi(' + r + ')^{2}}=' + Fmt.tex(value),
      solution: [
        Q.step('Relate', 'V=\\frac{4}{3}\\pi r^{3}', 'Volume of a sphere.'),
        Q.step('Differentiate', '\\frac{dV}{dt}=4\\pi r^{2}\\frac{dr}{dt}', 'Chain rule; this time the unknown is $\\frac{dr}{dt}$.'),
        Q.step('Solve for the unknown rate', '\\frac{dr}{dt}=\\frac{1}{4\\pi r^{2}}\\frac{dV}{dt}',
          'Divide by $4\\pi r^{2}$ *before* putting numbers in — fewer chances to slip.'),
        Q.step('Substitute', '\\frac{dr}{dt}=\\frac{' + Fmt.tex(coef) + '\\pi}{4\\pi(' + r + ')^{2}}=\\frac{' + coef + '}{' + (4 * r * r) + '}=' + Fmt.tex(value) + '\\ \\text{cm/s}',
          'The $\\pi$ cancels. Units: cm per second.')
      ]
    };
  }

  function boatDock() {
    var t = Rand.pick([[6, 8, 10], [8, 15, 17], [5, 12, 13], [9, 12, 15]]);
    var h = t[0], x = t[1], z = t[2];
    var speed = Rand.int(2, 3);
    var value = (z / x) * speed;
    return {
      prompt: 'A winch sits $' + h + '$ ft above the water on a dock, and a rope runs from it to a boat. The rope is pulled in at $' + speed +
        '$ ft/s. How fast is the boat moving **toward the dock** when it is $' + x + '$ ft out? (ft/s)',
      answer: { kind: 'number', value: value },
      answerTex: '\\left|\\frac{dx}{dt}\\right|=\\frac{z}{x}\\cdot' + speed + '=\\frac{' + z + '}{' + x + '}(' + speed + ')\\approx ' + Fmt.plain(value, 3),
      solution: [
        Q.step('Relate', 'x^{2}+' + h + '^{2}=z^{2}',
          '$x$ is the boat’s distance out, $z$ is the rope length, and the winch height $' + h + '$ ft never changes.'),
        Q.step('Differentiate', '2x\\frac{dx}{dt}+0=2z\\frac{dz}{dt}',
          'The height term is constant, so it differentiates to 0. The rope is being *pulled in*, so $\\frac{dz}{dt}=- ' + speed + '$.'),
        Q.step('Solve for the boat speed', '\\frac{dx}{dt}=\\frac{z}{x}\\frac{dz}{dt}=\\frac{' + z + '}{' + x + '}(-' + speed + ')\\approx -' + Fmt.plain(value, 3),
          'Need $z$ at the instant: $z=\\sqrt{' + x + '^{2}+' + h + '^{2}}=' + z + '$.'),
        Q.step('Interpret', '\\text{boat approaches at }' + Fmt.plain(value, 3) + '\\ \\text{ft/s}',
          'Negative $\\frac{dx}{dt}$ means $x$ shrinks — the boat is closing in.')
      ]
    };
  }

  function rectangleArea() {
    var L = Rand.int(6, 15);
    var W = Rand.int(3, 10);
    var grow = Rand.int(1, 3);
    var shrink = Rand.int(1, 3);
    var value = grow * W - shrink * L;
    return {
      prompt: 'A rectangle’s length is increasing at $' + grow + '$ cm/s while its width is decreasing at $' + shrink +
        '$ cm/s. At the instant the length is $' + L + '$ cm and the width is $' + W + '$ cm, how fast is the **area** changing? (cm²/s; negative if shrinking)',
      hint: 'Area is a product of two changing quantities — that is a product rule.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dA}{dt}=L\\frac{dW}{dt}+W\\frac{dL}{dt}=' + (L * -shrink) + '+' + (W * grow) + '=' + value,
      solution: [
        Q.step('Relate', 'A=LW', 'A product of two quantities that both depend on $t$.'),
        Q.step('Differentiate with the product rule', '\\frac{dA}{dt}=L\\frac{dW}{dt}+W\\frac{dL}{dt}',
          'Neither factor is constant, so you may not just multiply one derivative by the other number.'),
        Q.step('Substitute signs carefully', '\\frac{dA}{dt}=(' + L + ')(-' + shrink + ')+(' + W + ')(' + grow + ')=' + value,
          '"Decreasing at ' + shrink + '" means $\\frac{dW}{dt}=- ' + shrink + '$. Keeping that sign is the whole point of the problem.'),
        Q.step('Interpret', value < 0 ? '\\text{area is shrinking at }' + Math.abs(value) + '\\ \\text{cm}^{2}/\\text{s}' : '\\text{area is growing at }' + value + '\\ \\text{cm}^{2}/\\text{s}',
          'The sign of the answer is the direction of the change.')
      ]
    };
  }

  function coneTank() {
    var R = Rand.int(3, 5);
    var H = 2 * R;
    var h = Rand.pick([R - 1, R, R + 1]);
    var q = Rand.pick([0.5, 1, 1.5, 2]);        // answer: depth falls at q m/min
    var coef = q * R * R * h * h / (H * H);      // dV/dt = coef*pi
    var value = q;
    return {
      prompt: 'An inverted conical tank has top radius $' + R + '$ m and height $' + H + '$ m. Water drains out at $' + Fmt.tex(coef) +
        '\\pi$ m³/min. How fast is the water level dropping when the water is $' + h + '$ m deep? (positive value, m/min)',
      hint: 'The water forms a cone similar to the whole tank, so $\\frac{r}{h}=\\frac{' + R + '}{' + H + '}$.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dh}{dt}=\\frac{H^{2}}{\\pi R^{2}h^{2}}\\left|\\frac{dV}{dt}\\right|=' + Fmt.tex(value) + '\\ \\text{m/min}',
      trap: 'Using $V=\\frac{\\pi}{3}r^{2}h$ and differentiating with both $r$ and $h$ alive gives a mess. Use similar triangles to eliminate $r$ first.',
      solution: [
        Q.step('Eliminate the extra variable', '\\frac{r}{h}=\\frac{' + R + '}{' + H + '}\\;\\Rightarrow\\; r=\\frac{' + R + '}{' + H + '}h',
          'At every water level the surface is a scaled copy of the tank’s top (similar triangles), so $r$ is a fixed multiple of $h$.'),
        Q.step('Write $V$ in terms of $h$ alone', 'V=\\frac{\\pi}{3}r^{2}h=\\frac{\\pi}{3}\\left(\\frac{' + R + '}{' + H + '}h\\right)^{2}h=\\frac{\\pi(' + R + ')^{2}}{3(' + H + ')^{2}}h^{3}',
          'Now there is only one changing letter, so one derivative does the job.'),
        Q.step('Differentiate', '\\frac{dV}{dt}=\\frac{\\pi(' + R + ')^{2}}{(' + H + ')^{2}}h^{2}\\frac{dh}{dt}',
          'Power rule on $h^{3}$ gives $3h^{2}$, and the 3 cancels.'),
        Q.step('Solve for $\\frac{dh}{dt}$', '\\frac{dh}{dt}=\\frac{' + H + '^{2}}{\\pi(' + R + ')^{2}h^{2}}\\frac{dV}{dt}',
          'Isolate before substituting. Water is leaving, so $\\frac{dV}{dt}$ is negative and so is $\\frac{dh}{dt}$.'),
        Q.step('Substitute', '\\frac{dh}{dt}=\\frac{' + (H * H) + '}{\\pi(' + (R * R) + ')(' + (h * h) + ')}\\left(-' + Fmt.tex(coef) + '\\pi\\right)=- ' + Fmt.tex(value),
          'The $\\pi$ cancels. The level drops at ' + Fmt.tex(value) + ' m/min (that is the positive speed asked for).')
      ]
    };
  }

  var SHADOWS = [
    { H: 16, h: 6, v: 5 },
    { H: 12, h: 4, v: 3 },
    { H: 15, h: 5, v: 4 },
    { H: 10, h: 8, v: 2 },
    { H: 18, h: 6, v: 6 }
  ];

  function shadow() {
    var s = Rand.pick(SHADOWS);
    var value = s.v * s.H / (s.H - s.h);
    return {
      prompt: 'A streetlight is $' + s.H + '$ ft tall. A $' + s.h + '$-ft-tall person walks away from it at $' + s.v +
        '$ ft/s. How fast is the **tip of the shadow** moving? (ft/s)',
      hint: 'Two similar triangles: light-person-tip and light-pole-ground.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dT}{dt}=\\frac{' + s.H + '}{' + s.H + '-' + s.h + '}\\cdot' + s.v + '=' + Fmt.tex(value) + '\\ \\text{ft/s}',
      trap: 'The shadow length and the tip position are different things. The tip moves at $\\frac{d}{dt}(x+s)$, not $\\frac{ds}{dt}$.',
      solution: [
        Q.step('Set up the same-height relation', '\\frac{' + s.h + '}{s}=\\frac{' + s.H + '}{x+s}',
          '$x$ = person’s distance from the pole, $s$ = shadow length. Similar triangles compare height to base.'),
        Q.step('Solve for $s$', s.h + '(x+s)=' + s.H + 's\\;\\Rightarrow\\;s=\\frac{' + s.h + '}{' + (s.H - s.h) + '}x',
          'This says the shadow is a fixed fraction of how far the person has walked.'),
        Q.step('Find the tip’s position', 'T=x+s=x+\\frac{' + s.h + '}{' + (s.H - s.h) + '}x=\\frac{' + s.H + '}{' + (s.H - s.h) + '}x',
          'The tip is at $x+s$, not at $s$.'),
        Q.step('Differentiate', '\\frac{dT}{dt}=\\frac{' + s.H + '}{' + (s.H - s.h) + '}\\frac{dx}{dt}=\\frac{' + s.H + '}{' + (s.H - s.h) + '}(' + s.v + ')= ' + Fmt.tex(value),
          'The fraction is constant, so the tip moves at a constant multiple of the walking speed.')
      ]
    };
  }

  var CARS = [[30, 40], [24, 32], [15, 20], [18, 24], [9, 12]];

  function twoCars() {
    var p = Rand.pick(CARS);
    var a = p[0], b = p[1];
    var value = Math.sqrt(a * a + b * b);
    return {
      prompt: 'Two cars leave the same intersection at the same moment. One drives north at $' + a +
        '$ mph, the other east at $' + b + '$ mph. How fast is the distance between them increasing 2 hours later? (mph)',
      hint: 'Pythagoras with three changing quantities: $x^{2}+y^{2}=z^{2}$.',
      answer: { kind: 'number', value: value },
      answerTex: '\\frac{dz}{dt}=\\frac{x\\frac{dx}{dt}+y\\frac{dy}{dt}}{z}=' + Fmt.tex(value) + '\\ \\text{mph}',
      trap: 'Nothing is constant except the speeds — $z$ changes too, so it needs its own derivative.',
      solution: [
        Q.step('Relate', 'x^{2}+y^{2}=z^{2}', '$x$, $y$ are the cars’ distances from the intersection, $z$ is the distance between them.'),
        Q.step('Differentiate', '2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=2z\\frac{dz}{dt}',
          'All three lengths change, so all three get derivatives.'),
        Q.step('Solve for the wanted rate', '\\frac{dz}{dt}=\\frac{x\\frac{dx}{dt}+y\\frac{dy}{dt}}{z}',
          'Divide by $2z$. Notice $x=2\\frac{dx}{dt}$-style factors: at $t=2$ h, $x=2(' + b + ')=' + (2 * b) + '$ and $y=2(' + a + ')=' + (2 * a) + '$.'),
        Q.step('Substitute', '\\frac{dz}{dt}=\\frac{(' + (2 * b) + ')(' + b + ')+(' + (2 * a) + ')(' + a + ')}{\\sqrt{' + (2 * b) + '^{2}+' + (2 * a) + '^{2}}}=' + Fmt.tex(value),
          'The time cancels out, which is why the answer is the same at every moment: ' + Fmt.tex(value) + ' mph.')
      ]
    };
  }

  /* ---------------- the topic ---------------- */

  TB.register({
    id: 'related-rates',
    title: 'Related Rates',
    hook: 'Two quantities change together — differentiate the equation that links them.',
    lesson: [
      {
        h: 'The idea in one line',
        p: [
          'Two quantities are tied together by an equation (area and radius, volume and height, two sides of a triangle). ' +
          'If they are linked, their **rates of change** are linked too — differentiating that equation with respect to time gives you the second link for free.'
        ]
      },
      {
        h: 'When to use it',
        list: [
          'The problem asks *how fast* something changes: "per second", "per minute", "increasing", "decreasing", "at the instant when".',
          'A geometry formula relates the quantities — area, volume, Pythagoras, similar triangles, the cone/cylinder formulas.',
          'Time is hidden inside every quantity: $r$, $h$, $x$ are all functions of $t$ even though the problem never says so.'
        ]
      },
      {
        h: 'The recipe (do it in this order, every time)',
        list: [
          'Draw it and name what changes: let $x$, $r$, $h$ be the quantities, and write down what each rate is.',
          'Write **one** equation relating the quantities — before any numbers go in.',
          'Differentiate both sides with respect to $t$. Expect a chain-rule factor on each changing piece, and a $0$ for each constant.',
          'Substitute the snapshot values for that instant and solve for the one rate you do not know.',
          'Attach units and read the sign: negative means shrinking.'
        ],
        tex: '\\frac{d}{dt}\\Big[\\,\\text{relation}\\,\\Big]\\;\\Longrightarrow\\;\\text{one equation, one unknown rate}'
      },
      {
        h: 'Why the chain rule is doing all the work',
        p: [
          'If $A=\\pi r^{2}$ and $r$ changes with time, then $A$ changes with time as well. Differentiating gives $\\frac{dA}{dt}=2\\pi r\\,\\frac{dr}{dt}$ — ' +
          'the same relation, with a $\\frac{d?}{dt}$ attached to every changing letter.'
        ]
      }
    ],
    shortcuts: {
      cues: [
        'Balloon, bubble, ball, sphere → $V=\\frac{4}{3}\\pi r^{3}$, so $\\frac{dV}{dt}=4\\pi r^{2}\\frac{dr}{dt}$. The $4\\pi r^{2}$ is the surface area.',
        'Puddle, ripple, circle → $A=\\pi r^{2}$, so $\\frac{dA}{dt}=2\\pi r\\frac{dr}{dt}$, i.e. circumference × radius rate.',
        'Ladder, kite, two cars, boat and rope → right triangle $x^{2}+y^{2}=c^{2}$. If $c$ is fixed, then $x\\frac{dx}{dt}+y\\frac{dy}{dt}=0$.',
        'Cone tank, funnel, sand pile → similar triangles first, $\\frac{r}{h}=\\frac{R}{H}$, then $V=\\frac{\\pi}{3}r^{2}h$. Never differentiate with both $r$ and $h$ inside if you can avoid it.',
        'Streetlight shadow → similar triangles give the shadow length $s=\\frac{h}{H-h}x$; the *tip* is at $x+s$.',
        'Cube / square → $V=s^{3}$ and $A=s^{2}$, so the rate picks up $3s^{2}$ or $2s$.',
        'Cylinder → $V=\\pi r^{2}h$; if $r$ is fixed, $\\frac{dV}{dt}=\\pi r^{2}\\frac{dh}{dt}$.'
      ],
      traps: [
        'Plugging numbers in **before** differentiating. Every number you substitute stops changing, its derivative becomes 0, and the answer comes out 0.',
        '"Decreasing at 3 cm³/s" means $\\frac{dV}{dt}=-3$. Keep the sign; if the question asks for a *speed*, report the absolute value.',
        'A quantity is not constant just because you know its value now. At the instant $r=6$ you may plug in only for $r$, never set $\\frac{dr}{dt}=0$.',
        'Differentiating a constant: if the ladder is 10 ft then $\\frac{d}{dt}(100)=0$, not $20\\frac{d\\ell}{dt}$.',
        'Answering the shadow length’s rate when the question asked about the tip (or vice versa).',
        'Mixing units — convert feet and inches, or cm and m, before you substitute.'
      ],
      memory: [
        '**R · D · S** — Relate, Differentiate, Substitute. In that order, out loud if needed.',
        'Every rate needs a "per time": write $\\frac{dA}{dt}$ on the page before you start, so you know what you are hunting for.',
        'Two of the three sides of the triangle are needed at the instant; use Pythagoras (or similar triangles) to get the third **before** substituting.'
      ]
    },
    examples: [
      {
        title: 'The ladder: a full 10-ft classic',
        prompt: 'A 10-ft ladder leans against a wall. The bottom is pulled away from the wall at 2 ft/s. How fast is the top sliding down when the bottom is 6 ft out?',
        steps: [
          Q.step('Name what changes', 'x=\\text{distance bottom to wall},\\quad y=\\text{height of top},\\quad \\frac{dx}{dt}=2',
            'Two quantities, both functions of $t$. The 10 ft is the one thing that never changes.'),
          Q.step('Relate them', 'x^{2}+y^{2}=10^{2}', 'Right triangle: floor, wall, ladder. This equation is true at every moment.'),
          Q.step('Get the missing snapshot value', 'y=\\sqrt{10^{2}-6^{2}}=8', 'You cannot substitute $x$ alone — the derivative has a $y$ in it too.'),
          Q.step('Differentiate with respect to $t$', '2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0',
            'Chain rule on each square; the constant 100 differentiates to 0, which is exactly why one rate must be negative.'),
          Q.step('Isolate the unknown rate', '\\frac{dy}{dt}=-\\frac{x}{y}\\frac{dx}{dt}',
            'Algebra first keeps the arithmetic clean and shows the structure: the rates are in the ratio of the sides.'),
          Q.step('Substitute', '\\frac{dy}{dt}=-\\frac{6}{8}(2)=-1.5',
            '$x=6$, $y=8$, $\\frac{dx}{dt}=2$ — all at the same instant.'),
          Q.step('Interpret', '\\text{the top slides down at }1.5\\ \\text{ft/s}',
            'Negative $\\frac{dy}{dt}$ means height is decreasing. "Sliding down" wants the speed: 1.5 ft/s.')
        ]
      }
    ],
    exam: [
      'Expect one related-rates problem worth roughly 10 points — most often a cone, a ladder, a balloon, or a shadow.',
      'The relation and its derivative are where the partial credit lives. Write them as separate labelled lines even if you are rushed.',
      'Finish with a sentence and units. Graders scan for "ft/s" and for a stated direction.'
    ],
    generators: {
      easy: [circleArea, squareArea, cubeVolume, sphereVolume],
      medium: [ladder, balloonRadius, boatDock, rectangleArea],
      hard: [coneTank, shadow, twoCars]
    }
  });
})();
