/* Calc 1 Cram — screens, routing, and the practice engine. */
(function () {
  'use strict';

  var view = document.getElementById('view');
  var backBtn = document.getElementById('backBtn');
  var titleEl = document.getElementById('topTitle');
  var topRight = document.getElementById('topRight');

  var LEVELS = ['easy', 'medium', 'hard'];
  var LEVEL_LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
  var practiceStore = {};   // key -> practice instance (keeps the current problem across tabs)
  var mixedSession = { attempted: 0, correct: 0 };
  var prevRoute = null;     // where we came from, so a return trip can behave differently

  /* ---------------- tiny DOM helpers ---------------- */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function button(label, cls, onClick) {
    var b = el('button', cls || 'btn', label);
    b.type = 'button';
    if (onClick) b.addEventListener('click', onClick);
    return b;
  }

  function richPara(text, cls) {
    var d = el('div', cls || 'lesson__p');
    Tex.rich(d, text);
    return d;
  }

  /* ---------------- Delta, the little mascot ---------------- */

  var MASCOT_ART =
    '<svg class="mascot__art" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="deltaFill" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#84f2e0"/><stop offset="1" stop-color="#35c9b4"/>' +
      '</linearGradient></defs>' +
      '<path d="M32 8.6c2.3 0 4.4 1.2 5.6 3.2l17.2 29c1.2 2 1.2 4.4 0 6.4-1.2 2-3.2 3.2-5.5 3.2H14.7c-2.3 0-4.3-1.2-5.5-3.2-1.2-2-1.2-4.4 0-6.4l17.2-29C27.6 9.8 29.7 8.6 32 8.6z" fill="url(#deltaFill)" stroke="#0a2422" stroke-width="1.6"/>' +
      '<circle class="mascot__eye" cx="25" cy="35.5" r="3.3" fill="#07201e"/>' +
      '<circle class="mascot__eye" cx="39" cy="35.5" r="3.3" fill="#07201e"/>' +
      '<path d="M26.5 43.5c1.6 2 3.5 3 5.5 3s3.9-1 5.5-3" fill="none" stroke="#07201e" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="18.6" cy="41.5" r="2.5" fill="#ff9db4" opacity=".5"/>' +
      '<circle cx="45.4" cy="41.5" r="2.5" fill="#ff9db4" opacity=".5"/>' +
    '</svg>';

  var MASCOT_TIPS = {
    'related-rates': 'Relate, then differentiate, then substitute. In that order, every time.',
    'extrema-mvt': 'Check the endpoints — they are candidates too.',
    'curve-sketching': 'f′ says where to go. f″ says how it bends.',
    'optimization': 'One constraint, one substitution. Then it is just a max or a min.',
    'antiderivatives': 'Up one, divide by the new one, then + C.',
    'lhopital': '0/0 or ∞/∞ only — and differentiate top and bottom separately.'
  };

  function mascot(tip, small) {
    var wrap = el('div', 'mascot' + (small ? ' mascot--sm' : ''));
    var art = el('div', 'mascot__art-wrap');
    art.innerHTML = MASCOT_ART;
    wrap.appendChild(art);
    var bubble = el('div', 'mascot__bubble');
    bubble.appendChild(el('div', 'mascot__name', 'Delta'));
    bubble.appendChild(el('div', 'mascot__tip', tip));
    wrap.appendChild(bubble);
    return wrap;
  }

  function chrome(title, right, showBack) {
    titleEl.textContent = title;
    topRight.textContent = right || '';
    backBtn.hidden = !showBack;
  }

  /* ---------------- routing ---------------- */

  function route() {
    var raw = (location.hash || '').replace(/^#/, '');
    var parts = raw.split('/').filter(Boolean);
    if (parts[0] === 'topic' && parts[1]) {
      return { name: 'topic', id: parts[1], tab: parts[2] || 'learn' };
    }
    if (parts[0] === 'mixed') return { name: 'mixed' };
    if (parts[0] === 'formulas') return { name: 'formulas' };
    return { name: 'home' };
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function render() {
    var r = route();
    var prev = prevRoute;
    prevRoute = r;
    view.innerHTML = '';
    if (r.name === 'topic') renderTopic(r, prev);
    else if (r.name === 'mixed') renderMixed();
    else if (r.name === 'formulas') renderFormulas();
    else renderHome();
    window.scrollTo(0, 0);
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    chrome('Calc 1 Cram', '', false);

    var wrap = el('div', 'stack home');

    var hero = el('div', 'hero');
    hero.appendChild(el('div', 'hero__eyebrow', 'Final exam · tonight'));
    hero.appendChild(el('h1', null, 'Calculus 1, one last pass'));
    hero.appendChild(el('p', 'hero__sub',
      'Six topics. Learn the shortcut, then drill it until it is boring.'));
    hero.appendChild(el('p', 'hero__how', 'Pick a topic → Learn, Tricks, then Practice.'));
    wrap.appendChild(hero);

    /* difficulty */
    var diffCard = el('div', 'card');
    diffCard.appendChild(el('div', 'lesson__h', 'Practice difficulty'));
    var seg = el('div', 'seg');
    LEVELS.forEach(function (d) {
      var b = el('button', 'seg__btn', LEVEL_LABEL[d]);
      b.type = 'button';
      b.dataset.diff = d;
      b.setAttribute('aria-selected', String(State.difficulty === d));
      b.addEventListener('click', function () {
        State.setDifficulty(d);
        render();
      });
      seg.appendChild(b);
    });
    diffCard.appendChild(seg);
    diffCard.appendChild(el('p', 'answer__help', 'Default level. Change it inside any topic.'));
    wrap.appendChild(diffCard);

    /* mixed drill */
    var drill = el('button', 'topic');
    drill.type = 'button';
    drill.style.borderColor = '#2fc4b0';
    var drillTop = el('div', 'topic__top');
    drillTop.appendChild(el('div', 'topic__num', '★'));
    drillTop.appendChild(el('div', 'topic__name', 'Mixed drill — mini final'));
    drillTop.appendChild(el('div', 'topic__stat', 'random'));
    drill.appendChild(drillTop);
    drill.appendChild(el('div', 'topic__hook', 'Random topics, random difficulty, scored as you go.'));
    drill.addEventListener('click', function () { go('#/mixed'); });
    wrap.appendChild(drill);

    /* formula sheet */
    var sheet = el('button', 'topic');
    sheet.type = 'button';
    var sheetTop = el('div', 'topic__top');
    sheetTop.appendChild(el('div', 'topic__num', '≡'));
    sheetTop.appendChild(el('div', 'topic__name', 'Formula sheet'));
    sheetTop.appendChild(el('div', 'topic__stat', '2 min'));
    sheet.appendChild(sheetTop);
    sheet.appendChild(el('div', 'topic__hook', 'Everything worth memorizing, on one skimmable page.'));
    sheet.addEventListener('click', function () { go('#/formulas'); });
    wrap.appendChild(sheet);

    /* topics */
    wrap.appendChild(el('div', 'lesson__h', 'Topics'));
    TB.topics.forEach(function (topic, i) {
      wrap.appendChild(topicCard(topic, i + 1));
    });

    var overall = State.overall();
    if (overall.attempted > 0) {
      var line = el('div', 'footer-note',
        'All topics: ' + overall.correct + ' of ' + overall.attempted + ' correct on the first try.');
      wrap.appendChild(line);
    }
    wrap.appendChild(el('div', 'footer-note', 'Progress stays on this device.'));

    view.appendChild(wrap);
  }

  function topicCard(topic, num) {
    var stats = State.topicStats(topic.id);
    var pct = stats.attempted ? Math.round((100 * stats.correct) / stats.attempted) : 0;

    var card = el('button', 'topic');
    card.type = 'button';

    var top = el('div', 'topic__top');
    top.appendChild(el('div', 'topic__num', String(num)));
    top.appendChild(el('div', 'topic__name', topic.title));
    top.appendChild(el('div', 'topic__stat',
      stats.attempted ? stats.correct + '/' + stats.attempted + ' · ' + pct + '%' : 'not started'));
    card.appendChild(top);

    card.appendChild(el('div', 'topic__hook', topic.hook));

    var bar = el('div', 'bar');
    var fill = el('div', 'bar__fill');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    card.appendChild(bar);

    card.addEventListener('click', function () { go('#/topic/' + topic.id); });
    return card;
  }

  /* ---------------- topic screen ---------------- */

  var TABS = [
    ['learn', 'Learn'],
    ['tricks', 'Tricks'],
    ['example', 'Worked'],
    ['practice', 'Practice']
  ];

  function renderTopic(r, prev) {
    var topic = TB.byId(r.id);
    if (!topic) { go('#/'); return; }

    chrome(topic.title, '', true);

    var wrap = el('div');
    var tabs = el('div', 'tabs');
    TABS.forEach(function (pair) {
      var b = el('button', 'tabs__btn', pair[1]);
      b.type = 'button';
      b.setAttribute('aria-selected', String(r.tab === pair[0]));
      b.addEventListener('click', function () {
        go('#/topic/' + topic.id + '/' + pair[0]);
      });
      tabs.appendChild(b);
    });
    wrap.appendChild(tabs);

    var body = el('div', 'stack tab-' + r.tab);
    wrap.appendChild(body);
    view.appendChild(wrap);

    if (r.tab === 'tricks') renderTricks(body, topic);
    else if (r.tab === 'example') renderExamples(body, topic);
    else if (r.tab === 'practice') renderPracticeTab(body, topic, prev);
    else renderLearn(body, topic);
  }

  function renderLearn(host, topic) {
    var card = el('section', 'card');
    card.appendChild(el('h2', null, topic.title));
    card.appendChild(mascot(MASCOT_TIPS[topic.id] || 'Learn the recipe, then drill it until it is boring.'));
    host.appendChild(card);

    topic.lesson.forEach(function (block) {
      var c = el('section', 'card');
      if (block.h) c.appendChild(el('div', 'lesson__h', block.h));
      if (block.p) {
        block.p.forEach(function (text) { c.appendChild(richPara(text)); });
      }
      if (block.list) {
        var ul = el('ul', 'bullets');
        block.list.forEach(function (item) {
          var li = document.createElement('li');
          Tex.rich(li, item);
          ul.appendChild(li);
        });
        c.appendChild(ul);
      }
      if (block.tex) {
        var m = el('div', 'math-block');
        Tex.render(m, block.tex, true);
        c.appendChild(m);
      }
      host.appendChild(c);
    });

    if (topic.exam && topic.exam.length) {
      var note = el('div', 'examnote');
      var b = el('b', null, 'On the exam: ');
      note.appendChild(b);
      note.appendChild(document.createTextNode(topic.exam[0]));
      host.appendChild(note);
    }
  }

  function ruleGroup(title, items, kind, mark) {
    var card = el('section', 'card');
    card.appendChild(el('div', 'lesson__h', title));
    var list = el('div', 'rule-list');
    items.forEach(function (text) {
      var row = el('div', 'rule rule--' + kind);
      row.appendChild(el('div', 'rule__mark', mark));
      var body = el('div');
      Tex.rich(body, text);
      row.appendChild(body);
      list.appendChild(row);
    });
    card.appendChild(list);
    return card;
  }

  function renderTricks(host, topic) {
    var s = topic.shortcuts || {};
    var strip = el('div', 'mascot-strip');
    strip.appendChild(mascot('Cues first, then traps — the traps are where the points go.', true));
    host.appendChild(strip);
    if (s.cues) host.appendChild(ruleGroup('If you see this → do that', s.cues, 'cue', '→'));
    if (s.traps) host.appendChild(ruleGroup('Traps and lost points', s.traps, 'trap', '!'));
    if (s.memory) host.appendChild(ruleGroup('Memory aids', s.memory, 'mem', '★'));
  }

  function stepList(steps) {
    var ol = el('ol', 'steps');
    steps.forEach(function (step) {
      var li = el('li', 'step');
      var title = el('div', 'step__title');
      Tex.rich(title, step.title);
      li.appendChild(title);
      if (step.tex) {
        var m = el('div', 'math-block');
        Tex.render(m, step.tex, true);
        li.appendChild(m);
      }
      if (step.why) {
        var w = el('div', 'step__why');
        Tex.rich(w, step.why);
        li.appendChild(w);
      }
      ol.appendChild(li);
    });
    return ol;
  }

  function renderExamples(host, topic) {
    (topic.examples || []).forEach(function (ex) {
      var card = el('section', 'card');
      card.appendChild(el('h2', null, ex.title));
      var prompt = el('div', 'problem__prompt');
      prompt.style.marginTop = '8px';
      Tex.rich(prompt, ex.prompt);
      card.appendChild(prompt);

      var head = el('div', 'solution__head');
      head.style.marginTop = '16px';
      head.textContent = 'Every step, and why';
      card.appendChild(head);

      card.appendChild(stepList(ex.steps));
      host.appendChild(card);
    });

    if (topic.exam && topic.exam.length) {
      var note = el('div', 'examnote');
      var t = el('div', 'lesson__h', 'How this shows up on your exam');
      note.appendChild(t);
      var ul = el('ul', 'bullets');
      topic.exam.forEach(function (line) {
        var li = document.createElement('li');
        Tex.rich(li, line);
        ul.appendChild(li);
      });
      note.appendChild(ul);
      host.appendChild(note);
    }
  }

  /* ---------------- practice engine ---------------- */

  function createPractice(opts) {
    var host = el('div', 'practice');
    var st = {
      problem: null,
      graded: false,
      counted: false,
      difficulty: opts.difficulty || State.difficulty,
      statsEl: null
    };

    function pickProblem() {
      var topicId = opts.mode === 'mixed' ? Rand.pick(TB.topics).id : opts.topicId;
      var diff = opts.mode === 'mixed' ? Rand.pick(LEVELS) : st.difficulty;
      var topic = TB.byId(topicId);
      var gen = Rand.pick(topic.generators[diff]);
      var p = gen();
      p.__topic = topic;
      p.__diff = diff;
      return p;
    }

    function refreshStats() {
      if (!st.statsEl || opts.mode !== 'topic') return;
      var s = State.diffStats(opts.topicId, st.difficulty);
      st.statsEl.textContent = s.correct + '/' + s.attempted + ' correct first try';
    }

    function newProblem() {
      st.problem = pickProblem();
      st.graded = false;
      st.counted = false;
      draw();
    }

    function difficultyBlock() {
      var wrap = el('div', 'stack stack--tight');

      var seg = el('div', 'seg');
      LEVELS.forEach(function (d) {
        var b = el('button', 'seg__btn', LEVEL_LABEL[d]);
        b.type = 'button';
        b.dataset.diff = d;
        b.setAttribute('aria-selected', String(st.difficulty === d));
        b.addEventListener('click', function () {
          if (st.difficulty === d) return;
          st.difficulty = d;
          State.setDifficulty(d);
          newProblem();
        });
        seg.appendChild(b);
      });
      wrap.appendChild(seg);

      var line = el('div', 'scoreline');
      st.statsEl = el('span', null, '');
      line.appendChild(st.statsEl);
      wrap.appendChild(line);
      refreshStats();
      return wrap;
    }

    function placeholderFor(answer) {
      if (!answer) return '';
      if (answer.kind === 'interval') return 'e.g. (-inf, 2) U (3, inf)';
      if (answer.kind === 'expr') return 'e.g. 2x^3 - x + C';
      return 'e.g. 3/4 or 0.75';
    }

    function helpFor(answer) {
      if (!answer) return '';
      if (answer.kind === 'interval') return 'Type (-∞, 2) ∪ (3, ∞), or x > 3.';
      if (answer.kind === 'expr') return '^ powers · / fractions · sqrt( ) · ln( ). Decimals or fractions both fine.';
      return 'Fractions, decimals, or 3pi/2 all work.';
    }

    function insertAtCursor(input, text) {
      var start = input.selectionStart == null ? input.value.length : input.selectionStart;
      var end = input.selectionEnd == null ? input.value.length : input.selectionEnd;
      var v = input.value;
      input.value = v.slice(0, start) + text + v.slice(end);
      var pos = start + text.length;
      input.selectionStart = pos;
      input.selectionEnd = pos;
      input.focus();
    }

    function keyBar(input) {
      var bar = el('div', 'keys');
      var keys = ['x', '^', '/', '(', ')', 'π', 'sqrt(', 'ln(', '∪', '∞'];
      keys.forEach(function (k) {
        var b = el('button', 'key', k);
        b.type = 'button';
        b.addEventListener('click', function () {
          var insert = k === 'π' ? 'pi' : k;
          insertAtCursor(input, insert);
        });
        bar.appendChild(b);
      });
      return bar;
    }

    function draw() {
      host.innerHTML = '';
      var p = st.problem;

      if (opts.mode === 'topic') host.appendChild(difficultyBlock());

      var card = el('section', 'card');

      if (opts.mode === 'mixed') {
        var meta = el('div', 'practice__meta');
        meta.appendChild(el('span', 'pill pill--topic', p.__topic.title));
        meta.appendChild(el('span', 'pill pill--' + p.__diff, LEVEL_LABEL[p.__diff]));
        card.appendChild(meta);
      }

      var prompt = el('div', 'problem__prompt');
      Tex.rich(prompt, p.prompt);
      card.appendChild(prompt);

      if (p.hint) {
        var d = document.createElement('details');
        d.className = 'nudge';
        var s = document.createElement('summary');
        s.textContent = 'Need a nudge?';
        d.appendChild(s);
        d.appendChild(richPara(p.hint));
        card.appendChild(d);
      }

      var form = el('form', 'answer');
      var label = el('label', 'answer__label', 'Your answer');
      var input = document.createElement('input');
      input.className = 'answer__input';
      input.type = 'text';
      input.setAttribute('autocomplete', 'off');
      input.setAttribute('autocorrect', 'off');
      input.setAttribute('autocapitalize', 'off');
      input.setAttribute('spellcheck', 'false');
      input.setAttribute('enterkeyhint', 'go');
      input.setAttribute('aria-label', 'Your answer');
      input.placeholder = placeholderFor(p.answer);
      label.appendChild(input);

      form.appendChild(label);
      form.appendChild(el('div', 'answer__help', helpFor(p.answer)));
      form.appendChild(keyBar(input));

      var submit = button('Check answer', 'btn btn--primary btn--block');
      submit.type = 'submit';
      form.appendChild(submit);
      card.appendChild(form);

      var resultHost = el('div');
      card.appendChild(resultHost);
      host.appendChild(card);

      function showResult(ok) {
        input.disabled = true;
        submit.disabled = true;
        input.classList.add(ok ? 'answer__input--good' : 'answer__input--bad');

        var fb = el('div', 'feedback ' + (ok ? 'feedback--good' : 'feedback--bad'));
        fb.appendChild(el('div', 'feedback__title', ok ? 'Correct' : 'Not quite'));

        if (ok) {
          fb.appendChild(el('div', 'feedback__body',
            'That is the answer. The full reasoning is below' + (p.trap ? ', plus the trap to watch for.' : '.')));
        } else {
          var body = el('div', 'feedback__body');
          body.appendChild(document.createTextNode('The answer is '));
          var ans = el('span');
          var tex = p.answerTex || (p.answer && p.answer.value != null ? String(Fmt.tex(p.answer.value)) : '');
          if (tex) Tex.render(ans, tex, false);
          body.appendChild(ans);
          body.appendChild(document.createTextNode('. Here is how to get there.'));
          fb.appendChild(body);
        }
        resultHost.appendChild(fb);

        var sol = el('div', 'solution');
        var head = el('div', 'solution__head', 'Step-by-step solution');
        sol.appendChild(head);
        sol.appendChild(stepList(p.solution));
        resultHost.appendChild(sol);

        if (p.trap) {
          var trap = el('div', 'trap');
          var b = el('b', null, 'Watch out: ');
          trap.appendChild(b);
          Tex.rich(trap, p.trap);
          resultHost.appendChild(trap);
        }

        var actions = el('div', 'btn-row');
        actions.style.marginTop = '16px';
        actions.appendChild(button('Try this one again', 'btn', function () {
          st.graded = false;
          draw();
          var again = host.querySelector('.answer__input');
          if (again) again.focus();
        }));
        actions.appendChild(button('New problem', 'btn btn--primary', function () {
          newProblem();
        }));
        resultHost.appendChild(actions);
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (st.graded) return;
        var raw = input.value.trim();
        if (!raw) {
          input.focus();
          input.classList.add('answer__input--bad');
          setTimeout(function () { input.classList.remove('answer__input--bad'); }, 700);
          return;
        }

        var res = MathCheck.check(raw, p.answer);
        var ok = !!res.ok;

        if (!st.counted) {
          st.counted = true;
          State.record(p.__topic.id, p.__diff, ok);
          refreshStats();
          if (opts.onGrade) opts.onGrade(ok, p);
        }
        st.graded = true;
        showResult(ok);
      });

      if (opts.onDraw) opts.onDraw(p);
    }

    newProblem();

    return {
      host: host,
      reset: newProblem,
      isGraded: function () { return st.graded; }
    };
  }

  function renderPracticeTab(host, topic, prev) {
    var key = 'topic:' + topic.id;
    var practice = practiceStore[key];
    if (!practice) {
      practice = createPractice({
        mode: 'topic',
        topicId: topic.id,
        difficulty: State.difficulty
      });
      practiceStore[key] = practice;
    }
    /* arriving from outside the topic starts on an unanswered problem;
       flipping between this topic's tabs keeps what is on screen */
    var sameTopic = prev && prev.name === 'topic' && prev.id === topic.id;
    if (practice.isGraded() && !sameTopic) practice.reset();

    /* keep the segment in step with the level chosen on the home screen */
    var want = practice.host.querySelector('.seg__btn[data-diff="' + State.difficulty + '"]');
    if (want && want.getAttribute('aria-selected') !== 'true') want.click();

    host.appendChild(practice.host);
  }

  /* ---------------- mixed drill ---------------- */

  function renderMixed() {
    chrome('Mixed drill', '', true);
    mixedSession = { attempted: 0, correct: 0 };

    var wrap = el('div', 'stack mixed');

    var intro = el('section', 'card');
    intro.appendChild(el('h2', null, 'Mini final'));
    intro.appendChild(el('p', 'hero__sub',
      'Random topic, random level, scored as you go. Answer honestly.'));
    var line = el('div', 'scoreline');
    var score = el('span', 'scoreline__num', '0 / 0');
    line.appendChild(score);
    line.appendChild(el('span', null, 'this session'));
    intro.appendChild(line);
    wrap.appendChild(intro);

    var slot = el('div');
    wrap.appendChild(slot);

    var practice = createPractice({
      mode: 'mixed',
      onGrade: function (ok) {
        mixedSession.attempted += 1;
        if (ok) mixedSession.correct += 1;
        score.textContent = mixedSession.correct + ' / ' + mixedSession.attempted;
      }
    });
    slot.appendChild(practice.host);

    wrap.appendChild(button('Back to all topics', 'btn btn--block', function () { go('#/'); }));
    view.appendChild(wrap);
  }

  /* ---------------- formula sheet ---------------- */

  function renderFormulas() {
    chrome('Formula sheet', '', true);

    var wrap = el('div', 'stack formulas');
    var intro = el('section', 'card');
    intro.appendChild(el('h2', null, 'Two-minute skim'));
    intro.appendChild(el('p', 'hero__sub', 'If you only reread one thing before class, reread this.'));
    intro.appendChild(mascot('Read it once out loud. That is the whole sheet.', true));
    wrap.appendChild(intro);

    FORMULAS.forEach(function (section) {
      var card = el('section', 'card');
      card.appendChild(el('div', 'lesson__h', section.title));
      section.items.forEach(function (item) {
        var row = el('div', 'formula');
        row.appendChild(el('div', 'formula__label', item.label));
        var m = el('div', 'math-block');
        Tex.render(m, item.tex, true);
        row.appendChild(m);
        card.appendChild(row);
      });
      wrap.appendChild(card);
    });

    view.appendChild(wrap);
  }

  /* ---------------- boot ---------------- */

  backBtn.addEventListener('click', function () { go('#/'); });
  window.addEventListener('hashchange', render);

  if (!location.hash) location.hash = '#/';
  render();

  /* expose for debugging in the console */
  window.CalcApp = { render: render, go: go };
})();
