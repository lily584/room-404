
const cases = [
  {
    title: "THE LOCKED ROOM",
    subtitle: "A sealed study. A missing key. Four people with reasons to lie.",
    victim: "Alexander Blackwood",
    location: "BLACKWOOD MANOR — PRIVATE STUDY",
    story: "Wealthy collector Alexander Blackwood was found dead inside his study. The door was locked from the inside, and the only window was bolted. A rare pocket watch has disappeared. Someone wants the police to believe this was impossible — but the room is full of small mistakes.",
    clues: [
      ["⌚", "The Stopped Watch", "Alexander's watch stopped at 10:15. The glass is cracked, but the hands were moved by someone after the incident."],
      ["🗝️", "The Duplicate Key", "A thin scratch beside the lock suggests a duplicate key was used. The original key was found on the desk."],
      ["🧵", "The Blue Thread", "A strand of dark-blue fabric is caught on the broken drawer. It matches the lining of a visitor's coat."]
    ],
    suspects: [
      ["Eleanor Blackwood", "The victim's daughter", "She says she was in the garden and heard nothing.", "I was outside. Father and I argued, but I left before ten.", "A gardener saw you near the study door.", "I went back for my bracelet. I didn't go inside.", "Why was your bracelet in the locked drawer?", "I... I was searching for the will. I never hurt him."],
      ["Daniel Hayes", "The family lawyer", "He handled the estate and knew the study's security.", "I was at my office all evening. Alexander trusted me.", "Your coat has the same blue thread found in the drawer.", "It must have come from the old chair. I haven't been near that room.", "You had access to the duplicate key.", "I made a copy for emergencies. Alexander asked me to."],
      ["Margaret", "The housekeeper", "She has worked at the manor for twenty years.", "I was preparing the guest rooms. I heard a crash.", "You knew the study's spare key location.", "I cleaned that room every morning. I know where everything is.", "Why did you hide the broken glass?", "I was afraid they'd blame me. I didn't kill him."],
      ["Thomas Reed", "The groundskeeper", "He was recently threatened with dismissal.", "I was fixing the east gate. Ask anyone.", "The gate camera shows nobody there.", "I took a break. I needed to speak to Alexander about my wages.", "You were seen carrying a small metal case.", "It was my toolbox. I swear I never entered the study."]
    ],
    killer: 1,
    reveal: "Daniel used his knowledge of the estate and a duplicate key. The blue thread from his coat caught on the drawer as he searched for the missing watch."
  },

  {
    title: "THE LAST TRAIN",
    subtitle: "A midnight platform. A vanished passenger. A timetable that does not add up.",
    victim: "Victor Laurent",
    location: "NORTHGATE STATION — PLATFORM 6",
    story: "Businessman Victor Laurent was discovered in an empty carriage after the final train. His briefcase was missing, and the station clock was seven minutes slow. Three witnesses claim they never saw him board. One of them is lying about the train itself.",
    clues: [
      ["🎫", "The Torn Ticket", "A ticket for the earlier service is torn in half. The time printed on it contradicts the station log."],
      ["📱", "The Unsent Message", "Victor's phone contains a draft: 'You said the documents would be safe. I know what you did.'"],
      ["🧳", "The Briefcase Mark", "A clean rectangle in the dust shows where a briefcase was removed from the luggage rack."]
    ],
    suspects: [
      ["Sophie Martin", "A fellow passenger", "She says Victor never entered her carriage.", "I was reading. I didn't notice anyone.", "A passenger remembers you speaking to Victor.", "He asked me for directions. That's all.", "Why did you tell staff you boarded the later train?", "I panicked. I missed the first one and didn't want anyone to know."],
      ["Robert Mills", "Station supervisor", "He controls platform access and the departure logs.", "The records are accurate. I was in the control room.", "The station clock was seven minutes slow.", "The clock has been unreliable for weeks. I filed a repair request.", "Who changed the platform log?", "I corrected a clerical error. I didn't touch Victor."],
      ["Adrian Cole", "Victor's business partner", "He was due to meet Victor about confidential documents.", "We cancelled our meeting. I went straight home.", "Victor's draft message mentions someone promising the documents were safe.", "He was accusing everyone. We had a disagreement about a contract.", "Your access card opened the staff corridor.", "I came back for my phone. I didn't meet Victor."],
      ["Isabella Cruz", "Food kiosk owner", "Her kiosk faces the platform entrance.", "I closed before the last train. I saw nothing.", "A receipt shows a purchase after closing time.", "I left the till open for a regular customer.", "Was Victor that customer?", "I don't know. A man in a dark coat paid cash."]
    ],
    killer: 2,
    reveal: "Adrian arranged the meeting, used the staff corridor and took Victor's briefcase. The altered timetable was meant to make the meeting appear impossible."
  },

  {
    title: "THE SILENT WEDDING",
    subtitle: "A celebration ends in silence. The wedding photographs reveal a hidden argument.",
    victim: "Leyla Demir",
    location: "DEMIR ESTATE — WEDDING HALL",
    story: "Bride Leyla Demir was found dead before the final dance. The guests heard a glass break, but the music never stopped. A page has been torn from the wedding planner's notebook. Everyone insists the evening was perfect — except the photographs tell another story.",
    clues: [
      ["🥂", "The Broken Glass", "A crystal glass was broken near the service door. Its rim has a trace of dark lipstick."],
      ["📷", "The Photograph", "A wedding photo shows someone entering the corridor moments before the music changed."],
      ["📖", "The Torn Planner Page", "The missing page contained a note: 'Meet me alone. I know about the letter.'"]
    ],
    suspects: [
      ["Emre Kaya", "The groom", "He says he stayed with the guests throughout the evening.", "I never left the dance floor. Everyone saw me.", "The photograph shows you in the corridor.", "That isn't me. The lighting makes it difficult to tell.", "The torn note mentions a letter you wrote.", "Leyla found it. I wanted to explain, not hurt her."],
      ["Selin Demir", "The bride's sister", "She helped organise the wedding and knew the schedule.", "I was with the photographer all night.", "The photographer says you disappeared for a few minutes.", "I was fixing my dress. I didn't want to ruin the pictures.", "Why did you hide the planner?", "Leyla asked me to keep it private. I was protecting her."],
      ["Murat", "The wedding singer", "He controlled the music and could cover sounds.", "I kept singing. I didn't even know anything happened.", "The music changed at the exact moment the corridor photo was taken.", "The playlist was automatic. I had no control.", "You had a copy of the service-door key.", "The staff gave it to me so I could bring in equipment."],
      ["Nadia", "The wedding planner", "She had access to every room and every guest list.", "I was checking the hall arrangements.", "You tore a page from your own planner.", "Leyla asked me to remove it. It was personal.", "What was written on it?", "A secret about the family. I promised not to repeat it."]
    ],
    killer: 0,
    reveal: "Emre followed Leyla into the corridor after she confronted him about the letter. The photograph and his changing story place him there."
  },

  {
    title: "THE MISSING WITNESS",
    subtitle: "A witness disappears before court. The people protecting him have their own secrets.",
    victim: "Michael Carter",
    location: "RIVERSIDE HOTEL — ROOM 218",
    story: "Michael Carter, a key witness in a corruption trial, was found dead in his hotel room. The security footage skips a short section, and his signed statement is missing. His sister says he was frightened — not of the people he was testifying against, but of someone he trusted.",
    clues: [
      ["📼", "The Missing Footage", "The hotel recording has a gap. The system was accessed with an authorised staff code."],
      ["✉️", "The Unsent Letter", "Michael wrote: 'If anything happens, check who signed the transfer order.'"],
      ["🔑", "The Service Key", "A service key was found beneath the desk. It belongs to the hotel's management office."]
    ],
    suspects: [
      ["Laura Carter", "The victim's sister", "She says Michael planned to leave town.", "He was scared. I told him to go to the police.", "The letter says he feared someone he trusted.", "He didn't tell me everything. I was trying to help.", "Did you sign his transfer papers?", "No. I don't work at the hotel."],
      ["Victor Hale", "Hotel manager", "He had access to security systems and room records.", "I was at a charity dinner all evening.", "Your staff code accessed the camera system.", "My deputy knows the code. Many people use it.", "Who authorised the room transfer?", "I signed a routine form. I didn't know Michael was involved."],
      ["James Porter", "Court security officer", "He was assigned to protect Michael before the trial.", "I left my shift when Michael said he was safe.", "The transfer order carries your signature.", "I was told to move him. It was an official instruction.", "Who gave you that instruction?", "I can't say. I thought it was for his protection."],
      ["The Observer", "Unknown caller", "A mysterious person contacted Michael repeatedly.", "You don't know who I am.", "Your calls appear on Michael's phone.", "He wanted information. I gave him what I could.", "Did you order James to move him?", "I gave an instruction. I never expected this to happen."]
    ],
    killer: 2,
    reveal: "James carried out the transfer that left Michael exposed. But the signed order points to a hidden organiser — the Observer — who is connected to the other cases."
  },

  {
    title: "ROOM 404",
    subtitle: "The final file. Every clue points back to the person asking the questions.",
    victim: "The Five Victims",
    location: "CONFIDENTIAL ARCHIVE — FILE 404",
    story: "A sealed archive contains copies of evidence from all four investigations. The same mark appears in every file: a small black square with the number 404. The chief has vanished. The Observer has sent one final message: 'Look at the reports you signed.'",
    clues: [
      ["📁", "The Altered Reports", "Each case report contains a change made after the detective submitted it. The edits came from the detective's own terminal."],
      ["🖋️", "The Familiar Ink", "The same rare ink appears on the planted notes in all five cases. A matching bottle is listed in the detective's personal effects."],
      ["🗝️", "The Archive Key", "The archive key was checked out under the detective's name — on a day the detective claimed to be elsewhere."]
    ],
    suspects: [
      ["The Detective", "Lead investigator", "Your own reports place you at the centre of every case.", "I was assigned to solve these murders. Nothing more.", "The edits were made from your terminal.", "Someone must have used my credentials.", "The archive key was checked out in your name.", "I don't remember taking it. The records can be forged."],
      ["The Police Chief", "Head of the division", "The chief authorised the five investigations.", "I wanted the truth. I never chose the detective.", "You approved every assignment.", "I was following the evidence. I didn't know what it meant.", "Why did you disappear?", "I was trying to survive long enough to expose the truth."],
      ["The Archivist", "Keeper of sealed files", "The archivist preserved evidence from every crime scene.", "I only store what I am given.", "The reports were altered after they reached your desk.", "I noticed the changes. I was ordered not to speak.", "Who gave the order?", "The detective. I have the signed instruction."],
      ["The Observer", "Unknown identity", "The Observer has appeared in every investigation.", "You have finally reached the right room.", "You knew details that were never made public.", "I was watching the person who created the crimes.", "Who is that person?", "Read the first report again. Look at the signature."]
    ],
    killer: 0,
    reveal: "The detective orchestrated the five crimes, planted evidence and then led the investigations to erase every trace. Room 404 was never just a case number — it was the signature left behind."
  }
];

let currentCase = 0;
let detective = "Detective";
let collected = new Set();
let answered = new Set();
let score = 0;
let caseResults = [];

const $ = id => document.getElementById(id);

const introScreen = $("introScreen");
const gameScreen = $("gameScreen");
const resultScreen = $("resultScreen");
const endingScreen = $("endingScreen");

function showScreen(screen) {
  [introScreen, gameScreen, resultScreen, endingScreen]
    .forEach(s => s.classList.add("hidden"));

  screen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
  detective = $("detectiveName").value.trim() || "Detective";

  $("detectiveDisplay").textContent =
    "INVESTIGATOR: " + detective.toUpperCase();

  currentCase = 0;
  score = 0;
  caseResults = [];

  showScreen(gameScreen);
  renderCase();
}

function renderCase() {
  const c = cases[currentCase];

  collected = new Set();
  answered = new Set();

  $("caseTitle").textContent = c.title;
  $("caseSubtitle").textContent = c.subtitle;
  $("caseNumber").textContent =
    String(currentCase + 1).padStart(2, "0");

  $("victimTitle").textContent = c.victim;
  $("caseStory").textContent = c.story;
  $("caseLocation").textContent = c.location;

  $("evidenceGrid").innerHTML = "";

  c.clues.forEach((clue, i) => {
    const card = document.createElement("article");
    card.className = "evidence-card";

    card.innerHTML = `
      <div class="card-icon">${clue[0]}</div>
      <h3>${clue[1]}</h3>
      <p>${clue[2]}</p>
      <span class="card-action">CLICK TO COLLECT +10</span>
    `;

    card.addEventListener("click", () => collectClue(i, card));
    $("evidenceGrid").appendChild(card);
  });

  $("suspectGrid").innerHTML = "";

  c.suspects.forEach((s, i) => {
    const card = document.createElement("button");

    card.className = "suspect-card";
    card.type = "button";

    card.innerHTML = `
      <div class="suspect-role">${s[1]}</div>
      <h3>${s[0]}</h3>
      <p>${s[2]}</p>
      <span class="card-action">INTERROGATE →</span>
    `;

    card.addEventListener("click", () => selectSuspect(i, card));
    $("suspectGrid").appendChild(card);
  });

  $("accuseSelect").innerHTML =
    '<option value="">Choose the culprit...</option>';

  c.suspects.forEach((s, i) => {
    $("accuseSelect").add(new Option(s[0], String(i)));
  });

  $("interviewTitle").textContent = "Select a suspect";
  $("interviewText").textContent =
    "Choose a person of interest above to begin questioning.";

  $("questionArea").innerHTML = "";
  $("answerArea").classList.add("hidden");
  $("feedbackArea").classList.add("hidden");

  updateProgress();
}

function collectClue(i, card) {
  if (collected.has(i)) return;

  collected.add(i);
  score += 10;

  card.classList.add("collected");
  card.querySelector(".card-action").textContent =
    "✓ EVIDENCE COLLECTED";

  updateProgress();
}

function selectSuspect(i, card) {
  document.querySelectorAll(".suspect-card")
    .forEach(x => x.classList.remove("selected"));

  card.classList.add("selected");

  const s = cases[currentCase].suspects[i];

  $("interviewTitle").textContent = s[0];
  $("interviewText").textContent = s[2];

  $("answerArea").classList.add("hidden");
  $("questionArea").innerHTML = "";

  for (let q = 0; q < 3; q++) {
    const key = `${currentCase}-${i}-${q}`;

    const btn = document.createElement("button");
    btn.className = "question-button";

    btn.textContent = [
      "Ask about their alibi",
      "Present a piece of evidence",
      "Press them about the contradiction"
    ][q];

    btn.disabled = answered.has(key);

    if (btn.disabled) btn.textContent += " ✓";

    btn.addEventListener("click", () => askQuestion(i, q, btn));

    $("questionArea").appendChild(btn);
  }
}

function askQuestion(i, q, btn) {
  const key = `${currentCase}-${i}-${q}`;

  if (answered.has(key)) return;

  answered.add(key);
  score += 5;

  const s = cases[currentCase].suspects[i];

  $("answerArea").textContent =
    s[3 + q] || "The suspect refuses to answer.";

  $("answerArea").classList.remove("hidden");

  btn.disabled = true;
  btn.textContent += " ✓";

  const allThreeAnswered = [0, 1, 2].every(n =>
    answered.has(`${currentCase}-${i}-${n}`)
  );

  if (allThreeAnswered) {
    document.querySelectorAll(".suspect-card")[i]
      .classList.add("questioned");
  }

  updateProgress();
}

function updateProgress() {
  const allQuestions = cases[currentCase].suspects.length * 3;
  const total = collected.size + answered.size;
  const max = 3 + allQuestions;

  const pct = Math.round(total / max * 100);

  $("progressText").textContent = pct + "%";
  $("progressBar").style.width = pct + "%";

  $("caseDots").innerHTML = cases.map((_, i) =>
    `<span class="case-dot ${i <= currentCase ? "done" : ""}"></span>`
  ).join("");

  const ready =
    collected.size === 3 &&
    answered.size === allQuestions;

  $("accuseButton").disabled = !ready;

  $("accusationHint").textContent = ready
    ? "All evidence reviewed. Make your final accusation."
    : "Collect all 3 clues and ask all 3 questions to every suspect.";
}

function accuse() {
  const choice = $("accuseSelect").value;

  if (choice === "") return;

  const c = cases[currentCase];
  const correct = Number(choice) === c.killer;

  if (correct) {
    score += 30;
    caseResults.push(true);
  } else {
    caseResults.push(false);
  }

  $("resultIcon").textContent = correct ? "✓" : "×";

  $("resultIcon").className =
    "result-icon" + (correct ? "" : " danger");

  $("resultTitle").textContent =
    correct ? "CASE SOLVED" : "WRONG ACCUSATION";

  $("resultText").textContent = correct
    ? `Excellent work, ${detective}. You identified the person responsible.`
    : `Your accusation does not match the evidence. The real culprit was ${c.suspects[c.killer][0]}.`;

  $("resultDetail").innerHTML = `
    <div class="panel-kicker">DETECTIVE'S FINDINGS</div>
    <h2>${c.suspects[c.killer][0]}</h2>
    <p>${c.reveal}</p>
  `;

  $("nextButton").textContent =
    currentCase === 4
      ? "OPEN THE FINAL REPORT →"
      : "CONTINUE TO NEXT CASE →";

  showScreen(resultScreen);
}

function nextCase() {
  if (currentCase < 4) {
    currentCase++;
    showScreen(gameScreen);
    renderCase();
  } else {
    showEnding();
  }
}

function showEnding() {
  $("endingText").textContent =
    `${detective}, you completed all five investigations. The evidence has finally been connected.`;

  $("finalScore").textContent =
    `FINAL SCORE: ${score} POINTS  •  ${caseResults.filter(Boolean).length}/5 CORRECT ACCUSATIONS`;

  showScreen(endingScreen);
}

function restart() {
  showScreen(introScreen);
  $("detectiveName").value = detective;
}

$("startButton").addEventListener("click", startGame);
$("accuseButton").addEventListener("click", accuse);
$("nextButton").addEventListener("click", nextCase);
$("restartButton").addEventListener("click", restart);

$("detectiveName").addEventListener("keydown", e => {
  if (e.key === "Enter") startGame();
});
