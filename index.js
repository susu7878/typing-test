const startBTN = document.querySelector(".start");
const typingArea = document.querySelector(".typing-area");
const timeEl = document.querySelector(".time");
let timeLeft = 60;
let timerId;
let timerStarted = false;
let totalTyped = 0;
let correctTyped = 0;
let mistakes = 0;

const list = [
  "No in he real went find mr. Wandered or strictly raillery stanhill as. Jennings appetite disposed me an at subjects an. To no indulgence diminution so discovered mr apartments. Are off under folly death wrote cause her way spite. Plan upon yet way get cold spot its week. Almost do am or limits hearts. Resolve parties but why she shewing. She sang know now how nay cold real case.Next his only boy meet the fat rose when. Do repair at we misery wanted remove remain income. Occasional cultivated reasonable unpleasing an attachment my considered. Having ask and coming object seemed put did admire figure. Principles travelling frequently far delightful its especially acceptance. Happiness necessary contained eagerness in in commanded do admitting. Favourable continuing difficulty had her solicitude far. Nor doubt off widow all death aware offer. We will up able in both do sing.",
  "Another long text example to see red for mistakes and green for correct typing.Next his only boy meet the fat rose when. Do repair at we misery wanted remove remain income. Occasional cultivated reasonable unpleasing an attachment my considered. Having ask and coming object seemed put did admire figure. Principles travelling frequently far delightful its especially acceptance. Happiness necessary contained  cold real case.Next his only boy meet the fat rose when. Do repair at we misery wanted remove remain income. Occasional cultivated reasonable unpleasing an attachment my considered. Having ask and coming object seemed put did admire figure. Principles travelling frequently far delightful its especially acceptance. Happiness necessary contained eagerness in in commanded do admitting. Favourable continuing difficulty had her solicitude far. Nor doubt off widow all death aware offer. We will up able in both do sing.",
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Lorem Ipsum comes from a latin text written in 45BC by Roman statesman, lawyer, scholar, and philosopher, Marcus Tullius Cicero. The text is titled "de Finibus Bonorum et Malorum" which means "The Extremes of Good and Evil". The most common form of Lorem ipsum is the following:',
  "Also when you use plain Lorem ipsum text, your design will look like a million other designs out there. With Random Text Generator your designs will look more unique while still containing text which truly means nothing.It's better than Lorem ipsum because it can produce text in many languages and in particular: Chinese, Dutch, English, Finnish, French, German, Greek, Hebrew, Italian, Japanese, Latin, Polish, Portuguese, Russian, Serbian and Spanish.",
];

let targetText = "";
let currentIndex = 0;

const getRandomText = () => list[Math.floor(Math.random() * list.length)];

const loadText = (text) => {
  typingArea.innerHTML = "";
  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char;
    typingArea.appendChild(span);
  });
  currentIndex = 0;
};

startBTN.addEventListener("click", () => {
  targetText = getRandomText();
  loadText(targetText);
  typingArea.focus();

  // reset timer
  clearInterval(timerId);
  timerStarted = false;
  timeUp = false;

  timeLeft = 60;
  timeEl.textContent = timeLeft;
});

typingArea.addEventListener("keydown", (e) => {
  if (timeUp) return;

  const spans = typingArea.querySelectorAll("span");
  if (currentIndex >= spans.length) return;

  // ⏱️ start timer (فقط با تایپ واقعی)
  if (!timerStarted && e.key.length === 1) {
    timerStarted = true;
    timerId = setInterval(() => {
      timeLeft--;
      timeEl.textContent = timeLeft;

      if (timeLeft <= 0) {
        clearInterval(timerId);
        timeUp = true;
        alert("⏰ Time is up!");
        typingArea.blur();
      }
    }, 1000);
  }

  if (e.key === "Backspace") {
    if (currentIndex > 0) {
      currentIndex--;

      if (spans[currentIndex].classList.contains("correct")) {
        correctTyped--;
        totalTyped--;
      }

      if (spans[currentIndex].classList.contains("incorrect")) {
        mistakes--;
        totalTyped--;
      }

      spans[currentIndex].classList.remove("correct", "incorrect");
      updateAccuracy();
    }
    return;
  }

  // ⌨️ typing
  if (e.key.length === 1) {
    const span = spans[currentIndex];
    if (e.key === targetText[currentIndex]) {
      span.classList.add("correct");
      span.classList.remove("incorrect");
    } else {
      span.classList.add("incorrect");
      span.classList.remove("correct");
    }
    currentIndex++;
  }
});
