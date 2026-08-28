// Web Speech API wrapper for Turkish narration in smart-board / learning mode

let synth: SpeechSynthesis | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  synth = window.speechSynthesis;
}

export function speakTurkishText(
  text: string,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void
) {
  if (!synth) {
    if (onError) onError();
    return;
  }

  // Cancel existing
  synth.cancel();

  // Clean text from emojis / markup for cleaner speech
  const cleanText = text
    .replace(/[✨🕌📜🎮❓🌟💡🎯⭐👑]/g, '')
    .replace(/\(s\.a\.v\.\)/gi, 'sallallahu aleyhi ve sellem')
    .replace(/\(c\.c\.\)/gi, 'celle celaluhu')
    .replace(/\(a\.s\.\)/gi, 'aleyhisselam');

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'tr-TR';
  utterance.rate = 0.92; // Slightly slower for clear 5th grade pedagogy
  utterance.pitch = 1.05;

  // Try to pick a Turkish voice if available
  const voices = synth.getVoices();
  const turkishVoice = voices.find(
    (v) => v.lang === 'tr-TR' || v.lang.startsWith('tr')
  );
  if (turkishVoice) {
    utterance.voice = turkishVoice;
  }

  utterance.onstart = () => {
    if (onStart) onStart();
  };

  utterance.onend = () => {
    currentUtterance = null;
    if (onEnd) onEnd();
  };

  utterance.onerror = () => {
    currentUtterance = null;
    if (onError) onError();
  };

  currentUtterance = utterance;
  synth.speak(utterance);
}

export function stopSpeaking() {
  if (synth) {
    synth.cancel();
    currentUtterance = null;
  }
}

export function isSpeaking(): boolean {
  return synth ? synth.speaking : false;
}
