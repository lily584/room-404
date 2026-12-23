
const $ = (id) => document.getElementById(id);

let player = "Lily";
let currentScene = 0;
let evidence = [];
let notes = [];
let lastResponse = "";
let selectedEnding = "unknown";

const scenes = [
  {
    chapter: "PROLOGUE",
    title: "THE ARRIVAL",
    location: "GRAND BELL HOTEL — 11:47 PM",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `Rain hits the windows of your taxi. In front of you stands the Grand Bell Hotel, an enormous building with dark windows and a glowing entrance.\n\nYou are Detective ${player}. Seven days ago, a guest disappeared from Room 404. Nobody has been able to explain what happened.\n\nYour investigation begins tonight.`,
    choices: [
      { text: "Enter the hotel.", next: 1 },
      { text: "Inspect the outside of the building.", next: 2 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE RECEPTIONIST",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `"Good evening, Detective ${player}. Welcome to the Grand Bell Hotel."\n\nEmily Parker smiles, but something about her expression feels strange.\n\nEmily: "We've been expecting you."`,
    choices: [
      { text: "Who told you I was coming?", next: 3 },
      { text: "I want information about Room 404.", next: 4 },
      { text: "Why are you nervous?", next: 5 },
      { text: "Inspect the reception desk.", next: 6 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE EXTERIOR",
    location: "HOTEL ENTRANCE",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You step away from the entrance and examine the building.\n\nThe fourth floor has one illuminated window. A figure seems to move behind the curtain.\n\nYour phone vibrates. An unknown number has sent you a message.`,
    choices: [
      { text: "Read the message.", next: 7, evidence: "Anonymous warning message" },
      { text: "Return to reception.", next: 1 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "AN UNEXPECTED ANSWER",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `Emily looks away.\n\nEmily: "The manager. He told me to prepare for your arrival."\n\nShe pauses.\n\nEmily: "But please don't tell him I said that."`,
    choices: [
      { text: "Why shouldn't I tell him?", next: 8 },
      { text: "Where is the manager?", next: 9 },
      { text: "I don't trust you.", next: 10 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE MISSING ROOM",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `Emily's smile disappears.\n\nEmily: "Room 404? I'm afraid we don't have a room with that number."\n\nBut behind her, you can see a brass key with 404 engraved on it.`,
    choices: [
      { text: "Point at the key.", next: 11, evidence: "Brass key marked 404" },
      { text: "Ask to see the hotel register.", next: 12 },
      { text: "Pretend to believe her.", next: 13 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "A NERVOUS WITNESS",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You notice Emily's hand trembling. She keeps looking at the elevator.\n\nSomething happened here. And she knows more than she is saying.`,
    choices: [
      { text: "Ask about the elevator.", next: 9 },
      { text: "Ask if she knew the missing guest.", next: 14 },
      { text: "Search the reception.", next: 6 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE RECEPTION DESK",
    location: "RECEPTION COUNTER",
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You carefully examine the desk.\n\nUnder a stack of documents, you find a photograph of a woman standing in front of Room 404.\n\nOn the back, somebody has written: "She was never supposed to leave."`,
    choices: [
      { text: "Keep the photograph.", next: 15, evidence: "Photograph of the missing guest" },
      { text: "Show Emily the photograph.", next: 16 },
      { text: "Put it back and question Emily.", next: 5 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE MESSAGE",
    location: "HOTEL ENTRANCE",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85",
    speaker: "UNKNOWN NUMBER",
    text: () => `"${player}, if you're going to Room 404, don't let them know you're investigating."\n\nAnother message appears:\n\n"Whatever happens, do not trust the manager."`,
    choices: [
      { text: "Save the message as evidence.", next: 1, evidence: "Anonymous warning message" },
      { text: "Call the unknown number.", next: 17 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "A WARNING",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `Emily lowers her voice.\n\nEmily: "Because people who ask too many questions here... sometimes disappear."\n\nShe suddenly looks behind you.\n\nEmily: "Please. Someone is coming."`,
    choices: [
      { text: "Turn around.", next: 18 },
      { text: "Ask Emily who she is afraid of.", next: 19 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE MANAGER",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `Emily points toward a dark corridor.\n\nEmily: "Mr. Hayes is in his office. But I wouldn't go there if I were you."\n\nA door closes somewhere behind the reception.`,
    choices: [
      { text: "Find Mr. Hayes.", next: 20 },
      { text: "Stay with Emily.", next: 5 },
      { text: "Take the elevator.", next: 21 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "SUSPICION",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `Emily steps back.\n\nEmily: "You shouldn't say things like that, Detective."\n\nShe looks at the key, then quickly hides it in a drawer.`,
    choices: [
      { text: "Demand the key.", next: 11 },
      { text: "Ask what happened seven days ago.", next: 14 },
      { text: "Walk toward the elevator.", next: 21 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE BRASS KEY",
    location: "RECEPTION COUNTER",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You point at the brass key.\n\nEmily freezes.\n\nEmily: "That key... it shouldn't be here."\n\nShe slides it toward you.`,
    choices: [
      { text: "Take the key.", next: 21, evidence: "Brass key marked 404" },
      { text: "Ask who last used it.", next: 14 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE GUEST REGISTER",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You open the old guest register.\n\nThe page for seven days ago has been torn out.\n\nOn the next page, written in fresh ink, is your name:\n\n${player} — ROOM 404 — CHECK-IN: TONIGHT.`,
    choices: [
      { text: "Photograph the register.", next: 1, evidence: "Register entry with your name" },
      { text: "Show Emily.", next: 16 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "PLAYING ALONG",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You pretend to believe Emily. She relaxes slightly.\n\nEmily: "Good. I'll arrange another room for you."\n\nYou have a feeling she is trying to keep you away from the fourth floor.`,
    choices: [
      { text: "Ask for the fourth floor anyway.", next: 21 },
      { text: "Ask about the missing guest.", next: 14 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE MISSING GUEST",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `Emily looks down.\n\nEmily: "Her name was Sarah Williams. She checked in seven days ago."\n\nEmily: "But nobody checked her out."\n\nShe stops speaking.`,
    choices: [
      { text: "Ask what Sarah looked like.", next: 15 },
      { text: "Ask why the police weren't called.", next: 19 },
      { text: "Go to Room 404.", next: 21 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE PHOTOGRAPH",
    location: "EVIDENCE DISCOVERY",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You place the photograph in your case folder.\n\nThe woman in the picture is Sarah Williams. Behind her, the room number is clearly visible.\n\n404.\n\nYou now have a face to investigate.`,
    choices: [
      { text: "Continue investigating.", next: 1 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE PHOTOGRAPH QUESTION",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    speaker: "EMILY PARKER",
    text: () => `Emily stares at the photograph.\n\nEmily: "Where did you get that?"\n\nHer voice shakes.\n\nEmily: "You need to leave this hotel. Right now."`,
    choices: [
      { text: "Tell her you are not leaving.", next: 19 },
      { text: "Ask what she knows about Sarah.", next: 14 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE CALL",
    location: "OUTSIDE THE HOTEL",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85",
    speaker: "UNKNOWN VOICE",
    text: () => `You call the unknown number.\n\nA distorted voice answers:\n\n"You're making a mistake, ${player}."\n\nThen the voice whispers:\n\n"Look at the fourth-floor window."`,
    choices: [
      { text: "Look up.", next: 2, evidence: "Unknown caller recording" },
      { text: "Ask who is calling.", next: 19 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "SOMEONE IS WATCHING",
    location: "HOTEL RECEPTION",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You turn around.\n\nA tall man in a dark suit is standing at the end of the corridor.\n\nHe looks directly at you.\n\nMan: "Detective. We need to talk."`,
    choices: [
      { text: "Approach the man.", next: 20 },
      { text: "Ask Emily who he is.", next: 9 },
      { text: "Head toward the elevator.", next: 21 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE MANAGER'S OFFICE",
    location: "MANAGER'S OFFICE",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
    speaker: "RICHARD HAYES",
    text: () => `Richard Hayes closes a folder.\n\nHayes: "Detective ${player}. I was hoping we wouldn't have to meet tonight."\n\nHe looks at your case folder.\n\nHayes: "You are investigating the wrong room."`,
    choices: [
      { text: "Why is Room 404 forbidden?", next: 22 },
      { text: "Where is Sarah Williams?", next: 23 },
      { text: "I know you are hiding something.", next: 24 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE ELEVATOR",
    location: "FOURTH FLOOR ELEVATOR",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `The elevator doors open with a metallic sound.\n\nThere are four buttons. The fourth floor is already illuminated.\n\nAs the doors close, the hotel lights flicker.\n\nA woman's voice whispers through the speaker:\n\n"Welcome back, ${player}."`,
    choices: [
      { text: "Press the fourth-floor button.", next: 25, evidence: "Elevator recording" },
      { text: "Try to stop the elevator.", next: 26 }
    ]
  },
  {
    chapter: "CHAPTER 01",
    title: "THE FORBIDDEN ROOM",
    location: "MANAGER'S OFFICE",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
    speaker: "RICHARD HAYES",
    text: () => `Hayes: "Because the fourth floor has been closed for years."\n\nHe leans forward.\n\nHayes: "And I strongly suggest you stay away from it."`,
    choices: [
      { text: "Challenge him.", next: 24 },
      { text: "Leave and take the elevator.", next: 21 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "SARAH'S DISAPPEARANCE",
    location: "MANAGER'S OFFICE",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=85",
    speaker: "RICHARD HAYES",
    text: () => `Hayes looks out of the window.\n\nHayes: "Sarah Williams was a guest. That's all you need to know."\n\nHe refuses to answer anything else.`,
    choices: [
      { text: "Ask about the last night Sarah was seen.", next: 24 },
      { text: "Leave the office.", next: 21 }
    ],
    custom: true
  },
  {
    chapter: "CHAPTER 01",
    title: "THE ACCUSATION",
    location: "MANAGER'S OFFICE",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
    speaker: "RICHARD HAYES",
    text: () => `Hayes stands up.\n\nHayes: "Be careful, Detective. Accusing people without proof can be dangerous."\n\nA phone rings inside his desk. He immediately silences it.\n\nYou notice a label on the phone: ROOM 404.`,
    choices: [
      { text: "Inspect the phone.", next: 27, evidence: "Phone labeled ROOM 404" },
      { text: "Leave for the fourth floor.", next: 21 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE FOURTH FLOOR",
    location: "FOURTH FLOOR CORRIDOR",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `The elevator opens.\n\nA long corridor stretches in front of you. The lights flicker. Every door is closed.\n\nAt the end of the corridor, one door stands slightly open.\n\nA brass number shines under the light.\n\n404.`,
    choices: [
      { text: "Approach Room 404.", next: 28 },
      { text: "Inspect the corridor.", next: 29 },
      { text: "Look for a security camera.", next: 30 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE ELEVATOR TRAP",
    location: "ELEVATOR",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You press the emergency button. Nothing happens.\n\nThe elevator stops between floors.\n\nThen the speaker crackles.\n\nA voice says: "You should have listened to Emily."`,
    choices: [
      { text: "Call for help.", next: 28 },
      { text: "Force the doors open.", next: 28 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE ROOM",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You stand in front of Room 404.\n\nThe door is unlocked.\n\nInside, the room looks untouched. A lamp is on. A suitcase lies open on the bed.\n\nOn the mirror, someone has written your name in red ink:\n\n${player}.\n\nYour phone begins to ring.`,
    choices: [
      { text: "Enter the room.", next: 31, evidence: "Photograph of writing on mirror" },
      { text: "Answer the telephone.", next: 32 },
      { text: "Examine the suitcase.", next: 33 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE CORRIDOR",
    location: "FOURTH FLOOR",
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You examine the corridor. There are scratches around one door handle.\n\nA small piece of paper lies on the floor.\n\nIt says: "Don't open the door twice."`,
    choices: [
      { text: "Keep the note.", next: 25, evidence: "Warning note from the corridor" },
      { text: "Go to Room 404.", next: 28 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE SECURITY CAMERA",
    location: "FOURTH FLOOR",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You discover a small security camera above the corridor.\n\nIts red light is blinking.\n\nSomeone is watching you right now.`,
    choices: [
      { text: "Cover the camera.", next: 28 },
      { text: "Look directly into it.", next: 34, evidence: "Active camera on fourth floor" }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "INSIDE ROOM 404",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `The door closes behind you.\n\nThe room smells of old perfume. On the bedside table is a photograph of Sarah.\n\nBeside it is a second photograph.\n\nIt shows you standing outside the hotel entrance tonight.`,
    choices: [
      { text: "Take both photographs.", next: 35, evidence: "Photographs of Sarah and the detective" },
      { text: "Search the bedside table.", next: 36 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE MIDNIGHT CALL",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1512427691650-1f7b7b0d3c0d?auto=format&fit=crop&w=1600&q=85",
    speaker: "UNKNOWN VOICE",
    text: () => `You answer.\n\nA voice that sounds exactly like yours whispers:\n\n"${player}, listen carefully. You have been here before."\n\nThe line goes dead.`,
    choices: [
      { text: "Call the number back.", next: 37 },
      { text: "Search for the telephone line.", next: 36 },
      { text: "Leave the room.", next: 38 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE SUITCASE",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `Inside the suitcase, you discover an old newspaper, a hotel photograph, and a letter.\n\nThe letter is addressed to Sarah.\n\nIt contains only one sentence:\n\n"Tomorrow, everything starts again."`,
    choices: [
      { text: "Keep the letter.", next: 35, evidence: "Letter addressed to Sarah" },
      { text: "Read the newspaper.", next: 36 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE CAMERA IS WATCHING",
    location: "FOURTH FLOOR",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=85",
    speaker: "UNKNOWN VOICE",
    text: () => `A speaker crackles above you.\n\n"Detective ${player}. We can see you."\n\nA door slams somewhere behind you.`,
    choices: [
      { text: "Run to Room 404.", next: 28 },
      { text: "Find the security room.", next: 39 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE PHOTOGRAPH COLLECTION",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You find a collection of photographs.\n\nSarah is in every picture. But in the last photograph, she is standing beside someone whose face has been scratched out.`,
    choices: [
      { text: "Keep the photographs.", next: 40, evidence: "Collection of Sarah's photographs" },
      { text: "Look for another clue.", next: 36 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "THE BEDROOM DRAWER",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `Inside the drawer, you find a small key and a handwritten note.\n\nThe note says: "The truth is stored below the hotel."\n\nThere is only one place left to investigate.`,
    choices: [
      { text: "Take the key.", next: 41, evidence: "Small basement key" },
      { text: "Go to the basement.", next: 42 }
    ]
  },
  {
    chapter: "CHAPTER 02",
    title: "LEAVING THE ROOM",
    location: "FOURTH FLOOR CORRIDOR",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You step into the corridor.\n\nThe door closes. You hear three knocks from inside.\n\nThen a whisper:\n\n"Don't leave me here."`,
    choices: [
      { text: "Open the door again.", next: 31 },
      { text: "Go to the security room.", next: 39 }
    ]
  },
  {
    chapter: "CHAPTER 03",
    title: "THE SECURITY ROOM",
    location: "SECURITY ROOM",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You enter the security room. Several monitors show different hotel corridors.\n\nOne screen displays Room 404.\n\nThe footage shows a person entering the room seven days ago.\n\nBut the person is wearing your clothes.`,
    choices: [
      { text: "Save the footage.", next: 43, evidence: "CCTV footage showing the detective" },
      { text: "Look for the security guard.", next: 44 }
    ]
  },
  {
    chapter: "CHAPTER 03",
    title: "THE HIDDEN RECORD",
    location: "BASEMENT ARCHIVE",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You discover an old archive beneath the hotel.\n\nA file is marked with your name.\n\nInside is a photograph of Room 404 from many years ago.\n\nOn the back: "The first visitor."`,
    choices: [
      { text: "Take the file.", next: 45, evidence: "Old file with your name" },
      { text: "Search the archive.", next: 46 }
    ]
  },
  {
    chapter: "CHAPTER 03",
    title: "THE FINAL RECORDING",
    location: "BASEMENT ARCHIVE",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85",
    speaker: "UNKNOWN VOICE",
    text: () => `A recording begins playing.\n\n"Detective ${player}, if you are hearing this, you found the truth."\n\nThe recording stops.\n\nA door opens behind you.`,
    choices: [
      { text: "Turn around.", next: 47 },
      { text: "Run toward the exit.", next: 48 }
    ]
  },
  {
    chapter: "CHAPTER 03",
    title: "THE LAST NIGHT",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You return to Room 404. The door is open.\n\nInside, the telephone is ringing.\n\nThe clock reads 11:59 PM.\n\nThe voice on the other side says:\n\n"Now you understand, ${player}. This was never a missing-person case."`,
    choices: [
      { text: "Answer the final call.", next: 49 },
      { text: "Destroy the telephone.", next: 50 }
    ]
  },
  {
    chapter: "CHAPTER 04",
    title: "THE TRUTH",
    location: "ROOM 404",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `You have discovered the hidden connection between Sarah, the hotel, and your own arrival.\n\nBut one question remains: will you reveal the truth, or keep the hotel's secret?`,
    choices: [
      { text: "Reveal everything.", next: 51 },
      { text: "Keep the secret.", next: 52 },
      { text: "Investigate one last time.", next: 53 }
    ]
  },
  {
    chapter: "CHAPTER 04",
    title: "THE ENDING",
    location: "GRAND BELL HOTEL",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1600&q=85",
    speaker: "NARRATOR",
    text: () => `The hotel doors open. Dawn is beginning to break.\n\nYour case is no longer just about Sarah Williams.\n\nIt is about the strange connection between you and Room 404.`,
    choices: [
      { text: "Finish the investigation.", end: "truth" }
    ]
  }
];

function showScreen(id) {
  ["startScreen", "storyScreen", "caseScreen", "endScreen"].forEach(screen => {
    $(screen).classList.add("hidden");
  });
  $(id).classList.remove("hidden");
}

function startGame() {
  const enteredName = $("playerName").value.trim();
  player = enteredName || "Lily";

  $("caseName").textContent = player;
  currentScene = 0;
  evidence = [];
  notes = [];
  showScreen("storyScreen");
  renderScene();
}

function renderScene() {
  const scene = scenes[currentScene];

  if (!scene) {
    showEnding();
    return;
  }

  $("chapterLabel").textContent = scene.chapter;
  $("sceneChapter").textContent = scene.chapter;
  $("sceneTitle").textContent = scene.title;
  $("sceneLocation").textContent = scene.location;
  $("sceneImage").src = scene.image;
  $("sceneImage").alt = scene.location;
  $("speaker").textContent = scene.speaker;
  $("storyText").textContent = scene.text();
  $("sceneCounter").textContent =
    String(currentScene + 1).padStart(2, "0") + " / " +
    String(scenes.length).padStart(2, "0");

  $("choices").innerHTML = "";
  $("feedback").classList.add("hidden");
  $("customDialogue").classList.toggle("hidden", !scene.custom);
  $("playerResponse").value = "";
  $("continueButton").classList.add("hidden");

  scene.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.innerHTML =
      `<span class="choice-number">0${index + 1}</span>` +
      escapeHTML(choice.text);

    button.addEventListener("click", () => chooseOption(choice));
    $("choices").appendChild(button);
  });

  updateEvidence();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function chooseOption(choice) {
  if (choice.evidence && !evidence.includes(choice.evidence)) {
    evidence.push(choice.evidence);
    updateEvidence();
  }

  if (choice.end) {
    showEnding(choice.end);
    return;
  }

  currentScene = choice.next;
  renderScene();
}

function sendCustomResponse() {
  const response = $("playerResponse").value.trim();

  if (!response) {
    $("feedback").textContent = "Please write something before sending your response.";
    $("feedback").classList.remove("hidden");
    return;
  }

  lastResponse = response;
  const lower = response.toLowerCase();

  let reaction = "";

  if (/(help|please|sorry|safe|afraid)/.test(lower)) {
    reaction = `Emily looks at you carefully.\n\nEmily: "I... I don't know if I can trust you, Detective. But perhaps I can tell you something."`;
    notes.push("You tried to calm Emily.");
  } else if (/(lie|lying|secret|truth|hiding)/.test(lower)) {
    reaction = `Emily's expression changes.\n\nEmily: "You have no idea what you're dealing with. Some secrets are better left buried."`;
    notes.push("You challenged Emily about her secrets.");
  } else if (/(room 404|404|sarah|missing)/.test(lower)) {
    reaction = `Emily takes a deep breath.\n\nEmily: "Sarah... she was not the first person to disappear from that room."`;
    notes.push("You questioned Emily about Room 404 and Sarah.");
  } else if (/(police|manager|hayes|evidence|camera)/.test(lower)) {
    reaction = `Emily glances toward the manager's office.\n\nEmily: "Keep your voice down. Mr. Hayes has cameras everywhere."`;
    notes.push("You mentioned the investigation to Emily.");
  } else {
    reaction = `Emily listens carefully.\n\nEmily: "I understand, Detective. But you should be careful about what you ask here."\n\nShe looks toward the elevator.`;
    notes.push("Your response made Emily cautious.");
  }

  $("speaker").textContent = player.toUpperCase();
  $("storyText").textContent = `You: "${response}"\n\n${reaction}`;
  $("feedback").textContent = "Your response has changed the conversation. Choose what to do next.";
  $("feedback").classList.remove("hidden");
  $("customDialogue").classList.add("hidden");
  updateEvidence();
}

function updateEvidence() {
  $("evidenceCount").textContent = "EVIDENCE: " + evidence.length;

  if (evidence.length === 0) {
    $("evidenceList").textContent = "No evidence collected yet.";
  } else {
    $("evidenceList").innerHTML = evidence.map(item =>
      `<div class="evidence-item">▸ ${escapeHTML(item)}</div>`
    ).join("");
  }

  $("caseNotes").textContent = notes.length
    ? notes.join(" | ")
    : "The investigation has just begun.";
}

function showEnding(type) {
  showScreen("endScreen");

  if (type === "truth") {
    $("endingTitle").textContent = "THE TRUTH IS OUT";
    $("endingText").textContent =
      `Detective ${player}, you have completed your first investigation. ` +
      `You collected ${evidence.length} pieces of evidence. ` +
      "But the final case file contains one last message: ROOM 405 IS WAITING.";
  } else {
    $("endingTitle").textContent = "INVESTIGATION COMPLETE";
    $("endingText").textContent =
      `Detective ${player}, the hotel has revealed part of its secret. ` +
      "But not everything is what it seems.";
  }
}

function openCase() {
  $("caseName").textContent = player;
  updateEvidence();
  showScreen("caseScreen");
}

function continueGame() {
  currentScene = Math.min(currentScene + 1, scenes.length - 1);
  renderScene();
}

$("startButton").addEventListener("click", startGame);
$("sendResponse").addEventListener("click", sendCustomResponse);
$("caseButton").addEventListener("click", openCase);
$("closeCase").addEventListener("click", () => showScreen("storyScreen"));
$("restartButton").addEventListener("click", () => {
  showScreen("startScreen");
});
$("continueButton").addEventListener("click", continueGame);
