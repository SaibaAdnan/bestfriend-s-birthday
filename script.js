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
const TOTAL_CANDLES = 27;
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

// ---------- 4-corner peek monkey (2.5s visible, 2.5s hidden) ----------
const MONKEY_SIDES = ["bottom-left", "bottom-right", "top-left", "top-right"];
const monkeyEls = MONKEY_SIDES
  .map((side) => document.querySelector(`.peek-monkey--${side}`))
  .filter(Boolean);

const STAY_MS = 2500;
const HIDE_MS = 2500;
const EXIT_MS = 350; // matches CSS transition duration
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let sideIndex = 0;
let monkeyTimer = null;

function stopMonkeyCycle() {
  clearTimeout(monkeyTimer);
  monkeyTimer = null;
  monkeyEls.forEach((monkey) => monkey.classList.remove("is-peeking"));
}

function runMonkeyCycle() {
  if (monkeyEls.length === 0 || reducedMotionQuery.matches) return;

  const el = monkeyEls[sideIndex % monkeyEls.length];
  sideIndex += 1;

  // Ensure only one corner monkey is active at a time
  monkeyEls.forEach((monkey) => monkey.classList.remove("is-peeking"));
  el.classList.add("is-peeking");

  monkeyTimer = setTimeout(() => {
    el.classList.remove("is-peeking");

    monkeyTimer = setTimeout(() => {
      runMonkeyCycle();
    }, EXIT_MS + HIDE_MS);
  }, STAY_MS);
}

reducedMotionQuery.addEventListener("change", (event) => {
  if (event.matches) {
    stopMonkeyCycle();
  } else {
    runMonkeyCycle();
  }
});

runMonkeyCycle();