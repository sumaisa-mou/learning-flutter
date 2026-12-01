import { lessons, findLesson } from "./lessons.js";
import { done, next, later, freeIdeas } from "./roadmap.js";
import { runChecks } from "./checker.js";
import { esc, fmt, highlight } from "./format.js";
import { loadProgress, saveProgress, resetProgress, isLessonDone } from "./progress.js";

const app = document.querySelector("#app");
const codeCache = new Map();
let progress = loadProgress();
let copyRegistry = [];
let renderToken = 0;

const DARTPAD_NOTE =
  "DartPad-এ `package:flutter/material.dart` ব্যবহার হয়, তাই কপির সময় import আমরা নিজেই বদলে দিই। তোমার প্রজেক্টে `package:material_ui/material_ui.dart` থাকবে।";

async function loadCode(lesson, file) {
  const key = `${lesson.id}/${file}`;

  if (!codeCache.has(key)) {
    const response = await fetch(`content/lessons/${key}`);

    if (!response.ok) {
      throw new Error(`ফাইল লোড হয়নি: ${key}`);
    }

    codeCache.set(key, await response.text());
  }

  return codeCache.get(key);
}

function forDartPad(code) {
  return code.replaceAll("package:material_ui/material_ui.dart", "package:flutter/material.dart");
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function registerCopy(text) {
  copyRegistry.push(text);
  return copyRegistry.length - 1;
}

function codeBlock(code, caption, { dartpad = false, fragment = false } = {}) {
  const copyId = registerCopy(code);
  const padId = registerCopy(forDartPad(code));

  const buttons = [`<button class="chip" data-copy="${copyId}">কপি</button>`];

  if (dartpad && !fragment) {
    buttons.push(`<button class="chip" data-copy="${padId}" data-open-dartpad>DartPad-এর জন্য কপি</button>`);
  }

  return `
    <figure class="code">
      ${caption ? `<figcaption>${fmt(caption)}</figcaption>` : ""}
      <pre><code>${highlight(code)}</code></pre>
      <div class="code-actions">${buttons.join("")}</div>
    </figure>`;
}

function percent() {
  const finished = lessons.filter((lesson) => isLessonDone(progress, lesson.id)).length;
  return { finished, total: lessons.length, value: Math.round((finished / lessons.length) * 100) };
}

function renderHome() {
  const stats = percent();

  const cards = lessons
    .map((lesson) => {
      const quiz = progress.quiz[lesson.id];
      const challenge = progress.challenge[lesson.id];
      const complete = quiz && challenge;

      return `
        <a class="card lesson-card ${complete ? "complete" : ""}" href="#/lesson/${lesson.id}">
          <span class="num">${lesson.no}</span>
          <h3>${esc(lesson.title)}</h3>
          <p>${fmt(lesson.summary)}</p>
          <div class="meta">
            <span>${lesson.minutes} মিনিট</span>
            <span class="pill ${quiz ? "ok" : ""}">কুইজ ${quiz ? "✓" : "–"}</span>
            <span class="pill ${challenge ? "ok" : ""}">অনুশীলন ${challenge ? "✓" : "–"}</span>
          </div>
        </a>`;
    })
    .join("");

  app.innerHTML = `
    <section class="hero">
      <h1>নিজের হাতে Flutter শেখো</h1>
      <p>
        তোমার <strong>RoomAnchor</strong> অ্যাপে যা যা ব্যবহার হচ্ছে, ঠিক সেগুলোই এখানে ধাপে ধাপে বাংলায়।
        প্রতিটা পাঠে আছে ব্যাখ্যা (Laravel/React-এর সাথে তুলনা সহ), তোমার প্রজেক্টের কোন ফাইলে এটা আছে তার ঠিকানা,
        কুইজ, আর নিজে কোড টাইপ করে যাচাই করার অনুশীলন।
      </p>
      <div class="progress" role="progressbar" aria-valuenow="${stats.value}" aria-valuemin="0" aria-valuemax="100">
        <div class="bar" style="width:${stats.value}%"></div>
      </div>
      <p class="muted">${stats.finished}/${stats.total} পাঠ সম্পূর্ণ (কুইজ আর অনুশীলন দুটোই পাস করলে সম্পূর্ণ)</p>
      <div class="hero-actions">
        <a class="btn primary" href="#/lesson/${lessons.find((l) => !isLessonDone(progress, l.id))?.id ?? lessons[0].id}">
          ${stats.finished === 0 ? "শুরু করো" : "যেখানে থেমেছিলে সেখান থেকে চালাও"}
        </a>
        <a class="btn" href="#/practice">নিজে প্র্যাকটিস</a>
        <a class="btn" href="#/roadmap">আমার প্রজেক্টের পথচিত্র</a>
      </div>
    </section>
    <section class="grid">${cards}</section>
    <p class="muted center"><button class="link" data-reset>অগ্রগতি মুছে নতুন করে শুরু</button></p>`;
}

function renderRoadmap() {
  const doneItems = done.map((item) => `<li>${esc(item)}</li>`).join("");

  const nextItems = next
    .map(
      (item) => `
      <li class="road-item">
        <strong>${esc(item.title)}</strong>
        <span>${fmt(item.why)}</span>
        <span class="chips">
          ${item.lessons
            .map((id) => {
              const lesson = findLesson(id);
              return `<a class="chip link-chip" href="#/lesson/${id}">${lesson.no}. ${esc(lesson.title)}</a>`;
            })
            .join("")}
        </span>
      </li>`,
    )
    .join("");

  app.innerHTML = `
    <h1>আমার প্রজেক্টের পথচিত্র</h1>
    <p class="muted">
      যা শেষ হয়েছে তা তোমার git ইতিহাস (শেষ commit) থেকে, আর যা বাকি আছে তা <code>CLAUDE.md</code>-এর Release 1 screen map থেকে নেওয়া।
      কোন screen-এর জন্য কোন পাঠ কাজে লাগবে সেই মিলটা আমার সুপারিশ।
    </p>
    <h2>শেষ হয়েছে</h2>
    <ul class="done-list">${doneItems}</ul>
    <h2>এরপর বানানোর screen</h2>
    <ol class="road">${nextItems}</ol>
    <h2>তারপর</h2>
    <ul>${later.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

async function renderLesson(id) {
  const lesson = findLesson(id);

  if (!lesson) {
    app.innerHTML = `<p>এই পাঠ পাওয়া যায়নি। <a href="#/">তালিকায় ফিরে যাও</a>।</p>`;
    return;
  }

  const token = renderToken;
  let sectionsHtml = "";

  for (const [index, section] of lesson.sections.entries()) {
    const paras = section.paras.map((text) => `<p>${fmt(text)}</p>`).join("");
    const analogy = section.analogy ? `<aside class="analogy"><strong>তুলনা:</strong> ${fmt(section.analogy)}</aside>` : "";
    let code = "";

    if (section.code) {
      const text = await loadCode(lesson, section.code.file);
      code = codeBlock(text, section.code.caption, { dartpad: lesson.dartpad, fragment: section.code.fragment });
    }

    sectionsHtml += `<section class="lesson-section"><h2>${index + 1}. ${esc(section.title)}</h2>${paras}${analogy}${code}</section>`;
  }

  if (token !== renderToken) {
    return;
  }

  const refs = lesson.projectRefs
    .map((ref) => `<li><code>${esc(ref.file)}</code><span>${fmt(ref.note)}</span></li>`)
    .join("");

  const index = lessons.indexOf(lesson);
  const prev = lessons[index - 1];
  const nextLesson = lessons[index + 1];

  app.innerHTML = `
    <p class="crumb"><a href="#/">← সব পাঠ</a></p>
    <header class="lesson-head">
      <span class="num big">${lesson.no}</span>
      <div>
        <h1>${esc(lesson.title)}</h1>
        <p class="muted">${lesson.minutes} মিনিট · ${fmt(lesson.summary)}</p>
      </div>
    </header>
    <section class="refs">
      <h2>তোমার প্রজেক্টে এটা কোথায়</h2>
      <ul>${refs}</ul>
      <p class="muted small">ফাইলের নাম <code>pms-mobile</code> ফোল্ডারের ভেতরের। "পড়িনি" লেখা ফাইল আমি খুলে দেখিনি, তাই বিষয়বস্তু নিজে মিলিয়ে নাও।</p>
    </section>
    ${sectionsHtml}
    ${lesson.dartpad ? `<p class="muted small">${fmt(DARTPAD_NOTE)}</p>` : `<p class="muted small">এই পাঠের কোড DartPad-এ চলবে না (package লাগে)। <code>README.md</code>-তে scratch প্রজেক্টে চালানোর নিয়ম আছে।</p>`}
    <section class="lesson-section">
      <h2>কুইজ</h2>
      <div id="quiz"></div>
    </section>
    <section class="lesson-section">
      <h2>অনুশীলন: নিজে লেখো</h2>
      <div id="challenge" class="challenge"></div>
    </section>
    <nav class="pager">
      ${prev ? `<a class="btn" href="#/lesson/${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
      ${nextLesson ? `<a class="btn primary" href="#/lesson/${nextLesson.id}">${esc(nextLesson.title)} →</a>` : `<a class="btn primary" href="#/practice">নিজে প্র্যাকটিস →</a>`}
    </nav>`;

  mountQuiz(document.querySelector("#quiz"), lesson);
  await mountChallenge(document.querySelector("#challenge"), lesson, {});
}

function mountQuiz(root, lesson) {
  const answers = new Array(lesson.quiz.length).fill(null);

  const render = () => {
    const finished = answers.every((answer) => answer !== null);
    const score = answers.filter((answer, index) => answer === lesson.quiz[index].answer).length;

    const questions = lesson.quiz
      .map((item, qi) => {
        const answered = answers[qi] !== null;
        const correct = answers[qi] === item.answer;

        const options = item.options
          .map((option, oi) => {
            let state = "";

            if (answered && oi === item.answer) {
              state = "right";
            } else if (answered && oi === answers[qi]) {
              state = "wrong";
            }

            return `<button class="opt ${state}" data-q="${qi}" data-o="${oi}" ${answered ? "disabled" : ""}>${fmt(option)}</button>`;
          })
          .join("");

        const why = answered
          ? `<p class="why ${correct ? "ok" : "no"}">${correct ? "✓ ঠিক। " : "✗ ভুল। "}${fmt(item.why)}</p>`
          : "";

        return `<div class="q"><p class="q-text">${qi + 1}. ${fmt(item.q)}</p><div class="opts">${options}</div>${why}</div>`;
      })
      .join("");

    let summary = "";

    if (finished) {
      const perfect = score === lesson.quiz.length;
      summary = `<p class="result ${perfect ? "ok" : "no"}">${score}/${lesson.quiz.length} ঠিক। ${
        perfect ? "দারুণ, কুইজ পাস!" : "ব্যাখ্যাগুলো পড়ে আবার চেষ্টা করো।"
      } ${perfect ? "" : '<button class="btn" data-retry>আবার চেষ্টা</button>'}</p>`;
    }

    root.innerHTML = questions + summary;

    if (finished && score === lesson.quiz.length && !progress.quiz[lesson.id]) {
      progress.quiz[lesson.id] = true;
      saveProgress(progress);
    }
  };

  root.addEventListener("click", (event) => {
    const option = event.target.closest(".opt");

    if (option) {
      answers[Number(option.dataset.q)] = Number(option.dataset.o);
      render();
      return;
    }

    if (event.target.closest("[data-retry]")) {
      answers.fill(null);
      render();
    }
  });

  render();
}

async function mountChallenge(root, lesson, { blank = false } = {}) {
  const challenge = lesson.challenge;
  const [starter, solution] = await Promise.all([
    loadCode(lesson, challenge.starter),
    loadCode(lesson, challenge.solution),
  ]);

  let attempts = 0;

  root.innerHTML = `
    <h3>${esc(challenge.title)}</h3>
    <p>${fmt(challenge.task)}</p>
    <label class="blank-toggle"><input type="checkbox" data-blank ${blank ? "checked" : ""} /> শুরুর কোড ছাড়া, পুরো নিজে লিখব</label>
    <textarea class="editor" spellcheck="false" autocapitalize="off" autocomplete="off" rows="16"></textarea>
    <div class="actions">
      <button class="btn primary" data-act="check">যাচাই করো</button>
      <button class="btn" data-act="reset">রিসেট</button>
      <button class="btn" data-act="solution" disabled>সমাধান দেখো</button>
      ${lesson.dartpad ? '<button class="btn" data-act="pad">DartPad-এর জন্য কপি</button>' : ""}
    </div>
    <div class="results" hidden></div>
    <div class="solution" hidden></div>
    <p class="muted small">
      এই যাচাই তোমার কোডের <strong>গঠন</strong> দেখে (প্যাটার্ন মিলিয়ে), কোড চালায় না। সব ✓ পেলে কোডটা DartPad বা তোমার প্রজেক্টে
      বসিয়ে <code>flutter analyze</code> চালিয়ে নিশ্চিত হও। আমরা প্রতিটা সমাধান আলাদাভাবে Flutter 3.50.1-এ কম্পাইল করে যাচাই করেছি।
    </p>`;

  const editor = root.querySelector(".editor");
  const results = root.querySelector(".results");
  const solutionBox = root.querySelector(".solution");
  const solutionButton = root.querySelector('[data-act="solution"]');
  const blankToggle = root.querySelector("[data-blank]");

  const resetEditor = () => {
    editor.value = blankToggle.checked ? "" : starter;
  };

  resetEditor();

  editor.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      event.preventDefault();
      const { selectionStart, selectionEnd, value } = editor;
      editor.value = `${value.slice(0, selectionStart)}  ${value.slice(selectionEnd)}`;
      editor.selectionStart = editor.selectionEnd = selectionStart + 2;
    }
  });

  blankToggle.addEventListener("change", resetEditor);

  root.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-act]");

    if (!button) {
      return;
    }

    const action = button.dataset.act;

    if (action === "reset") {
      resetEditor();
      results.hidden = true;
      return;
    }

    if (action === "pad") {
      const ok = await copyText(forDartPad(editor.value));
      button.textContent = ok ? "কপি হয়েছে ✓" : "কপি হয়নি";
      window.open("https://dartpad.dev/", "_blank", "noopener");
      return;
    }

    if (action === "solution") {
      solutionBox.hidden = false;
      solutionBox.innerHTML = `<h4>সমাধান (একটা সম্ভাব্য সঠিক উত্তর)</h4>${codeBlock(solution, "", { dartpad: lesson.dartpad })}<p class="muted small">তোমারটা ভিন্ন হলেও ঠিক হতে পারে। যাচাই করো বোতাম আসল মানদণ্ড।</p>`;
      return;
    }

    if (action === "check") {
      attempts += 1;
      solutionButton.disabled = false;

      const outcome = runChecks(editor.value, challenge.checks);
      const passed = outcome.filter((item) => item.ok).length;
      const allPassed = passed === outcome.length;

      const rows = outcome
        .map(
          (item) => `
          <li class="${item.ok ? "ok" : "no"}">
            <span>${item.ok ? "✓" : "✗"} ${fmt(item.desc)}</span>
            ${item.ok ? "" : `<em>ইঙ্গিত: ${fmt(item.hint)}</em>`}
          </li>`,
        )
        .join("");

      results.hidden = false;
      results.innerHTML = `
        <p class="result ${allPassed ? "ok" : "no"}">${
          allPassed
            ? "সব যাচাই পাস! এবার কোডটা DartPad বা প্রজেক্টে বসিয়ে চালিয়ে দেখো।"
            : `${passed}/${outcome.length} যাচাই পাস। ✗ চিহ্নিতগুলো ঠিক করো (চেষ্টা ${attempts})।`
        }</p>
        <ul class="checks">${rows}</ul>`;

      if (allPassed && !progress.challenge[lesson.id]) {
        progress.challenge[lesson.id] = true;
        saveProgress(progress);
      }
    }
  });
}

async function renderPractice() {
  const options = lessons
    .map((lesson) => `<option value="${lesson.id}">${lesson.no}. ${esc(lesson.challenge.title)}</option>`)
    .join("");

  const ideas = freeIdeas
    .map((idea) => `<li><strong>${fmt(idea.title)}</strong><span>${fmt(idea.body)}</span></li>`)
    .join("");

  let scratch = "";

  try {
    scratch = localStorage.getItem("learning-flutter-scratch") ?? "";
  } catch {
    scratch = "";
  }

  app.innerHTML = `
    <h1>নিজে প্র্যাকটিস</h1>
    <p class="muted">এখানে কোনো ইঙ্গিত ছাড়া, শুরুর কোড ছাড়া নিজে লেখার জায়গা। ভুল হলে যাচাই বোতাম বলে দেবে কোথায়।</p>

    <section class="lesson-section">
      <h2>১. অনুশীলন-ব্যাংক (শুরুর কোড ছাড়া)</h2>
      <label class="picker">অনুশীলন বেছে নাও:
        <select id="picker">${options}</select>
      </label>
      <div id="challenge" class="challenge"></div>
    </section>

    <section class="lesson-section">
      <h2>২. ফ্রি খাতা আর DartPad</h2>
      <p>যা খুশি লিখে পরীক্ষা করো। নিচের খাতায় কোড লিখলে এই ব্রাউজারে থেকে যায়। <strong>আসল চালানোর জন্য</strong> DartPad ব্যবহার করো (Flutter widget-ও চলে)।</p>
      <textarea id="scratch" class="editor" spellcheck="false" rows="12" placeholder="এখানে Dart কোড লেখো...">${esc(scratch)}</textarea>
      <div class="actions">
        <button class="btn" id="copy-scratch">DartPad-এর জন্য কপি</button>
        <a class="btn" href="https://dartpad.dev/" target="_blank" rel="noopener">DartPad নতুন ট্যাবে খোলো</a>
      </div>
      <iframe class="dartpad" title="DartPad" src="https://dartpad.dev/?embed=true&theme=light" loading="lazy"></iframe>
      <p class="muted small">iframe না খুললে উপরের বোতামে নতুন ট্যাবে খোলো। ${fmt(DARTPAD_NOTE)}</p>
    </section>

    <section class="lesson-section">
      <h2>৩. তোমার প্রজেক্টের জন্য নিজে বানানোর ধারণা</h2>
      <p>এগুলো আমরা যাচাই করব না। নিজের প্রজেক্টে লেখো, <code>flutter analyze</code> আর <code>flutter test</code> চালাও। আটকালে error-এর লেখা বা screenshot আমাকে দাও।</p>
      <ul class="ideas">${ideas}</ul>
    </section>`;

  const picker = document.querySelector("#picker");

  const load = async () => {
    const lesson = findLesson(picker.value);
    const current = document.querySelector("#challenge");
    const fresh = current.cloneNode(false);
    current.replaceWith(fresh);
    await mountChallenge(fresh, lesson, { blank: true });
  };

  picker.addEventListener("change", load);
  await load();

  const scratchArea = document.querySelector("#scratch");

  scratchArea.addEventListener("input", () => {
    try {
      localStorage.setItem("learning-flutter-scratch", scratchArea.value);
    } catch {
      return;
    }
  });

  document.querySelector("#copy-scratch").addEventListener("click", async (event) => {
    const ok = await copyText(forDartPad(scratchArea.value));
    event.target.textContent = ok ? "কপি হয়েছে ✓" : "কপি হয়নি";
  });
}

async function route() {
  renderToken += 1;
  copyRegistry = [];
  progress = loadProgress();
  window.scrollTo(0, 0);

  const [, page, id] = (location.hash.replace(/^#/, "") || "/").split("/");

  try {
    if (page === "lesson") {
      await renderLesson(id);
    } else if (page === "roadmap") {
      renderRoadmap();
    } else if (page === "practice") {
      await renderPractice();
    } else {
      renderHome();
    }
  } catch (error) {
    app.innerHTML = `<p class="error">কিছু একটা ভুল হয়েছে: ${esc(error.message)}</p><p>পাতাটা রিফ্রেশ করো, বা <code>npm run dev</code> দিয়ে লোকাল সার্ভার চালিয়ে খোলো (ফাইল সরাসরি <code>file://</code>-এ খুললে কনটেন্ট লোড হয় না)।</p>`;
  }

  document.querySelectorAll(".topbar nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === (location.hash || "#/"));
  });
}

document.addEventListener("click", async (event) => {
  const copy = event.target.closest("[data-copy]");

  if (copy) {
    const ok = await copyText(copyRegistry[Number(copy.dataset.copy)]);
    const original = copy.textContent;
    copy.textContent = ok ? "কপি হয়েছে ✓" : "কপি হয়নি";
    setTimeout(() => (copy.textContent = original), 1500);
    return;
  }

  if (event.target.closest("[data-reset]") && confirm("সব অগ্রগতি মুছে যাবে। নিশ্চিত?")) {
    resetProgress();
    progress = loadProgress();
    renderHome();
  }
});

window.addEventListener("hashchange", route);
route();
