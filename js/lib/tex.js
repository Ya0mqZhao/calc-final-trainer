/* Math rendering: KaTeX when available, readable plain text when not. */
(function (global) {
  'use strict';

  function katexReady() {
    return !global.__katexFailed &&
      typeof global.katex !== 'undefined' &&
      global.katex &&
      typeof global.katex.render === 'function';
  }

  /* Turn LaTeX into something a human can read without KaTeX. */
  function plain(tex) {
    var s = String(tex);

    // \frac{a}{b} and \dfrac / \tfrac, innermost first
    var fracRe = /\\(?:d|t)?frac\{([^{}]*)\}\{([^{}]*)\}/g;
    var guard = 0;
    while (fracRe.test(s) && guard < 30) {
      fracRe.lastIndex = 0;
      s = s.replace(fracRe, function (m, a, b) { return '(' + a + ')/(' + b + ')'; });
      guard++;
    }

    s = s.replace(/\\sqrt\[([^\]]*)\]\{([^{}]*)\}/g, 'root$1($2)')
         .replace(/\\sqrt\{([^{}]*)\}/g, 'sqrt($1)')
         .replace(/\\text\{([^{}]*)\}/g, '$1')
         .replace(/\\mathrm\{([^{}]*)\}/g, '$1')
         .replace(/\\operatorname\{([^{}]*)\}/g, '$1')
         .replace(/\\left|\\right|\\!|\\,|\\;|\\:|\\ /g, '')
         .replace(/\\\\/g, '\n')
         .replace(/\\cdot/g, '·')
         .replace(/\\times/g, '×')
         .replace(/\\div/g, '÷')
         .replace(/\\pm/g, '±')
         .replace(/\\mp/g, '∓')
         .replace(/\\pi/g, 'π')
         .replace(/\\theta/g, 'θ')
         .replace(/\\infty/g, '∞')
         .replace(/\\to/g, '→')
         .replace(/\\le(q)?/g, '≤')
         .replace(/\\ge(q)?/g, '≥')
         .replace(/\\ne(q)?/g, '≠')
         .replace(/\\approx/g, '≈')
         .replace(/\\Longrightarrow|\\Rightarrow/g, '⇒')
         .replace(/\\cup/g, '∪')
        .replace(/\\int/g, '∫')
         .replace(/\\lim_?/g, 'lim ')
         .replace(/\\sum/g, 'Σ')
         .replace(/\\Delta/g, 'Δ')
         .replace(/\\prime/g, '′')
         .replace(/\\ln/g, 'ln')
         .replace(/\\log/g, 'log')
         .replace(/\\sin/g, 'sin')
         .replace(/\\cos/g, 'cos')
         .replace(/\\tan/g, 'tan')
         .replace(/\\sec/g, 'sec')
         .replace(/\\csc/g, 'csc')
         .replace(/\\cot/g, 'cot')
         .replace(/\\arcsin/g, 'arcsin')
         .replace(/\\arccos/g, 'arccos')
         .replace(/\\arctan/g, 'arctan')
         .replace(/\\e\^/g, 'e^');

    s = s.replace(/\^\{([^{}]*)\}/g, '^$1')
         .replace(/_\{([^{}]*)\}/g, '_$1')
         .replace(/\\[,;!: ]/g, ' ')
         .replace(/\\([a-zA-Z]+)/g, '$1')
         .replace(/[{}]/g, '');

    return s.replace(/\s+/g, ' ').trim();
  }

  function renderInto(el, tex, display) {
    if (katexReady()) {
      try {
        global.katex.render(tex, el, {
          displayMode: !!display,
          throwOnError: false,
          strict: false,
          output: 'html'
        });
        return el;
      } catch (err) {
        /* fall through to plain text */
      }
    }
    el.classList.add('math-plain');
    el.textContent = plain(tex);
    return el;
  }

  function makeMath(tex, display, inlineTag) {
    var node = document.createElement(inlineTag || (display ? 'div' : 'span'));
    node.className = display ? 'math-block' : 'math-inline';
    renderInto(node, tex, display);
    return node;
  }

  /* Parse **bold** segments inside a plain chunk of text. */
  function appendText(parent, text) {
    var parts = String(text).split(/(\*\*[^*]+\*\*)/g);
    parts.forEach(function (part) {
      if (!part) return;
      if (part.slice(0, 2) === '**' && part.slice(-2) === '**') {
        var b = document.createElement('strong');
        b.textContent = part.slice(2, -2);
        parent.appendChild(b);
      } else {
        parent.appendChild(document.createTextNode(part));
      }
    });
  }

  /* Render a string that may contain $inline$ and $$display$$ math. */
  function rich(host, text) {
    host.innerHTML = '';
    var src = String(text || '');
    var re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
    var last = 0;
    var m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) appendText(host, src.slice(last, m.index));
      if (m[1] != null) host.appendChild(makeMath(m[1].trim(), true));
      else host.appendChild(makeMath(m[2].trim(), false));
      last = re.lastIndex;
    }
    if (last < src.length) appendText(host, src.slice(last));
    return host;
  }

  global.Tex = {
    render: renderInto,
    rich: rich,
    plain: plain,
    available: katexReady
  };
})(window);
