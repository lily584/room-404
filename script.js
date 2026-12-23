
const cases = [
  {
    title: "The Empty Room",
    location: "Blackwood Hotel, Room 12",
    story: "A famous businessman has disappeared. His hotel room was locked from the inside. There is no sign of a struggle, but someone left a strange message on the mirror.",
    image: "CASE 01",
    actions: [
      { label: "Examine the mirror", clue: "The message reads: 'THE ANSWER IS IN ROOM 404.'", points: 10 },
      { label: "Search the desk", clue: "You discover a hotel receipt signed by someone named Daniel.", points: 10 },
      { label: "Question the receptionist", clue: "The receptionist says a mysterious woman visited the hotel.", points: 10 }
    ],
    suspects: ["Daniel — the businessman's assistant", "Maya — a mysterious visitor", "The receptionist — the last person to see him"],
    answer: 1,
    explanation: "Maya was secretly meeting the businessman. She discovered his plan to disappear and helped him escape."
  },
  {
    title: "The Last Message",
    location: "An abandoned apartment",
    story: "A journalist was found missing after sending one final message to her brother: 'Don't trust him.' Her phone contains a deleted conversation.",
    image: "CASE 02",
    actions: [
      { label: "Recover the deleted message", clue: "The deleted message mentions a meeting at midnight.", points: 10 },
      { label: "Search the bedroom", clue: "A photograph shows the journalist with a man wearing a silver watch.", points: 10 },
      { label: "Question her brother", clue: "Her brother says she was afraid of someone at work.", points: 10 }
    ],
    suspects: ["Omar — her brother", "Victor — her editor", "Nadia — her colleague"],
    answer: 1,
    explanation: "Victor had been hiding information from the journalist. He arranged the meeting to recover documents she had discovered."
  },
  {
    title: "The Silent Mansion",
    location: "Ravenswood Mansion",
    story: "The owner of a mansion vanished during a family gathering. Every guest claims they heard nothing. A broken clock is the only unusual object in the room.",
    image: "CASE 03",
    actions: [
      { label: "Inspect the broken clock", clue: "The clock stopped at 9:15. A tiny key is hidden behind it.", points: 10 },
      { label: "Search the library", clue: "A secret passage is hidden behind a bookshelf.", points: 10 },
      { label: "Question the gardener", clue: "The gardener saw someone enter the library carrying a suitcase.", points: 10 }
    ],
    suspects: ["Elena — the owner's daughter", "Marcus — the family lawyer", "Peter — the gardener"],
    answer: 0,
    explanation: "Elena used the secret passage to hide documents that would reveal the truth about the family inheritance."
  },
  {
    title: "The Missing Witness",
    location: "Central Police Archive",
    story: "A key witness in an important investigation has disappeared. Their file has been removed from the police archive, and someone has accessed the security system.",
    image: "CASE 04",
    actions: [
      { label: "Check the security logs", clue: "An employee accessed the archive using an expired password.", points: 10 },
      { label: "Inspect the empty file shelf", clue: "A small note says: 'Meet me where it all began.'", points: 10 },
      { label: "Question the security guard", clue: "The guard remembers seeing a police officer carrying a folder.", points: 10 }
    ],
    suspects: ["Officer James — archive investigator", "Rebecca — the witness's lawyer", "Sam — security guard"],
    answer: 0,
    explanation: "Officer James removed the file to protect the witness from a threat. He had been secretly arranging a safe relocation."
  },
  {
    title: "Room 404",
    location: "The Old Grand Hotel",
    story: "All four previous cases contain one mysterious reference: Room 404. You arrive at the abandoned hotel and discover that the room does not appear on any building plan. The final secret is waiting behind its door.",
    image: "FINAL CASE",
    actions: [
      { label: "Examine the hotel register", clue: "A name appears in every case file: Adrian Black.", points: 10 },
      { label: "Search the security office", clue: "A hidden recording reveals that the cases are connected.", points: 10 },
      { label: "Open the secret door", clue: "Behind the door is a wall covered with photographs of every previous crime.", points: 10 }
    ],
    suspects: ["Adrian Black — the hotel's former owner", "Maya — the visitor from Case 1", "Victor — the editor from Case 2"],
    answer: 0,
    explanation: "Adrian Black was behind the chain of events. He had been manipulating people connected to the hotel and hiding evidence in Room 404."
  }
];

let currentCase = 0;
let score = 0;
let evidence = [];
let investigated = [];
let detectiveName = "Lily";
let selectedSuspect = null;

const $ = id => document.getElementById(id);

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  $(screenId).classList.add("active");
}

$("start-btn").addEventListener("click", () => {
  detectiveName = $("player-name").value.trim() || "Lily";
  currentCase = 0;
  score = 0;
  evidence = [];
  investigated = [];
  showScreen("game-screen");
  renderCase();
});

function renderCase() {
  const data = cases[currentCase];

  $("case-number").textContent = `CASE ${String(currentCase + 1).padStart(2, "0")} / 05`;
  $("case-title").textContent = data.title;
  $("case-location").textContent = data.location;
  $("story-text").textContent = data.story;
  $("scene-image").innerHTML = `<div class="scene-overlay">${data.image}</div>`;

  $("choices").innerHTML = "";
  $("evidence-list").innerHTML = "";
  $("suspect-list").innerHTML = "";
  $("decision-area").innerHTML = "";
  $("next-btn").classList.add("hidden");

  data.actions.forEach((action, index) => {
    const button = document.createElement("button");
    button.textContent = action.label;
    button.disabled = investigated.includes(index);

    button.addEventListener("click", () => {
      investigated.push(index);
      evidence.push(action.clue);
      score += action.points;
      renderCase();
    });

    $("choices").appendChild(button);
  });

  if (evidence.length === 0) {
    $("evidence-list").textContent = "No evidence collected yet.";
  } else {
    evidence.forEach((clue, index) => {
      const item = document.createElement("p");
      item.textContent = `🔎 ${clue}`;
      $("evidence-list").appendChild(item);
    });
  }

  data.suspects.forEach((suspect, index) => {
    const button = document.createElement("button");
    button.textContent = suspect;
    button.classList.toggle("selected", selectedSuspect === index);
    button.addEventListener("click", () => {
      selectedSuspect = index;
      renderCase();
    });
    $("suspect-list").appendChild(button);
  });

  if (investigated.length === data.actions.length) {
    const accuseButton = document.createElement("button");
    accuseButton.textContent = "MAKE YOUR FINAL ACCUSATION";
    accuseButton.addEventListener("click", makeAccusation);
    $("decision-area").appendChild(accuseButton);
  }
}

function makeAccusation() {
  const data = cases[currentCase];

  if (selectedSuspect === null) {
    alert("Detective, choose a suspect before making your accusation!");
    return;
  }

  const correct = selectedSuspect === data.answer;

  if (correct) {
    score += 50;
    alert("CORRECT! " + data.explanation);
  } else {
    alert("INCORRECT! The real explanation: " + data.explanation);
  }

  $("decision-area").innerHTML = "";
  $("next-btn").classList.remove("hidden");
  $("next-btn").textContent =
    currentCase === cases.length - 1 ? "FINISH THE GAME" : "NEXT CASE";
  $("next-btn").onclick = nextCase;
}

function nextCase() {
  currentCase++;
  evidence = [];
  investigated = [];
  selectedSuspect = null;

  if (currentCase < cases.length) {
    renderCase();
  } else {
    showEnding();
  }
}

function showEnding() {
  showScreen("ending-screen");
  $("ending-title").textContent = "THE FILES ARE CLOSED";
  $("ending-text").textContent =
    `Detective ${detectiveName}, you completed all five investigations. Your discoveries have uncovered the mystery of Room 404.`;
  $("final-score").innerHTML =
    `<h2>FINAL SCORE: ${score}</h2><p>Cases completed: 5 / 5</p>`;
}

$("restart-btn").addEventListener("click", () => {
  currentCase = 0;
  score = 0;
  evidence = [];
  investigated = [];
  selectedSuspect = null;
  showScreen("intro-screen");
});

