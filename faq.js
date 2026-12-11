const answer = document.getElementById("answer");

document.getElementById("answer-yes").addEventListener("click", function () {
  answer.replaceChildren();
  const message = document.createElement("p");
  message.textContent = "Молодец, продолжай в том же духе!";
  answer.appendChild(message);
});

document.getElementById("answer-no").addEventListener("click", function () {
  answer.replaceChildren();
  const image = document.createElement("img");
  image.src = "Livsi_pointing.png";
  image.alt = "Вы вредный зверь, сударь!";
  answer.appendChild(image);
});

document.getElementById("beast-question").addEventListener("toggle", function () {
  if (!this.open) {
    answer.replaceChildren();
  }
});
