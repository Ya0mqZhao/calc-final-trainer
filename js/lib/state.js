/* Progress stored on this device only. Safe if localStorage is unavailable. */
(function (global) {
  'use strict';

  var KEY = 'calc1cram.v1';

  function blank() {
    return { v: 1, difficulty: 'easy', progress: {} };
  }

  function load() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (!raw) return blank();
      var data = JSON.parse(raw);
      if (!data || data.v !== 1) return blank();
      if (!data.progress) data.progress = {};
      if (!data.difficulty) data.difficulty = 'easy';
      return data;
    } catch (err) {
      return blank();
    }
  }

  var data = load();

  function save() {
    try {
      global.localStorage.setItem(KEY, JSON.stringify(data));
    } catch (err) {
      /* private mode / file:// restrictions: keep working in memory */
    }
  }

  var LEVELS = ['easy', 'medium', 'hard'];

  function bucket(topicId, diff) {
    var topic = data.progress[topicId];
    if (!topic) {
      topic = data.progress[topicId] = {};
    }
    var b = topic[diff];
    if (!b) b = topic[diff] = { a: 0, c: 0 };
    return b;
  }

  var State = {
    get difficulty() { return data.difficulty; },

    setDifficulty: function (d) {
      if (LEVELS.indexOf(d) === -1) return;
      data.difficulty = d;
      save();
    },

    /* one record per problem: attempted on first submit, correct only if first try */
    record: function (topicId, diff, correct) {
      var b = bucket(topicId, diff);
      b.a += 1;
      if (correct) b.c += 1;
      save();
    },

    topicStats: function (topicId) {
      var t = data.progress[topicId] || {};
      var a = 0, c = 0;
      LEVELS.forEach(function (d) {
        if (t[d]) { a += t[d].a; c += t[d].c; }
      });
      return { attempted: a, correct: c };
    },

    diffStats: function (topicId, diff) {
      var t = data.progress[topicId] || {};
      var b = t[diff];
      return b ? { attempted: b.a, correct: b.c } : { attempted: 0, correct: 0 };
    },

    overall: function () {
      var a = 0, c = 0, self = this;
      TB.topics.forEach(function (topic) {
        var s = self.topicStats(topic.id);
        a += s.attempted;
        c += s.correct;
      });
      return { attempted: a, correct: c };
    }
  };

  global.State = State;
})(window);
