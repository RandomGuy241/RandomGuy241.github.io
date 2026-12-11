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
