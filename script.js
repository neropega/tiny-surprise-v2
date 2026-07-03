const data = window.SURPRISE_DATA;
const storageKey = "tiny-surprise-v2-opened-memories";

const $ = (selector) => document.querySelector(selector);

const daysEl = $("#days");
const hoursEl = $("#hours");
const minutesEl = $("#minutes");
const secondsEl = $("#seconds");
const countdownMessageEl = $("#countdownMessage");
const memoryGrid = $("#memoryGrid");
const letterList = $("#letterList");
const progressText = $("#progressText");
const progressBar = $("#progressBar");
const resetProgressButton = $("#resetProgress");
const musicButton = $("#musicButton");
const backgroundMusic = $("#backgroundMusic");
const heartRainButton = $("#heartRain");

let openedMemories = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]"));

function saveProgress() {
  localStorage.setItem(storageKey, JSON.stringify([...openedMemories]));
}

function updateCountdown() {
  const target = new Date(data.returnDate).getTime();
  const now = Date.now();
  const difference = target - now;

  if (Number.isNaN(target)) {
    countdownMessageEl.textContent = "Set a valid return date in memories.js.";
    return;
  }

  if (difference <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    countdownMessageEl.textContent = data.countdownMessages.arrived;
    return;
  }

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(difference / day);
  const hours = Math.floor((difference % day) / hour);
  const minutes = Math.floor((difference % hour) / minute);
  const seconds = Math.floor((difference % minute) / second);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");

  if (days <= 1) {
    countdownMessageEl.textContent = data.countdownMessages.day;
  } else if (days <= 7) {
    countdownMessageEl.textContent = data.countdownMessages.week;
  } else if (days <= 30) {
    countdownMessageEl.textContent = data.countdownMessages.month;
  } else {
    countdownMessageEl.textContent = data.countdownMessages.far;
  }
}

function updateProgress() {
  const total = data.memories.length;
  const opened = openedMemories.size;
  const percent = total === 0 ? 0 : Math.round((opened / total) * 100);

  progressText.textContent = `${opened} of ${total} memories opened`;
  progressBar.style.width = `${percent}%`;
}

function renderMemories() {
  memoryGrid.innerHTML = "";

  data.memories.forEach((memory, index) => {
    const isOpen = openedMemories.has(memory.id);
    const card = document.createElement("article");
    card.className = `memory-card ${isOpen ? "open" : ""}`;
    card.innerHTML = `
      <div class="memory-number">${String(index + 1).padStart(2, "0")}</div>
      <h3>${memory.title}</h3>
      <p class="memory-subtitle">${memory.subtitle}</p>
      <p class="memory-body">${memory.body}</p>
      <button class="memory-button" type="button">${isOpen ? "Opened" : "Open this star"}</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      openedMemories.add(memory.id);
      saveProgress();
      renderMemories();
      updateProgress();
      burstHearts(10);
    });

    memoryGrid.appendChild(card);
  });
}

function renderLetters() {
  letterList.innerHTML = "";

  data.letters.forEach((letter) => {
    const item = document.createElement("details");
    item.className = "letter-item";
    item.innerHTML = `
      <summary>${letter.title}</summary>
      <p>${letter.body}</p>
    `;
    letterList.appendChild(item);
  });
}

async function toggleMusic() {
  if (!backgroundMusic) return;

  try {
    if (backgroundMusic.paused) {
      await backgroundMusic.play();
      musicButton.textContent = "Pause song";
      musicButton.setAttribute("aria-pressed", "true");
    } else {
      backgroundMusic.pause();
      musicButton.textContent = "Play song";
      musicButton.setAttribute("aria-pressed", "false");
    }
  } catch (error) {
    musicButton.textContent = "Add song first";
    console.warn("Music could not play. Add an MP3 at assets/audio/your-song.mp3", error);
  }
}

function createHeart(x, y) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.45 ? "♥" : "✦";
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  heart.style.setProperty("--drift", `${Math.random() * 80 - 40}px`);
  document.body.appendChild(heart);

  window.setTimeout(() => heart.remove(), 1400);
}

function burstHearts(amount = 20) {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  for (let i = 0; i < amount; i += 1) {
    window.setTimeout(() => {
      createHeart(
        centerX + Math.random() * 220 - 110,
        centerY + Math.random() * 160 - 80
      );
    }, i * 35);
  }
}

function addPointerHearts() {
  document.addEventListener("click", (event) => {
    const clickedButtonOrLink = event.target.closest("button, a, summary");
    if (!clickedButtonOrLink) return;
    createHeart(event.clientX, event.clientY);
  });
}

function init() {
  renderMemories();
  renderLetters();
  updateProgress();
  updateCountdown();

  window.setInterval(updateCountdown, 1000);
  musicButton.addEventListener("click", toggleMusic);
  heartRainButton.addEventListener("click", () => burstHearts(36));
  resetProgressButton.addEventListener("click", () => {
    openedMemories = new Set();
    saveProgress();
    renderMemories();
    updateProgress();
  });

  addPointerHearts();
}

init();
