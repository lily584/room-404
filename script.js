
// ==========================================
// ROOM 404 - THE FIVE IDENTITIES
// MAIN GAME SYSTEM
// ==========================================

let currentLevel = 0;
let collectedEvidence = [];
let decisions = [];
let mistakes = 0;

const levels = [

{
    title: "THE SILENT ROOM",
    location: "BLACKWOOD HOTEL - ROOM 404",
    identity: "ADRIAN VALE",

    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1200&q=85",

    story: `At 2:13 AM, police discover a mysterious crime inside Room 404.

    The victim is Eleanor Hayes, a famous journalist who was investigating
    a series of disappearances.

    The room is locked from the inside.

    There is no sign of forced entry.

    Her phone is missing. The mirror is broken.
    A strange message is written on the bathroom wall:

    "THE FIRST IDENTITY IS ALWAYS THE EASIEST TO FORGET."

    You notice something strange.

    The hotel reception claims that nobody entered Room 404 that night.

    But the security camera shows a shadow standing outside the room.

    And the shadow appears to have no face.`,

    decision: "You are standing in the hotel corridor. The elevator suddenly opens. What do you do?",

    choices: [
        "Enter the elevator and investigate.",
        "Search the dark corridor first.",
        "Return to reception and question the manager."
    ],

    suspects: [
        {
            name: "Adrian Vale",
            age: "35 years old • Hotel Manager",
            role: "LAST PERSON TO SEE THE VICTIM",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
            description: `Adrian manages Blackwood Hotel. He says he was in his office all night.

            However, the hotel cameras stopped working shortly before the crime.

            He claims Eleanor was a regular guest, but he refuses to explain
            why her name was removed from the hotel records.`,
            secret: "SECRET: He has a second hotel key that does not appear in the official records."
        },
        {
            name: "Clara Bennett",
            age: "29 years old • Photographer",
            role: "THE VICTIM'S FRIEND",
            image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85",
            description: `Clara says she visited Eleanor to discuss a photograph.

            She was seen arguing with the victim several hours before
            the incident.

            Her photographs contain an image of someone standing
            behind the hotel building.`,
            secret: "SECRET: Clara deleted three photographs from her camera."
        },
        {
            name: "Daniel Cross",
            age: "41 years old • Security Guard",
            role: "SECURITY ROOM ACCESS",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85",
            description: `Daniel was responsible for the night security shift.

            He insists that the cameras were damaged by the storm.

            But he was found carrying a small piece of broken glass
            from Room 404.`,
            secret: "SECRET: Daniel received an anonymous envelope that evening."
        }
    ],

    evidence: [
        {
            name: "THE BROKEN MIRROR",
            image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=600&q=85",
            description: `A large mirror was shattered into hundreds of pieces.

            On the back of one piece, someone scratched the number 17.

            The handwriting resembles the message found in the bathroom.`
        },
        {
            name: "THE MISSING KEY",
            image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=85",
            description: `A photograph of an old brass key is discovered under the bed.

            It has the number 404 engraved on it.

            The key is not listed in the hotel's inventory.`
        },
        {
            name: "THE LAST PHOTOGRAPH",
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=85",
            description: `The photograph shows a mysterious figure outside the hotel.

            A reflection in the window reveals a second person.

            Someone was watching Eleanor before the crime.`
        }
    ],

    correct: "Adrian Vale",

    reveal: `You accuse Adrian Vale.

    He remains silent for several seconds.

    Then he smiles.

    "You are smarter than the others, Detective."

    He reveals that his real name is not Adrian Vale.

    His identity was created only six months ago.

    Before the police can question him further, he disappears.

    On his desk, you discover another photograph.

    It shows a different crime scene.

    On the back, there is a handwritten message:

    "ONE DOWN. FOUR TO GO."

    The next identity is already waiting.`
},

{
    title: "THE LAST TRAIN",
    location: "NORTH STATION - PLATFORM 9",
    identity: "VICTOR BLACK",

    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=85",

    story: `Three weeks after the Blackwood incident, a train arrives at North Station.

    One passenger is discovered missing.

    His name is Thomas Reed, a detective who investigated Eleanor's disappearance.

    His suitcase is still on the train.

    His ticket is dated for tomorrow.

    The conductor remembers seeing Thomas speaking to a stranger.

    Nobody can describe the stranger's face.

    A message is found inside the suitcase:

    "THE SECOND IDENTITY NEVER BOARDS ALONE."

    The station clock has stopped at 3:17 AM.

    Every passenger has a different story.`,

    decision: "The train is about to leave. What will you do?",

    choices: [
        "Board the train and search every carriage.",
        "Question the conductor.",
        "Investigate the abandoned platform."
    ],

    suspects: [
        {
            name: "Victor Black",
            age: "38 years old • Train Conductor",
            role: "THE LAST PERSON TO SEE THOMAS",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85",
            description: `Victor claims Thomas left the train at the previous station.

            However, the station records show no departure.

            He keeps checking his watch even though it has stopped.`,
            secret: "SECRET: He has a photograph of Thomas taken after the train arrived."
        },
        {
            name: "Sophie Miller",
            age: "31 years old • Passenger",
            role: "MYSTERIOUS WITNESS",
            image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=85",
            description: `Sophie was sitting opposite Thomas.

            She claims he never spoke to anyone.

            But another passenger remembers hearing her whisper his name.`,
            secret: "SECRET: Her ticket was purchased using a false identity."
        },
        {
            name: "Robert Hayes",
            age: "46 years old • Station Supervisor",
            role: "CONTROLS THE STATION CAMERAS",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85",
            description: `Robert says the station cameras stopped recording because
            of a power failure.

            He was responsible for the camera system that night.

            He refuses to open the control room.`,
            secret: "SECRET: A recording was copied onto a private USB drive."
        }
    ],

    evidence: [
        {
            name: "THE EMPTY TICKET",
            image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=85",
            description: `The ticket belongs to Thomas.

            The destination is not a real station.

            It says: ROOM 404.`
        },
        {
            name: "THE STOPPED WATCH",
            image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=600&q=85",
            description: `A broken watch is found beneath the seat.

            Its hands are stopped at 3:17.

            The same time appears in the first crime report.`
        },
        {
            name: "THE HIDDEN RECORDING",
            image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=600&q=85",
            description: `The recording contains a distorted voice.

            It says:

            "Tell the detective the names are not real."`
        }
    ],

    correct: "Victor Black",

    reveal: `Victor finally admits that he used another name.

    His identification papers are fake.

    But when you ask about Adrian Vale, he laughs.

    "Adrian? I have never met that man."

    You place the photograph from Blackwood Hotel on the table.

    Victor suddenly stops smiling.

    Both photographs contain the same strange symbol.

    Before he can explain, the lights go out.

    When they return, Victor has vanished.

    A new case file appears on your desk.

    CASE 03.`
},

{
    title: "THE HOUSE WITHOUT WINDOWS",
    location: "WILLOW STREET - HOUSE 17",
    identity: "DR. ELIAS MORGAN",

    image: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=85",

    story: `A family disappears from an old house on Willow Street.

    The neighbors report hearing music every night.

    Police discover the house completely empty.

    Four dinner plates are still on the table.

    The fireplace is burning.

    Every window has been covered from the inside.

    In the basement, you discover a wall filled with photographs.

    All the photographs show YOU.

    Some were taken yesterday.

    Some were taken years ago.

    One photograph shows you standing outside the hotel.

    Written beneath it:

    "THE THIRD IDENTITY KNOWS YOUR NAME."`,

    decision: "You hear footsteps coming from the basement. What will you do?",

    choices: [
        "Go downstairs immediately.",
        "Search the bedrooms first.",
        "Call for backup and wait outside."
    ],

    suspects: [
        {
            name: "Dr. Elias Morgan",
            age: "52 years old • Psychiatrist",
            role: "FAMILY DOCTOR",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
            description: `Elias treated the missing family for several years.

            He says the family suffered from unusual paranoia.

            His medical records contain a missing page.`,
            secret: "SECRET: He has a patient file with your detective badge number."
        },
        {
            name: "Nora Wilson",
            age: "27 years old • Neighbor",
            role: "THE FIRST WITNESS",
            image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=600&q=85",
            description: `Nora lives opposite the house.

            She claims she saw a person entering the basement.

            Her description changes every time you question her.`,
            secret: "SECRET: She has been receiving letters addressed to someone else."
        },
        {
            name: "Peter Collins",
            age: "43 years old • Former Owner",
            role: "KNOWS THE HOUSE",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85",
            description: `Peter sold the house shortly before the disappearance.

            He insists the basement was empty when he left.

            But he still has a key.`,
            secret: "SECRET: His fingerprints appear on the photographs."
        }
    ],

    evidence: [
        {
            name: "THE FAMILY PHOTOGRAPH",
            image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=85",
            description: `The family is standing outside the house.

            A strange figure appears in the background.

            The face has been scratched away.`
        },
        {
            name: "THE MEDICAL FILE",
            image: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=600&q=85",
            description: `The medical file contains three different names.

            Each one has the same handwriting.

            The final page has been removed.`
        },
        {
            name: "THE BASEMENT KEY",
            image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=85",
            description: `A key is discovered behind a photograph.

            Its number is 404.

            It opens a hidden compartment in the wall.`
        }
    ],

    correct: "Dr. Elias Morgan",

    reveal: `You discover that Dr. Elias Morgan is another false identity.

    His medical records belong to several different people.

    The handwriting matches the notes from the hotel and train station.

    Inside the hidden compartment is a photograph of a man.

    His face is visible for the first time.

    Under the photograph:

    "ELIAS VANE."

    But the date of birth is missing.

    You realize that someone has been watching your investigation
    from the very beginning.

    Someone knows where you live.`
},

{
    title: "THE MIDNIGHT WEDDING",
    location: "ST. MARTHA CHURCH",
    identity: "JAMES HOLLOW",

    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",

    story: `An old church receives an anonymous letter.

    The letter describes a wedding that never happened.

    Police arrive to discover the church decorated with flowers.

    A wedding dress hangs in the center of the room.

    Nobody knows who the bride is.

    The priest claims he has never seen the dress before.

    On the altar, there are five photographs.

    Four belong to the victims of your previous investigations.

    The fifth photograph belongs to YOU.

    A recording begins playing.

    A man's voice whispers:

    "Detective, you are invited to the final wedding."`,

    decision: "The church doors close behind you. What do you do?",

    choices: [
        "Examine the wedding dress.",
        "Question the priest.",
        "Follow the sound behind the altar."
    ],

    suspects: [
        {
            name: "James Hollow",
            age: "44 years old • Priest",
            role: "THE CHURCH PRIEST",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85",
            description: `James says the church was locked all night.

            He denies knowing anything about the photographs.

            However, his name appears on the back of every photograph.`,
            secret: "SECRET: His official church records were created only two years ago."
        },
        {
            name: "Isabella Rose",
            age: "30 years old • Florist",
            role: "DECORATED THE CHURCH",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=85",
            description: `Isabella says someone ordered the flowers anonymously.

            She was paid in cash.

            She recognizes the detective from a photograph.`,
            secret: "SECRET: She received instructions signed with the name Elias."
        },
        {
            name: "Michael Stone",
            age: "39 years old • Caretaker",
            role: "HAS THE CHURCH KEYS",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85",
            description: `Michael insists he did not enter the church.

            A set of keys is missing from his office.

            He seems frightened whenever you mention Room 404.`,
            secret: "SECRET: He found a hidden room beneath the church."
        }
    ],

    evidence: [
        {
            name: "THE WEDDING RING",
            image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=85",
            description: `An engraved ring contains the initials E.V.

            The same initials appear on the back of the old photographs.`
        },
        {
            name: "THE FIVE PHOTOGRAPHS",
            image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=600&q=85",
            description: `Every photograph shows a different identity.

            The backgrounds reveal the same strange symbol.

            All five photographs were developed in the same laboratory.`
        },
        {
            name: "THE SECRET LETTER",
            image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=85",
            description: `The letter says:

            "The fifth identity will be the last.

            But the final victim has already entered the hotel."`
        }
    ],

    correct: "James Hollow",

    reveal: `James Hollow is the fourth identity.

    His fingerprints match the evidence from the previous cases.

    He finally gives you one clue:

    "You are looking for a person who does not exist."

    You find an old newspaper beneath the altar.

    It contains an article about a man called Elias Vane.

    The headline reads:

    "MYSTERIOUS DISAPPEARANCE OF HOTEL OWNER."

    The article was published twenty years ago.

    The hotel in the photograph is Blackwood Hotel.

    Your final destination is clear.

    Room 404.`
},

{
    title: "THE FINAL GUEST",
    location: "BLACKWOOD HOTEL - ROOM 404",
    identity: "ELIAS VANE",

    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",

    story: `You return to Blackwood Hotel.

    The building looks exactly as it did during your first investigation.

    But something is different.

    Every light is on.

    Every door is open.

    The reception desk contains five identity cards.

    Adrian Vale.

    Victor Black.

    Dr. Elias Morgan.

    James Hollow.

    And one final name.

    Elias Vane.

    A telephone rings inside Room 404.

    You answer.

    A familiar voice speaks:

    "Congratulations, Detective.

    You found all my identities.

    But you still haven't answered the most important question.

    Why were you chosen?"

    The door slowly opens.

    Someone is standing inside.

    And there is another photograph on the wall.

    It shows YOU entering the hotel for the first time.

    The photograph was taken before you received the envelope.`,

    decision: "You are finally facing the last door. What will you do?",

    choices: [
        "Enter Room 404.",
        "Search the reception desk for the truth.",
        "Look for another exit."
    ],

    suspects: [
        {
            name: "Elias Vane",
            age: "Unknown • Former Hotel Owner",
            role: "THE ORIGINAL IDENTITY",
            image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=85",
            description: `Elias Vane was the original owner of Blackwood Hotel.

            Official records claim he disappeared twenty years ago.

            His identity appears connected to every previous case.

            Nobody knows his current location.`,
            secret: "SECRET: All five identities share the same unusual handwriting."
        },
        {
            name: "The Detective",
            age: "Your own identity",
            role: "THE PERSON WHO STARTED THE INVESTIGATION",
            image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=85",
            description: `Your photograph appears in every crime scene.

            Someone knew your movements before the investigation began.

            Your name appears on an old hotel guest list.

            But you have never stayed at Blackwood Hotel.`,
            secret: "SECRET: Your name is written in the original Room 404 guestbook."
        },
        {
            name: "The Unknown Guest",
            age: "Unknown",
            role: "THE LAST PERSON IN THE HOTEL",
            image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=85",
            description: `A mysterious guest has occupied Room 404 for twenty years.

            No one remembers seeing this person arrive.

            The hotel records show the room has never been vacant.`,
            secret: "SECRET: The guest signed the register using your name."
        }
    ],

    evidence: [
        {
            name: "THE ORIGINAL GUESTBOOK",
            image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=85",
            description: `The guestbook contains hundreds of names.

            All five identities appear in the same handwriting.

            The final entry is dated tomorrow.

            It contains your name.`
        },
        {
            name: "THE OLD HOTEL PHOTOGRAPH",
            image: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=600&q=85",
            description: `An old photograph shows Elias Vane standing outside the hotel.

            His face is identical to the man in the four suspect photographs.

            The identities were never separate people.`
        },
        {
            name: "THE FINAL LETTER",
            image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=85",
            description: `The letter reads:

            "Five crimes. Five names.

            One person.

            You were never investigating the killer.

            You were investigating the reason I returned."`
        }
    ],

    correct: "Elias Vane",

    reveal: `You finally confront Elias Vane.

    He stands in front of the broken mirror.

    "You took your time, Detective."

    You show him all the evidence.

    Adrian Vale.

    Victor Black.

    Dr. Elias Morgan.

    James Hollow.

    Every identity was created by the same person.

    Every crime was connected.

    Every location was chosen deliberately.

    Elias looks at the five identity cards.

    "Names are easy to change. Memories are not."

    He reveals that he was once the owner of Blackwood Hotel.

    Twenty years ago, a mysterious incident happened in Room 404.

    The official report was destroyed.

    He disappeared, created new identities, and returned to repeat
    the same pattern.

    But there is one final mystery.

    The first envelope was never sent by Elias.

    It was already waiting for you.

    Who sent it?

    You turn around.

    The hotel door closes.

    The lights go out.

    Your investigation is over.

    Or perhaps...

    It has only just begun.

    ROOM 404.`

}

];

// ==========================================
// SCREEN MANAGEMENT
// ==========================================

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function startGame() {
    currentLevel = 0;
    mistakes = 0;
    collectedEvidence = [];
    decisions = [];

    document.getElementById("levelDisplay").textContent = "PROLOGUE";
    showScreen("hotelScreen");
}

function enterHotel() {
    showLevel();
}

function leaveHotel() {
    document.getElementById("hotelStory").textContent =
        `You decide not to enter.

        You start your car and drive away.

        Five minutes later, your phone rings.

        There is no number on the screen.

        You answer.

        A voice whispers:

        "You can leave the hotel, Detective.

        But you cannot leave the investigation."

        A new message arrives.

        ROOM 404 IS WAITING FOR YOU.`;

    const buttons = document.querySelector(".decision-buttons");

    buttons.innerHTML = `
        <button class="main-button" onclick="enterHotel()">
            RETURN TO THE HOTEL
        </button>
        <button class="secondary-button" onclick="leaveHotelAgain()">
            REFUSE AGAIN
        </button>
    `;
}

function leaveHotelAgain() {
    document.getElementById("hotelStory").textContent =
        `You refuse again.

        Your phone starts ringing.

        The caller ID displays your own name.

        You look at the passenger seat.

        The envelope is back.

        This time, there is a photograph inside.

        It shows you standing in front of Room 404.

        The date on the photograph is tomorrow.

        There is nowhere else to go.`;

    document.querySelector(".decision-buttons").innerHTML = `
        <button class="main-button" onclick="enterHotel()">
            ENTER THE HOTEL
        </button>
    `;
}

// ==========================================
// LOAD A LEVEL
// ==========================================

function showLevel() {

    const level = levels[currentLevel];

    collectedEvidence = [];
    mistakes = 0;

    document.getElementById("levelDisplay").textContent =
        "LEVEL " + (currentLevel + 1) + " / 5";

    document.getElementById("caseNumber").textContent =
        "CASE 0" + (currentLevel + 1);

    document.getElementById("caseTitle").textContent =
        level.title;

    document.getElementById("caseLocation").textContent =
        level.location;

    document.getElementById("caseImage").src =
        level.image;

    document.getElementById("caseStory").textContent =
        level.story;

    document.getElementById("decisionText").textContent =
        level.decision;

    document.getElementById("notebookText").textContent =
        "You have not collected any evidence yet. Examine the crime scene carefully.";

    document.getElementById("evidenceCount").textContent = "0";

    document.getElementById("accusationMessage").textContent = "";

    loadDecisions(level);
    loadSuspects(level);
    loadEvidence(level);
    loadAccusations(level);

    showScreen("caseScreen");
}

// ==========================================
// PLAYER DECISIONS
// ==========================================

function loadDecisions(level) {

    const container = document.getElementById("decisionButtons");

    container.innerHTML = "";

    level.choices.forEach((choice, index) => {

        const button = document.createElement("button");

        button.className = "secondary-button";
        button.textContent = choice;

        button.onclick = () => {
            decisions.push(choice);

            document.getElementById("decisionText").textContent =
                "You chose: " + choice +
                " Your decision has been recorded in the detective's notebook.";

            container.innerHTML = `
                <p class="card-tag">DECISION RECORDED</p>
                <button class="main-button" onclick="continueInvestigation()">
                    CONTINUE INVESTIGATION
                </button>
            `;

            document.getElementById("notebookText").textContent =
                "Your decision: " + choice;
        };

        container.appendChild(button);
    });
}

function continueInvestigation() {
    document.querySelector(".section-heading").scrollIntoView({
        behavior: "smooth"
    });
}

// ==========================================
// LOAD SUSPECTS
// ==========================================

function loadSuspects(level) {

    const container = document.getElementById("suspectsContainer");

    container.innerHTML = "";

    level.suspects.forEach((suspect, index) => {

        const card = document.createElement("div");

        card.className = "suspect-card";

        card.innerHTML = `
            <img src="${suspect.image}" alt="${suspect.name}">
            <div class="card-info">
                <h3>${suspect.name}</h3>
                <p>${suspect.age}</p>
                <span class="card-tag">${suspect.role}</span>
                <p style="margin-top:12px">CLICK TO INTERROGATE →</p>
            </div>
        `;

        card.onclick = () => openSuspect(suspect);

        container.appendChild(card);
    });
}

// ==========================================
// SUSPECT INTERROGATION
// ==========================================

function openSuspect(suspect) {

    document.getElementById("modalImage").src = suspect.image;
    document.getElementById("modalName").textContent = suspect.name;
    document.getElementById("modalAge").textContent = suspect.age;

    document.getElementById("modalDescription").textContent =
        suspect.description;

    document.getElementById("modalSecret").textContent =
        suspect.secret;

    document.getElementById("suspectModal").style.display = "block";
}

function closeSuspect() {
    document.getElementById("suspectModal").style.display = "none";
}

// ==========================================
// LOAD EVIDENCE
// ==========================================

function loadEvidence(level) {

    const container = document.getElementById("evidenceContainer");

    container.innerHTML = "";

    level.evidence.forEach((item, index) => {

        const card = document.createElement("div");

        card.className = "evidence-card";

        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="card-info">
                <h3>${item.name}</h3>
                <p>${item.description.substring(0, 85)}...</p>
                <span class="card-tag" id="evidenceTag${index}">
                    EXAMINE EVIDENCE →
                </span>
            </div>
        `;

        card.onclick = () => collectClue(index, item, card);

        container.appendChild(card);
    });
}

function collectClue(index, item, card) {

    if (collectedEvidence.includes(index)) {
        document.getElementById("notebookText").textContent =
            "You have already examined this evidence: " +
            item.name + ". " + item.description;
        return;
    }

    collectedEvidence.push(index);

    card.style.borderColor = "#b52c37";

    document.getElementById("evidenceTag" + index).textContent =
        "✓ EVIDENCE COLLECTED";

    document.getElementById("evidenceCount").textContent =
        collectedEvidence.length;

    document.getElementById("notebookText").textContent =
        "NEW DISCOVERY: " + item.name + "\n\n" +
        item.description;

    document.getElementById("notebookText").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// ==========================================
// ACCUSATION SYSTEM
// ==========================================

function loadAccusations(level) {

    const container = document.getElementById("accusationButtons");

    container.innerHTML = "";

    level.suspects.forEach(suspect => {

        const button = document.createElement("button");

        button.textContent = "ACCUSE: " + suspect.name;

        button.onclick = () => accuse(suspect.name);

        container.appendChild(button);
    });
}

function accuse(name) {

    const level = levels[currentLevel];

    const message = document.getElementById("accusationMessage");

    if (collectedEvidence.length < 2) {

        message.textContent =
            "INSUFFICIENT EVIDENCE. Examine at least two clues before making an accusation.";

        return;
    }

    if (name === level.correct) {

        message.textContent =
            "CORRECT! YOU HAVE SOLVED THE CASE.";

        setTimeout(() => {
            nextLevel();
        }, 1800);

    } else {

        mistakes++;

        message.textContent =
            "INCORRECT ACCUSATION. Something does not add up. " +
            "You have made " + mistakes + " wrong accusation(s). " +
            "Reconsider the evidence.";

    }
}

// ==========================================
// NEXT LEVEL
// ==========================================

function nextLevel() {

    const level = levels[currentLevel];

    if (currentLevel === levels.length - 1) {
        showEnding(level);
        return;
    }

    document.getElementById("caseStory").textContent =
        level.reveal;

    document.getElementById("caseTitle").textContent =
        "CASE SOLVED";

    document.getElementById("caseLocation").textContent =
        "NEW INFORMATION DISCOVERED";

    document.getElementById("caseImage").src =
        level.image;

    document.getElementById("decisionPanel");

    document.getElementById("decisionText").textContent =
        "You have solved this crime. A new case is waiting.";

    document.getElementById("decisionButtons").innerHTML = `
        <button class="main-button" onclick="unlockNextLevel()">
            OPEN NEXT CASE →
        </button>
    `;

    document.getElementById("suspectsContainer").innerHTML = "";
    document.getElementById("evidenceContainer").innerHTML = "";
    document.getElementById("accusationButtons").innerHTML = "";

    document.querySelectorAll(".section-heading").forEach(el => {
        el.style.display = "none";
    });

    document.querySelectorAll(".section-description").forEach(el => {
        el.style.display = "none";
    });

    document.querySelector(".interrogation-panel").style.display = "none";
    document.querySelector(".accusation-panel").style.display = "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

function unlockNextLevel() {

    document.querySelectorAll(".section-heading").forEach(el => {
        el.style.display = "flex";
    });

    document.querySelectorAll(".section-description").forEach(el => {
        el.style.display = "block";
    });

    document.querySelector(".interrogation-panel").style.display = "block";
    document.querySelector(".accusation-panel").style.display = "block";

    currentLevel++;

    showLevel();
}

// ==========================================
// FINAL ENDING
// ==========================================

function showEnding(level) {

    document.getElementById("levelDisplay").textContent =
        "INVESTIGATION COMPLETE";

    document.getElementById("endingTitle").textContent =
        "THE FIVE IDENTITIES";

    document.getElementById("endingStory").textContent =
        level.reveal;

    showScreen("endingScreen");
}

// ==========================================
// RESTART
// ==========================================

function restartGame() {

    currentLevel = 0;
    collectedEvidence = [];
    decisions = [];
    mistakes = 0;

    document.querySelectorAll(".section-heading").forEach(el => {
        el.style.display = "flex";
    });

    document.querySelectorAll(".section-description").forEach(el => {
        el.style.display = "block";
    });

    document.querySelector(".interrogation-panel").style.display = "block";
    document.querySelector(".accusation-panel").style.display = "block";

    document.querySelector(".decision-buttons").innerHTML = "";

    document.getElementById("hotelStory").textContent =
        `Rain falls heavily outside. Your car stops in front
        of an abandoned hotel.

        A strange envelope is waiting on the passenger seat.

        Inside it, there is a photograph of a woman,
        a hotel key, and a handwritten message:

        "Detective, if you want the truth, come to Room 404."`;

    document.querySelector("#hotelScreen .decision-buttons").innerHTML = `
        <button class="main-button" onclick="enterHotel()">
            ENTER THE HOTEL
        </button>
        <button class="secondary-button" onclick="leaveHotel()">
            LEAVE THIS PLACE
        </button>
    `;

    document.getElementById("suspectModal").style.display = "none";

    showScreen("introScreen");

    document.getElementById("levelDisplay").textContent = "PROLOGUE";
}

// ==========================================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================

window.onclick = function(event) {

    const modal = document.getElementById("suspectModal");

    if (event.target === modal) {
        closeSuspect();
    }
};
