/* Answer checking. Every answer is verified by evaluating the student's input,
   never by comparing strings. Supports:
     { kind: 'number',   value: 12.5, tol? }
     { kind: 'expr',     variable: 'x', f: function, constantTol: true|false, domain }
     { kind: 'interval', intervals: [{lo, hi}] }
*/
(function (global) {
  'use strict';

  /* ---------------- tokenizer ---------------- */

  var FUNCS = {
    sin: Math.sin, cos: Math.cos, tan: Math.tan,
    cot: function (x) { return 1 / Math.tan(x); },
    sec: function (x) { return 1 / Math.cos(x); },
    csc: function (x) { return 1 / Math.sin(x); },
    asin: Math.asin, arcsin: Math.asin,
    acos: Math.acos, arccos: Math.acos,
    atan: Math.atan, arctan: Math.atan,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
    ln: Math.log, log: Math.log,
    sqrt: Math.sqrt, exp: Math.exp, abs: Math.abs
  };

  var CONSTS = { pi: Math.PI, e: Math.E };

  function normalize(src) {
    return String(src)
      .replace(/\u2212|\u2013|\u2014/g, '-')
      .replace(/[\u00d7\u00b7\u2022]/g, '*')
      .replace(/\u00f7/g, '/')
      .replace(/\u03c0/g, 'pi')
      .replace(/\u221e/g, 'Infinity')
      .replace(/\u221a/g, 'sqrt')
      .replace(/\bln\(/gi, 'ln(')
      // strip a leading "x =" / "y =" / "f(x) ="
      .replace(/^\s*(?:y|f\s*\(\s*[a-zA-Z]\s*\)|[a-zA-Z])\s*=\s*/, '');
  }

  function tokenize(src) {
    var s = normalize(src);
    var out = [];
    var i = 0;
    while (i < s.length) {
      var ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }

      if (/[0-9.]/.test(ch)) {
        var start = i;
        var dots = 0;
        while (i < s.length && /[0-9.]/.test(s[i])) {
          if (s[i] === '.') dots++;
          i++;
        }
        var text = s.slice(start, i);
        if (dots > 1) throw new Error('bad number');
        out.push({ type: 'num', v: parseFloat(text) });
        continue;
      }

      if (/[a-zA-Z]/.test(ch)) {
        var st = i;
        while (i < s.length && /[a-zA-Z]/.test(s[i])) i++;
        out.push({ type: 'ident', v: s.slice(st, i).toLowerCase() });
        continue;
      }

      if ('+-*/^(),'.indexOf(ch) !== -1) {
        out.push({ type: 'op', v: ch });
        i++;
        continue;
      }

      throw new Error('unexpected character "' + ch + '"');
    }
    if (!out.length) throw new Error('empty');
    return out;
  }

  /* Insert implicit multiplication: 2x, 3(x+1), x sin(x), 2pi */
  function withImplicit(tokens) {
    var out = [];
    for (var i = 0; i < tokens.length; i++) {
      var t = tokens[i];
      var prev = out[out.length - 1];
      if (prev) {
        var prevEnds = prev.type === 'num' || prev.type === 'ident' || prev.v === ')';
        var nextStarts = t.type === 'num' || t.type === 'ident' || t.v === '(';
        if (prevEnds && nextStarts) {
          // "sqrt(" is a call, not sqrt * (
          var isFuncCall = prev.type === 'ident' && FUNCS[prev.v] && t.v === '(';
          if (!isFuncCall) out.push({ type: 'op', v: '*' });
        }
      }
      out.push(t);
    }
    return out;
  }

  /* ---------------- parser ---------------- */

  function parse(src) {
    var toks = withImplicit(tokenize(src));
    var pos = 0;

    function peek() { return toks[pos]; }
    function next() { return toks[pos++]; }
    function expect(v) {
      var t = next();
      if (!t || t.v !== v) throw new Error('expected ' + v);
      return t;
    }

    function expr() {
      var node = term();
      while (peek() && (peek().v === '+' || peek().v === '-')) {
        var op = next().v;
        node = { t: 'bin', op: op, a: node, b: term() };
      }
      return node;
    }

    function term() {
      var node = unary();
      while (peek() && (peek().v === '*' || peek().v === '/')) {
        var op = next().v;
        node = { t: 'bin', op: op, a: node, b: unary() };
      }
      return node;
    }

    function unary() {
      var t = peek();
      if (t && t.v === '-') { next(); return { t: 'neg', a: unary() }; }
      if (t && t.v === '+') { next(); return unary(); }
      return power();
    }

    function power() {
      var base = atom();
      if (peek() && peek().v === '^') {
        next();
        return { t: 'bin', op: '^', a: base, b: unary() };
      }
      return base;
    }

    function atom() {
      var t = next();
      if (!t) throw new Error('unexpected end');
      if (t.type === 'num') return { t: 'num', v: t.v };
      if (t.v === '(') {
        var inner = expr();
        expect(')');
        return inner;
      }
      if (t.type === 'ident') {
        var name = t.v;
        if (FUNCS[name] && peek() && peek().v === '(') {
          next();
          var arg = expr();
          expect(')');
          return { t: 'call', name: name, a: arg };
        }
        if (CONSTS[name] != null) return { t: 'num', v: CONSTS[name] };
        if (/^[a-z]$/.test(name)) return { t: 'var', name: name };
        throw new Error('unknown name "' + name + '"');
      }
      throw new Error('unexpected "' + t.v + '"');
    }

    var node = expr();
    if (pos < toks.length) throw new Error('unexpected "' + toks[pos].v + '"');
    return node;
  }

  function evaluate(node, env) {
    switch (node.t) {
      case 'num': return node.v;
      case 'var':
        if (Object.prototype.hasOwnProperty.call(env, node.name)) return env[node.name];
        // unknown single letter: treat it as the problem's variable (forgiving)
        if (env.__any === true) return env.__value;
        throw new Error('unknown variable');
      case 'neg': return -evaluate(node.a, env);
      case 'call': return FUNCS[node.name](evaluate(node.a, env));
      case 'bin': {
        var a = evaluate(node.a, env);
        var b = evaluate(node.b, env);
        switch (node.op) {
          case '+': return a + b;
          case '-': return a - b;
          case '*': return a * b;
          case '/': return a / b;
          case '^': return Math.pow(a, b);
        }
      }
    }
    throw new Error('bad node');
  }

  /* Remove a trailing "+ C" so the constant of integration is optional. */
  function stripConstant(s) {
    return String(s)
      .replace(/\s*\+\s*[cCkK]\s*$/, '')
      .replace(/\s*\+\s*[cC][0-9]\s*$/, '')
      .trim();
  }

  /* ---------------- tolerances ---------------- */

  function closeEnough(a, b) {
    return Math.abs(a - b) <= 3e-3 * Math.max(1, Math.abs(a), Math.abs(b));
  }

  function toleranceFor(spec) {
    if (spec.tol != null) return spec.tol;
    return Math.max(0.01, Math.abs(spec.value) * 0.005);
  }

  /* ---------------- number answers ---------------- */

  function checkNumber(text, spec) {
    var val;
    try {
      val = evaluate(parse(stripConstant(text)), {});
    } catch (err) {
      return { ok: false, invalid: true };
    }
    if (typeof val !== 'number' || !isFinite(val)) return { ok: false, invalid: true };
    return { ok: Math.abs(val - spec.value) <= toleranceFor(spec) };
  }

  /* ---------------- expression answers ---------------- */

  var SAMPLES_POSITIVE = [0.31, 0.47, 0.68, 0.93, 1.29, 1.41, 2.13, 2.71];
  var SAMPLES_ALL = [-2.37, -1.79, -1.13, -0.53, 0.37, 0.71, 1.19, 1.73, 2.29];

  function checkExpr(text, spec) {
    var variable = spec.variable || 'x';
    var body = stripConstant(text)
      .replace(/^\s*y\s*=\s*/, '')
      .replace(/^\s*f\s*\(\s*[a-zA-Z]\s*\)\s*=\s*/, '');

    var ast;
    try {
      ast = parse(body);
    } catch (err) {
      return { ok: false, invalid: true };
    }

    function mine(v) {
      return evaluate(ast, { __any: true, __value: v, x: v, t: v });
    }

    var pts = (spec.domain === 'positive') ? SAMPLES_POSITIVE : SAMPLES_ALL;
    var pairs = [];
    for (var i = 0; i < pts.length; i++) {
      var x = pts[i];
      var a, b;
      try {
        a = mine(x);
        b = spec.f(x);
      } catch (err) {
        continue;
      }
      if (!isFinite(a) || !isFinite(b)) continue;
      pairs.push({ x: x, a: a, b: b });
    }

    if (pairs.length < 3) return { ok: false, invalid: true, domain: true };

    if (spec.constantTol) {
      // compare differences, which ignores any added constant
      var ok = true;
      for (var j = 1; j < pairs.length; j++) {
        var da = pairs[j].a - pairs[0].a;
        var db = pairs[j].b - pairs[0].b;
        if (!closeEnough(da, db)) { ok = false; break; }
      }
      return { ok: ok };
    }

    for (var k = 0; k < pairs.length; k++) {
      if (!closeEnough(pairs[k].a, pairs[k].b)) return { ok: false };
    }
    return { ok: true };
  }

  /* ---------------- interval answers ---------------- */

  function endpoint(text) {
    var s = String(text).trim().replace(/\s+/g, '');
    if (!s) throw new Error('empty endpoint');
    if (/^-?(inf|infinity|\u221e)$/i.test(s)) return /^-/.test(s) ? -Infinity : Infinity;
    var v = evaluate(parse(s), {});
    if (typeof v !== 'number' || isNaN(v)) throw new Error('bad endpoint');
    return v;
  }

  function iv(lo, hi) { return { lo: lo, hi: hi }; }

  function parseInequalityPiece(p) {
    var m;
    var cmp = '(<=|>=|<|>)';
    // a < x < b   (or a <= x <= b)
    m = p.match(new RegExp('^(-?(?:inf|infinity)|[^<>=]+?)\\s*' + cmp + '\\s*x\\s*' + cmp + '\\s*(-?(?:inf|infinity)|[^<>=]+)$'));
    if (m) return iv(endpoint(m[1]), endpoint(m[4]));
    // x < b  /  x >= a
    m = p.match(new RegExp('^x\\s*' + cmp + '\\s*(-?(?:inf|infinity)|.+)$'));
    if (m) {
      var v1 = endpoint(m[2]);
      return /</.test(m[1]) ? iv(-Infinity, v1) : iv(v1, Infinity);
    }
    // a < x
    m = p.match(new RegExp('^(-?(?:inf|infinity)|.+?)\\s*' + cmp + '\\s*x$'));
    if (m) {
      var v2 = endpoint(m[1]);
      return /</.test(m[2]) ? iv(-Infinity, v2) : iv(v2, Infinity);
    }
    throw new Error('cannot read interval "' + p + '"');
  }

  function parseIntervalText(text) {
    var s = String(text)
      .replace(/\u2212|\u2013|\u2014/g, '-')
      .replace(/\u221e/g, 'inf')
      .replace(/infinity/gi, 'inf')
      .replace(/\u2264/g, '<=')
      .replace(/\u2265/g, '>=')
      .replace(/\u00b1/g, '')
      .replace(/\band\b/gi, '\u222a')
      .replace(/\bor\b/gi, '\u222a')
      .replace(/\bU\b/g, '\u222a')
      .replace(/\s+/g, ' ');

    var found = [];
    var bracketRe = /([\[(])\s*([^\[\](),]+?)\s*,\s*([^\[\](),]+?)\s*([\])])/g;
    var rest = s.replace(bracketRe, function (m, lb, lo, hi) {
      found.push(iv(endpoint(lo), endpoint(hi)));
      return ' ';
    });

    var pieces = rest.split(/\u222a|,/).map(function (x) { return x.trim(); })
      .filter(function (x) { return x.length > 0; });

    pieces.forEach(function (piece) {
      found.push(parseInequalityPiece(piece));
    });

    return found;
  }

  function sameEndpoint(a, b) {
    if (a === Infinity || b === Infinity) return a === b;
    if (a === -Infinity || b === -Infinity) return a === b;
    return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
  }

  function checkInterval(text, spec) {
    var got;
    try {
      got = parseIntervalText(text);
    } catch (err) {
      return { ok: false, invalid: true };
    }
    if (!got.length) return { ok: false, invalid: true };

    var want = spec.intervals.map(function (i) {
      return iv(i.lo, i.hi);
    });

    if (got.length !== want.length) return { ok: false };

    var used = got.map(function () { return false; });
    for (var i = 0; i < want.length; i++) {
      var hit = -1;
      for (var j = 0; j < got.length; j++) {
        if (used[j]) continue;
        if (sameEndpoint(want[i].lo, got[j].lo) && sameEndpoint(want[i].hi, got[j].hi)) {
          hit = j;
          break;
        }
      }
      if (hit === -1) return { ok: false };
      used[hit] = true;
    }
    return { ok: true };
  }

  /* ---------------- public API ---------------- */

  function check(text, spec) {
    var raw = (text == null) ? '' : String(text).trim();
    if (!raw) return { ok: false, empty: true };

    switch (spec.kind) {
      case 'number': return checkNumber(raw, spec);
      case 'expr': return checkExpr(raw, spec);
      case 'interval': return checkInterval(raw, spec);
      default: return { ok: false, invalid: true };
    }
  }

  /* Used by the generators' self-tests: evaluate a plain numeric string. */
  function valueOf(text) {
    return evaluate(parse(text), {});
  }

  global.MathCheck = {
    check: check,
    parse: parse,
    evaluate: evaluate,
    valueOf: valueOf,
    plainLatex: null
  };
})(window);
