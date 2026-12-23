
const cases = [
  {
    title: "THE LOCKED ROOM",
    victim: "Victim: Alexander Blackwood",
    location: "Blackwood Estate — Room 12",
    art: "01",
    story: "Alexander Blackwood was found dead inside his locked study. The windows were closed, the door was locked from the inside, and nobody admits entering the room. Four people were inside the estate that night. One of them is lying.",
    evidence: [
      {
        name: "Broken glass",
        description: "A glass was broken beside the desk. There is a fingerprint on one piece."
      },
      {
        name: "The missing key",
        description: "The study key is missing. A duplicate key was recently made."
      },
      {
        name: "The letter",
        description: "A letter says Alexander planned to change his will the next morning."
      }
    ],
    suspects: [
      {
        name: "Eleanor Blackwood",
        role: "The wife",
        description: "She says she was in the garden.",
        questions: [
          ["Where were you at 10 PM?", "I was in the garden. I needed some air."],
          ["Did you know about the new will?", "No. Alexander never discussed his plans with me."],
          ["Why is your fingerprint on the glass?", "I touched it earlier that evening. That proves nothing."]
        ]
      },
      {
        name: "Daniel Hayes",
        role: "The personal assistant",
        description: "He controlled the household schedule.",
        questions: [
          ["Did you have access to the study?", "Yes, I had access. I worked for Mr. Blackwood."],
          ["Did you make a duplicate key?", "No. I never needed another key."],
          ["Why did you lie about leaving at 9 PM?", "I was afraid you would discover my argument with him."]
        ]
      },
      {
        name: "Margaret",
        role: "The housekeeper",
        description: "She heard an argument before the incident.",
        questions: [
          ["What did you hear?", "I heard Alexander arguing with a man."],
          ["Did you see anyone enter?", "I saw Daniel near the study."],
          ["Why didn't you report it?", "I was afraid of losing my job."]
        ]
      },
      {
        name: "Thomas Reed",
        role: "The business partner",
        description: "He was about to lose a large amount of money.",
        questions: [
          ["Were you arguing with Alexander?", "We disagreed about business. Nothing more."],
          ["Did you know about his will?", "I heard rumors."],
          ["Where were you when he died?", "In the dining room."]
        ]
      }
    ],
    killer: 1,
    explanation: "Daniel Hayes made a duplicate key and entered the study. He killed Alexander because the new will would expose financial theft. Margaret saw him near the study."
  },

  {
    title: "THE LAST TRAIN",
    victim: "Victim: Victor Laurent",
    location: "Midnight Express — Carriage 6",
    art: "02",
    story: "Victor Laurent was found dead aboard a train travelling through the countryside. The train never stopped during the journey. Four passengers had reasons to meet him. One passenger's story changes every time you ask a question.",
    evidence: [
      {
        name: "The ticket",
        description: "A ticket shows someone entered carriage 6 using another passenger's name."
      },
      {
        name: "The stopped watch",
        description: "Victor's watch stopped at 11:20 PM."
      },
      {
        name: "The torn photograph",
        description: "A photograph of Victor with an unknown person was torn in half."
      }
    ],
    suspects: [
      {
        name: "Sophie Martin",
        role: "The journalist",
        description: "She was writing a story about Victor.",
        questions: [
          ["Why were you on the train?", "I was travelling to meet an editor."],
          ["Did Victor contact you?", "He sent me one message, but I ignored it."],
          ["Why was your ticket in his bag?", "He must have picked it up by mistake."]
        ]
      },
      {
        name: "Robert Mills",
        role: "The conductor",
        description: "He controlled access to the carriages.",
        questions: [
          ["Did you see Victor?", "I checked his ticket earlier."],
          ["Did anyone enter carriage 6?", "Nobody entered after departure."],
          ["Why is your name on this second ticket?", "That ticket is not mine."]
        ]
      },
      {
        name: "Adrian Cole",
        role: "The business rival",
        description: "Victor had threatened to expose him.",
        questions: [
          ["What was your relationship with Victor?", "We were business rivals."],
          ["Did you meet him tonight?", "No. I never entered carriage 6."],
          ["Why is your photograph in his pocket?", "He was trying to threaten me."]
        ]
      },
      {
        name: "Isabella",
        role: "The mysterious passenger",
        description: "She was sitting near Victor.",
        questions: [
          ["Did you hear anything?", "I heard a loud argument."],
          ["Who was arguing?", "I couldn't see clearly."],
          ["Why did you change your seat?", "I wanted to be alone."]
        ]
      }
    ],
    killer: 2,
    explanation: "Adrian entered carriage 6 using a second ticket and confronted Victor. He killed him to prevent the release of documents exposing his fraud."
  },

  {
    title: "THE SILENT WEDDING",
    victim: "Victim: Leyla Demir",
    location: "Demir Family Mansion",
    art: "03",
    story: "During a wedding celebration, Leyla Demir disappeared. She was later discovered dead in a locked room. The guests claim the music never stopped. A secret relationship and a hidden family document may explain the murder.",
    evidence: [
      {
        name: "The wedding invitation",
        description: "A second invitation has a handwritten message on the back."
      },
      {
        name: "The broken necklace",
        description: "Leyla's necklace was found near the locked room."
      },
      {
        name: "The hidden photograph",
        description: "A photograph shows Leyla meeting someone secretly."
      }
    ],
    suspects: [
      {
        name: "Emre Kaya",
        role: "The groom",
        description: "He had argued with Leyla earlier.",
        questions: [
          ["When did you last see Leyla?", "Before the wedding ceremony."],
          ["What were you arguing about?", "She wanted to cancel the wedding."],
          ["Why is your photograph in her room?", "We were together earlier that evening."]
        ]
      },
      {
        name: "Selin Demir",
        role: "The sister",
        description: "She knew about Leyla's secret.",
        questions: [
          ["Did Leyla tell you anything?", "She said she was frightened."],
          ["Who was she frightened of?", "She never told me."],
          ["Why did you hide the photograph?", "I wanted to protect the family."]
        ]
      },
      {
        name: "Murat",
        role: "The uncle",
        description: "He controlled the family inheritance.",
        questions: [
          ["Did Leyla want to change the inheritance?", "She mentioned it once."],
          ["Were you in the mansion all night?", "Yes, I never left."],
          ["Why did you delete your phone messages?", "They were private family matters."]
        ]
      },
      {
        name: "Nadia",
        role: "The wedding planner",
        description: "She had access to every room.",
        questions: [
          ["Did you see Leyla leave?", "I saw her go upstairs."],
          ["Who followed her?", "I saw Emre behind her."],
          ["Why did you hide this?", "I was afraid to become involved."]
        ]
      }
    ],
    killer: 0,
    explanation: "Emre confronted Leyla after she threatened to cancel the wedding and reveal his secret. Their argument ended in murder. Nadia witnessed him following Leyla."
  },

  {
    title: "THE MISSING WITNESS",
    victim: "Victim: Michael Carter",
    location: "Central Police Archive",
    art: "04",
    story: "Michael Carter was a witness in a major criminal investigation. Before he could testify, he disappeared. His apartment was empty, his files were destroyed, and the police archive was accessed using an unknown account. Someone powerful wants the truth buried.",
    evidence: [
      {
        name: "The deleted file",
        description: "A deleted document contains the initials J.P."
      },
      {
        name: "The security recording",
        description: "A person wearing a police uniform entered the archive."
      },
      {
        name: "The anonymous message",
        description: "The message reads: 'The observer is watching.'"
      }
    ],
    suspects: [
      {
        name: "Laura Carter",
        role: "The sister",
        description: "She was the last person to speak to Michael.",
        questions: [
          ["Did Michael seem afraid?", "Yes, he said someone was following him."],
          ["Did he name the person?", "He mentioned a police officer."],
          ["Why did you hide his last message?", "I was trying to protect him."]
        ]
      },
      {
        name: "Victor Hale",
        role: "The investigator",
        description: "He managed the missing witness file.",
        questions: [
          ["Who accessed the archive?", "I have no idea."],
          ["Did you know Michael personally?", "Only through the investigation."],
          ["Why was your account used?", "Someone may have stolen my password."]
        ]
      },
      {
        name: "James Porter",
        role: "The police officer",
        description: "He was responsible for protecting Michael.",
        questions: [
          ["Where were you that night?", "At the station."],
          ["Why does the recording show your uniform?", "Many officers wear the same uniform."],
          ["Did you contact Michael?", "I was ordered to move him to another location."]
        ]
      },
      {
        name: "The Observer",
        role: "Unknown identity",
        description: "An anonymous person who knows every detail.",
        questions: [
          ["Who are you?", "Someone who has watched every investigation."],
          ["Why are you following Michael?", "Because he discovered too much."],
          ["Who gave you the orders?", "You already know the answer."]
        ]
      }
    ],
    killer: 2,
    explanation: "James Porter arranged Michael's disappearance under orders from an unknown person. He accessed the archive to erase evidence. The Observer's identity remains hidden."
  },

  {
    title: "ROOM 404",
    victim: "Victim: The truth itself",
    location: "The Abandoned Detective Headquarters",
    art: "404",
    story: "You have solved four cases. But every crime contains the same strange symbol: 404. The evidence leads back to your own detective headquarters. The final file contains photographs of every victim, every suspect, and you. Someone has been controlling the investigations from the beginning.",
    evidence: [
      {
        name: "The original case file",
        description: "The first investigation was opened before the first murder occurred."
      },
      {
        name: "The secret recording",
        description: "A voice gives instructions to someone who sounds exactly like you."
      },
      {
        name: "The final photograph",
        description: "A photograph shows you standing beside the crime scene before police arrived."
      }
    ],
    suspects: [
      {
        name: "The Detective",
        role: "The investigator",
        description: "You have been present in every case.",
        questions: [
          ["Where were you before the first crime?", "I was assigned to the investigation."],
          ["Why is your fingerprint on the original file?", "I handled the evidence."],
          ["Why does the recording sound like you?", "It must have been edited."]
        ]
      },
      {
        name: "The Police Chief",
        role: "The department leader",
        description: "He assigned every case to you.",
        questions: [
          ["Why did you choose me?", "You were the best detective available."],
          ["Did you know about Room 404?", "I heard the name, nothing more."],
          ["Who created the original files?", "The records department."]
        ]
      },
      {
        name: "The Archivist",
        role: "The keeper of old files",
        description: "He discovered the original case records.",
        questions: [
          ["Who changed the case dates?", "Someone with administrator access."],
          ["Did you meet the detective?", "Several times."],
          ["What is Room 404?", "A file that was never supposed to exist."]
        ]
      },
      {
        name: "The Observer",
        role: "The mysterious figure",
        description: "The person who has watched every case.",
        questions: [
          ["Who is behind the crimes?", "The person asking the questions."],
          ["Why did you choose these victims?", "They were all connected to the same secret."],
          ["Where is the final evidence?", "Inside your own case file."]
        ]
      }
    ],
    killer: 0,
    explanation: "The detective orchestrated the crimes and manipulated the investigations. Every case was designed to hide the detective's involvement. The detective was never just solving the murders — the detective was behind them."
  }
];

let currentCase = 0;
let score = 0;
let detectiveName = "Detective";
let collected = [];
let questioned = [];
let selectedSuspect = null;
let solved = false;

const $ = id => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.hidden = true);
  $(id).hidden = false;
}

$("startBtn").addEventListener("click", () => {
  detectiveName = $("detectiveName").value.trim() || "Detective";
  currentCase = 0;
  score = 0;
  showScreen("investigation");
  renderCase();
});

function renderCase() {
  const c = cases[currentCase];

  collected = [];
  questioned = [];
  selectedSuspect = null;
  solved = false;

  $("caseNumber").textContent =
    `CASE ${currentCase + 1} / ${cases.length}`;
  $("score").textContent = `SCORE: ${score}`;
  $("sceneArt").textContent = c.art;
  $("sceneLocation").textContent = c.location;
  $("caseTitle").textContent = c.title;
  $("victim").textContent = c.victim;
  $("story").textContent = c.story;

  $("evidenceChoices").innerHTML = "";
  $("suspects").innerHTML = "";
  $("interrogation").innerHTML =
    '<p class="hint">Select a suspect to begin questioning.</p>';
  $("evidenceCollected").textContent = "No evidence collected.";
  $("accusationChoices").innerHTML = "";
  $("decisionHint").textContent =
    "Collect all three clues and question every suspect before making your accusation.";
  $("result").textContent = "";
  $("nextBtn").hidden = true;

  c.evidence.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.textContent = `Examine: ${item.name}`;

    btn.addEventListener("click", () => {
      if (collected.includes(index)) return;

      collected.push(index);
      score += 10;
      btn.disabled = true;
      btn.textContent = `✓ ${item.name}`;
      renderCollectedEvidence();
      updateProgress();
    });

    $("evidenceChoices").appendChild(btn);
  });

  c.suspects.forEach((suspect, index) => {
    const card = document.createElement("button");
    card.className = "suspect-card";
    card.innerHTML = `
      <strong>${suspect.name}</strong>
      <p>${suspect.role}</p>
      <p>${suspect.description}</p>
    `;

    card.addEventListener("click", () => {
      selectedSuspect = index;
      document.querySelectorAll(".suspect-card").forEach((el, i) => {
        el.classList.toggle("selected", i === index);
      });
      renderInterrogation(index);
    });

    $("suspects").appendChild(card);
  });

  updateProgress();
}

function renderCollectedEvidence() {
  const box = $("evidenceCollected");
  box.innerHTML = "";

  collected.forEach(index => {
    const item = cases[currentCase].evidence[index];
    const div = document.createElement("div");
    div.className = "evidence-item";
    div.textContent = `🔎 ${item.name}: ${item.description}`;
    box.appendChild(div);
  });
}

function renderInterrogation(index) {
  const suspect = cases[currentCase].suspects[index];
  const box = $("interrogation");

  box.innerHTML = `
    <h4>INTERROGATING: ${suspect.name}</h4>
    <p class="hint">Choose a question. Listen carefully to the answer.</p>
  `;

  suspect.questions.forEach((pair, qIndex) => {
    const btn = document.createElement("button");
    const alreadyAsked = questioned.includes(`${index}-${qIndex}`);

    btn.textContent = alreadyAsked
      ? `✓ ${pair[0]}`
      : `Ask: ${pair[0]}`;

    btn.disabled = alreadyAsked;

    btn.addEventListener("click", () => {
      const key = `${index}-${qIndex}`;
      if (questioned.includes(key)) return;

      questioned.push(key);
      score += 5;

      const answer = document.createElement("div");
      answer.className = "answer";
      answer.innerHTML =
        `<strong>${suspect.name}:</strong><br>${pair[1]}`;

      box.appendChild(answer);
      btn.disabled = true;
      btn.textContent = `✓ ${pair[0]}`;

      updateProgress();
    });

    box.appendChild(btn);
  });
}

function updateProgress() {
  const totalQuestions = cases[currentCase].suspects.length * 3;

  const ready =
    collected.length === 3 &&
    questioned.length === totalQuestions;

  $("decisionHint").textContent = ready
    ? "You have collected the evidence and questioned everyone. Choose the person you believe committed the crime."
    : `Evidence: ${collected.length}/3 · Questions asked: ${questioned.length}/${totalQuestions}`;

  if (ready) renderAccusations();
}

function renderAccusations() {
  const box = $("accusationChoices");
  box.innerHTML = "";

  cases[currentCase].suspects.forEach((suspect, index) => {
    const btn = document.createElement("button");
    btn.textContent = `Accuse ${suspect.name}`;

    btn.addEventListener("click", () => accuse(index));

    box.appendChild(btn);
  });
}

function accuse(index) {
  if (solved) return;

  solved = true;
  const c = cases[currentCase];

  if (index === c.killer) {
    score += 50;
    $("result").textContent =
      `CORRECT, ${detectiveName}! You identified the culprit. ${c.explanation}`;
  } else {
    $("result").textContent =
      `WRONG ACCUSATION. The real culprit was ${c.suspects[c.killer].name}. ${c.explanation}`;
  }

  $("score").textContent = `SCORE: ${score}`;
  $("accusationChoices").innerHTML = "";
  $("nextBtn").hidden = false;

  $("nextBtn").textContent =
    currentCase === cases.length - 1
      ? "REVEAL THE FINAL TRUTH"
      : "UNLOCK NEXT CASE →";
}

$("nextBtn").addEventListener("click", () => {
  if (!solved) return;

  currentCase++;

  if (currentCase < cases.length) {
    renderCase();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    showEnding();
  }
});

function showEnding() {
  showScreen("ending");

  $("endingTitle").textContent = "THE DETECTIVE WAS THE KILLER";

  $("endingStory").textContent =
    `Detective ${detectiveName}, you have completed all five investigations.

But the final evidence reveals the truth.

You were connected to every crime. You controlled the evidence, manipulated the suspects, and directed the investigations away from yourself.

You were never simply chasing a murderer.

You were hiding from the truth.

ROOM 404 was not a place.

It was the secret inside your own mind.

THE END... OR IS IT?`;

  $("finalScore").textContent = `FINAL SCORE: ${score}`;
}

$("restartBtn").addEventListener("click", () => {
  currentCase = 0;
  score = 0;
  showScreen("intro");
});
