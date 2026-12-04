const questions = [
  ["Who did Utah beat in the 2009 Sugar Bowl?", "Alabama", "Florida", "Oregon"],
  ["What was the final score of that game?", "31–17", "24–21", "35–28"],
  ["What was Utah’s record after that win?", "13–0", "12–1", "11–2"],
  ["Which season ended with that Sugar Bowl win?", "2008", "2009", "2007"],
  ["Which bowl did Utah win after the 2004 season?", "Fiesta Bowl", "Rose Bowl", "Orange Bowl"],
  ["What was Utah’s final record in 2004?", "12–0", "11–1", "10–2"],
  ["Where do the Utes play their home games?", "Salt Lake City", "Provo", "Logan"],
  ["What is Utah’s home football stadium called?", "Rice-Eccles Stadium", "LaVell Edwards Stadium", "Autzen Stadium"],
  ["Who does Utah play in the Holy War?", "BYU", "Colorado", "Arizona"],
  ["How many points is a touchdown worth?", "6", "7", "3"],
  ["How many points is a field goal worth?", "3", "2", "1"],
  ["How many points is an extra-point kick worth?", "1", "2", "3"],
  ["How many yards does an offense normally need for a first down?", "10", "5", "15"],
  ["How many points is a safety worth?", "2", "3", "6"],
  ["What is it called when a defender catches the opponent’s pass?", "Interception", "Fumble", "Punt"]
];

const get = id => document.getElementById(id);
const answers = get("answers");
const next = get("next-btn");
const result = get("result");
const card = get("question-text").closest(".question-card");
let round = 0;
let score = 0;

function updateStat(label, value) {
  const caption = [...document.querySelectorAll("body *")].find(
    el => el.childElementCount === 0 &&
          el.textContent.trim().toLowerCase() === label
  );
  const number = caption?.previousElementSibling;
  if (number && /^\d+$/.test(number.textContent.trim())) {
    number.textContent = value;
  }
}

function showQuestion() {
  const [question, correct, ...choices] = questions[round];
  choices.splice(round % 3, 0, correct);

  card.classList.remove("hidden");
  result.classList.add("hidden");
  next.classList.add("hidden");
  get("q-count").textContent = `Question ${round + 1} of ${questions.length}`;
  get("question-text").textContent = question;
  get("feedback").textContent = "";
  answers.replaceChildren();
  updateStat("score", score);
  updateStat("question", round + 1);

  for (const choice of choices) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.textContent = choice;
    button.onclick = () => {
      for (const option of answers.children) option.disabled = true;
      const right = choice === correct;
      if (right) score++;
      updateStat("score", score);
      get("feedback").textContent =
        (right ? "Correct!" : `The answer is ${correct}.`) +
        ` Score: ${score} of ${round + 1}.`;
      next.textContent = round === questions.length - 1
        ? "See final score" : "Next question →";
      next.classList.remove("hidden");
    };
    answers.append(button);
  }
}

next.onclick = () => {
  round++;
  if (round < questions.length) {
    showQuestion();
    return;
  }
  card.classList.add("hidden");
  answers.replaceChildren();
  next.classList.add("hidden");
  get("feedback").textContent = "";
  result.classList.remove("hidden");
  get("final-score").textContent = `${score} / ${questions.length}`;
  get("final-message").textContent = "Go Utes!";
};

get("restart-btn").onclick = () => {
  round = 0;
  score = 0;
  showQuestion();
};

showQuestion();
