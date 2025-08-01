// 🔐 CREAZIONE UTENTI squadra_1 ... squadra_10
const USERS = {};
for (let i = 1; i <= 10; i++) {
  USERS[`squadra_${i}`] = `psw_squadra_${i}`;
}

// ✅ RISPOSTE CORRETTE PER OGNI SEZIONE
const RISPOSTE = {
  "sezione1": {
    q1: "parigi",
    q2: "4"
  },
  "sezione2": {
    q1: "einstein"
  }
};

// 🔓 Funzione di login: controlla utente/password e salva login
function login() {
  const u = document.getElementById("username").value.trim().toLowerCase();
  const p = document.getElementById("password").value.trim();

  if (USERS[u] && USERS[u] === p) {
    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("utente", u);
    window.location.href = "sezione1.html";
  } else {
    document.getElementById("login-error").textContent = "Credenziali errate.";
  }
}

// 🔒 Verifica se l'utente ha fatto login
function checkLogin() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "index.html";
  }
}

// 🔁 Verifica che la sezione precedente sia completata
function checkPrevious(sezionePrecedente) {
  if (localStorage.getItem(sezionePrecedente + "_completato") !== "true") {
    window.location.href = sezionePrecedente + ".html";
  }
}

// ✅ Verifica risposte dell'utente e controlla correttezza
function checkAnswers(sezione) {
  const risposteCorrette = RISPOSTE[sezione];
  let corrette = true;

  for (let key in risposteCorrette) {
    const val = document.getElementById(key).value.trim().toLowerCase();
    if (val !== risposteCorrette[key]) {
      corrette = false;
    }
  }

  if (corrette) {
    localStorage.setItem(sezione + "_completato", "true");
    window.location.href = nextPage(sezione);
  } else {
    document.getElementById("error").textContent = "Alcune risposte sono errate. Riprova tra 1 minuto.";
    const now = Date.now();
    localStorage.setItem(sezione + "_blockUntil", now + 60000);
    disableForm();
    startTimer(sezione);
  }
}

// ➡️ Determina la prossima pagina dopo ogni sezione
function nextPage(sezione) {
  if (sezione === "sezione1") return "sezione2.html";
  else return "fine.html";
}

// 🔒 Disabilita input e bottone
function disableForm() {
  document.querySelectorAll("input").forEach(i => i.disabled = true);
  document.getElementById("submit-btn").disabled = true;
}

// 🔓 Riabilita input e bottone
function enableForm() {
  document.querySelectorAll("input").forEach(i => i.disabled = false);
  document.getElementById("submit-btn").disabled = false;
}

// ⏱️ Controlla se è attivo un blocco temporale
function checkBlock(sezione) {
  const blockUntil = parseInt(localStorage.getItem(sezione + "_blockUntil") || "0");
  const now = Date.now();

  if (blockUntil > now) {
    disableForm();
    startTimer(sezione);
  }
}

// ⏳ Avvia il timer per attendere lo sblocco
function startTimer(sezione) {
  const timerEl = document.getElementById("timer");
  const interval = setInterval(() => {
    const remaining = parseInt(localStorage.getItem(sezione + "_blockUntil")) - Date.now();
    if (remaining <= 0) {
      clearInterval(interval);
      enableForm();
      timerEl.textContent = "";
      document.getElementById("error").textContent = "";
    } else {
      timerEl.textContent = "Attendi " + Math.ceil(remaining / 1000) + " secondi...";
    }
  }, 500);
}
// 🔄 Inizializza la pagina di login