const title = document.getElementById("title");
const hint = document.getElementById("hint");
const bubble = document.getElementById("bubble");
const seeker = document.getElementById("seeker");
const places = document.getElementById("places");
const nextButton = document.getElementById("nextButton");

const hidingSpots = [
  { icon: "🚪", name: "closet" },
  { icon: "🛏️", name: "under the bed" },
  { icon: "🪟", name: "curtains" },
  { icon: "🧪", name: "lab table" },
  { icon: "📦", name: "big box" },
  { icon: "🛁", name: "bathtub" }
];

let round = 1;
let searches = 0;
let found = false;

function say(text) {
  bubble.textContent = text;
  bubble.classList.toggle("hidden", text === "");
}

function startRound() {
  searches = 0;
  found = false;
  places.innerHTML = "";
  nextButton.classList.add("hidden");
  seeker.classList.remove("jump");

  if (round === 1) {
    title.textContent = "find dr.fischer";
    seeker.src = "callose.jpg";
    seeker.alt = "Mr. Calloway";
    say("COME ON DOCTOR WHERE ARE YOU!");
  } else {
    title.textContent = "find mr. calloway";
    seeker.src = "fischse.jpg";
    seeker.alt = "Dr. Fischer";
    say("COME OUT CALLOWAY. I'LL MAKE IT QUICK.");
  }

  hint.textContent = "tap a place to search it";

  hidingSpots.forEach(function (spot) {
    const button = document.createElement("button");
    button.className = "place";
    button.innerHTML = "<span>" + spot.icon + "</span>" + spot.name;
    button.addEventListener("click", function () {
      search(button);
    });
    places.appendChild(button);
  });
}

function search(button) {
  if (found) {
    return;
  }

  searches++;
  button.disabled = true;

  if (searches < 3) {
    button.classList.add("empty");
    button.innerHTML = "<span>❌</span>Nobody here";

    if (round === 1) {
      say(searches === 1 ? "I LOOOVE HIDE AND SEEK!" : "COME ON DOCTOR WHERE ARE YOU!");
    } else {
      say(searches === 1 ? "CHECK MY NEW SERUM. MAYBE IT'LL SHUT YOU UP." : "");
    }
    return;
  }

  found = true;

  const hider = document.createElement("img");
  hider.className = "avatar";
  hider.src = round === 1 ? "fischse.jpg" : "callose.jpg";
  hider.alt = round === 1 ? "Dr. Fischer" : "Mr. Calloway";
  button.innerHTML = "";
  button.appendChild(hider);

  if (round === 1) {
    foundFischer(hider);
  } else {
    foundCalloway();
  }
}

function foundFischer(hider) {
  say("FOUND YOU!!!!!!!!!!!!! FOUND YOUUUU");
  hint.textContent = "";

  setTimeout(function () {
    say("GET OUTTT GET OUT!");
    hider.classList.add("run");
  }, 1800);

  setTimeout(function () {
    nextButton.textContent = "Next";
    nextButton.classList.remove("hidden");
  }, 3000);
}

function foundCalloway() {
  say("");
  hint.textContent = "";
  seeker.classList.add("jump");

  setTimeout(function () {
    nextButton.textContent = "Play again";
    nextButton.classList.remove("hidden");
  }, 1600);
}

nextButton.addEventListener("click", function () {
  round = round === 1 ? 2 : 1;
  startRound();
});

startRound();