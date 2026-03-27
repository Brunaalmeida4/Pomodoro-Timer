let timer;
let timeLeft = 0;
let running = false;
let isWork = true;

const timerElement = document.getElementById("timer");

// START TIMER
function startTimer() {
  if (running) return;

  if (timeLeft === 0) {
    const work = document.getElementById("workTime").value || 25;
    timeLeft = work * 60;
    isWork = true;
    timerElement.style.color = "#82b296";
  }

  running = true;

  timer = setInterval(() => {
    timeLeft--;

    let min = Math.floor(timeLeft / 60);
    let sec = timeLeft % 60;

    timerElement.innerText = `${min}:${sec < 10 ? "0" : ""}${sec}`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      running = false;

      saveSession(isWork ? "Trabalho" : "Pausa");

      if (isWork) {
        const breakTime = document.getElementById("breakTime").value || 5;
        timeLeft = breakTime * 60;
        isWork = false;
        timerElement.style.color = "#f02e55";

        startTimer(); 
      } else {
        const work = document.getElementById("workTime").value || 25;
        timeLeft = work * 60;
        isWork = true;
        timerElement.style.color = "#82b296";

        startTimer(); 
      }
    }
  }, 1000);
}

// PAUSA
function pauseTimer() {
  clearInterval(timer);
  running = false;
}

// GUARDA SESSÃO
function saveSession(type) {
  let history = JSON.parse(localStorage.getItem("pomodoroHistory")) || [];

  const now = new Date();

  const session = {
    type: type,
    date: now.toLocaleDateString(),
    time: now.toLocaleTimeString(),
  };

  history.push(session);

  localStorage.setItem("pomodoroHistory", JSON.stringify(history));

  renderHistory();
}

// HISTÓRICO
function renderHistory() {
  const historyList = document.getElementById("history");
  if (!historyList) return;

  historyList.innerHTML = "";

  let history = JSON.parse(localStorage.getItem("pomodoroHistory")) || [];

  history.forEach((session, index) => {
    const li = document.createElement("li");
    li.textContent = `Sessão ${index + 1} (${session.type}) - ${session.date} ${session.time}`;
    historyList.appendChild(li);
  });
}

// CARREGAR HISTÓRICO
renderHistory();

// 🔧 SERVICE WORKER
if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("sw.js")
    .then(() => console.log("SW registado"));
}
