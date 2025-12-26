let hours = 0,
  minutes = 0,
  seconds = 0;
let timer = null;

// GIF URLs
const gifPlaying = "images/playing.gif"; // animated
const gifPaused = "images/pause.png"; // static

const gifElement = document.getElementById("gif");

function updateDisplay() {
  const h = String(hours).padStart(2, "0");
  const m = String(minutes).padStart(2, "0");
  const s = String(seconds).padStart(2, "0");
  document.getElementById("display").textContent = `${h}:${m}:${s}`;
}

function start() {
  if (!timer) {
    timer = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 1000);

    gifElement.src = gifPlaying;
  }
}

function stop() {
  clearInterval(timer);
  timer = null;
  gifElement.src = gifPaused;
}

function reset() {
  stop();
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay();
}
