const noteList = document.getElementById("note-list");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const noteStatus = document.getElementById("note-status");
const quizBox = document.getElementById("quiz");
const scoreEl = document.getElementById("score");
const deleteBtn = document.getElementById("delete-note");
const generateBtn = document.getElementById("generate");
const themeToggle = document.getElementById("theme-toggle");
const authThemeToggle = document.getElementById("auth-theme-toggle");
const landingThemeToggle = document.getElementById("landing-theme-toggle");
const trialThemeToggle = document.getElementById("trial-theme-toggle");
const trialScreen = document.getElementById("trial-screen");
const trialContent = document.getElementById("trial-content");
const trialGenerateBtn = document.getElementById("trial-generate");
const trialQuiz = document.getElementById("trial-quiz");
const trialScore = document.getElementById("trial-score");
const trialStatus = document.getElementById("trial-status");
const trialCta = document.getElementById("trial-cta");
const landing = document.getElementById("landing");
const welcome = document.getElementById("welcome");
const welcomeText = document.getElementById("welcome-text");
const recentNotes = document.getElementById("recent-notes");
const todayEl = document.getElementById("today");
const authScreen = document.getElementById("auth-screen");
const appShell = document.getElementById("app-shell");
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const authSwitch = document.getElementById("auth-switch");
const authStatus = document.getElementById("auth-status");
const authTitle = document.getElementById("auth-title");
const authLead = document.getElementById("auth-lead");
const dashboard = document.getElementById("dashboard");
const studyView = document.getElementById("study-view");
const pageTitle = document.getElementById("page-title");
const userChip = document.getElementById("user-chip");
const dashUsername = document.getElementById("dash-username");
const dashMail = document.getElementById("dash-mail");
const dashCount = document.getElementById("dash-count");
const dashRecent = document.getElementById("dash-recent");

const translations = {
  tr: {
    newNote: "Yeni not",
    notes: "Notlar",
    dashboard: "Panel",
    headlineStart: "Notunu yaz,",
    headlineEnd: "quiz’e çevir.",
    dashHeadlineStart: "Merhaba,",
    dashHeadlineEnd: "çalışmaya devam et.",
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
    loginTitle: "Giriş yap",
    signupTitle: "Kayıt ol",
    loginLead: "Notlarına devam etmek için hesabına gir.",
    signupLead: "Hesap oluştur, sonra notlarını quiz’e çevir.",
    username: "Kullanıcı adı",
    mail: "E-posta",
    password: "Şifre",
    login: "Giriş yap",
    signup: "Kayıt ol",
    needAccount: "Hesabın yok mu? Kayıt ol",
    haveAccount: "Hesabın var mı? Giriş yap",
    logout: "Çıkış",
    account: "Hesap",
    savedNotes: "Kayıtlı not",
    recentNotes: "Son notlar",
    continueStudy: "Çalışmaya devam et",
    authRequired: "Kullanıcı adı ve şifre gerekli.",
    signupRequired: "Kullanıcı adı, e-posta ve şifre gerekli.",
    loginFailed: "Giriş yapılamadı.",
    signupFailed: "Kayıt olunamadı.",
    usernameTaken: "Bu kullanıcı adı alınmış.",
    mailTaken: "Bu e-posta alınmış.",
    invalidLogin: "Kullanıcı adı veya şifre hatalı.",
    backHome: "Ana sayfaya dön",
    navHow: "Nasıl çalışır",
    navFeatures: "Özellikler",
    navAbout: "Hakkında",
    navTry: "Dene",
    trialKicker: "Tek deneme",
    trialTitle: "Dene",
    trialLead: "Kısa bir not yaz. Soru üretmek için bir hakkın var.",
    trialPlaceholder: "Denemek için kısa bir not yaz.",
    trialQuizPick: "Notunu yaz ve bir kez soru üret.",
    trialShort: "Denemek için biraz daha uzun bir not yaz.",
    trialUsed: "Deneme hakkın kullanıldı.",
    trialDone: "Deneme hakkın bitti. Notlarını kaydetmek için hesap oluştur.",
    trialGenerating: "Sorular üretiliyor...",
    heroKicker: "Çalışma notların, quiz’e dönüşür",
    heroTitleStart: "Notunu yaz.",
    heroTitleEnd: "Kendini dene.",
    heroLead: "NoteQuiz, ders notunu kaydeder ve Gemini ile çoktan seçmeli sorular üretir. Tekrar etmek yerine kendini sınarsın.",
    heroStart: "Ücretsiz başla",
    heroMore: "Nasıl çalıştığını gör",
    previewNoteTitle: "Fotosentez",
    previewNoteBody: "Bitkiler ışığı kullanarak karbondioksit ve sudan glikoz üretir.",
    previewQuizQ: "Fotosentezde bitki ne üretir?",
    previewOptA: "Oksijen ve glikoz",
    previewOptB: "Sadece su",
    previewOptC: "Toprak",
    howKicker: "Üç adım",
    howTitle: "Notundan quiz’e",
    step1Title: "Notunu yaz",
    step1Text: "Ders notunu veya çalışmak istediğin konuyu kaydet. Başlık ve içerik yeterli.",
    step2Title: "Soru üret",
    step2Text: "NoteQuiz notunu okur ve konuya uygun çoktan seçmeli sorular hazırlar.",
    step3Title: "Kendini dene",
    step3Text: "Şıkları işaretle, doğruysa gör, yanlışsa doğru cevabı öğren.",
    featKicker: "Neden NoteQuiz",
    featTitle: "Çalışmayı sade tutar",
    feat1Title: "Notların bir yerde",
    feat1Text: "Not ekle, düzenle, sil. Kaldığın yerden devam et.",
    feat2Title: "Konuya özel sorular",
    feat2Text: "Sorular genel bilgi değil, senin yazdığın nottan çıkar.",
    feat3Title: "Anında geri bildirim",
    feat3Text: "Cevabı işaretlediğin anda doğru mu yanlış mı görürsün.",
    feat4Title: "Türkçe ve İngilizce",
    feat4Text: "Arayüzü kendi dilinde kullan. Açık ve koyu tema da hazır.",
    aboutKicker: "Hakkında",
    aboutTitle: "Ezber değil, kontrol",
    aboutText: "NoteQuiz, notunu tekrar tekrar okumak yerine kendini sınaman için yapıldı. Notunu yazarsın, sorular gelir, neyi bildiğini hemen görürsün.",
    aboutText2: "Amaç basit: çalışmayı kısa, net ve ölçülebilir hale getirmek.",
    faqTitle: "Sık sorulanlar",
    faq1Q: "NoteQuiz ne işe yarar?",
    faq1A: "Yazdığın nottan quiz soruları üretir ve cevaplarını kontrol eder.",
    faq2Q: "Hesap gerekli mi?",
    faq2A: "Kayıt olup giriş yaparak kendi paneline geçebilirsin.",
    faq3Q: "Hangi dilde kullanabilirim?",
    faq3A: "Site Türkçe ve İngilizce çalışır. Notunu da istediğin dilde yazabilirsin.",
    ctaTitle: "İlk notunu quiz’e çevir",
    ctaText: "Hesap oluştur, notunu yaz, soruları üret.",
    footText: "Notunu yaz, quiz’e çevir.",
  },
  en: {
    newNote: "New note",
    notes: "Notes",
    dashboard: "Dashboard",
    headlineStart: "Write your notes,",
    headlineEnd: "turn them into a quiz.",
    dashHeadlineStart: "Hello,",
    dashHeadlineEnd: "continue studying.",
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
    loginTitle: "Log in",
    signupTitle: "Sign up",
    loginLead: "Log in to continue with your notes.",
    signupLead: "Create an account, then turn your notes into a quiz.",
    username: "Username",
    mail: "Email",
    password: "Password",
    login: "Log in",
    signup: "Sign up",
    needAccount: "Need an account? Sign up",
    haveAccount: "Already have an account? Log in",
    logout: "Log out",
    account: "Account",
    savedNotes: "Saved notes",
    recentNotes: "Recent notes",
    continueStudy: "Continue studying",
    authRequired: "Username and password are required.",
    signupRequired: "Username, email, and password are required.",
    loginFailed: "Could not log in.",
    signupFailed: "Could not sign up.",
    usernameTaken: "This username is already taken.",
    mailTaken: "This email is already taken.",
    invalidLogin: "Invalid username or password.",
    backHome: "Back to home",
    navHow: "How it works",
    navFeatures: "Features",
    navAbout: "About",
    navTry: "Try",
    trialKicker: "One try",
    trialTitle: "Try",
    trialLead: "Write a short note. You get one chance to generate questions.",
    trialPlaceholder: "Write a short note to try it.",
    trialQuizPick: "Write your note and generate questions once.",
    trialShort: "Write a slightly longer note to try it.",
    trialUsed: "Your trial has already been used.",
    trialDone: "Your trial is over. Create an account to save your notes.",
    trialGenerating: "Generating questions...",
    heroKicker: "Your study notes become a quiz",
    heroTitleStart: "Write your notes.",
    heroTitleEnd: "Test yourself.",
    heroLead: "NoteQuiz saves your notes and turns them into multiple-choice questions with Gemini. You check what you know instead of only rereading.",
    heroStart: "Start free",
    heroMore: "See how it works",
    previewNoteTitle: "Photosynthesis",
    previewNoteBody: "Plants use light to make glucose from carbon dioxide and water.",
    previewQuizQ: "What does a plant produce in photosynthesis?",
    previewOptA: "Oxygen and glucose",
    previewOptB: "Only water",
    previewOptC: "Soil",
    howKicker: "Three steps",
    howTitle: "From notes to a quiz",
    step1Title: "Write a note",
    step1Text: "Save a lesson note or the topic you want to study. A title and content are enough.",
    step2Title: "Generate questions",
    step2Text: "NoteQuiz reads your note and prepares multiple-choice questions for that topic.",
    step3Title: "Test yourself",
    step3Text: "Pick an option. See if you are right, or learn the correct answer.",
    featKicker: "Why NoteQuiz",
    featTitle: "Study stays simple",
    feat1Title: "Notes in one place",
    feat1Text: "Add, edit, and delete notes. Continue where you left off.",
    feat2Title: "Questions from your note",
    feat2Text: "Questions come from what you wrote, not from general trivia.",
    feat3Title: "Instant feedback",
    feat3Text: "As soon as you answer, you see whether it is correct.",
    feat4Title: "Turkish and English",
    feat4Text: "Use the interface in your language. Light and dark themes are ready.",
    aboutKicker: "About",
    aboutTitle: "Check yourself, don’t just reread",
    aboutText: "NoteQuiz is for testing yourself instead of reading the same note again. You write the note, questions appear, and you see what you know.",
    aboutText2: "The goal is simple: make studying short, clear, and measurable.",
    faqTitle: "FAQ",
    faq1Q: "What does NoteQuiz do?",
    faq1A: "It turns your note into quiz questions and checks your answers.",
    faq2Q: "Do I need an account?",
    faq2A: "You can sign up and log in to open your dashboard.",
    faq3Q: "Which languages can I use?",
    faq3A: "The site works in Turkish and English. You can write notes in either language.",
    ctaTitle: "Turn your first note into a quiz",
    ctaText: "Create an account, write a note, generate questions.",
    footText: "Write your notes, turn them into a quiz.",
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
let currentUser = null;
let authMode = "login";
let currentView = "dashboard";
let authStatusKey = "";
const TOKEN_KEY = "notequiz_token";
const USER_KEY = "notequiz_user";

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function saveSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  currentUser = null;
}

function api(url, options = {}) {
  const headers = new Headers(options.headers || {});
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(url, { cache: "no-store", ...options, headers }).then((response) => {
    if (response.status === 401 && !url.startsWith("/users/")) {
      clearSession();
      showAuth("login");
    }
    return response;
  });
}

async function readErrorDetail(response) {
  try {
    const data = await response.json();
    return typeof data.detail === "string" ? data.detail : "";
  } catch {
    return "";
  }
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
  const label = theme === "dark" ? t("themeToLight") : t("themeToDark");
  themeToggle.setAttribute("aria-label", label);
  authThemeToggle.setAttribute("aria-label", label);
  landingThemeToggle.setAttribute("aria-label", label);
  trialThemeToggle.setAttribute("aria-label", label);
}

function setAuthMode(mode) {
  authMode = mode === "signup" ? "signup" : "login";
  loginForm.hidden = authMode !== "login";
  signupForm.hidden = authMode !== "signup";
  authTitle.dataset.i18n = authMode === "login" ? "loginTitle" : "signupTitle";
  authLead.dataset.i18n = authMode === "login" ? "loginLead" : "signupLead";
  authSwitch.dataset.i18n = authMode === "login" ? "needAccount" : "haveAccount";
  authTitle.textContent = t(authTitle.dataset.i18n);
  authLead.textContent = t(authLead.dataset.i18n);
  authSwitch.textContent = t(authSwitch.dataset.i18n);
  setAuthStatus("");
}

function setAuthStatus(key) {
  authStatusKey = key;
  authStatus.textContent = key ? t(key) : "";
}

function showLanding() {
  landing.hidden = false;
  trialScreen.hidden = true;
  authScreen.hidden = true;
  appShell.hidden = true;
}

function showAuth(mode = "login") {
  landing.hidden = true;
  trialScreen.hidden = true;
  authScreen.hidden = false;
  appShell.hidden = true;
  setAuthMode(mode);
}

function showTrial() {
  landing.hidden = true;
  trialScreen.hidden = false;
  authScreen.hidden = true;
  appShell.hidden = true;
  syncTrialState();
}

function showApp() {
  landing.hidden = true;
  trialScreen.hidden = true;
  authScreen.hidden = true;
  appShell.hidden = false;
  userChip.textContent = currentUser ? currentUser.username : "";
  dashUsername.textContent = currentUser ? currentUser.username : "";
  dashMail.textContent = currentUser ? currentUser.mail : "";
}

function showDashboard() {
  currentView = "dashboard";
  dashboard.hidden = false;
  studyView.hidden = true;
  pageTitle.innerHTML = `<span>${t("dashHeadlineStart")}</span> <span>${escapeHtml(currentUser ? currentUser.username : "")}</span>`;
  renderDashboard();
}

function showStudy() {
  currentView = "study";
  dashboard.hidden = true;
  studyView.hidden = false;
  pageTitle.innerHTML = `<span data-i18n="headlineStart">${t("headlineStart")}</span> <span data-i18n="headlineEnd">${t("headlineEnd")}</span>`;
}

function renderDashboard() {
  dashCount.textContent = String(notes.length);
  dashRecent.innerHTML = "";
  if (!notes.length) {
    dashRecent.innerHTML = `<p class="dash-mail">${t("noNotes")}</p>`;
    return;
  }
  notes.slice(0, 6).forEach((note) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "recent-note";
    button.textContent = note.title;
    button.addEventListener("click", () => {
      showStudy();
      openNote(note.id);
    });
    dashRecent.appendChild(button);
  });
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
  setAuthMode(authMode);
  renderNotes();

  if (statusKey) noteStatus.textContent = t(statusKey);
  if (authStatusKey) authStatus.textContent = t(authStatusKey);
  if (trialStatusKey) trialStatus.textContent = t(trialStatusKey);
  if (!trialScreen.hidden && !trialQuiz.querySelector(".question")) {
    trialQuiz.textContent = trialUsed() ? t("trialUsed") : t("trialQuizPick");
  }
  if (quizBox.classList.contains("quiz-empty") && quizMessageKey) {
    quizBox.textContent = t(quizMessageKey);
  }
  document.querySelectorAll(".result.ok").forEach((el) => {
    el.textContent = t("correct");
  });
  document.querySelectorAll(".result.bad").forEach((el) => {
    el.textContent = wrongResultText(el.dataset.answer || "");
  });
  if (currentUser && currentView === "dashboard") showDashboard();
}

function wrongResultText(answer) {
  return answer ? `${t("wrong")}\n${t("correctAnswer")}: ${answer}` : t("wrong");
}

applyTheme(localStorage.getItem("theme") === "dark" ? "dark" : "light");

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
}

themeToggle.addEventListener("click", toggleTheme);
authThemeToggle.addEventListener("click", toggleTheme);
landingThemeToggle.addEventListener("click", toggleTheme);
trialThemeToggle.addEventListener("click", toggleTheme);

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
  renderDashboard();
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
    button.addEventListener("click", () => {
      showStudy();
      openNote(note.id);
    });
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
  if (!response.ok) {
    notes = [];
    renderNotes();
    return;
  }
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
  showStudy();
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
  showStudy();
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

async function enterApp(user) {
  currentUser = user;
  showApp();
  showDashboard();
  await loadNotes();
}

async function loginUser(username, password) {
  const response = await api("/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!response.ok) {
    const detail = await readErrorDetail(response);
    setAuthStatus(detail === "Invalid username or password" ? "invalidLogin" : "loginFailed");
    return false;
  }
  const data = await response.json();
  saveSession(data.access_token, data.user);
  loginForm.reset();
  await enterApp(data.user);
  return true;
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;
  if (!username || !password) {
    setAuthStatus("authRequired");
    return;
  }
  await loginUser(username, password);
});

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const username = document.getElementById("signup-username").value.trim();
  const mail = document.getElementById("signup-mail").value.trim();
  const password = document.getElementById("signup-password").value;
  if (!username || !mail || !password) {
    setAuthStatus("signupRequired");
    return;
  }
  const response = await api("/users/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, mail, password }),
  });
  if (!response.ok) {
    const detail = await readErrorDetail(response);
    if (detail.includes("Username already exists")) setAuthStatus("usernameTaken");
    else if (detail.includes("Mail already exists")) setAuthStatus("mailTaken");
    else setAuthStatus("signupFailed");
    return;
  }
  signupForm.reset();
  await loginUser(username, password);
});

authSwitch.addEventListener("click", () => {
  setAuthMode(authMode === "login" ? "signup" : "login");
});

document.getElementById("logout").addEventListener("click", () => {
  notes = [];
  currentId = null;
  clearSession();
  showLanding();
});

const TRIAL_KEY = "notequiz_trial_used";
let trialAnswered = 0;
let trialCorrect = 0;
let trialStatusKey = "";

function trialUsed() {
  return localStorage.getItem(TRIAL_KEY) === "1";
}

function setTrialStatus(key) {
  trialStatusKey = key;
  trialStatus.textContent = key ? t(key) : "";
}

function syncTrialState() {
  const used = trialUsed();
  trialGenerateBtn.disabled = used;
  trialContent.disabled = used;
  trialCta.hidden = !used;
  if (used && !trialQuiz.querySelector(".question")) {
    trialQuiz.className = "quiz-empty";
    trialQuiz.textContent = t("trialUsed");
    setTrialStatus("trialUsed");
  }
}

function updateTrialScore() {
  trialScore.textContent = `${trialCorrect} / ${trialAnswered}`;
}

function renderTrialQuestions(questions) {
  trialAnswered = 0;
  trialCorrect = 0;
  updateTrialScore();
  trialQuiz.className = "";
  trialQuiz.innerHTML = "";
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
      button.addEventListener("click", () => {
        if (block.dataset.done) return;
        block.querySelectorAll(".option").forEach((el) => el.classList.remove("selected"));
        button.classList.add("selected");
        const ok = option === item.answer;
        block.dataset.done = "1";
        button.classList.add(ok ? "correct" : "wrong");
        const result = block.querySelector(".result");
        result.dataset.answer = ok ? "" : item.answer;
        result.textContent = ok ? t("correct") : wrongResultText(item.answer);
        result.className = "result " + (ok ? "ok" : "bad");
        trialAnswered += 1;
        if (ok) trialCorrect += 1;
        updateTrialScore();
      });
      block.appendChild(button);
    });
    const result = document.createElement("p");
    result.className = "result";
    block.appendChild(result);
    trialQuiz.appendChild(block);
  });
}

document.getElementById("land-try").addEventListener("click", showTrial);
document.getElementById("trial-home").addEventListener("click", showLanding);
document.getElementById("trial-back").addEventListener("click", showLanding);
document.getElementById("trial-signup").addEventListener("click", () => showAuth("signup"));

trialGenerateBtn.addEventListener("click", async () => {
  if (trialUsed()) {
    syncTrialState();
    return;
  }
  const content = trialContent.value.trim();
  if (content.length < 20) {
    setTrialStatus("trialShort");
    return;
  }
  trialGenerateBtn.disabled = true;
  trialQuiz.className = "quiz-empty";
  trialQuiz.textContent = t("trialGenerating");
  setTrialStatus("");
  const response = await fetch("/trial/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  if (!response.ok) {
    trialGenerateBtn.disabled = false;
    trialQuiz.textContent = t("generateFailed");
    setTrialStatus("generateFailed");
    return;
  }
  localStorage.setItem(TRIAL_KEY, "1");
  renderTrialQuestions(await response.json());
  syncTrialState();
});

document.getElementById("land-login").addEventListener("click", () => showAuth("login"));
document.getElementById("land-signup").addEventListener("click", () => showAuth("signup"));
document.getElementById("hero-start").addEventListener("click", () => showAuth("signup"));
document.getElementById("cta-start").addEventListener("click", () => showAuth("signup"));
document.getElementById("auth-home").addEventListener("click", showLanding);
document.getElementById("auth-back").addEventListener("click", showLanding);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("is-visible");
  });
}, { threshold: 0.16 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

document.getElementById("open-dashboard").addEventListener("click", showDashboard);
document.getElementById("dash-study").addEventListener("click", () => {
  if (notes.length) openNote(notes[0].id);
  else startNewNote();
});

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

async function restoreSession() {
  const token = getToken();
  if (!token) {
    showLanding();
    return;
  }
  const response = await api("/users/me");
  if (!response.ok) {
    clearSession();
    showLanding();
    return;
  }
  const user = await response.json();
  saveSession(token, user);
  await enterApp(user);
}

applyLanguage(currentLang);
restoreSession();
