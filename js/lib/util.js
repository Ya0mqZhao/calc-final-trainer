/* Small shared helpers: randomness, formatting, topic registry. */
(function (global) {
  'use strict';

  /* ---------- randomness ---------- */

  var Rand = {
    int: function (min, max) {
      return Math.floor(Math.random() * (max - min + 1)) + min;
    },
    pick: function (list) {
      return list[Math.floor(Math.random() * list.length)];
    },
    sign: function () {
      return Math.random() < 0.5 ? -1 : 1;
    },
    // random integer, never 0
    nz: function (min, max) {
      var v = 0;
      while (v === 0) v = Rand.int(min, max);
      return v;
    },
    shuffle: function (list) {
      var a = list.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    }
  };

  /* ---------- formatting ---------- */

  var Fmt = {
    /* plain decimal string, trailing zeros trimmed */
    plain: function (n, dp) {
      if (typeof n !== 'number' || !isFinite(n)) return String(n);
      var d = (dp == null) ? 3 : dp;
      return String(Number(n.toFixed(d)));
    },

    /* LaTeX for a number: integers plain, simple fractions stacked, else 3 decimals */
    tex: function (n, dp) {
      if (typeof n !== 'number' || !isFinite(n)) return '\\text{undefined}';
      if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
      for (var d = 2; d <= 12; d++) {
        var num = n * d;
        if (Math.abs(num - Math.round(num)) < 1e-9) {
          var k = Math.round(num);
          return '\\frac{' + (k < 0 ? '-' : '') + Math.abs(k) + '}{' + d + '}';
        }
      }
      var s = Number(n.toFixed(dp == null ? 3 : dp));
      return String(s);
    },

    /* Builds a LaTeX polynomial from [coef, power] pairs, e.g. [[1,3],[-3,2],[2,0]] */
    poly: function (terms, v) {
      var name = v || 'x';
      var list = terms.map(function (t) {
        return Array.isArray(t) ? { c: t[0], p: t[1] } : t;
      }).filter(function (t) {
        return Math.abs(t.c) > 1e-12;
      }).sort(function (a, b) { return b.p - a.p; });

      if (!list.length) return '0';

      var out = '';
      list.forEach(function (t, i) {
        var neg = t.c < 0;
        var ac = Math.abs(t.c);
        var sign = i === 0 ? (neg ? '-' : '') : (neg ? ' - ' : ' + ');
        var coef;
        if (t.p === 0) coef = Fmt.tex(ac);
        else if (Math.abs(ac - 1) < 1e-12) coef = '';
        else coef = Fmt.tex(ac);

        var pow = '';
        if (t.p === 1) pow = name;
        else if (t.p > 1) pow = name + '^{' + t.p + '}';

        out += sign + coef + pow;
      });
      return out;
    }
  };

  /* ---------- problem-building helpers ---------- */

  var Q = {
    /* one solution step: short title, optional LaTeX, why it is legal/useful */
    step: function (title, tex, why) {
      return { title: title, tex: tex || '', why: why || '' };
    }
  };

  /* ---------- topic registry ---------- */

  var TB = {
    topics: [],
    register: function (topic) {
      this.topics.push(topic);
      return topic;
    },
    byId: function (id) {
      for (var i = 0; i < this.topics.length; i++) {
        if (this.topics[i].id === id) return this.topics[i];
      }
      return null;
    },
    indexOf: function (id) {
      for (var i = 0; i < this.topics.length; i++) {
        if (this.topics[i].id === id) return i;
      }
      return -1;
    }
  };

  global.Rand = Rand;
  global.Fmt = Fmt;
  global.Q = Q;
  global.TB = TB;
})(window);
