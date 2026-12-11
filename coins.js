let coins = 0;
const coinCount = document.getElementById("coin-count");
const coinSound = document.getElementById("coin-sound");

document.getElementById("get-coin").addEventListener("click", function () {
  coins += 1;
  coinCount.textContent = coins;
  coinSound.currentTime = 0;
  coinSound.play().catch(function () {
    // Счётчик работает и в том случае, если браузер не воспроизводит звук.
  });
});

const canvas = document.getElementById("coin-canvas");
const context = canvas.getContext("2d");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function drawCoin(time) {
  const rotation = reducedMotion.matches ? 1 : Math.sin(time / 500);
  const width = Math.max(2, Math.abs(rotation) * 22);
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.beginPath();
  context.ellipse(30, 30, width, 25, 0, 0, Math.PI * 2);
  context.fillStyle = rotation >= 0 ? "#e5b83b" : "#b98920";
  context.fill();
  requestAnimationFrame(drawCoin);
}

if (context) {
  requestAnimationFrame(drawCoin);
}
