const button = document.getElementById("btn");
const scoreText = document.getElementById("score");

let score = 0;

function moveButton() {
  const maxX = window.innerWidth - button.offsetWidth;
  const maxY = window.innerHeight - button.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  button.style.left = randomX + "px";
  button.style.top = randomY + "px";
}

button.addEventListener("click", () => {
  score++;
  scoreText.textContent = "Score: " + score;
});

// auto move every 0.1 sec
setInterval(moveButton, 100);