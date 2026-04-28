let count = 0;

const intervalId = setInterval(() => {
  count++;
  console.log(`Повідомлення №${count}`);

  if (count === 5) {
    clearInterval(intervalId);
    console.log("Інтервал зупинено");
  }
}, 1000);


const box = document.getElementById("box");
let position = 0;

setInterval(() => {
  position += 10;

  box.style.position = "absolute";
  box.style.left = position + "px";
  box.style.top = position + "px";
}, 200);


let score = 0;

const button = document.getElementById("target");
const scoreDisplay = document.getElementById("score");

button.addEventListener("click", () => {
  score++;
  scoreDisplay.textContent = score;
});

setTimeout(() => {
  button.disabled = true;
  alert("Гру завершено! Очки: " + score);
}, 5000);


const button = document.getElementById("start");

button.addEventListener("click", () => {
  const seconds = document.getElementById("seconds").value;

  if (seconds > 0) {
    setTimeout(() => {
      alert("Пройшло " + seconds + " секунд");
    }, seconds * 1000);
  } else {
    alert("Введіть число більше 0");
  }
});