const noteList = document.getElementById("note-list");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const noteStatus = document.getElementById("note-status");
const quizBox = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
const deleteBtn = document.getElementById("delete-note");
const generateBtn = document.getElementById("generate");
const themeToggle = document.getElementById("theme-toggle");
const welcome = document.getElementById("welcome");
const welcomeText = document.getElementById("welcome-text");
const recentNotes = document.getElementById("recent-notes");
const todayEl = document.getElementById("today");

const translations = {
  tr: {
    newNote: "Yeni not",
    notes: "Notlar",
    headlineStart: "Notunu yaz,",
    headlineEnd: "quiz’e çevir.",
    note: "Not",
    delete: "Sil",
    title: "Başlık",
    content: "İçerik",
    titlePlaceholder: "Başlığını yaz",
    contentPlaceholder: "Notunu veya sorunu yaz.",
    generate: "Soru üret",
    quizPick: "Bir not seç ve soru üret.",
    welcomeTitle: "Çalışmaya başla",
    welcomeEmpty: "Soldan yeni not yaz, sonra soru üret.",
    welcomeContinue: "Kaldığın yerden devam et veya yeni bir not yaz.",
    noNotes: "Henüz not yok",
    notesLoadFailed: "Notlar yüklenemedi",
    deleteNote: "{title} notunu sil",
    deleteFailed: "Not silinemedi.",
    quizSaveFirst: "Notunu yaz, sonra soru üret.",
    openFailed: "Not açılamadı.",
    noQuestions: "Bu not için henüz soru yok.",
    questionsFailed: "Sorular alınamadı.",
    needTitleContent: "Başlık ve içerik gerekli.",
    saveFailed: "Not kaydedilemedi.",
    saving: "Kaydediliyor…",
    saved: "Kaydedildi.",
    saveFirst: "Önce başlık ve içerik yaz.",
    correctAnswer: "Doğru cevap",
    generating: "Sorular hazırlanıyor…",
    generateFailed: "Sorular üretilemedi.",
    questionsReady: "Sorular hazır.",
    correct: "Doğru",
    wrong: "Yanlış",
    themeToLight: "Açık temaya geç",
    themeToDark: "Koyu temaya geç",
  },
  en: {
    newNote: "New note",
    notes: "Notes",
    headlineStart: "Write your notes,",
    headlineEnd: "turn them into a quiz.",
    note: "Note",
    delete: "Delete",
    title: "Title",
    content: "Content",
    titlePlaceholder: "Write a title",
    contentPlaceholder: "Write your note or question.",
    generate: "Generate questions",
    quizPick: "Select a note and generate questions.",
    welcomeTitle: "Start studying",
    welcomeEmpty: "Write a new note on the left, then generate questions.",
    welcomeContinue: "Continue where you left off, or write a new note.",
    noNotes: "No notes yet",
    notesLoadFailed: "Notes could not be loaded",
    deleteNote: "Delete {title}",
    deleteFailed: "Note could not be deleted.",
    quizSaveFirst: "Write a note, then generate questions.",
    openFailed: "Note could not be opened.",
    noQuestions: "This note has no questions yet.",
    questionsFailed: "Questions could not be loaded.",
    needTitleContent: "Title and content are required.",
    saveFailed: "Note could not be saved.",
    saving: "Saving…",
    saved: "Saved.",
    saveFirst: "Write a title and content first.",
    correctAnswer: "Correct answer",
    generating: "Preparing questions…",
    generateFailed: "Questions could not be generated.",
    questionsReady: "Questions are ready.",
    correct: "Correct",
    wrong: "Wrong",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
  },
};

let notes = [];
let currentId = null;
let answered = 0;
let correct = 0;
let currentLang = localStorage.getItem("lang") === "en" ? "en" : "tr";
let statusKey = "";
let quizMessageKey = "quizPick";
let saveTimer = null;
let lastSaved = { title: "", content: "" };

function api(url, options = {}) {
  return fetch(url, { cache: "no-store", ...options });
}

function t(key, vars = {}) {
  let text = translations[currentLang][key] || translations.tr[key] || key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, value);
  });
  return text;
}

function updateDate() {
  todayEl.textContent = new Date().toLocaleDateString(currentLang === "en" ? "en-US" : "tr-TR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? t("themeToLight") : t("themeToDark")
  );
}

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "tr";
  localStorage.setItem("lang", currentLang);
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
  });
  document.querySelectorAll(".lang-toggle button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
  });

  updateDate();
  applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  renderNotes();

  if (statusKey) noteStatus.textContent = t(statusKey);
  if (quizBox.classList.contains("quiz-empty") && quizMessageKey) {
    quizBox.textContent = t(quizMessageKey);
  }
  document.querySelectorAll(".result.ok").forEach((el) => {
    el.textContent = t("correct");
  });
  document.querySelectorAll(".result.bad").forEach((el) => {
    el.textContent = wrongResultText(el.dataset.answer || "");
  });
}

function wrongResultText(answer) {
  return answer ? `${t("wrong")}\n${t("correctAnswer")}: ${answer}` : t("wrong");
}

applyTheme(localStorage.getItem("theme") === "dark" ? "dark" : "light");

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
});

document.querySelectorAll(".lang-toggle button").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.lang));
});

function setStatus(key) {
  statusKey = key;
  noteStatus.textContent = key ? t(key) : "";
}

function updateScore() {
  scoreEl.textContent = `${correct} / ${answered}`;
}

function updateWelcome() {
  welcome.hidden = currentId !== null;
  recentNotes.innerHTML = "";
  if (!notes.length) {
    welcomeText.textContent = t("welcomeEmpty");
    return;
  }
  welcomeText.textContent = t("welcomeContinue");
  notes.slice(0, 4).forEach((note) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "recent-note";
    button.textContent = note.title;
    button.addEventListener("click", () => openNote(note.id));
    recentNotes.appendChild(button);
  });
}

function renderNotes() {
  noteList.innerHTML = "";
  updateWelcome();
  if (!notes.length) {
    noteList.innerHTML = `<p class="side-label">${t("noNotes")}</p>`;
    return;
  }
  for (const note of notes) {
    const row = document.createElement("div");
    row.className = "note-row";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "note-item" + (note.id === currentId ? " active" : "");
    button.innerHTML = `<span class="note-icon">▤</span><span><strong>${escapeHtml(note.title)}</strong><small>${escapeHtml(note.content)}</small></span>`;
    button.addEventListener("click", () => openNote(note.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "note-delete";
    remove.setAttribute("aria-label", t("deleteNote", { title: note.title }));
    remove.textContent = "×";
    remove.addEventListener("click", (event) => {
      event.stopPropagation();
      deleteNote(note.id);
    });
    row.append(button, remove);
    noteList.appendChild(row);
  }
}

async function deleteNote(id) {
  const response = await api(`/notes/${id}`, { method: "DELETE" });
  if (!response.ok) {
    setStatus("deleteFailed");
    return;
  }
  notes = notes.filter((note) => note.id !== id);
  if (currentId === id) startNewNote();
  else renderNotes();
  await loadNotes();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function loadNotes() {
  const response = await api("/notes");
  notes = await response.json();
  renderNotes();
}

function resetQuiz(key) {
  answered = 0;
  correct = 0;
  updateScore();
  quizMessageKey = key;
  quizBox.className = "quiz-empty";
  quizBox.removeAttribute("data-i18n");
  quizBox.textContent = t(key);
}

function startNewNote() {
  clearTimeout(saveTimer);
  currentId = null;
  titleInput.value = "";
  contentInput.value = "";
  lastSaved = { title: "", content: "" };
  deleteBtn.hidden = true;
  setStatus("");
  resetQuiz("quizSaveFirst");
  renderNotes();
  titleInput.focus();
}

async function openNote(id) {
  const response = await api(`/notes/${id}`);
  if (!response.ok) {
    setStatus("openFailed");
    return;
  }
  const note = await response.json();
  clearTimeout(saveTimer);
  currentId = note.id;
  titleInput.value = note.title;
  contentInput.value = note.content;
  lastSaved = { title: note.title, content: note.content };
  deleteBtn.hidden = false;
  setStatus("");
  renderNotes();
  await loadQuestions(id);
}

async function loadQuestions(noteId) {
  const response = await api(`/questions/${noteId}/questions`);
  if (response.status === 404) {
    resetQuiz("noQuestions");
    return;
  }
  if (!response.ok) {
    resetQuiz("questionsFailed");
    return;
  }
  renderQuestions(await response.json());
}

function renderQuestions(questions) {
  answered = 0;
  correct = 0;
  updateScore();
  quizMessageKey = "";
  quizBox.className = "";
  quizBox.innerHTML = "";
  questions.forEach((item, index) => {
    const block = document.createElement("div");
    block.className = "question";
    const title = document.createElement("p");
    title.textContent = `${index + 1}. ${item.question}`;
    block.appendChild(title);
    item.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.textContent = option;
      button.addEventListener("click", () => chooseOption(block, button, item.id, option));
      block.appendChild(button);
    });
    const result = document.createElement("p");
    result.className = "result";
    block.appendChild(result);
    quizBox.appendChild(block);
  });
}

async function chooseOption(block, button, questionId, option) {
  if (block.dataset.done) return;
  block.querySelectorAll(".option").forEach((el) => el.classList.remove("selected"));
  button.classList.add("selected");
  const response = await api(`/questions/${questionId}/answer`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ answer: option }),
  });
  const data = await response.json();
  const ok = data.message.startsWith("Correct");
  const prefix = "Incorrect answer. correct answer is: ";
  const correctAnswer = data.message.startsWith(prefix) ? data.message.slice(prefix.length) : "";
  block.dataset.done = "1";
  button.classList.add(ok ? "correct" : "wrong");
  const result = block.querySelector(".result");
  result.dataset.answer = ok ? "" : correctAnswer;
  result.textContent = ok ? t("correct") : wrongResultText(correctAnswer);
  result.className = "result " + (ok ? "ok" : "bad");
  answered += 1;
  if (ok) correct += 1;
  updateScore();
}

async function saveNote() {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();
  if (!title || !content) return false;
  if (currentId && title === lastSaved.title && content === lastSaved.content) return true;

  setStatus("saving");
  const response = await api(currentId ? `/notes/${currentId}` : "/notes", {
    method: currentId ? "PUT" : "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content }),
  });
  if (!response.ok) {
    setStatus("saveFailed");
    return false;
  }
  const note = await response.json();
  currentId = note.id;
  lastSaved = { title: note.title, content: note.content };
  deleteBtn.hidden = false;
  setStatus("saved");
  await loadNotes();
  if (!quizBox.querySelector(".question")) {
    resetQuiz("noQuestions");
  }
  return true;
}

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveNote();
  }, 700);
}

titleInput.addEventListener("input", scheduleSave);
contentInput.addEventListener("input", scheduleSave);

generateBtn.addEventListener("click", async () => {
  clearTimeout(saveTimer);
  const saved = await saveNote();
  if (!saved || !currentId) {
    setStatus("saveFirst");
    return;
  }
  generateBtn.disabled = true;
  resetQuiz("generating");
  const response = await api(`/notes/${currentId}/generate_questions`, { method: "POST" });
  generateBtn.disabled = false;
  if (!response.ok) {
    resetQuiz("generateFailed");
    return;
  }
  renderQuestions(await response.json());
  setStatus("questionsReady");
});

deleteBtn.addEventListener("click", () => {
  if (!currentId) return;
  deleteNote(currentId);
});

document.getElementById("new-note").addEventListener("click", startNewNote);

applyLanguage(currentLang);

loadNotes().catch(() => {
  noteList.innerHTML = `<p class="side-label">${t("notesLoadFailed")}</p>`;
});
