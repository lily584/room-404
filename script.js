// ==========================================
// ROOM 404 — THE HOTEL NEVER FORGETS
// Complete 8-level mystery game
// ==========================================

const $ = (id) => document.getElementById(id);

const startScreen = $("startScreen");
const gameScreen = $("gameScreen");
const caseScreen = $("caseScreen");
const endScreen = $("endScreen");

let playerName = "Lily";
let currentLevel = 0;
let evidence = [];
let cluesFound = 0;
let suspicion = 0;
let trust = 0;
let soundOn = false;
let typedResponse = "";

const evidenceDatabase = {
  phone: {
    name: "The Unknown Phone",
    description: "A hotel phone rang at exactly 11:59 PM. The caller knew the detective's name."
  },
  key: {
    name: "Room 404 Key",
    description: "A brass key was hidden beneath the reception desk. It has the number 404 engraved on it."
  },
  photograph: {
    name: "The Torn Photograph",
    description: "A photograph shows Sarah standing beside someone whose face has been scratched out."
  },
  register: {
    name: "Guest Register",
    description: "Someone wrote the detective's name in the guest register seven days before the investigation."
  },
  footage: {
    name: "Security Footage",
    description: "The camera shows a person entering Room 404, but the footage has been mysteriously edited."
  },
  letter: {
    name: "Sarah's Letter",
    description: "Sarah wrote: 'If anyone finds this, don't trust the manager.'"
  },
  bracelet: {
    name: "Silver Bracelet",
    description: "A bracelet belonging to Sarah was found near the locked service staircase."
  },
  recording: {
    name: "Secret Recording",
    description: "A recording reveals that someone inside the hotel knew Sarah was planning to disappear."
  }
};

const scenes = [

  // LEVEL 1
  {
    chapter: "CHAPTER 01 — THE ARRIVAL",
    title: "The Grand Bell Hotel",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1400&q=85",
    caption: "11:47 PM — OUTSIDE THE GRAND BELL HOTEL",
    story: `Rain falls heavily as your taxi stops in front of the Grand Bell Hotel.

The building looks beautiful, but something about it feels wrong.

You step out, holding a small suitcase. Seven days ago, Sarah Williams disappeared from this hotel.

No body. No explanation. No witnesses willing to speak.

Your phone vibrates.

An unknown number sends you a message:

"Leave this hotel. You have no idea what happened here."`,
    speaker: "UNKNOWN NUMBER",
    dialogue: `"And whatever you do... don't go to Room 404."`,
    choices: [
      {
        text: "Reply: Who are you?",
        next: 1,
        effect: () => suspicion++
      },
      {
        text: "Ignore the message and enter the hotel.",
        next: 2
      },
      {
        text: "Call the unknown number.",
        next: 1,
        effect: () => trust++
      }
    ],
    evidence: null
  },

  // LEVEL 2
  {
    chapter: "CHAPTER 02 — THE RECEPTIONIST",
    title: "A Familiar Face",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=85",
    caption: "11:51 PM — HOTEL RECEPTION",
    story: `You enter the hotel.

The lobby is almost empty. A chandelier hangs above the marble floor.

Behind the reception desk stands a young woman wearing a dark uniform.

Her name tag reads EMILY PARKER.

As soon as she sees you, her expression changes.

She looks at the clock. Then she looks at you.`,
    speaker: "EMILY PARKER",
    dialogue: `"You're Lily, aren't you? We've been expecting you."`,
    choices: [
      {
        text: "Ask how she knows your name.",
        next: 3,
        effect: () => trust++
      },
      {
        text: "Ask about Sarah Williams.",
        next: 4
      },
      {
        text: "Demand the key to Room 404.",
        next: 3,
        effect: () => suspicion++
      }
    ],
    evidence: "phone"
  },

  // LEVEL 3
  {
    chapter: "CHAPTER 02 — THE RECEPTIONIST",
    title: "The Hidden Key",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1400&q=85",
    caption: "11:54 PM — BEHIND THE RECEPTION DESK",
    story: `Emily looks around to make sure nobody is watching.

She slowly opens a drawer beneath the desk.

Inside, there are dozens of keys.

She takes one and places it on the counter.

It is old, heavy and covered in dust.

The number 404 is engraved on its surface.

Emily immediately pulls her hand away.`,
    speaker: "EMILY PARKER",
    dialogue: `"I never gave you that key. Understand?"`,
    choices: [
      {
        text: "Take the key and thank her.",
        next: 4,
        effect: () => trust++
      },
      {
        text: "Ask what happened to Sarah.",
        next: 4
      },
      {
        text: "Tell Emily you don't trust her.",
        next: 4,
        effect: () => suspicion++
      }
    ],
    evidence: "key"
  },

  // LEVEL 4
  {
    chapter: "CHAPTER 03 — THE MANAGER",
    title: "The Forbidden Floor",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=85",
    caption: "11:57 PM — THE HOTEL CORRIDOR",
    story: `You turn toward the elevators.

Before you can press the button, a man steps out of an office.

He wears an expensive suit and carries a silver watch.

His name is Richard Hayes. The hotel manager.

He notices the key in your hand.

His expression becomes cold.`,
    speaker: "RICHARD HAYES",
    dialogue: `"The fourth floor is closed. I suggest you forget about Sarah Williams."`,
    choices: [
      {
        text: "Tell him you're investigating Sarah's disappearance.",
        next: 5,
        effect: () => suspicion++
      },
      {
        text: "Pretend you're just a hotel guest.",
        next: 5,
        effect: () => trust++
      },
      {
        text: "Ask why the fourth floor is closed.",
        next: 5
      }
    ],
    evidence: "photograph"
  },

  // LEVEL 5
  {
    chapter: "CHAPTER 04 — THE GUEST REGISTER",
    title: "Your Name",
    image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1400&q=85",
    caption: "12:02 AM — THE OLD RECEPTION ARCHIVE",
    story: `While Richard is distracted by a telephone call, you return to the reception desk.

An old guest register is lying open.

You turn the pages.

Seven days ago, Sarah Williams checked into Room 404.

But something else catches your attention.

On the same page, written in black ink, is your name.

Lily.

You have never been here before.

At least, that is what you thought.`,
    speaker: "YOURSELF",
    dialogue: `"How is this possible?"`,
    choices: [
      {
        text: "Take a photograph of the register.",
        next: 6,
        effect: () => trust++
      },
      {
        text: "Search for the person who signed your name.",
        next: 6,
        effect: () => suspicion++
      },
      {
        text: "Close the book before anyone sees you.",
        next: 6
      }
    ],
    evidence: "register"
  },

  // LEVEL 6
  {
    chapter: "CHAPTER 05 — THE SECURITY ROOM",
    title: "Eleven Minutes Missing",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1400&q=85",
    caption: "12:14 AM — SECURITY OFFICE",
    story: `You find the security room at the end of a narrow corridor.

The door is unlocked.

Inside, several monitors show different parts of the hotel.

A security guard named Michael Brooks is sitting at the desk.

He looks nervous when you mention Sarah.

You ask to see the footage from the night she disappeared.

Michael hesitates before opening the recording.

The video suddenly skips eleven minutes.

When it returns, the corridor outside Room 404 is empty.`,
    speaker: "MICHAEL BROOKS",
    dialogue: `"Someone deleted those eleven minutes. I didn't do it."`,
    choices: [
      {
        text: "Ask Michael who had access to the system.",
        next: 7,
        effect: () => trust++
      },
      {
        text: "Accuse him of deleting the footage.",
        next: 7,
        effect: () => suspicion++
      },
      {
        text: "Copy the recording onto your phone.",
        next: 7
      }
    ],
    evidence: "footage"
  },

  // LEVEL 7
  {
    chapter: "CHAPTER 06 — ROOM 404",
    title: "The Last Message",
    image: "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1400&q=85",
    caption: "12:28 AM — FOURTH FLOOR",
    story: `The elevator doors open.

The fourth floor is silent.

At the end of the corridor, a single door stands beneath a golden number:

404.

You unlock it.

The room looks untouched. A suitcase is beside the bed. The curtains are closed.

On the desk, you find a folded letter.

It is addressed to you.

The handwriting belongs to Sarah.`,
    speaker: "SARAH WILLIAMS — LETTER",
    dialogue: `"Lily, if you're reading this, then they finally sent you here. I need you to listen carefully. The manager is not the person you should be afraid of."`,
    choices: [
      {
        text: "Read the rest of the letter.",
        next: 8,
        effect: () => trust++
      },
      {
        text: "Search the room for another clue.",
        next: 8
      },
      {
        text: "Call Emily and ask what she knows.",
        next: 8,
        effect: () => suspicion++
      }
    ],
    evidence: "letter"
  },

  // LEVEL 8
  {
    chapter: "CHAPTER 07 — THE SECRET",
    title: "Behind the Wall",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=85",
    caption: "12:41 AM — THE SECRET ROOM",
    story: `Behind a loose panel in the wardrobe, you discover a narrow hidden compartment.

Inside lies a silver bracelet and an old recording device.

You press PLAY.

Sarah's voice fills the room.

She explains that she discovered someone inside the hotel had been using fake guest identities.

She had found your name in the register before you ever arrived.

Then the recording stops.

A second voice appears.

It sounds exactly like yours.

"Welcome back, Lily."`,
    speaker: "UNKNOWN VOICE",
    dialogue: `"You were never supposed to remember this hotel."`,
    choices: [
      {
        text: "Play the recording again and investigate the voice.",
        end: "truth",
        effect: () => trust++
      },
      {
        text: "Leave the hotel immediately.",
        end: "escape"
      },
      {
        text: "Confront Richard Hayes.",
        end: "confrontation",
        effect: () => suspicion++
      }
    ],
    evidence: "bracelet"
  }
];

// ==========================================
// SCREEN NAVIGATION
// ==========================================

function showScreen(screen) {
  [startScreen, gameScreen, caseScreen, endScreen].forEach(element => {
    element.classList.add("hidden");
  });

  screen.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
  const enteredName = $("playerName").value.trim();
  playerName = enteredName || "Lily";

  currentLevel = 0;
  evidence = [];
  cluesFound = 0;
  suspicion = 0;
  trust = 0;

  $("detectiveName").textContent = playerName;
  $("topStatus").textContent = "INVESTIGATION ACTIVE";

  showScreen(gameScreen);
  renderScene();
}

function renderScene() {
  const scene = scenes[currentLevel];

  if (!scene) {
    showEnding("escape");
    return;
  }

  $("chapterLabel").textContent = scene.chapter;
  $("sceneTitle").textContent = scene.title;
  $("levelCounter").textContent = `LEVEL ${currentLevel + 1} / 8`;

  $("progressBar").style.width =
    `${((currentLevel + 1) / scenes.length) * 100}%`;

  $("sceneImage").src = scene.image;
  $("imageCaption").textContent = scene.caption;

  $("storyText").textContent = scene.story.replaceAll(
    "Lily",
    playerName
  );

  $("speakerLine").textContent = scene.speaker;
  $("dialogueText").textContent = scene.dialogue.replaceAll(
    "Lily",
    playerName
  );

  $("typingArea").classList.add("hidden");
  $("playerReply").value = "";
  $("choices").innerHTML = "";

  if (scene.evidence) {
    collectEvidence(scene.evidence);
  }

  scene.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";

    const number = document.createElement("span");
    number.className = "choice-number";
    number.textContent = `0${index + 1}`;

    button.appendChild(number);
    button.appendChild(document.createTextNode(choice.text));

    button.addEventListener("click", () => {
      makeChoice(choice);
    });

    $("choices").appendChild(button);
  });

  updateEvidence();
}

// ==========================================
// PLAYER CHOICES
// ==========================================

function makeChoice(choice) {
  if (typeof choice.effect === "function") {
    choice.effect();
  }

  playClick();

  if (choice.end) {
    showEnding(choice.end);
    return;
  }

  currentLevel = choice.next;
  renderScene();
}

// ==========================================
// CUSTOM PLAYER RESPONSES
// ==========================================

function showTyping() {
  $("typingArea").classList.remove("hidden");
  $("choices").innerHTML = "";

  $("playerReply").focus();
}

function submitReply() {
  const reply = $("playerReply").value.trim();

  if (!reply) {
    alert("Please type your response first.");
    return;
  }

  typedResponse = reply.toLowerCase();

  $("speakerLine").textContent = playerName.toUpperCase();
  $("dialogueText").textContent = `"${reply}"`;

  $("typingArea").classList.add("hidden");

  let responseMessage =
    "Emily looks at you carefully. She doesn't seem convinced.";

  if (
    typedResponse.includes("sarah") ||
    typedResponse.includes("truth") ||
    typedResponse.includes("disappear")
  ) {
    responseMessage =
      "Your question makes Emily nervous. She looks around before answering.";
    trust++;
  } else if (
    typedResponse.includes("police") ||
    typedResponse.includes("manager") ||
    typedResponse.includes("secret")
  ) {
    responseMessage =
      "Emily becomes defensive. She clearly knows more than she is saying.";
    suspicion++;
  } else if (
    typedResponse.includes("help") ||
    typedResponse.includes("safe") ||
    typedResponse.includes("protect")
  ) {
    responseMessage =
      "Emily seems relieved. Perhaps she believes you can help her.";
    trust++;
  }

  const result = document.createElement("p");
  result.className = "dialogue";
  result.textContent = responseMessage;
  $("choices").appendChild(result);

  const continueButton = document.createElement("button");
  continueButton.type = "button";
  continueButton.className = "main-button";
  continueButton.textContent = "CONTINUE INVESTIGATION";

  continueButton.addEventListener("click", () => {
    currentLevel = Math.min(currentLevel + 1, scenes.length - 1);
    renderScene();
  });

  $("choices").appendChild(continueButton);
}

// ==========================================
// EVIDENCE SYSTEM
// ==========================================

function collectEvidence(id) {
  if (evidence.includes(id)) return;

  evidence.push(id);
  cluesFound++;

  playClick();
}

function updateEvidence() {
  $("evidenceCount").textContent =
    `${evidence.length}/8`;

  $("evidenceList").innerHTML = "";

  if (evidence.length === 0) {
    $("evidenceList").innerHTML =
      '<p class="empty-evidence">No evidence collected yet.</p>';
    return;
  }

  evidence.forEach(id => {
    const item = evidenceDatabase[id];

    const div = document.createElement("div");
    div.className = "evidence-item";

    const marker = document.createElement("span");
    marker.textContent = "◆";

    div.appendChild(marker);
    div.appendChild(document.createTextNode(item.name));

    $("evidenceList").appendChild(div);
  });

  $("notesText").textContent =
    `You have collected ${evidence.length} pieces of evidence. ` +
    "Some clues may reveal the truth about Sarah.";
}

function openCaseFile() {
  $("fullEvidence").innerHTML = "";

  if (evidence.length === 0) {
    $("fullEvidence").textContent = "No evidence collected yet.";
  }

  evidence.forEach(id => {
    const item = evidenceDatabase[id];

    const article = document.createElement("article");

    const heading = document.createElement("h3");
    heading.textContent = item.name;

    const paragraph = document.createElement("p");
    paragraph.textContent = item.description;

    article.appendChild(heading);
    article.appendChild(paragraph);

    $("fullEvidence").appendChild(article);
  });

  showScreen(caseScreen);
}

// ==========================================
// ENDINGS
// ==========================================

function showEnding(type) {
  showScreen(endScreen);

  let title = "";
  let story = "";
  let image = "";

  if (type === "truth") {
    title = "THE TRUTH";
    story =
      `The recording continues.

Sarah reveals that she was investigating the hotel's secret identity records. Someone had been using the names of guests to hide their movements.

The voice on the recording was not a ghost. It was a recording of a conversation you had supposedly never had.

You finally understand why your name was in the register.

Someone had been preparing for your arrival for a very long time.

But Sarah is still missing.

Your investigation has uncovered the secret. The next mystery is finding her.`;

    image =
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=85";

  } else if (type === "escape") {
    title = "THE ESCAPE";
    story =
      `You decide that the hotel has revealed enough secrets for one night.

You leave Room 404 and walk toward the elevator.

Your phone vibrates.

One final message appears:

"You can leave the hotel, ${playerName}. But you cannot leave the story."

You step outside into the rain.

Behind you, a light turns on in Room 404.

Someone is standing at the window.`;

    image =
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85";

  } else {
    title = "THE CONFRONTATION";
    story =
      `You find Richard Hayes in his office.

You place the evidence on his desk.

He looks at the photographs, the key and the recording.

For the first time, he seems afraid.

"I didn't make Sarah disappear," he whispers. "I was trying to protect this hotel."

Before you can ask another question, the lights go out.

When they return, Richard is gone.

His office window is open.

Your phone receives one final message:

"LEVEL ONE COMPLETE."`;

    image =
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1400&q=85";
  }

  $("endingTitle").textContent = title;
  $("endingText").textContent = story;
  $("endingImage").style.backgroundImage = `url("${image}")`;

  $("endingStats").textContent =
    `DETECTIVE: ${playerName} | EVIDENCE: ${evidence.length}/8 | ` +
    `TRUST: ${trust} | SUSPICION: ${suspicion}`;

  $("topStatus").textContent = "INVESTIGATION COMPLETE";
}

// ==========================================
// SOUND
// ==========================================

let audioContext = null;

function playClick() {
  if (!soundOn) return;

  try {
    audioContext ||= new (
      window.AudioContext || window.webkitAudioContext
    )();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 420;
    gain.gain.setValueAtTime(0.07, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + 0.12
    );

    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.12);
  } catch (error) {
    console.log("Sound is not available in this browser.");
  }
}

function toggleSound() {
  soundOn = !soundOn;
  $("soundButton").textContent =
    soundOn ? "SOUND: ON" : "SOUND: OFF";

  if (soundOn) playClick();
}

// ==========================================
// BUTTON CONNECTIONS
// ==========================================

$("startButton").addEventListener("click", startGame);

$("submitReply").addEventListener("click", submitReply);

$("caseButton").addEventListener("click", openCaseFile);

$("backToGame").addEventListener("click", () => {
  showScreen(gameScreen);
});

$("restartButton").addEventListener("click", () => {
  if (confirm("Restart the investigation? Your progress will be lost.")) {
    startGame();
  }
});

$("playAgainButton").addEventListener("click", startGame);

$("soundButton").addEventListener("click", toggleSound);

// Press Ctrl + Enter to submit a typed response.
$("playerReply").addEventListener("keydown", event => {
  if (event.ctrlKey && event.key === "Enter") {
    submitReply();
  }
});

console.log("ROOM 404 loaded successfully.");
