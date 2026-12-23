

document.addEventListener("DOMContentLoaded", () => {
  const cases = [
    {
      title: "The Empty Room",
      location: "Blackwood Hotel",
      story: "A businessman has disappeared from a locked hotel room. A strange message has appeared on the mirror. Three people were seen near his room.",
      clues: [
        "A hotel key was found underneath the bed.",
        "A broken watch stopped at 10:30.",
        "A note says: 'Find me in Room 404.'"
      ],
      suspects: ["Maya — mysterious visitor", "Daniel — assistant", "Henry — receptionist"],
      answer: 0
    },
    {
      title: "The Last Message",
      location: "An abandoned apartment",
      story: "A journalist disappeared after sending a mysterious message: 'Don't trust him.' Her phone contains a deleted conversation.",
      clues: [
        "The last message was sent at 11:42 PM.",
        "A photograph shows her editor wearing a silver watch.",
        "A meeting was planned in an underground car park."
      ],
      suspects: ["Omar — brother", "Victor — editor", "Nadia — colleague"],
      answer: 1
    },
    {
      title: "The Silent Mansion",
      location: "Ravenswood Mansion",
      story: "A mansion owner has vanished during a family gathering. Nobody admits seeing anything, but a secret passage may explain the disappearance.",
      clues: [
        "A hidden key was found behind a clock.",
        "A bookshelf has scratches around its frame.",
        "A muddy footprint leads toward the library."
      ],
      suspects: ["Elena — daughter", "Marcus — lawyer", "Peter — gardener"],
      answer: 0
    },
    {
      title: "The Missing Witness",
      location: "Central Police Archive",
      story: "A witness has disappeared and an important police file is missing. Someone inside the archive knows more than they admit.",
      clues: [
        "The archive door was opened with an old password.",
        "A security camera was switched off.",
        "A police officer was seen carrying a folder."
      ],
      suspects: ["James — officer", "Rebecca — lawyer", "Sam — guard"],
      answer: 0
    },
    {
      title: "ROOM 404",
      location: "The Old Grand Hotel",
      story: "All four cases contain one mysterious reference: Room 404. You discover a hidden room filled with photographs connecting every crime. One person has been behind the mystery.",
      clues: [
        "The hotel register contains the name Adrian Black.",
        "A recording connects all four investigations.",
        "A hidden photograph reveals the mastermind."
      ],
      suspects: ["Adrian Black — former owner", "Maya — visitor", "Victor — editor"],
      answer: 0
    }
  ];

  let caseIndex = 0;
  let score = 0;
  let foundClues = [];
  let selectedSuspect = null;
  let completed = false;

  document.body.innerHTML = `
    <div id="room404">
      <header class="top">
        <div class="brand">ROOM <span>404</span></div>
        <div class="status">CONFIDENTIAL CASE FILES</div>
      </header>

      <main id="main">
        <section id="intro" class="panel">
          <div class="eyebrow">A DETECTIVE MYSTERY GAME</div>
          <h1>THE FORGOTTEN<br><span>FILES</span></h1>
          <p>Five crimes. Five investigations. One terrifying secret.</p>
          <label for="detective">YOUR DETECTIVE NAME</label>
          <input id="detective" value="Lily" maxlength="20">
          <button id="start">START INVESTIGATION →</button>
        </section>

        <section id="game" class="panel" hidden>
          <div class="case-top">
            <span id="case-number"></span>
            <span id="score">SCORE: 0</span>
          </div>
          <div class="scene">
            <div class="scene-symbol">⌕</div>
            <p>CRIME SCENE INVESTIGATION</p>
          </div>
          <h2 id="case-title"></h2>
          <p id="location" class="location"></p>
          <div class="story">
            <div class="eyebrow">CASE DESCRIPTION</div>
            <p id="story"></p>
          </div>
          <h3>01 / SEARCH FOR CLUES</h3>
          <div id="clues" class="choices"></div>
          <div class="evidence">
            <h3>02 / YOUR EVIDENCE</h3>
            <div id="evidence-list">No evidence collected.</div>
          </div>
          <h3>03 / QUESTION THE SUSPECTS</h3>
          <div id="suspects" class="choices"></div>
          <div id="accusation"></div>
          <button id="next" hidden>NEXT CASE →</button>
        </section>

        <section id="ending" class="panel" hidden>
          <div class="eyebrow">INVESTIGATION REPORT</div>
          <h1>CASE <span>CLOSED</span></h1>
          <p id="ending-text"></p>
          <h2 id="final-score"></h2>
          <button id="again">PLAY AGAIN</button>
        </section>
      </main>
      <footer>ROOM 404 — EVERY SECRET LEAVES A CLUE.</footer>
    </div>
  `;

  const get = id => document.getElementById(id);

  function show(id) {
    ["intro", "game", "ending"].forEach(name => {
      get(name).hidden = name !== id;
    });
  }

  get("start").onclick = () => {
    caseIndex = 0;
    score = 0;
    foundClues = [];
    selectedSuspect = null;
    renderCase();
    show("game");
  };

  function renderCase() {
    const data = cases[caseIndex];
    completed = false;
    selectedSuspect = null;
    foundClues = [];

    get("case-number").textContent =
      `CASE 0${caseIndex + 1} / 05`;
    get("score").textContent = `SCORE: ${score}`;
    get("case-title").textContent = data.title;
    get("location").textContent = "LOCATION: " + data.location;
    get("story").textContent = data.story;
    get("evidence-list").textContent = "No evidence collected.";
    get("next").hidden = true;
    get("accusation").innerHTML = "";

    get("clues").innerHTML = "";
    data.clues.forEach((clue, index) => {
      const button = document.createElement("button");
      button.textContent = `🔎 Examine evidence ${index + 1}`;
      button.onclick = () => {
        if (foundClues.includes(index)) return;
        foundClues.push(index);
        score += 10;
        const item = document.createElement("p");
        item.textContent = "✓ " + clue;
        get("evidence-list").appendChild(item);
        button.disabled = true;
        button.textContent = "✓ Evidence collected";
        get("score").textContent = `SCORE: ${score}`;
        checkReady();
      };
      get("clues").appendChild(button);
    });

    get("suspects").innerHTML = "";
    data.suspects.forEach((suspect, index) => {
      const button = document.createElement("button");
      button.textContent = suspect;
      button.onclick = () => {
        selectedSuspect = index;
        get("suspects").querySelectorAll("button").forEach((b, i) => {
          b.classList.toggle("selected", i === index);
        });
        checkReady();
      };
      get("suspects").appendChild(button);
    });
  }

  function checkReady() {
    if (foundClues.length === 3 && selectedSuspect !== null) {
      get("accusation").innerHTML = "";
      const button = document.createElement("button");
      button.textContent = "CONFIRM FINAL ACCUSATION";
      button.onclick = accuse;
      get("accusation").appendChild(button);
    }
  }

  function accuse() {
    if (completed) return;
    completed = true;

    if (selectedSuspect === cases[caseIndex].answer) {
      score += 50;
      alert("CORRECT! You solved the case, detective!");
    } else {
      alert("INCORRECT! The real culprit was " +
        cases[caseIndex].suspects[cases[caseIndex].answer]);
    }

    get("score").textContent = `SCORE: ${score}`;
    get("accusation").innerHTML = "";
    get("next").hidden = false;
    get("next").textContent =
      caseIndex === 4 ? "FINISH INVESTIGATION →" : "NEXT CASE →";
  }

  get("next").onclick = () => {
    if (!completed) return;
    caseIndex++;

    if (caseIndex === 5) {
      show("ending");
      get("ending-text").textContent =
        "Detective, you have completed all five cases and uncovered the secret of Room 404.";
      get("final-score").textContent = `FINAL SCORE: ${score}`;
    } else {
      renderCase();
    }
  };

  get("again").onclick = () => {
    score = 0;
    caseIndex = 0;
    renderCase();
    show("intro");
  };
});
