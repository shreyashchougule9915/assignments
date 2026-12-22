const counterEl = document.getElementById("counter");
const decrementBtn = document.getElementById("decrementBtn");
const incrementBtn = document.getElementById("incrementBtn");
const resetBtn = document.getElementById("resetBtn");

let count = 0;

function updateDisplay() {
  counterEl.textContent = count;
  counterEl.classList.remove("positive", "negative", "zero");

  if (count > 0) {
    counterEl.classList.add("positive");
  } else if (count < 0) {
    counterEl.classList.add("negative");
  } else {
    counterEl.classList.add("zero");
  }
}

incrementBtn.addEventListener("click", () => {
  count += 1;
  updateDisplay();
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  updateDisplay();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateDisplay();
});

updateDisplay();
