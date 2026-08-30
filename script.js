const button = document.getElementById("surpriseButton");
const content = document.getElementById("content");
const puzzle = document.getElementById("puzzle");
const puzzleStatus = document.getElementById("puzzleStatus");
const surpriseVideo = document.getElementById("surpriseVideo");

let tiles = [];
let selectedTile = null;

button.addEventListener("click", () => {
  content.classList.remove("hidden");
  button.textContent = "Happy Birthday, Manu! 🎉";
  button.disabled = true;

  createHearts();
  playBirthdaySound();
  createPuzzle();

  content.scrollIntoView({ behavior: "smooth" });
});

function createPuzzle() {
  tiles = [0, 1, 2, 3, 4, 5, 6, 7, 8];

  // Shuffle the nine image boxes.
  do {
    tiles.sort(() => Math.random() - 0.5);
  } while (tiles.every((tile, index) => tile === index));

  renderPuzzle();
}

function renderPuzzle() {
  puzzle.innerHTML = "";

  tiles.forEach((tileNumber, position) => {
    const tile = document.createElement("button");
    tile.className = "puzzle-tile";
    tile.type = "button";

    const row = Math.floor(tileNumber / 3);
    const column = tileNumber % 3;

    tile.style.backgroundPosition = `${column * 50}% ${row * 50}%`;

    tile.addEventListener("click", () => selectTile(position));
    puzzle.appendChild(tile);
  });
}

function selectTile(position) {
  if (selectedTile === null) {
    selectedTile = position;
    puzzle.children[position].classList.add("selected");
    puzzleStatus.textContent = "Now tap another box to swap them.";
    return;
  }

  if (selectedTile === position) {
    puzzle.children[position].classList.remove("selected");
    selectedTile = null;
    puzzleStatus.textContent = "Tap a box to select it.";
    return;
  }

  [tiles[selectedTile], tiles[position]] =
    [tiles[position], tiles[selectedTile]];

  selectedTile = null;
  renderPuzzle();

  if (tiles.every((tile, index) => tile === index)) {
    puzzleStatus.textContent = "You solved it! Your surprise is unlocked! 🎉";
    surpriseVideo.classList.remove("hidden");
    celebrate();
    createHearts(25);
    surpriseVideo.scrollIntoView({ behavior: "smooth" });
  } else {
    puzzleStatus.textContent = "Tap a box, then tap another box to swap them.";
  }
}

function createHearts(count = 35) {
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.textContent = ["❤️", "💖", "💕", "✨"][
        Math.floor(Math.random() * 4)
      ];
      heart.style.left = `${Math.random() * 100}vw`;
      heart.style.animationDuration = `${4 + Math.random() * 4}s`;

      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 8000);
    }, i * 80);
  }
}

function playBirthdaySound() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const audioContext = new AudioContext();
  const notes = [523, 659, 784, 1047];

  notes.forEach((frequency, index) => {
    const start = audioContext.currentTime + index * 0.18;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.frequency.value = frequency;
    oscillator.type = "sine";
    gain.gain.setValueAtTime(0.15, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.4);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(start);
    oscillator.stop(start + 0.4);
  });
}
function celebrate() {
  const celebration = document.createElement("div");
  celebration.className = "celebration";
  celebration.innerHTML = `
    <div class="celebration-box">
      <div class="party-emoji">🎉 🎊 🎂 🎁 🎈</div>
      <h2>Happy Birthday, Manu! ❤️</h2>
      <p>Your surprise is unlocked!</p>
      <small>Tap anywhere to watch your surprise video 🎬</small>
    </div>
  `;

  document.body.appendChild(celebration);

  celebration.addEventListener("click", () => {
    celebration.remove();
    surpriseVideo.scrollIntoView({ behavior: "smooth" });
  });

  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("span");
    confetti.className = "confetti";
    confetti.style.left = `${Math.random() * 100}vw`;
    confetti.style.backgroundColor =
      ["#fff4a8", "#ffffff", "#ff3d81", "#72f1b8", "#7dd3fc"][
        Math.floor(Math.random() * 5)
      ];

    confetti.style.animationDelay = `${Math.random() * 1.5}s`;
    confetti.style.animationDuration = `${2.5 + Math.random() * 2}s`;

    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 5000);
  }
}