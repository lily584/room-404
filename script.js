
// ============================================
// ROOM 404 - THE FIVE IDENTITIES
// CINEMATIC IMAGE INVESTIGATION SYSTEM
// ============================================

let currentLevel = 0;
let found = [];
let wrongAttempts = 0;
let choicesMade = [];

const photo = (tags, lock, width = 1000, height = 700) =>
    `https://loremflickr.com/${width}/${height}/${encodeURIComponent(tags)}?lock=${lock}`;

// ============================================
// FIVE CRIMES
// ============================================

const levels = [

{
    title: "THE SILENT ROOM",
    location: "BLACKWOOD HOTEL • ROOM 404",
    background: ["abandoned,hotel,corridor,night", 20001],

    story: `At 2:13 AM, police discover a dead silence inside Room 404.

Eleanor Hayes, a famous investigative journalist, has been found dead.

The room is locked from the inside.
The windows are closed.
The mirror is broken.

Her phone has disappeared.

On the bathroom wall, someone has written:

"THE FIRST IDENTITY IS ALWAYS THE EASIEST TO FORGET."

Three people were seen near the hotel that night.

But the security cameras show a fourth shadow.

A shadow that does not belong to anyone.`,

    victim: {
        name: "Eleanor Hayes",
        role: "Investigative Journalist",
        age: "32 years old",
        image: ["woman,professional,portrait,cinematic", 20101],
        description: "Eleanor was investigating disappearances connected to Blackwood Hotel. She received several anonymous letters before her death."
    },

    suspects: [
        ["Adrian Vale", "Hotel Manager", "35 years old",
         "He controls every room and every hotel key.",
         "He claims he never met Eleanor.",
         "man,hotel,manager,portrait", 20201],

        ["Clara Bennett", "Photographer", "29 years old",
         "She took photographs outside the hotel.",
         "Three of her photographs were deleted.",
         "woman,photographer,portrait", 20202],

        ["Daniel Cross", "Security Guard", "41 years old",
         "He controlled the cameras on the night of the crime.",
         "He received an anonymous envelope.",
         "man,security,guard,portrait", 20203],

        ["Oliver Reed", "Night Receptionist", "26 years old",
         "He was the last person to register Eleanor.",
         "He changed the guestbook after midnight.",
         "young,man,receptionist,portrait", 20204]
    ],

    evidence: [
        ["The Broken Mirror", "A mirror was shattered. The number 17 was scratched behind one piece.", "broken,antique,mirror,glass", 20301],
        ["The Hotel Key", "An old brass key has Room 404 engraved on it.", "old,brass,hotel,key", 20302],
        ["The Missing Phone", "A phone case is found under the bed. The phone itself is missing.", "smartphone,table,dark", 20303],
        ["The Bloody Letter", "A letter contains a warning addressed to Eleanor.", "old,handwritten,letter", 20304],
        ["The Security Tape", "A recording shows a mysterious figure outside the room.", "security,camera,monitor", 20305]
    ],

    clues: [
        ["The Strange Reflection", "A second figure appears in the broken mirror.", "mysterious,mirror,reflection", 20401],
        ["The Hidden Fingerprint", "A fingerprint appears on the inside of the locked door.", "fingerprint,forensic,evidence", 20402],
        ["The Torn Photograph", "A photograph contains a partially removed face.", "torn,old,photograph", 20403],
        ["The Secret Message", "The handwriting matches an earlier anonymous letter.", "handwritten,secret,note", 20404],
        ["The Room Number", "A number is carved behind the wardrobe: 17.", "wood,carved,number,detail", 20405]
    ],

    decision: "The elevator opens. You hear footsteps on the fourth floor. Where will you go?",

    decisions: ["Enter Room 404", "Search the reception", "Investigate the basement"],

    correct: "Adrian Vale",

    reveal: `You discover that Adrian Vale is using a false identity.

His real identity is unknown.

He was connected to Eleanor's investigation, but he disappears before police can question him.

On his desk is a photograph of a train station.

Written on the back:

"ONE DOWN. FOUR TO GO."

A new case begins.`
},

{
    title: "THE LAST TRAIN",
    location: "NORTH STATION • PLATFORM 9",
    background: ["abandoned,railway,station,night", 21001],

    story: `A detective named Thomas Reed disappears aboard a train.

His suitcase is discovered, but his ticket has a destination that does not exist.

The conductor remembers a passenger with a black coat.

The train cameras show nobody leaving.

On the empty seat is a message:

"THE SECOND IDENTITY NEVER BOARDS ALONE."

At 3:17 AM, the station clock stops.

Someone is still on the train.`,

    victim: {
        name: "Thomas Reed",
        role: "Private Detective",
        age: "45 years old",
        image: ["man,detective,portrait,cinematic", 21101],
        description: "Thomas was investigating Eleanor's disappearance. He had discovered that several suspects were using false documents."
    },

    suspects: [
        ["Victor Black", "Train Conductor", "38 years old",
         "He was the last person to see Thomas.",
         "His watch stopped at the same time as the station clock.",
         "man,train,conductor,portrait", 21201],

        ["Sophie Miller", "Passenger", "31 years old",
         "She was sitting opposite Thomas.",
         "Her ticket was purchased with a false name.",
         "woman,passenger,portrait", 21202],

        ["Robert Hayes", "Station Supervisor", "46 years old",
         "He controlled the station security system.",
         "A hidden recording was found in his office.",
         "man,supervisor,portrait", 21203],

        ["Emma Clarke", "Ticket Inspector", "28 years old",
         "She checked Thomas's ticket.",
         "She remembers a passenger who was never recorded.",
         "woman,ticket,inspector,portrait", 21204]
    ],

    evidence: [
        ["The Empty Ticket", "The destination is written as Room 404.", "train,ticket,closeup", 21301],
        ["The Stopped Watch", "The watch stopped at 3:17 AM.", "old,broken,watch", 21302],
        ["The Abandoned Suitcase", "A suitcase contains photographs of the hotel.", "vintage,leather,suitcase", 21303],
        ["The Black Coat", "A black coat is left in the final carriage.", "black,coat,clothing", 21304],
        ["The Hidden Recording", "A recording contains a distorted voice.", "audio,recorder,device", 21305]
    ],

    clues: [
        ["The Secret Platform", "A platform number has been removed from the station map.", "train,station,map", 21401],
        ["The False Signature", "The signature does not match the passenger's identity.", "signature,document,pen", 21402],
        ["The Window Reflection", "A person appears in the window behind Thomas.", "train,window,reflection", 21403],
        ["The Hidden Compartment", "A secret compartment is discovered in the suitcase.", "suitcase,hidden,compartment", 21404],
        ["The Missing Recording", "The final part of the recording has been erased.", "audio,tape,recording", 21405]
    ],

    decision: "The train is about to depart. Which area will you investigate?",

    decisions: ["Board the train", "Question the conductor", "Enter the control room"],

    correct: "Victor Black",

    reveal: `Victor Black admits his identity is false.

He has never worked for the railway.

His documents were created using another person's name.

He recognizes the photograph from Blackwood Hotel.

He whispers:

"Adrian is not the original."

The lights go out.

When they return, Victor has disappeared.

CASE 03 IS OPEN.`
},

{
    title: "THE HOUSE WITHOUT WINDOWS",
    location: "WILLOW STREET • HOUSE 17",
    background: ["abandoned,haunted,house,night", 22001],

    story: `A family disappears from an old house.

The dinner table is prepared for four people.

The fireplace is still burning.

Every window is covered from the inside.

In the basement, photographs of the detective are found.

Some photographs were taken years ago.

Others were taken yesterday.

A message is written on the wall:

"THE THIRD IDENTITY KNOWS YOUR NAME."

Someone has been following you.`,

    victim: {
        name: "The Wilson Family",
        role: "Missing Family",
        age: "Four family members",
        image: ["family,old,portrait,photograph", 22101],
        description: "The Wilson family vanished without leaving a trace. Their house contains evidence connecting them to Blackwood Hotel."
    },

    suspects: [
        ["Dr. Elias Morgan", "Psychiatrist", "52 years old",
         "He treated the missing family.",
         "He has a medical file with the detective's name.",
         "man,psychiatrist,doctor,portrait", 22201],

        ["Nora Wilson", "Neighbor", "27 years old",
         "She claims she heard music every night.",
         "Her letters are addressed to a different person.",
         "woman,neighbor,portrait", 22202],

        ["Peter Collins", "Former Owner", "43 years old",
         "He sold the house before the disappearance.",
         "His fingerprints appear on the photographs.",
         "man,realestate,portrait", 22203],

        ["Martha Green", "Housekeeper", "56 years old",
         "She cleaned the house the previous evening.",
         "She has a key to the hidden basement.",
         "older,woman,portrait", 22204]
    ],

    evidence: [
        ["The Family Portrait", "A mysterious figure appears behind the family.", "old,family,portrait", 22301],
        ["The Medical File", "Three different names appear in one file.", "medical,file,documents", 22302],
        ["The Basement Key", "A key is discovered behind a photograph.", "old,basement,key", 22303],
        ["The Burning Fireplace", "A partially destroyed letter remains in the fireplace.", "fireplace,burning,wood", 22304],
        ["The Empty Dinner Table", "Four plates are arranged, but one chair is missing.", "abandoned,dinner,table", 22305]
    ],

    clues: [
        ["The Secret Photograph", "A photograph shows the detective entering the hotel.", "mysterious,old,photograph", 22401],
        ["The Hidden Writing", "Words appear beneath a layer of wallpaper.", "wallpaper,hidden,writing", 22402],
        ["The Basement Footprints", "Footprints lead to a sealed wall.", "footprints,dust,floor", 22403],
        ["The Old Medical Stamp", "A stamp belongs to an institution that closed years ago.", "old,medical,stamp", 22404],
        ["The Family Recording", "A voice mentions the name Elias Vane.", "cassette,voice,recording", 22405]
    ],

    decision: "Footsteps come from the basement. What will you investigate first?",

    decisions: ["Go into the basement", "Search the bedrooms", "Examine the fireplace"],

    correct: "Dr. Elias Morgan",

    reveal: `Dr. Elias Morgan is another false identity.

The medical records contain the same handwriting as the hotel letters.

Inside a hidden compartment, you discover an old photograph.

The name beneath it is Elias Vane.

The original owner of Blackwood Hotel.

He has been watching you.`
},

{
    title: "THE MIDNIGHT WEDDING",
    location: "ST. MARTHA • OLD CHURCH",
    background: ["gothic,church,abandoned,night", 23001],

    story: `An old church receives an anonymous invitation.

A wedding dress hangs in the center of the room.

The church is empty.

Five photographs are placed on the altar.

Four belong to the victims of your previous cases.

The fifth photograph belongs to you.

A recording begins:

"Detective, you are invited to the final wedding."

The doors lock.

Someone is standing behind the altar.`,

    victim: {
        name: "Isabelle Laurent",
        role: "Former Church Organist",
        age: "34 years old",
        image: ["woman,elegant,portrait,cinematic", 23101],
        description: "Isabelle disappeared after discovering the church's hidden archive. Her diary contains references to the five identities."
    },

    suspects: [
        ["James Hollow", "Priest", "44 years old",
         "He says the church was locked all night.",
         "His official records were created only two years ago.",
         "man,priest,portrait,dark", 23201],

        ["Isabella Rose", "Florist", "30 years old",
         "She decorated the church.",
         "She received instructions signed Elias.",
         "woman,florist,portrait", 23202],

        ["Michael Stone", "Caretaker", "39 years old",
         "He has access to every church room.",
         "A hidden room was discovered beneath the altar.",
         "man,caretaker,portrait", 23203],

        ["Victoria Lane", "Wedding Planner", "33 years old",
         "She organized a wedding that never happened.",
         "She knows the identity of the missing bride.",
         "woman,wedding,planner,portrait", 23204]
    ],

    evidence: [
        ["The Wedding Ring", "The initials E.V. are engraved inside.", "wedding,ring,closeup", 23301],
        ["The Five Photographs", "All five identities appear in the same archive.", "old,photographs,archive", 23302],
        ["The Secret Letter", "The letter mentions the final victim.", "old,secret,letter", 23303],
        ["The Wedding Dress", "A name is written inside the dress.", "white,wedding,dress", 23304],
        ["The Church Keys", "One key opens a room that is missing from the floor plan.", "antique,church,keys", 23305]
    ],

    clues: [
        ["The Altar Symbol", "The same symbol appears in all previous cases.", "gothic,altar,carving", 23401],
        ["The Hidden Door", "A door is concealed behind the altar.", "secret,door,dark,room", 23402],
        ["The Bride's Note", "The note contains the words Room 404.", "handwritten,note,letter", 23403],
        ["The Old Newspaper", "An article describes the disappearance of Elias Vane.", "vintage,newspaper,old", 23404],
        ["The Organ Recording", "A hidden recording contains a familiar voice.", "church,organ,music", 23405]
    ],

    decision: "The church doors close. Where will you go?",

    decisions: ["Investigate the altar", "Follow the footsteps", "Search the church office"],

    correct: "James Hollow",

    reveal: `James Hollow admits that his name is false.

His fingerprints connect him to the previous crime scenes.

He tells you:

"You are looking for someone who does not exist."

An old newspaper identifies the original hotel owner.

Elias Vane.

The final case is waiting.`
},

{
    title: "THE FINAL GUEST",
    location: "BLACKWOOD HOTEL • ROOM 404",
    background: ["dark,abandoned,luxury,hotel,room", 24001],

    story: `You return to Blackwood Hotel.

Every light is on.

Every door is open.

The reception desk contains five identity cards.

Adrian Vale.
Victor Black.
Dr. Elias Morgan.
James Hollow.
Elias Vane.

A telephone rings.

You answer.

A familiar voice whispers:

"Congratulations, Detective.

You found all my identities.

But you still haven't answered the most important question.

Why were you chosen?"

The door opens.

Someone is waiting inside.`,

    victim: {
        name: "The Unknown Guest",
        role: "The Last Victim",
        age: "Unknown",
        image: ["mysterious,silhouette,person,portrait", 24101],
        description: "The guest's identity has been removed from every hotel record. Their photograph is found inside the original guestbook."
    },

    suspects: [
        ["Elias Vane", "Former Hotel Owner", "Unknown",
         "He disappeared twenty years ago.",
         "All five identities share his handwriting.",
         "mysterious,older,man,portrait", 24201],

        ["The Detective", "Investigator", "Your identity",
         "Your photograph appears in every crime scene.",
         "Your name is written in the original guestbook.",
         "detective,person,portrait,shadow", 24202],

        ["The Unknown Guest", "Hotel Resident", "Unknown",
         "This person has occupied Room 404 for twenty years.",
         "Their signature matches yours.",
         "mysterious,person,silhouette,portrait", 24203],

        ["The Night Manager", "Hotel Employee", "Unknown",
         "No official records exist for this employee.",
         "He has access to the original hotel archive.",
         "man,hotel,manager,portrait,dark", 24204]
    ],

    evidence: [
        ["The Original Guestbook", "All five names appear in the same handwriting.", "old,hotel,guestbook", 24301],
        ["The Old Hotel Photograph", "The original owner resembles the four suspects.", "vintage,hotel,photograph", 24302],
        ["The Final Letter", "The letter explains why the detective was selected.", "old,handwritten,letter", 24303],
        ["The Five Identity Cards", "Every identity has the same hidden number.", "identity,documents,cards", 24304],
        ["The Room 404 Key", "The original key contains a hidden inscription.", "antique,brass,key", 24305]
    ],

    clues: [
        ["The Original Face", "An old photograph reveals the original identity.", "old,man,portrait,photograph", 24401],
        ["The Detective's Signature", "Your signature appears in the guestbook.", "handwritten,signature,document", 24402],
        ["The Secret Passage", "A passage connects Room 404 to the basement.", "dark,secret,passageway", 24403],
        ["The Missing Page", "A page reveals the hotel's history.", "old,book,missing,page", 24404],
        ["The Final Reflection", "A reflection shows someone standing behind you.", "dark,mirror,reflection", 24405]
    ],

    decision: "The final door is open. What will you do?",

    decisions: ["Enter Room 404", "Search the guestbook", "Find the secret passage"],

    correct: "Elias Vane",

    reveal: `You finally confront Elias Vane.

The five identities were never five different killers.

They were created by one person.

Every crime was connected.

Every location was chosen deliberately.

Every photograph was part of a plan.

Elias reveals that he was the original owner of Blackwood Hotel.

Twenty years ago, something happened in Room 404.

The official report was destroyed.

He disappeared.

He created new identities.

And now he has returned.

But there is one final mystery.

The first envelope was never sent by Elias.

Someone else sent it.

Someone who knew you before you entered the hotel.

The lights go out.

ROOM 404.

THE END... OR THE BEGINNING.`
}

];

// ============================================
// IMAGE GENERATION FOR ALL GAME ASSETS
// ============================================

function imageURL(data, width = 1000, height = 700) {
    return photo(data[0], data[1], width, height);
}

function makeCard(item, type) {

    let name, description, image;

    if (type === "suspect") {
        [name, , , description, secret, image] = item;
    } else {
        [name, description, , image] = item;
        secret = "This discovery has been recorded in your notebook.";
    }

    const card = document.createElement("article");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.src = imageURL(image, 900, 700);
    img.alt = name;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "photo-info";

    const heading = document.createElement("h3");
    heading.textContent = name;

    const text = document.createElement("p");
    text.textContent = description;

    const tag = document.createElement("small");
    tag.textContent = type === "suspect"
        ? "OPEN CONFIDENTIAL FILE →"
        : "EXAMINE DISCOVERY →";

    info.append(heading, text, tag);
    card.append(img, info);

    card.addEventListener("click", () => {
        openModal(name, imageURL(image, 1100, 850), description, secret,
            type.toUpperCase());
        if (type !== "suspect") collect(item[0]);
    });

    return card;
}

// ============================================
// SCREEN MANAGEMENT
// ============================================

function showScreen(id) {
    document.querySelectorAll(".screen").forEach(s =>
        s.classList.remove("active")
    );

    document.getElementById(id).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
    currentLevel = 0;
    found = [];
    choicesMade = [];
    wrongAttempts = 0;
    showScreen("hotel");
}

function enterHotel() {
    showLevel();
}

function refuseHotel() {
    document.getElementById("hotelStory").textContent =
        `You drive away.

Your phone rings.

The caller ID displays your own name.

A message appears:

"You can leave the hotel.
But you cannot leave the investigation."

A photograph arrives.

It shows you standing in front of Room 404.

The photograph is dated tomorrow.`;

    document.querySelector("#hotel .actions").innerHTML = `
        <button class="primary" onclick="enterHotel()">RETURN TO THE HOTEL</button>
    `;
}

// ============================================
// LOAD A CRIME
// ============================================

function showLevel() {

    const level = levels[currentLevel];

    found = [];
    wrongAttempts = 0;

    document.getElementById("levelDisplay").textContent =
        `CASE 0${currentLevel + 1} / 05`;

    document.getElementById("caseNumber").textContent =
        `CASE FILE 0${currentLevel + 1}`;

    document.getElementById("caseTitle").textContent = level.title;

    document.getElementById("caseLocation").textContent = level.location;

    document.getElementById("caseStory").textContent = level.story;

    document.getElementById("caseHero").style.backgroundImage =
        `linear-gradient(90deg,#05050699,#05050633),url("${imageURL(level.background,1800,1100)}")`;

    // Victim photograph
    document.getElementById("victimBox").innerHTML = "";

    const victimImage = document.createElement("img");
    victimImage.src = imageURL(level.victim.image, 800, 1000);
    victimImage.alt = level.victim.name;
    victimImage.loading = "lazy";

    const victimInfo = document.createElement("div");
    victimInfo.innerHTML = `
        <p class="eyebrow">VICTIM PROFILE</p>
        <h3>${level.victim.name}</h3>
        <p>${level.victim.role} • ${level.victim.age}</p>
        <p>${level.victim.description}</p>
    `;

    document.getElementById("victimBox").append(victimImage, victimInfo);

    document.getElementById("decisionStory").textContent = level.decision;

    // Load suspects
    const suspects = document.getElementById("suspects");
    suspects.innerHTML = "";

    level.suspects.forEach(s =>
        suspects.appendChild(makeCard(s, "suspect"))
    );

    // Load evidence
    const evidence = document.getElementById("evidence");
    evidence.innerHTML = "";

    level.evidence.forEach(e =>
        evidence.appendChild(makeCard(e, "evidence"))
    );

    // Load clues
    const clues = document.getElementById("clues");
    clues.innerHTML = "";

    level.clues.forEach(c =>
        clues.appendChild(makeCard(c, "clue"))
    );

    // Eight additional photographs for each location
    const gallery = document.getElementById("gallery");
    gallery.innerHTML = "";

    const galleryTags = [
        "abandoned,building,interior",
        "dark,cinematic,corridor",
        "old,room,interior",
        "mysterious,night,street",
        "dark,door,interior",
        "abandoned,stairs,building",
        "cinematic,window,rain",
        "old,architecture,night"
    ];

    galleryTags.forEach((tag, i) => {
        const img = document.createElement("img");
        img.src = photo(tag, 25000 + currentLevel * 100 + i, 900, 650);
        img.alt = "Location photograph " + (i + 1);
        img.loading = "lazy";
        img.onclick = () => openModal(
            "LOCATION PHOTOGRAPH",
            img.src,
            "An additional photograph from the current crime location.",
            "Look carefully. There may be something hidden.",
            "LOCATION ARCHIVE"
        );
        gallery.appendChild(img);
    });

    // Decisions
    const buttons = document.getElementById("decisionButtons");
    buttons.innerHTML = "";

    level.decisions.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "secondary";
        btn.textContent = choice;

        btn.onclick = () => {
            choicesMade.push(choice);

            document.getElementById("decisionStory").textContent =
                `You chose: ${choice}

Your decision has been recorded.
The investigation continues.`;

            buttons.innerHTML = `
                <button class="primary" onclick="continueInvestigation()">
                    CONTINUE INVESTIGATION
                </button>
            `;
        };

        buttons.appendChild(btn);
    });

    document.getElementById("notebook").textContent =
        "The investigation has started. Examine the characters, evidence, and secret clues.";

    document.getElementById("count").textContent = "0";
    document.getElementById("feedback").textContent = "";

    loadAccusations();

    showScreen("investigation");
}

function continueInvestigation() {
    document.getElementById("suspects").scrollIntoView({
        behavior: "smooth"
    });
}

// ============================================
// COLLECT DISCOVERIES
// ============================================

function collect(name) {

    if (found.includes(name)) return;

    found.push(name);

    document.getElementById("count").textContent = found.length;

    document.getElementById("notebook").textContent =
        `NEW DISCOVERY: ${name}

This photograph has been saved to your detective notebook.

Total discoveries: ${found.length}.`;

}

// ============================================
// SUSPECTS AND PHOTOGRAPH MODAL
// ============================================

function openModal(title, image, description, secret, tag) {

    document.getElementById("modalTitle").textContent = title;
    document.getElementById("modalImage").src = image;
    document.getElementById("modalDescription").textContent = description;
    document.getElementById("modalSecret").textContent = secret;
    document.getElementById("modalTag").textContent = tag;

    document.getElementById("modal").style.display = "block";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

// ============================================
// ACCUSATION SYSTEM
// ============================================

function loadAccusations() {

    const container = document.getElementById("accusations");
    container.innerHTML = "";

    levels[currentLevel].suspects.forEach(s => {

        const btn = document.createElement("button");
        btn.className = "secondary";
        btn.textContent = "ACCUSE: " + s[0];

        btn.onclick = () => accuse(s[0]);

        container.appendChild(btn);
    });
}

function accuse(name) {

    const level = levels[currentLevel];

    const feedback = document.getElementById("feedback");

    if (found.length < 4) {
        feedback.textContent =
            "NOT ENOUGH EVIDENCE. Examine at least four evidence objects or clues first.";
        return;
    }

    if (name === level.correct) {

        feedback.textContent =
            "CORRECT ACCUSATION. CASE SOLVED.";

        setTimeout(() => solveCase(), 1500);

    } else {

        wrongAttempts++;

        feedback.textContent =
            `WRONG ACCUSATION. The evidence does not support this suspect.
            Attempts: ${wrongAttempts}. Investigate more carefully.`;
    }
}

// ============================================
// SOLVE AND UNLOCK NEXT CASE
// ============================================

function solveCase() {

    const level = levels[currentLevel];

    document.getElementById("caseStory").textContent = level.reveal;

    document.getElementById("caseTitle").textContent = "CASE SOLVED";

    document.getElementById("decisionStory").textContent =
        "You have uncovered another identity.";

    document.getElementById("decisionButtons").innerHTML = `
        <button class="primary" onclick="nextLevel()">
            ${currentLevel === 4 ? "REVEAL THE FINAL TRUTH" : "UNLOCK THE NEXT CASE →"}
        </button>
    `;

    ["suspects", "evidence", "clues", "gallery"].forEach(id => {
        document.getElementById(id).innerHTML = "";
    });

    document.getElementById("victimBox").innerHTML = "";

    document.getElementById("accusations").innerHTML = "";

    document.querySelector(".notebook").style.display = "none";
    document.querySelector(".accusation").style.display = "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextLevel() {

    document.querySelector(".notebook").style.display = "block";
    document.querySelector(".accusation").style.display = "block";

    if (currentLevel === 4) {
        showEnding();
        return;
    }

    currentLevel++;
    showLevel();
}

// ============================================
// FINAL ENDING
// ============================================

function showEnding() {

    const level = levels[4];

    document.getElementById("endingTitle").textContent =
        "THE FIVE IDENTITIES";

    document.getElementById("endingStory").textContent =
        level.reveal;

    document.getElementById("levelDisplay").textContent =
        "INVESTIGATION COMPLETE";

    showScreen("ending");
}

// ============================================
// RESTART
// ============================================

function restartGame() {

    currentLevel = 0;
    found = [];
    wrongAttempts = 0;
    choicesMade = [];

    document.querySelector(".notebook").style.display = "block";
    document.querySelector(".accusation").style.display = "block";

    document.getElementById("hotelStory").textContent =
        `Rain covers the empty street. An old hotel stands in front
of you. Your phone receives a message:

"Room 404. Come alone. The truth is waiting."`;

    document.querySelector("#hotel .actions").innerHTML = `
        <button class="primary" onclick="enterHotel()">ENTER THE HOTEL</button>
        <button class="secondary" onclick="refuseHotel()">DRIVE AWAY</button>
    `;

    document.getElementById("levelDisplay").textContent =
        "CLASSIFIED INVESTIGATION";

    showScreen("intro");
}

// ============================================
// CLOSE MODAL OUTSIDE
// ============================================

document.getElementById("modal").addEventListener("click", e => {
    if (e.target.id === "modal") closeModal();
});
