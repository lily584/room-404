
const cases = [
  {
    title: "THE LOCKED ROOM",
    victim: "Alexander Blackwood",
    location: "Blackwood Mansion, London",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1200",
    caption: "A mansion hiding a terrible secret.",
    story: "Alexander Blackwood was found dead inside his locked study. The windows were closed, the door was locked, and nobody admitted entering the room. Three people were inside the mansion that night.",
    evidence: [
      "A broken glass beside the desk.",
      "A wet footprint near the window.",
      "A clock stopped at 11:40 PM."
    ],
    suspects: [
      { name: "Daniel Hayes", role: "The Butler", detail: "He claims he was preparing dinner." },
      { name: "Sophia Blackwood", role: "The Daughter", detail: "She says she was upstairs." },
      { name: "Oliver Reed", role: "The Business Partner", detail: "He claims he left before midnight." }
    ],
    rounds: [
      {
        question: "Which clue should you investigate first?",
        choices: ["The broken glass", "The wet footprint", "The stopped clock"],
        correct: 1,
        explanation: "The wet footprint suggests someone may have used the window or entered from outside."
      },
      {
        question: "Who had a reason to lie about being near the study?",
        choices: ["Daniel Hayes", "Sophia Blackwood", "Oliver Reed"],
        correct: 0,
        explanation: "Daniel's statement conflicts with the evidence. He knew the mansion's secret passages."
      },
      {
        question: "Who killed Alexander?",
        choices: ["Sophia Blackwood", "Daniel Hayes", "Oliver Reed"],
        correct: 1,
        explanation: "Daniel used a hidden passage to enter the study and staged the locked-room mystery."
      }
    ],
    ending: "Daniel confessed. But before the police arrived, he whispered: 'This was not my idea. Someone gave me the instructions.'"
  },
  {
    title: "THE LAST TRAIN",
    victim: "Victor Laurent",
    location: "The Midnight Express, Europe",
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=1200",
    caption: "A journey with no safe destination.",
    story: "A wealthy businessman was discovered dead in a private train compartment. The train never stopped during the journey. Four passengers had access to the corridor.",
    evidence: [
      "A torn first-class ticket.",
      "A passenger's missing suitcase.",
      "A mysterious message: 'You know what happened.'"
    ],
    suspects: [
      { name: "Adrian Cole", role: "The Passenger", detail: "He says he slept throughout the journey." },
      { name: "Mia Laurent", role: "The Victim's Wife", detail: "She claims they were arguing earlier." },
      { name: "Thomas Bell", role: "The Conductor", detail: "He insists nobody entered the compartment." }
    ],
    rounds: [
      {
        question: "What is the most suspicious evidence?",
        choices: ["The torn ticket", "The missing suitcase", "The mysterious message"],
        correct: 2,
        explanation: "The message proves the victim was involved in a secret conflict."
      },
      {
        question: "Who is hiding information?",
        choices: ["Adrian Cole", "Mia Laurent", "Thomas Bell"],
        correct: 0,
        explanation: "Adrian's story changes when questioned about the corridor."
      },
      {
        question: "Who killed Victor?",
        choices: ["Thomas Bell", "Adrian Cole", "Mia Laurent"],
        correct: 1,
        explanation: "Adrian confronted Victor over a secret business agreement."
      }
    ],
    ending: "Adrian was arrested. In his pocket, investigators found a note with the same strange symbol from the first case."
  },
  {
    title: "THE SILENT WEDDING",
    victim: "Leyla Demir",
    location: "A luxury hotel, Istanbul",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
    caption: "A wedding that became a nightmare.",
    story: "During a wedding celebration, Leyla Demir disappeared. Later, she was found dead in a private room. Guests say they heard an argument shortly before the discovery.",
    evidence: [
      "A wedding invitation with a handwritten note.",
      "A broken necklace.",
      "A photograph with one person scratched out."
    ],
    suspects: [
      { name: "Emre Kaya", role: "The Groom", detail: "He says Leyla was happy that evening." },
      { name: "Selin Arslan", role: "The Best Friend", detail: "She claims she never left the ballroom." },
      { name: "Kerem Yilmaz", role: "The Photographer", detail: "He says he was taking pictures outside." }
    ],
    rounds: [
      {
        question: "Which clue connects the suspects?",
        choices: ["The invitation", "The broken necklace", "The scratched photograph"],
        correct: 2,
        explanation: "The photograph shows someone who was connected to all three suspects."
      },
      {
        question: "Who had the strongest reason to hide the past?",
        choices: ["Emre Kaya", "Selin Arslan", "Kerem Yilmaz"],
        correct: 0,
        explanation: "Emre knew Leyla had discovered a secret from his past."
      },
      {
        question: "Who killed Leyla?",
        choices: ["Kerem Yilmaz", "Emre Kaya", "Selin Arslan"],
        correct: 1,
        explanation: "Emre confronted Leyla after she threatened to reveal his secret."
      }
    ],
    ending: "Emre was arrested. He revealed that someone had been paying people to keep an old investigation buried."
  },
  {
    title: "THE MISSING WITNESS",
    victim: "Michael Carter",
    location: "New York City",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200",
    caption: "The witness knew too much.",
    story: "Michael Carter was about to testify in a major investigation. Before he could speak, he was found dead. His files disappeared, and his apartment had been searched.",
    evidence: [
      "An empty folder marked ROOM 404.",
      "A photograph of an old police station.",
      "A recording containing the words: 'The detective knows.'"
    ],
    suspects: [
      { name: "James Porter", role: "The Former Officer", detail: "He says he retired years ago." },
      { name: "Emma Carter", role: "The Sister", detail: "She says Michael trusted nobody." },
      { name: "Ryan Brooks", role: "The Journalist", detail: "He was investigating the same case." }
    ],
    rounds: [
      {
        question: "What should you investigate?",
        choices: ["The empty folder", "The old photograph", "The recording"],
        correct: 0,
        explanation: "ROOM 404 appears in several documents connected to the missing files."
      },
      {
        question: "Who knows about the original investigation?",
        choices: ["Emma Carter", "James Porter", "Ryan Brooks"],
        correct: 1,
        explanation: "James was involved in the old police investigation."
      },
      {
        question: "Who arranged Michael's death?",
        choices: ["Ryan Brooks", "Emma Carter", "James Porter"],
        correct: 2,
        explanation: "James admitted arranging the crime, but claimed he was following someone else's orders."
      }
    ],
    ending: "James looked directly at you. 'You really don't remember, Detective? You were there seventeen years ago.'"
  },
  {
    title: "ROOM 404",
    victim: "The Truth",
    location: "The Abandoned Police Archive",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200",
    caption: "The final room. The final secret.",
    story: "You arrive at an abandoned police archive. The door is marked ROOM 404. Inside, you discover files about every victim. But the final file contains your own photograph.",
    evidence: [
      "Your photograph inside the original case file.",
      "A recording of your voice giving instructions.",
      "A report dated seventeen years ago, signed by you."
    ],
    suspects: [
      { name: "Daniel Hayes", role: "Case One", detail: "He followed instructions." },
      { name: "Adrian Cole", role: "Case Two", detail: "He was paid to stay silent." },
      { name: "James Porter", role: "Case Four", detail: "He knew the truth about you." }
    ],
    rounds: [
      {
        question: "Who appears in every original case file?",
        choices: ["The victims", "You, the detective", "The police chief"],
        correct: 1,
        explanation: "Your signature appears on documents from every case."
      },
      {
        question: "What was hidden seventeen years ago?",
        choices: ["A stolen diamond", "A falsified police report", "A missing witness"],
        correct: 1,
        explanation: "The original investigation was altered, and you were responsible."
      },
      {
        question: "Who connected all five crimes?",
        choices: ["James Porter", "The police chief", "You"],
        correct: 2,
        explanation: "You arranged the chain of crimes to hide your role in the original investigation."
      }
    ],
    ending: "The truth finally comes back. You were never simply investigating five crimes. You had created the mystery to hide what happened seventeen years ago. Every suspect was a piece of your past. Every clue led back to you. The detective was the killer all along."
  }
];

let currentCase = 0;
let currentRound = 0;
let score = 0;
let mistakes = 0;
let detectiveName = "Detective";

function $(id) {
  return document.getElementById(id);
}

function startGame() {
  detectiveName = $("nameInput").value.trim() || "Detective";
  currentCase = 0;
  currentRound = 0;
  score = 0;
  mistakes = 0;

  $("playerName").textContent = detectiveName;
  $("introScreen").classList.add("hidden");
  $("endingScreen").classList.add("hidden");
  $("caseScreen").classList.remove("hidden");

  loadCase();
}

function loadCase() {
  const c = cases[currentCase];
  currentRound = 0;

  $("caseNumber").textContent = `CASE ${currentCase + 1}`;
  $("caseTitle").textContent = c.title;
  $("caseLocation").textContent = c.location;
  $("caseCounter").textContent = `${currentCase + 1} / ${cases.length}`;
  $("progressBar").style.width = `${(currentCase / cases.length) * 100}%`;

  $("sceneImage").src = c.image;
  $("sceneImage").alt = c.caption;
  $("imageCaption").textContent = c.caption;

  $("chapterLabel").textContent = `CHAPTER ${currentCase + 1}`;
  $("sceneTitle").textContent = c.victim;
  $("storyText").textContent = c.story;

  $("evidenceList").innerHTML = c.evidence
    .map(item => `<div class="evidence-card">🔎 ${item}</div>`)
    .join("");

  $("suspectList").innerHTML = c.suspects
    .map((s, i) => `
      <div class="suspect-card">
        <strong>${i + 1}. ${s.name}</strong>
        <span>${s.role}</span>
        <p>${s.detail}</p>
      </div>
    `)
    .join("");

  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("continueButton").classList.add("hidden");

  loadRound();
}

function loadRound() {
  const round = cases[currentCase].rounds[currentRound];

  $("choiceTitle").textContent = round.question;
  $("choices").innerHTML = "";

  round.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = choice;
    button.addEventListener("click", () => chooseAnswer(index));
    $("choices").appendChild(button);
  });

  $("feedback").textContent = "";
  $("feedback").className = "feedback";
  $("continueButton").classList.add("hidden");
}

function chooseAnswer(index) {
  const round = cases[currentCase].rounds[currentRound];
  const buttons = $("choices").querySelectorAll("button");

  buttons.forEach(button => button.disabled = true);

  if (index === round.correct) {
    score += 100;
    $("feedback").textContent = "CORRECT! " + round.explanation;
    $("feedback").className = "feedback correct";
    buttons[index].classList.add("correct-choice");
  } else {
    mistakes++;
    $("feedback").textContent =
      "NOT QUITE. The correct answer was: " +
      round.choices[round.correct] + ". " + round.explanation;
    $("feedback").className = "feedback wrong";
    buttons[index].classList.add("wrong-choice");
    buttons[round.correct].classList.add("correct-choice");
  }

  $("continueButton").textContent =
    currentRound < 2 ? "CONTINUE INVESTIGATION →" : "SOLVE THE CASE →";

  $("continueButton").classList.remove("hidden");
}

function nextStep() {
  if (currentRound < 2) {
    currentRound++;
    loadRound();
  } else {
    completeCase();
  }
}

function completeCase() {
  const c = cases[currentCase];

  $("storyText").textContent = c.ending;
  $("chapterLabel").textContent = "CASE CLOSED";
  $("sceneTitle").textContent = "THE INVESTIGATION CONTINUES...";
  $("choices").innerHTML = "";
  $("choiceTitle").textContent = "The case has been solved.";
  $("feedback").textContent = "";
  $("continueButton").textContent =
    currentCase < cases.length - 1 ? "OPEN NEXT CASE →" : "ENTER ROOM 404 →";

  $("continueButton").onclick = () => {
    currentCase++;

    if (currentCase < cases.length) {
      $("continueButton").onclick = nextStep;
      loadCase();
    } else {
      showFinalEnding();
    }
  };

  $("continueButton").classList.remove("hidden");
}

function showFinalEnding() {
  $("caseScreen").classList.add("hidden");
  $("endingScreen").classList.remove("hidden");

  $("endingTitle").textContent = "THE DETECTIVE WAS THE KILLER";
  $("endingStory").textContent =
    `Detective ${detectiveName}, the truth is finally exposed. ` +
    cases[4].ending;

  $("finalStats").textContent =
    `FINAL SCORE: ${score} | MISTAKES: ${mistakes} | CASES SOLVED: 5`;

  $("progressBar").style.width = "100%";
}

function restartGame() {
  currentCase = 0;
  currentRound = 0;
  score = 0;
  mistakes = 0;

  $("endingScreen").classList.add("hidden");
  $("caseScreen").classList.add("hidden");
  $("introScreen").classList.remove("hidden");

  $("continueButton").onclick = nextStep;
}

   
