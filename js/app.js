(function () {
  "use strict";

  const STORE_KEY = "daa-lms-progress-v1";
  const THEME_KEY = "daa-lms-theme";
  const LETTERS = ["A", "B", "C", "D"];
  const lessons = (window.LESSONS || []).slice();
  const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.prototype.slice.call((root || document).querySelectorAll(selector));

  const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

  const ICONS = {
    grid:
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    check:
      '<svg class="nav-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    checkCircle:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.3 2.3 4.7-4.7"/></svg>',
    clock:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    quiz:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 9a3 3 0 1 1 4.3 2.7c-.8.4-1.3 1.1-1.3 2.1v.2"/><circle cx="12" cy="18" r="0.6" fill="currentColor" stroke="none"/><rect x="3" y="3" width="18" height="18" rx="4"/></svg>',
    bulb:
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z"/></svg>'
  };

  const state = { lessons: {} };
  let route = { type: "overview" };
  let hasRendered = false;

  function safeGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      return;
    }
  }

  function loadProgress() {
    const raw = safeGet(STORE_KEY);
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && parsed.lessons) {
        state.lessons = parsed.lessons;
      }
    } catch (error) {
      state.lessons = {};
    }
  }

  function saveProgress() {
    safeSet(STORE_KEY, JSON.stringify({ lessons: state.lessons }));
  }

  function peek(id) {
    const entry = state.lessons[id];
    return entry && typeof entry === "object"
      ? entry
      : { answers: {}, completed: false, score: 0 };
  }

  function ensure(id) {
    if (!state.lessons[id] || typeof state.lessons[id] !== "object") {
      state.lessons[id] = { answers: {}, completed: false, score: 0 };
    }
    if (!state.lessons[id].answers) state.lessons[id].answers = {};
    return state.lessons[id];
  }

  function answersOf(id) {
    return peek(id).answers || {};
  }

  function isComplete(id) {
    return !!peek(id).completed;
  }

  function answeredCount(id) {
    return Object.keys(answersOf(id)).length;
  }

  function correctCount(lesson, answers) {
    return lesson.questions.reduce((total, question, index) => {
      return total + (answers[index] === question.answer ? 1 : 0);
    }, 0);
  }

  function completedCount() {
    return lessons.filter((lesson) => isComplete(lesson.id)).length;
  }

  function coursePercent() {
    return lessons.length ? Math.round((completedCount() / lessons.length) * 100) : 0;
  }

  function hasStarted() {
    return lessons.some((lesson) => answeredCount(lesson.id) > 0);
  }

  function nextLesson() {
    return lessons.find((lesson) => !isComplete(lesson.id)) || lessons[0];
  }

  function totalQuestions() {
    return lessons.reduce((total, lesson) => total + lesson.questions.length, 0);
  }

  function totalMinutes() {
    return lessons.reduce((total, lesson) => {
      const match = String(lesson.duration || "").match(/\d+/);
      return total + (match ? Number(match[0]) : 0);
    }, 0);
  }

  function reconcile() {
    let changed = false;
    lessons.forEach((lesson) => {
      const entry = state.lessons[lesson.id];
      if (!entry) return;
      if (!entry.answers) {
        entry.answers = {};
        changed = true;
      }
      const answered = Object.keys(entry.answers).length;
      if (answered >= lesson.questions.length) {
        const score = correctCount(lesson, entry.answers);
        if (!entry.completed || entry.score !== score) {
          entry.completed = true;
          entry.score = score;
          changed = true;
        }
      }
    });
    if (changed) saveProgress();
  }

  function toArray(value) {
    if (value === null || value === undefined) return [];
    return Array.isArray(value) ? value : [value];
  }

  function fmt(value) {
    if (value === null || value === undefined) return "";
    const codes = [];
    let text = esc(value).replace(/`([^`]+)`/g, function (match, code) {
      codes.push(code);
      return "\u0000" + (codes.length - 1) + "\u0000";
    });
    text = text
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");
    return text.replace(/\u0000(\d+)\u0000/g, function (match, index) {
      return "<code>" + codes[Number(index)] + "</code>";
    });
  }

  function paragraphs(body) {
    return toArray(body)
      .map((paragraph) => "<p>" + fmt(paragraph) + "</p>")
      .join("");
  }

  function calloutBlock(section) {
    const variant = section.variant || "note";
    const icons = { key: "\u2605", note: "i", tip: "\u2713", warn: "!" };
    return (
      '<div class="callout ' +
      esc(variant) +
      '"><div class="co-icon" aria-hidden="true">' +
      (icons[variant] || "i") +
      "</div><div>" +
      (section.title ? "<h4>" + fmt(section.title) + "</h4>" : "") +
      paragraphs(section.body) +
      "</div></div>"
    );
  }

  function exampleBlock(section) {
    return (
      '<div class="example">' +
      (section.title ? "<h4>" + fmt(section.title) + "</h4>" : "") +
      paragraphs(section.body) +
      "</div>"
    );
  }

  function codeBlock(section) {
    return (
      '<div class="code-block"><div class="code-head"><span>' +
      esc(section.label || "Code") +
      "</span></div><pre><code>" +
      esc(section.code || "") +
      "</code></pre></div>"
    );
  }

  function listBlock(section) {
    const tag = section.ordered ? "ol" : "ul";
    const items = (section.items || [])
      .map((item) => "<li>" + fmt(item) + "</li>")
      .join("");
    return '<div class="prose"><' + tag + ">" + items + "</" + tag + "></div>";
  }

  function stepsBlock(section) {
    const items = (section.items || [])
      .map((item, index) => {
        const title = typeof item === "string" ? item : item.title;
        const body = typeof item === "string" ? "" : item.body;
        return (
          '<div class="step-item"><div class="step-marker">' +
          (index + 1) +
          "</div><div>" +
          (title ? "<h4>" + fmt(title) + "</h4>" : "") +
          (body ? "<p>" + fmt(body) + "</p>" : "") +
          "</div></div>"
        );
      })
      .join("");
    return '<div class="step-list">' + items + "</div>";
  }

  function tableBlock(section) {
    const head = section.head || [];
    const rows = section.rows || [];
    const headHtml = head.length
      ? "<thead><tr>" +
        head.map((cell) => "<th>" + fmt(cell) + "</th>").join("") +
        "</tr></thead>"
      : "";
    const bodyHtml =
      "<tbody>" +
      rows
        .map(
          (row) =>
            "<tr>" + row.map((cell) => "<td>" + fmt(cell) + "</td>").join("") + "</tr>"
        )
        .join("") +
      "</tbody>";
    const caption = section.caption
      ? '<div class="table-caption">' + fmt(section.caption) + "</div>"
      : "";
    return (
      '<div class="table-wrap"><table>' +
      headHtml +
      bodyHtml +
      "</table>" +
      caption +
      "</div>"
    );
  }

  function compareColumn(column) {
    return (
      '<div class="compare-col"><h4>' +
      fmt(column.title) +
      "</h4><ul>" +
      (column.items || []).map((item) => "<li>" + fmt(item) + "</li>").join("") +
      "</ul></div>"
    );
  }

  function compareBlock(section) {
    return (
      '<div class="compare">' +
      compareColumn(section.left || {}) +
      compareColumn(section.right || {}) +
      "</div>"
    );
  }

  function diagramBlock(section) {
    let svg = "";
    try {
      if (window.DIAGRAMS && typeof window.DIAGRAMS[section.key] === "function") {
        svg = window.DIAGRAMS[section.key]();
      }
    } catch (error) {
      svg = "";
    }
    if (!svg) {
      svg = '<p class="muted">Diagram unavailable.</p>';
    }
    return (
      '<figure class="figure"><div class="diagram-scroll">' +
      svg +
      "</div>" +
      (section.caption ? "<figcaption>" + fmt(section.caption) + "</figcaption>" : "") +
      "</figure>"
    );
  }

  function renderSections(lesson) {
    let number = 0;
    return lesson.sections
      .map((section) => {
        if (section.type === "callout") return calloutBlock(section);
        if (section.type === "example") return exampleBlock(section);
        if (section.type === "code") return codeBlock(section);

        let inner = "";
        if (section.type === "text") inner = '<div class="prose">' + paragraphs(section.body) + "</div>";
        else if (section.type === "list") inner = listBlock(section);
        else if (section.type === "steps") inner = stepsBlock(section);
        else if (section.type === "table") inner = tableBlock(section);
        else if (section.type === "compare") inner = compareBlock(section);
        else if (section.type === "diagram") inner = diagramBlock(section);

        if (!section.title) {
          return '<section class="guide-section">' + inner + "</section>";
        }

        number += 1;
        return (
          '<section class="guide-section" id="section-' +
          number +
          '"><div class="guide-section-head"><span class="guide-num">' +
          number +
          "</span><h2>" +
          fmt(section.title) +
          "</h2></div>" +
          inner +
          "</section>"
        );
      })
      .join("");
  }

  function completionFact(lesson) {
    const entry = peek(lesson.id);
    const answered = answeredCount(lesson.id);
    if (entry.completed) {
      return '<span class="fact done" id="completion-fact">' + ICONS.checkCircle + "Completed</span>";
    }
    return (
      '<span class="fact" id="completion-fact">' +
      ICONS.clock +
      (answered ? answered + " of " + lesson.questions.length + " answered" : "Not started") +
      "</span>"
    );
  }

  function refreshCompletionFact(lesson) {
    const current = document.getElementById("completion-fact");
    if (!current) return;
    const temp = document.createElement("div");
    temp.innerHTML = completionFact(lesson);
    current.replaceWith(temp.firstElementChild);
  }

  function explanation(question, chosen) {
    if (chosen === question.answer) {
      return '<span class="verdict ok">Correct.</span> ' + fmt(question.explain);
    }
    return (
      '<span class="verdict no">Not quite.</span> The correct answer is <strong>' +
      LETTERS[question.answer] +
      ". " +
      fmt(question.options[question.answer]) +
      "</strong>. " +
      fmt(question.explain)
    );
  }

  function questionCard(question, index, chosen) {
    const answered = chosen !== undefined;
    const correct = answered && chosen === question.answer;
    const cardClass =
      "q-card" + (answered ? (correct ? " answered-correct" : " answered-wrong") : "");
    const options = question.options
      .map((option, optionIndex) => {
        let optionClass = "q-option";
        if (answered) {
          if (optionIndex === question.answer) optionClass += " correct";
          else if (optionIndex === chosen) optionClass += " wrong";
        }
        return (
          '<button type="button" class="' +
          optionClass +
          '" data-opt="' +
          optionIndex +
          '"' +
          (answered ? " disabled" : "") +
          '><span class="opt-key">' +
          LETTERS[optionIndex] +
          "</span><span>" +
          fmt(option) +
          "</span></button>"
        );
      })
      .join("");
    return (
      '<div class="' +
      cardClass +
      '" data-q="' +
      index +
      '"><div class="q-top"><span class="q-num">' +
      (index + 1) +
      '</span><div class="q-text">' +
      fmt(question.q) +
      '</div></div><div class="q-options" role="group" aria-label="Question ' +
      (index + 1) +
      ' options">' +
      options +
      '</div><div class="q-explain' +
      (answered ? " show" : "") +
      '">' +
      (answered ? explanation(question, chosen) : "") +
      "</div></div>"
    );
  }

  function quizScore(lesson) {
    const entry = peek(lesson.id);
    return correctCount(lesson, entry.answers || {});
  }

  function finishBlock(lesson, score) {
    const total = lesson.questions.length;
    const percent = total ? Math.round((score / total) * 100) : 0;
    const next = lessons[lessons.indexOf(lesson) + 1];
    const href = next ? "#/lesson/" + next.id : "#/";
    const label = next ? "Next lesson" : "Back to overview";
    const remark =
      percent >= 80
        ? "Strong result."
        : percent >= 50
        ? "Solid start."
        : "Worth another pass.";
    return (
      '<div class="quiz-finish"><div><h3>Lesson complete</h3><p>You scored <strong>' +
      score +
      " / " +
      total +
      "</strong> (" +
      percent +
      "%). " +
      remark +
      '</p></div><div class="hero-actions"><button class="btn btn-ghost btn-sm" type="button" data-retry="' +
      lesson.id +
      '">Retry quiz</button><a class="btn btn-primary btn-sm" href="' +
      href +
      '">' +
      label +
      "</a></div></div>"
    );
  }

  function quizBlock(lesson) {
    const entry = peek(lesson.id);
    const answers = entry.answers || {};
    const answered = Object.keys(answers).length;
    const total = lesson.questions.length;
    const cards = lesson.questions
      .map((question, index) => questionCard(question, index, answers[index]))
      .join("");
    return (
      '<section class="quiz" id="quiz"><div class="quiz-head"><div><h2>Practice quiz</h2><p>Answer all ' +
      total +
      " questions. Your score is saved automatically in this browser.</p></div><div class=\"quiz-score\"><strong id=\"quiz-score\" aria-live=\"polite\">" +
      quizScore(lesson) +
      " / " +
      total +
      "</strong><span>correct</span></div></div>" +
      '<div class="quiz-list">' +
      cards +
      '</div><div id="quiz-footer">' +
      (answered === total ? finishBlock(lesson, quizScore(lesson)) : "") +
      "</div></section>"
    );
  }

  function lessonNav(lesson) {
    const index = lessons.indexOf(lesson);
    const previous = lessons[index - 1];
    const next = lessons[index + 1];
    const left = previous
      ? '<a href="#/lesson/' +
        previous.id +
        '"><span class="ln-label">Previous</span><span class="ln-title">\u2190 ' +
        esc(previous.title) +
        "</span></a>"
      : "";
    const right = next
      ? '<a class="next" href="#/lesson/' +
        next.id +
        '"><span class="ln-label">Next</span><span class="ln-title">' +
        esc(next.title) +
        " \u2192</span></a>"
      : '<a class="next" href="#/"><span class="ln-label">Finished</span><span class="ln-title">Back to overview \u2192</span></a>';
    return '<nav class="lesson-nav" aria-label="Lesson navigation">' + left + right + "</nav>";
  }

  function renderLesson(lesson) {
    const outcomes = lesson.outcomes
      .map((outcome) => "<li>" + fmt(outcome) + "</li>")
      .join("");
    const takeaways = lesson.takeaways
      .map((takeaway) => "<li>" + ICONS.checkCircle + "<span>" + fmt(takeaway) + "</span></li>")
      .join("");
    const main = $("#main");
    main.innerHTML =
      '<article class="lesson"><header class="lesson-head"><span class="eyebrow">Lesson ' +
      lesson.id +
      " \u00b7 " +
      esc(lesson.tag) +
      "</span><h1>" +
      esc(lesson.title) +
      '</h1><p class="lesson-lede">' +
      fmt(lesson.summary) +
      '</p><div class="lesson-facts"><span class="fact">' +
      ICONS.clock +
      esc(lesson.duration) +
      '</span><span class="fact">' +
      ICONS.quiz +
      lesson.questions.length +
      " questions</span>" +
      completionFact(lesson) +
      "</div></header>" +
      '<section class="outcomes"><h2>Learning outcomes</h2><ul>' +
      outcomes +
      "</ul></section>" +
      '<div class="big-idea"><div class="bi-icon" aria-hidden="true">' +
      ICONS.bulb +
      '</div><div><h2>Big idea</h2><p>' +
      fmt(lesson.bigIdea) +
      "</p></div></div>" +
      '<div class="lesson-body">' +
      renderSections(lesson) +
      "</div>" +
      '<section class="recap"><h2>Key takeaways</h2><ul>' +
      takeaways +
      "</ul></section>" +
      quizBlock(lesson) +
      lessonNav(lesson) +
      "</article>";
  }

  function ringBlock(percent) {
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference * (1 - percent / 100);
    return (
      '<div class="ring-wrap"><svg class="ring" width="132" height="132" viewBox="0 0 132 132" aria-hidden="true"><circle class="ring-bg" cx="66" cy="66" r="' +
      radius +
      '" fill="none" stroke-width="9"/><circle class="ring-fg" cx="66" cy="66" r="' +
      radius +
      '" fill="none" stroke-width="9" stroke-dasharray="' +
      circumference.toFixed(2) +
      '" stroke-dashoffset="' +
      offset.toFixed(2) +
      '"/></svg><div class="ring-label"><div><strong>' +
      percent +
      "%</strong><span>Complete</span></div></div></div>"
    );
  }

  function statusPill(lesson) {
    const entry = peek(lesson.id);
    if (entry.completed) return '<span class="status-pill done">Completed</span>';
    if (answeredCount(lesson.id) > 0) return '<span class="status-pill active">In progress</span>';
    return '<span class="status-pill">Not started</span>';
  }

  function lessonCard(lesson) {
    return (
      '<a class="lesson-card" href="#/lesson/' +
      lesson.id +
      '"><div class="lesson-card-top"><span class="lesson-badge"><span class="dot"></span>Lesson ' +
      lesson.id +
      " \u00b7 " +
      esc(lesson.tag) +
      "</span>" +
      statusPill(lesson) +
      "</div><h3>" +
      esc(lesson.title) +
      "</h3><p>" +
      fmt(lesson.summary) +
      '</p><div class="lesson-card-foot"><span>' +
      esc(lesson.duration) +
      "</span><span>" +
      lesson.questions.length +
      " questions</span></div></a>"
    );
  }

  function renderOverview() {
    const done = completedCount();
    const percent = coursePercent();
    const next = nextLesson();
    const hours = (totalMinutes() / 60).toFixed(1).replace(/\.0$/, "");
    const main = $("#main");
    main.innerHTML =
      '<section class="hero"><div class="hero-grid"><div><span class="eyebrow">ICS 2301 \u00b7 JKUAT</span><h1>Design and Analysis of Algorithms</h1><p>Work through ten guided lessons on the ideas behind efficient algorithms: recurrence relations, trees, hashing, complexity, sorting, searching, algorithm design strategies and NP-completeness. Study the diagrams, check your understanding with ten questions per lesson, and track your progress as you go.</p><div class="hero-actions"><a class="btn btn-primary" href="#/lesson/' +
      next.id +
      '">' +
      (done === 0 ? "Start course" : done === lessons.length ? "Review course" : "Continue learning") +
      '</a><a class="btn btn-ghost" href="#/lesson/1">Browse lessons</a></div><div class="hero-meta"><div class="hero-stat"><strong>' +
      lessons.length +
      "</strong><span>Lessons</span></div><div class=\"hero-stat\"><strong>" +
      totalQuestions() +
      "</strong><span>Practice questions</span></div><div class=\"hero-stat\"><strong>~" +
      hours +
      " h</strong><span>Guided study</span></div><div class=\"hero-stat\"><strong>" +
      done +
      " / " +
      lessons.length +
      "</strong><span>Completed</span></div></div></div>" +
      ringBlock(percent) +
      '</div></section><div class="section-head"><div><h2>Course outline</h2><p>Ten lessons, each ending with a short quiz.</p></div><span class="small muted">' +
      percent +
      '% complete</span></div><div class="lesson-grid">' +
      lessons.map(lessonCard).join("") +
      '</div><div class="callout note"><div class="co-icon" aria-hidden="true">i</div><div><h4>How this course works</h4><p>Read each guided lesson, study the diagrams, then answer the quiz at the end. A lesson is marked complete when all of its questions have been answered, and your progress is stored locally in this browser.</p></div></div>';
  }

  function parseHash() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#\/lesson\/(\d+)\/?$/);
    if (match) {
      const id = Number(match[1]);
      if (byId.has(id)) return { type: "lesson", id: id };
    }
    return { type: "overview" };
  }

  function setBreadcrumb(label) {
    const breadcrumb = $("#breadcrumb");
    if (!breadcrumb) return;
    breadcrumb.innerHTML =
      '<span>Course</span><span class="crumb-sep">/</span><span class="crumb-current">' +
      esc(label) +
      "</span>";
  }

  function renderNav() {
    const nav = $("#sidebar-nav");
    if (!nav) return;
    const overviewActive = route.type === "overview";
    const links = lessons
      .map((lesson) => {
        const active = route.type === "lesson" && route.id === lesson.id;
        const done = isComplete(lesson.id);
        return (
          '<a class="nav-link' +
          (active ? " active" : "") +
          (done ? " done" : "") +
          '" href="#/lesson/' +
          lesson.id +
          '"' +
          (active ? ' aria-current="page"' : "") +
          '><span class="num">' +
          lesson.id +
          '</span><span class="nav-title">' +
          esc(lesson.title) +
          "</span>" +
          ICONS.check +
          "</a>"
        );
      })
      .join("");
    nav.innerHTML =
      '<a class="nav-link' +
      (overviewActive ? " active" : "") +
      '" href="#/"' +
      (overviewActive ? ' aria-current="page"' : "") +
      '><span class="num">' +
      ICONS.grid +
      '</span><span class="nav-title">Course overview</span></a><div class="nav-group-label">Lessons</div>' +
      links;
  }

  function updateGlobal() {
    const percent = coursePercent();
    const label = $("#sidebar-progress-label");
    const bar = $("#sidebar-progress-bar");
    if (label) label.textContent = percent + "%";
    if (bar) bar.style.width = percent + "%";

    const button = $("#continue-btn");
    if (button) {
      const next = nextLesson();
      const allDone = completedCount() === lessons.length;
      button.href = "#/lesson/" + next.id;
      button.textContent = allDone ? "Review course" : hasStarted() ? "Continue" : "Start course";
    }
  }

  function render() {
    route = parseHash();
    renderNav();
    updateGlobal();

    if (route.type === "lesson") {
      const lesson = byId.get(route.id);
      setBreadcrumb("Lesson " + lesson.id + " \u00b7 " + lesson.title);
      renderLesson(lesson);
      document.title = "Lesson " + lesson.id + ": " + lesson.title + " \u2014 ICS 2301";
    } else {
      setBreadcrumb("Overview");
      renderOverview();
      document.title = "Design & Analysis of Algorithms \u2014 ICS 2301";
    }

    closeMenu();
    window.scrollTo(0, 0);
    if (hasRendered) {
      const main = $("#main");
      if (main) main.focus({ preventScroll: true });
    } else {
      hasRendered = true;
    }
  }

  function onHashChange() {
    const hash = window.location.hash;
    if (hash && hash !== "#/" && !/^#\/lesson\/\d+\/?$/.test(hash)) return;
    render();
  }

  function applyAnswer(card, question, chosen) {
    const correct = chosen === question.answer;
    card.classList.add(correct ? "answered-correct" : "answered-wrong");
    $$(".q-option", card).forEach((option, index) => {
      option.disabled = true;
      if (index === question.answer) option.classList.add("correct");
      if (index === chosen && !correct) option.classList.add("wrong");
    });
    const explain = $(".q-explain", card);
    if (explain) {
      explain.innerHTML = explanation(question, chosen);
      explain.classList.add("show");
    }
  }

  function updateQuizScore(lesson) {
    const score = document.getElementById("quiz-score");
    if (score) score.textContent = quizScore(lesson) + " / " + lesson.questions.length;
  }

  function handleOption(button) {
    if (route.type !== "lesson") return;
    const card = button.closest(".q-card");
    if (!card) return;
    const lesson = byId.get(route.id);
    if (!lesson) return;
    const index = Number(card.dataset.q);
    const question = lesson.questions[index];
    const chosen = Number(button.dataset.opt);
    const entry = ensure(lesson.id);
    if (entry.answers[index] !== undefined) return;

    entry.answers[index] = chosen;
    saveProgress();
    applyAnswer(card, question, chosen);
    updateQuizScore(lesson);

    if (Object.keys(entry.answers).length === lesson.questions.length) {
      entry.completed = true;
      entry.score = correctCount(lesson, entry.answers);
      saveProgress();
      const footer = document.getElementById("quiz-footer");
      if (footer) footer.innerHTML = finishBlock(lesson, entry.score);
      renderNav();
      updateGlobal();
    }
    refreshCompletionFact(lesson);
  }

  function handleRetry(button) {
    const id = Number(button.getAttribute("data-retry"));
    const lesson = byId.get(id);
    if (!lesson) return;
    const entry = ensure(id);
    entry.answers = {};
    entry.completed = false;
    entry.score = 0;
    saveProgress();
    const scrollY = window.scrollY;
    renderLesson(lesson);
    window.scrollTo(0, scrollY);
    renderNav();
    updateGlobal();
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const button = $("#theme-toggle");
    if (!button) return;
    const label = $(".theme-label", button);
    if (label) label.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    button.setAttribute("aria-pressed", String(theme === "dark"));
    button.setAttribute("title", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }

  function initTheme() {
    const stored = safeGet(THEME_KEY);
    if (stored === "light" || stored === "dark") {
      applyTheme(stored);
      return;
    }
    const prefersDark =
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    safeSet(THEME_KEY, next);
  }

  function setMenu(open) {
    const sidebar = $("#sidebar");
    const backdrop = $("#sidebar-backdrop");
    const button = $("#menu-btn");
    if (!sidebar) return;
    sidebar.classList.toggle("open", open);
    if (backdrop) backdrop.hidden = !open;
    if (button) button.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  function closeMenu() {
    setMenu(false);
  }

  function initEvents() {
    const themeButton = $("#theme-toggle");
    if (themeButton) themeButton.addEventListener("click", toggleTheme);

    const menuButton = $("#menu-btn");
    if (menuButton) {
      menuButton.addEventListener("click", function () {
        const sidebar = $("#sidebar");
        setMenu(!(sidebar && sidebar.classList.contains("open")));
      });
    }

    const backdrop = $("#sidebar-backdrop");
    if (backdrop) backdrop.addEventListener("click", closeMenu);

    const printButton = $("#print-btn");
    if (printButton) printButton.addEventListener("click", function () {
      window.print();
    });

    document.addEventListener("click", function (event) {
      const navLink = event.target.closest("#sidebar-nav a");
      if (navLink) closeMenu();

      const option = event.target.closest(".q-option");
      if (option) {
        handleOption(option);
        return;
      }

      const retry = event.target.closest("[data-retry]");
      if (retry) handleRetry(retry);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  loadProgress();
  reconcile();
  initTheme();
  initEvents();
  render();
})();
