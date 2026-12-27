const userName = document.getElementById("user-name");
const startBtn = document.getElementById("btn");
const mainBlock = document.getElementById("main-game");
const startGame = document.getElementById("start-blok");
const exitMenu = document.getElementById("exit");
let curentQestion = 0;
function StartGame() {
  startBtn.addEventListener("click", () => {
    startGame.classList.add("start-game-active");
    mainBlock.classList.add("main-game-active");
  });
  exitMenu.addEventListener("click", () => {
    mainBlock.classList.remove("main-game-active");
    startGame.classList.remove("start-game-active");
  });
}
StartGame();
const qestionsAll = document.getElementById("qestions");
const answerOne = document.getElementById("answerOne");
const answerTwo = document.getElementById("answerTwo");
const answerThree = document.getElementById("answerThree");
let numResultGood = document.getElementById("num_result_good");
let numResultAll = document.getElementById("num_all_qestion");
const counterGame = document.getElementById("num-qestion");
let counterGameTwo = document.getElementById("num-now");
function addQestions() {
  const qestions = [
    {
      qestion: "Какая планета солнечной системы самая большая",
      answers: ["Венера", "Юпитер", "Сатурн"],
      correctAnswer: "Юпитер",
    },
    {
      qestion: "Какой океан самый большой на земле",
      answers: ["Тихий", "Атлантический", "Северный Ледовитый"],
      correctAnswer: "Тихий",
    },
    {
      qestion: "Кто написал роман 1984 ",
      answers: ["Эрнест Хамингуэй", "Оскрай Уайлд", "Джордж Оруэл"],
      correctAnswer: "Джордж Оруэл",
    },
    {
      qestion:
        "Сколько континентов принято выделять в классической семиконтинентальной модели",
      answers: ["5", "7", "3"],
      correctAnswer: "7",
    },
    {
      qestion: "Какой химический символ у золота",
      answers: ["Ag", "Au", "Fe"],
      correctAnswer: "Au",
    },
    {
      qestion: "В какой стране находится город Киото",
      answers: ["Китай", "Тайланд", "Япония"],
      correctAnswer: "Япония",
    },
  ];
  const btnAnswers = [answerOne, answerTwo, answerThree];

  qestions.sort(() => Math.random() - 0.5);
  let rightAnswers = 0;
  let wrongAnswers = 0;
  counterGameTwo.value = 0;
  counterGame.value = qestions.length;
  //Checks
  function chaneQestion() {
    if (curentQestion >= qestions.length) {
      const finBlok = document.getElementById("finis_game");
      const closeQestions = document.getElementById("main-game");
      const goodResults = document.getElementById("good-result");
      const badResult = document.getElementById("bad-result");
      const textResult = document.getElementById("text-result");
      finBlok.classList.add("finish-game-active");
      closeQestions.classList.remove("main-game-active");
      goodResults.innerText = rightAnswers;
      badResult.innerText = wrongAnswers;
      if (rightAnswers >= 4) {
        textResult.innerText = userName.value + "Хороший результат";
      } else {
        textResult.innerText = userName.value + "Плохой результат";
      }

      return;
    }
    qestionsAll.innerText = qestions[curentQestion].qestion;
    for (let i = 0; i < btnAnswers.length; i++) {
      btnAnswers[i].innerText = qestions[curentQestion].answers[i];
      btnAnswers[i].onclick = () => {
        counterGameTwo.value = Number(counterGameTwo.value) + 1;
        if (btnAnswers[i].innerText == qestions[curentQestion].correctAnswer) {
          rightAnswers += 1;
          btnAnswers[i].style.backgroundColor = "green";
          setTimeout(() => {
            curentQestion++;
            chaneQestion();
            btnAnswers[i].style.backgroundColor = "white";
          }, 500);
        } else {
          wrongAnswers += 1;
          btnAnswers[i].style.backgroundColor = "red";
          setTimeout(() => {
            curentQestion++;
            chaneQestion();
            btnAnswers[i].style.backgroundColor = "white";
          }, 500);
        }
      };
    }
    numResultGood.innerText = rightAnswers;
    numResultAll.innerText = qestions.length;
  }
  chaneQestion();
}
addQestions();
const finishExit = document.getElementById("back-menu");
const finishStartAgain = document.getElementById("play-again");
const finishBlock = document.getElementById("finis_game");
function EndGame() {
  finishExit.addEventListener("click", () => {
    startGame.classList.remove("start-game-active");
    finishBlock.classList.remove("finish-game-active");

    curentQestion = 0;
    addQestions();
  });
  finishStartAgain.addEventListener("click", () => {
    finishBlock.classList.remove("finish-game-active");
    mainBlock.classList.add("main-game-active");
    finishBlock.classList.remove("finish-game-active");

    curentQestion = 0;
    addQestions();
  });
}
EndGame();
