// Real Audio Player & Web Audio API Engine
let audioCtx = null;
let currentHtmlAudio = null;
let isPlaying = false;
let currentTrackId = null;
let activeOscillators = [];

export function stopAudio() {
  if (currentHtmlAudio) {
    try {
      currentHtmlAudio.pause();
      currentHtmlAudio.currentTime = 0;
    } catch (e) {
      // ignore
    }
    currentHtmlAudio = null;
  }

  activeOscillators.forEach(osc => {
    try {
      osc.stop();
      osc.disconnect();
    } catch (e) {}
  });
  activeOscillators = [];

  isPlaying = false;
  currentTrackId = null;
}

export function playAudioTrack(track, onEndCallback) {
  stopAudio();
  currentTrackId = track.id;
  isPlaying = true;

  if (track.previewUrl) {
    // Play official real 30-second iTunes audio preview stream
    const audio = new Audio(track.previewUrl);
    currentHtmlAudio = audio;
    audio.volume = 0.8;

    audio.play().then(() => {
      // playing successfully
    }).catch(err => {
      console.warn('Real audio play blocked or error, falling back to synth', err);
      playSynthFallback(track, onEndCallback);
    });

    audio.onended = () => {
      stopAudio();
      if (onEndCallback) onEndCallback();
    };

    return true;
  } else {
    // Fallback synthesizer
    return playSynthFallback(track, onEndCallback);
  }
}

function playSynthFallback(track, onEndCallback) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;
  
  if (!audioCtx) audioCtx = new AudioContextClass();
  if (audioCtx.state === 'suspended') audioCtx.resume();

  const ctx = audioCtx;
  const now = ctx.currentTime;
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.25, now);
  masterGain.connect(ctx.destination);

  let notes = [261.63, 293.66, 329.63, 349.23, 392.00, 440.00];
  const duration = 10;
  const noteDuration = 0.3;
  const totalNotes = Math.floor(duration / noteDuration);

  for (let i = 0; i < totalNotes; i++) {
    const osc = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const noteFreq = notes[i % notes.length];

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(noteFreq, now + (i * noteDuration));

    noteGain.gain.setValueAtTime(0.001, now + (i * noteDuration));
    noteGain.gain.exponentialRampToValueAtTime(0.2, now + (i * noteDuration) + 0.05);
    noteGain.gain.exponentialRampToValueAtTime(0.001, now + (i * noteDuration) + noteDuration);

    osc.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(now + (i * noteDuration));
    osc.stop(now + (i * noteDuration) + noteDuration);
    activeOscillators.push(osc);
  }

  setTimeout(() => {
    if (currentTrackId === track.id) {
      stopAudio();
      if (onEndCallback) onEndCallback();
    }
  }, duration * 1000);

  return true;
}

export function getCurrentPlayingTrackId() {
  return isPlaying ? currentTrackId : null;
}
