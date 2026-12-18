// Target: January 27, 2027 at 00:00:00 in local time
const TARGET_DATE = new Date(2027, 0, 27, 0, 0, 0);

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function padTwo(num) {
  return String(Math.max(0, num)).padStart(2, "0");
}

function updateCountdown() {
  const now = new Date();
  const diffMs = TARGET_DATE - now;

  if (diffMs <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  const seconds = totalSeconds % 60;

  daysEl.textContent = padTwo(days);
  hoursEl.textContent = padTwo(hours);
  minutesEl.textContent = padTwo(minutes);
  secondsEl.textContent = padTwo(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ---------- Candles ----------
const TOTAL_CANDLES = 26;
const candlesEl = document.getElementById("candles");
const litCountEl = document.getElementById("lit-count");
const wishEl = document.getElementById("wish");

for (let i = 1; i <= TOTAL_CANDLES; i++) {
  const candle = document.createElement("button");
  candle.className = "candle";
  candle.setAttribute("aria-label", `Candle ${i}`);
  candle.addEventListener("click", () => {
    candle.classList.toggle("lit");
    updateLitCount();
  });
  candlesEl.appendChild(candle);
}

function updateLitCount() {
  const lit = document.querySelectorAll(".candle.lit").length;
  litCountEl.textContent = lit;
  wishEl.hidden = lit !== TOTAL_CANDLES;
}