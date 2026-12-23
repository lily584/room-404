
const scenes = {
  intro: {
    chapter: "CHAPTER ONE — OCTOBER 23",
    title: "THE CHECK-IN",
    description: "Grand Bell Hotel. 11:47 PM.",
    story: `Rain falls heavily outside the Grand Bell Hotel.

You stand in the lobby holding an envelope addressed to you.

There is no sender's name.

Inside the envelope is one sentence:

"ROOM 404 IS WAITING FOR YOU."

The receptionist looks at you strangely. He seems to recognize your face.`,
    dialogue: `"Welcome back," he whispers.

But you have never been here before.`,
    choices: [
      ["Question the receptionist", "reception"],
      ["Ask about Room 404", "room"],
      ["Open the envelope again", "envelope"],
      ["Walk toward the elevator", "elevator"]
    ]
  },

  reception: {
    chapter: "CHAPTER ONE — THE RECEPTIONIST",
    title: "A FAMILIAR FACE",
    description: "Someone knows why you are here.",
    story: `The receptionist looks nervous.

He checks an old register underneath the counter.

Your name is already written inside.

Beside it is a date from fifteen years ago.`,
    dialogue: `"You shouldn't have come back," he says quietly.`,
    choices: [
      ["Ask what happened fifteen years ago", "past"],
      ["Demand the Room 404 key", "key"],
      ["Inspect the register", "register"],
      ["Return to the lobby", "intro"]
    ]
  },

  room: {
    chapter: "CHAPTER ONE — THE FORBIDDEN ROOM",
    title: "ROOM 404",
    description: "A room that should not exist.",
    story: `The receptionist freezes when you mention Room 404.

He looks toward the elevator.

Then he reaches beneath the desk and takes out a rusty key.

There is something strange engraved on it:

"DO NOT OPEN THE DOOR TWICE."`,
    dialogue: `"Whatever happens inside, don't trust the person who answers you."`,
    choices: [
      ["Take the key", "key"],
      ["Ask who stayed there last", "guest"],
      ["Inspect the engraving", "engraving"],
      ["Go back", "intro"]
    ]
  },

  envelope: {
    chapter: "CHAPTER ONE — THE LETTER",
    title: "THE MESSAGE",
    description: "Someone planned your arrival.",
    story: `You examine the envelope carefully.

There is a second piece of paper hidden inside.

It contains a photograph of the hotel.

On the back, someone has written:

"EMILY PARKER. ASK HER ABOUT THE TELEPHONE."`,
    dialogue: `"Who is Emily Parker? And why does this photograph look so old?"`,
    choices: [
      ["Ask the receptionist about Emily", "emily"],
      ["Look at the photograph", "photo"],
      ["Go to the elevator", "elevator"]
    ]
  },

  elevator: {
    chapter: "CHAPTER ONE — THE ELEVATOR",
    title: "THE FOURTH FLOOR",
    description: "The elevator doors slowly open.",
    story: `You enter the elevator.

Only three buttons are visible: 1, 2 and 3.

But the key in your hand suddenly becomes warm.

A fourth button appears.

404.

The elevator begins moving before you touch anything.`,
    dialogue: `"Please don't go upstairs," a woman's voice says behind you.`,
    choices: [
      ["Turn around", "emily"],
      ["Press 404", "hallway"],
      ["Press the lobby button", "intro"]
    ]
  },

  key: {
    chapter: "CHAPTER TWO — THE KEY",
    title: "THE OLD KEY",
    description: "A key to a forgotten room.",
    story: `The receptionist gives you the key.

It is unusually cold.

A small number is engraved on its handle: 404.

As you hold it, you notice a tiny piece of paper wrapped around it.

It says: "11:59 PM."`,
    dialogue: `"You have only a few minutes," the receptionist says.`,
    choices: [
      ["Ask what happens at midnight", "midnight"],
      ["Take the elevator upstairs", "hallway"],
      ["Inspect the key", "engraving"]
    ]
  },

  register: {
    chapter: "CHAPTER TWO — THE HOTEL REGISTER",
    title: "THE OLD RECORD",
    description: "A name appears again and again.",
    story: `You open the register.

Several names have been crossed out.

One name appears on every page:

EMILY PARKER.

The final entry is dated exactly fifteen years ago.

Room 404.

Status: NEVER CHECKED OUT.`,
    dialogue: `"That's impossible," the receptionist says. "She left years ago."`,
    choices: [
      ["Ask where Emily is now", "emily"],
      ["Photograph the register", "collectRegister"],
      ["Go upstairs", "hallway"]
    ]
  },

  past: {
    chapter: "CHAPTER TWO — FIFTEEN YEARS AGO",
    title: "THE INCIDENT",
    description: "The receptionist remembers something terrible.",
    story: `The receptionist lowers his voice.

Fifteen years ago, a guest disappeared from Room 404.

The hotel was closed for several months.

Nobody ever discovered what happened.

But the strangest detail was that the room had been locked from the inside.`,
    dialogue: `"And tonight, somebody checked into that room again."`,
    choices: [
      ["Ask who checked in", "guest"],
      ["Demand the room key", "key"],
      ["Leave the conversation", "intro"]
    ]
  },

  guest: {
    chapter: "CHAPTER TWO — THE MISSING GUEST",
    title: "WHO CHECKED IN?",
    description: "An impossible reservation.",
    story: `The receptionist opens the computer.

A reservation appears.

Guest: Emily Parker.

Room: 404.

Arrival: Tonight.

Departure: Unknown.

But the receptionist insists nobody has entered the hotel tonight.`,
    dialogue: `"Then who is upstairs?"`,
    choices: [
      ["Take the elevator", "hallway"],
      ["Search for Emily", "emily"],
      ["Inspect the reservation", "reservation"]
    ]
  },

  engraving: {
    chapter: "CHAPTER TWO — THE ENGRAVING",
    title: "THE WARNING",
    description: "A message hidden in metal.",
    story: `Under the number 404, you discover smaller writing:

"THE FIRST CALL IS A WARNING.
THE SECOND CALL IS A QUESTION.
THE THIRD CALL IS THE END."`,
    dialogue: `"What calls? Who is going to call?`,
    choices: [
      ["Ask the receptionist", "midnight"],
      ["Go upstairs", "hallway"]
    ]
  },

  emily: {
    chapter: "CHAPTER THREE — THE WOMAN",
    title: "EMILY PARKER",
    description: "A mysterious woman appears.",
    story: `A woman stands near the staircase.

She is wearing an old-fashioned black coat.

She looks directly at you.

"You finally received the letter," she says.

Her name is Emily Parker.

She claims she has been waiting for you for fifteen years.`,
    dialogue: `"Listen carefully. Don't answer the telephone after midnight."`,
    choices: [
      ["Ask why she knows your name", "identity"],
      ["Ask about Room 404", "room"],
      ["Ask about the telephone", "telephone"],
      ["Follow her", "hallway"]
    ]
  },

  photo: {
    chapter: "CHAPTER THREE — THE PHOTOGRAPH",
    title: "THE OLD PICTURE",
    description: "You recognize someone.",
    story: `You look closely at the photograph.

There are two people standing outside the hotel.

One is Emily Parker.

The other person looks exactly like you.

But the photograph was taken fifteen years ago.`,
    dialogue: `"How can that be possible?"`,
    choices: [
      ["Show the photograph to Emily", "emily"],
      ["Ask the receptionist", "past"],
      ["Go upstairs", "hallway"]
    ]
  },

  identity: {
    chapter: "CHAPTER THREE — YOUR IDENTITY",
    title: "WHO ARE YOU?",
    description: "The past is closer than you think.",
    story: `Emily takes a step closer.

"Your family stayed here fifteen years ago," she explains.

"Something happened that night. Your family never told you the truth."

She hands you a small photograph.

On its back is your name.`,
    dialogue: `"You are the only person who can open the room."`,
    choices: [
      ["Ask what is inside", "hallway"],
      ["Ask about your family", "family"],
      ["Refuse to enter", "refuse"]
    ]
  },

  telephone: {
    chapter: "CHAPTER THREE — THE WARNING",
    title: "THE TELEPHONE",
    description: "A call is coming.",
    story: `Emily points toward the corridor.

There is an old black telephone beside the elevator.

Its cord has been disconnected.

Suddenly, it rings.

Once.

Twice.

Emily turns pale.`,
    dialogue: `"Don't answer it. Not yet."`,
    choices: [
      ["Answer the telephone", "phone"],
      ["Ask Emily what she knows", "emily"],
      ["Walk away", "hallway"]
    ]
  },

  hallway: {
    chapter: "CHAPTER FOUR — THE FOURTH FLOOR",
    title: "THE HALLWAY",
    description: "Every door is locked except one.",
    story: `The elevator opens.

The hallway is completely silent.

The lights flicker above you.

At the end of the corridor is a door.

404.

You can hear someone moving behind it.

A shadow passes beneath the door.`,
    dialogue: `"You came back," a voice whispers from inside.`,
    choices: [
      ["Use the key", "door"],
      ["Look through the keyhole", "keyhole"],
      ["Knock three times", "knock"],
      ["Return to Emily", "emily"]
    ]
  },

  midnight: {
    chapter: "CHAPTER FOUR — MIDNIGHT",
    title: "11:59 PM",
    description: "One minute remains.",
    story: `The hotel clock begins to move.

11:59.

The receptionist disappears behind the desk.

Emily is nowhere to be seen.

The telephone starts ringing.

The clock changes.

12:00 AM.`,
    dialogue: `"Don't answer..."`,
    choices: [
      ["Answer the first call", "phone"],
      ["Unplug the telephone", "telephone"],
      ["Run to Room 404", "hallway"]
    ]
  },

  reservation: {
    chapter: "CHAPTER FOUR — THE RESERVATION",
    title: "THE IMPOSSIBLE CHECK-IN",
    description: "The computer reveals a secret.",
    story: `You inspect the reservation.

The booking was made fifteen years ago.

It was never cancelled.

The payment method belongs to someone whose name you recognize.

Your own family.`,
    dialogue: `"This was arranged before you were born..."`,
    choices: [
      ["Confront Emily", "emily"],
      ["Go to Room 404", "hallway"]
    ]
  },

  family: {
    chapter: "CHAPTER FOUR — YOUR FAMILY",
    title: "THE HIDDEN HISTORY",
    description: "A secret passed through generations.",
    story: `Emily explains that your family once owned the hotel.

They sold it after the disappearance.

But they kept one thing:

The original key to Room 404.

You now understand why the envelope was addressed to you.`,
    dialogue: `"Your family wanted you to finish what they started."`,
    choices: [
      ["Enter Room 404", "door"],
      ["Ask what happened to the guest", "past"]
    ]
  },

  keyhole: {
    chapter: "CHAPTER FIVE — BEHIND THE DOOR",
    title: "THE SHADOW",
    description: "Someone is waiting inside.",
    story: `You look through the keyhole.

A desk.

A photograph.

A telephone.

And a person standing with their back toward you.

They slowly turn around.

You recognize the face.

It is your own.`,
    dialogue: `"Finally. I've been waiting for you."`,
    choices: [
      ["Open the door", "door"],
      ["Run away", "refuse"]
    ]
  },

  knock: {
    chapter: "CHAPTER FIVE — THREE KNOCKS",
    title: "THE ANSWER",
    description: "Something responds.",
    story: `You knock once.

Silence.

You knock twice.

A whisper.

You knock a third time.

The door unlocks by itself.

From inside, a telephone begins ringing.`,
    dialogue: `"Come inside."`,
    choices: [
      ["Enter the room", "door"],
      ["Answer the telephone", "phone"]
    ]
  },

  phone: {
    chapter: "CHAPTER FIVE — THE CALL",
    title: "THE FIRST CALL",
    description: "A voice from the other side.",
    story: `You lift the receiver.

There is static.

Then a familiar voice.

It sounds exactly like yours.

"Do not open Room 404."

A pause.

Then:

"Because I'm already inside."`,
    dialogue: `"You have been warned."`,
    choices: [
      ["Ask who is speaking", "identity"],
      ["Hang up and enter Room 404", "door"],
      ["Tell Emily about the call", "emily"]
    ]
  },

  door: {
    chapter: "CHAPTER SIX — THE FINAL ROOM",
    title: "ROOM 404",
    description: "The truth is behind the door.",
    story: `The key turns.

The door opens slowly.

Inside, everything is covered in dust.

There is a desk, a photograph, and an old telephone.

On the wall are photographs of every person who has ever stayed in the hotel.

One photograph is new.

It shows you standing outside Room 404.

Taken tonight.

Beneath it is a handwritten message:

"YOU WERE NEVER THE DETECTIVE."

The telephone rings.`,
    dialogue: `"Welcome to your room."`,
    choices: [
      ["Answer the final telephone call", "ending1"],
      ["Read the notebook on the desk", "ending2"],
      ["Leave the room immediately", "ending3"]
    ]
  },

  ending1: {
    chapter: "FINAL CHAPTER",
    title: "THE THIRD CALL",
    description: "The truth answers.",
    story: `You answer the telephone.

The voice is Emily's.

But she is standing beside you.

"Now you understand," she whispers.

The line goes silent.

The hotel lights turn off.

When they return, Emily has disappeared.

On the desk is a new key.

Room 405.`,
    dialogue: `"Some doors should never be opened."`,
    choices: [["RESTART THE STORY", "restart"]]
  },

  ending2: {
    chapter: "FINAL CHAPTER",
    title: "THE NOTEBOOK",
    description: "The final evidence.",
    story: `You open the notebook.

Every page describes the events of tonight.

Your choices.

Your conversations.

Even the things you haven't done yet.

The final page contains one sentence:

"THE STORY IS WRITTEN BY THE PERSON WHO READS IT."`,
    dialogue: `"And now you know."`,
    choices: [["RESTART THE STORY", "restart"]]
  },

  ending3: {
    chapter: "FINAL CHAPTER",
    title: "THE ESCAPE",
    description: "You leave the hotel.",
    story: `You run toward the elevator.

The doors open.

You press the lobby button.

When the doors open again, you are standing in front of Room 404.

The hotel has no exit.

Your key is still in your hand.

And the telephone is ringing.`,
    dialogue: `"You cannot leave before checking out."`,
    choices: [["RESTART THE STORY", "restart"]]
  },

  refuse: {
    chapter: "ALTERNATE PATH",
    title: "THE REFUSAL",
    description: "You choose not to enter.",
    story: `You step away from the hallway.

Emily watches you silently.

The receptionist places a new envelope on the desk.

It reads:

"YOU CAN LEAVE THE HOTEL. BUT THE HOTEL WILL NOT LEAVE YOU."

The elevator doors close.`,
    dialogue: `"Perhaps another night, detective."`,
    choices: [
      ["Try again", "hallway"],
      ["Return to the beginning", "restart"]
    ]
  },

  restart: {
    chapter: "NEW INVESTIGATION",
    title: "THE CHECK-IN",
    description: "The story begins again.",
    story: "The rain falls outside the Grand Bell Hotel...",
    dialogue: "The receptionist looks up. \"Welcome back.\"",
    choices: [
      ["Begin the investigation", "intro"]
    ]
  },

  collectRegister: {
    chapter: "EVIDENCE COLLECTED",
    title: "THE REGISTER",
    description: "A piece of evidence has been saved.",
    story: "You photograph the old register. Emily Parker's name appears repeatedly beside Room 404.",
    dialogue: "Evidence added to your case file.",
    choices: [
      ["Continue investigating", "guest"],
      ["Go upstairs", "hallway"]
    ]
  }
};

let currentScene = "intro";
let collectedEvidence = [];
let detectiveName = "Detective";

function renderScene(sceneId) {
  const scene = scenes[sceneId];

  if (!scene) return;

  currentScene = sceneId;

  document.getElementById("chapter").textContent = scene.chapter;
  document.getElementById("scene-title").textContent = scene.title;
  document.getElementById("scene-description").textContent = scene.description;
  document.getElementById("story-text").textContent = scene.story;
  document.getElementById("dialogue").textContent = scene.dialogue;

  const image = document.getElementById("scene-image");

  image.style.background =
    sceneId.includes("ending") || sceneId === "door"
      ? "radial-gradient(ellipse at center, #60332c, #17100f 65%, #050505)"
      : sceneId === "hallway" || sceneId === "keyhole"
      ? "linear-gradient(90deg, #080808, #32231e, #080808)"
      : "radial-gradient(ellipse at 70% 45%, #614238, transparent 35%), linear-gradient(90deg, #171312, #30211e, #090909)";

  const choices = document.getElementById("choices");
  choices.innerHTML = "";

  scene.choices.forEach(([label, destination]) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = label;

    button.addEventListener("click", () => {
      if (destination === "collectRegister" &&
          !collectedEvidence.includes("Hotel register")) {
        collectedEvidence.push("Hotel register");
        renderEvidence();
      }

      if (destination === "restart") {
        collectedEvidence = [];
        renderEvidence();
      }

      renderScene(destination);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    choices.appendChild(button);
  });

  renderEvidence();
}

function renderEvidence() {
  const evidence = document.getElementById("evidence");

  if (collectedEvidence.length === 0) {
    evidence.textContent = "No evidence collected yet.";
    return;
  }

  evidence.innerHTML = "";

  collectedEvidence.forEach(item => {
    const entry = document.createElement("div");
    entry.className = "evidence-item";
    entry.textContent = "▸ " + item;
    evidence.appendChild(entry);
  });
}

renderScene("intro");


