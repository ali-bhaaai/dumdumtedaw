const openBtn = document.getElementById("openBtn");
const sections = ["surprise", "gallery", "letter", "footer"];
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");
let audioContext = null;
let musicPlaying = false;
let musicTimer = null;

// A short, original gentle piano-like melody made with Web Audio API.
// Browsers require a tap/click before audio can start.
const notes = [
  [523.25, 0], [659.25, 0.45], [783.99, 0.9], [659.25, 1.35],
  [698.46, 1.8], [659.25, 2.25], [587.33, 2.7], [523.25, 3.15],
  [587.33, 3.6], [698.46, 4.05], [783.99, 4.5], [698.46, 4.95],
  [659.25, 5.4], [587.33, 5.85], [523.25, 6.3], [0, 6.75]
];

function playNote(freq, startAt) {
  if (!freq || !audioContext) return;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const tone = audioContext.createOscillator();
  const toneGain = audioContext.createGain();
  osc.type = "sine";
  tone.type = "triangle";
  osc.frequency.value = freq;
  tone.frequency.value = freq * 2.01;
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.exponentialRampToValueAtTime(0.11, startAt + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.65);
  toneGain.gain.setValueAtTime(0.0001, startAt);
  toneGain.gain.exponentialRampToValueAtTime(0.018, startAt + 0.02);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.3);
  osc.connect(gain).connect(audioContext.destination);
  tone.connect(toneGain).connect(audioContext.destination);
  osc.start(startAt); tone.start(startAt);
  osc.stop(startAt + 0.7); tone.stop(startAt + 0.35);
}

function startMusic() {
  if (musicPlaying) return;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) {
    musicStatus.textContent = "This browser does not support the built-in music.";
    return;
  }
  audioContext = audioContext || new AudioCtx();
  audioContext.resume();
  musicPlaying = true;
  musicBtn.textContent = "Ⅱ Pause piano music";
  musicStatus.textContent = "A gentle original melody is playing ♡";
  const loopLength = 7.2;
  let loopStart = audioContext.currentTime + 0.08;
  function scheduleLoop() {
    if (!musicPlaying) return;
    notes.forEach(([freq, offset]) => playNote(freq, loopStart + offset));
    loopStart += loopLength;
    musicTimer = setTimeout(scheduleLoop, loopLength * 1000 - 150);
  }
  scheduleLoop();
}

function stopMusic() {
  musicPlaying = false;
  clearTimeout(musicTimer);
  musicBtn.textContent = "♫ Play piano music";
  musicStatus.textContent = "Music paused.";
}

openBtn.addEventListener("click", () => {
  sections.forEach(id => document.getElementById(id).classList.remove("hidden"));
  document.getElementById("surprise").scrollIntoView({ behavior: "smooth" });
  startMusic();
});
musicBtn.addEventListener("click", () => musicPlaying ? stopMusic() : startMusic());
