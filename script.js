const btn = document.getElementById("scare-btn");
const scare = document.getElementById("jumpscare");

// Jumpscare kaç milisaniye ekranda kalsın?
const SCARE_DURATION = 2500;

// Ses istemiyorsan false yap
const PLAY_SOUND = true;

function playScreamSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();
  const now = ctx.currentTime;
  const dur = SCARE_DURATION / 1000;

  const buffer = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  osc1.type = "sawtooth";
  osc2.type = "square";
  osc1.frequency.setValueAtTime(600, now);
  osc1.frequency.exponentialRampToValueAtTime(1400, now + 0.3);
  osc2.frequency.setValueAtTime(610, now);
  osc2.frequency.exponentialRampToValueAtTime(1500, now + 0.3);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0, now);
  gain.gain.linearRampToValueAtTime(0.8, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

  noise.connect(gain);
  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + dur);
  osc2.stop(now + dur);
}

btn.addEventListener("click", () => {
  scare.style.display = "flex"; // pat diye resim gelir
  if (PLAY_SOUND) playScreamSound();

  setTimeout(() => {
    scare.style.display = "none"; // süre bitince kaybolur
  }, SCARE_DURATION);
});
