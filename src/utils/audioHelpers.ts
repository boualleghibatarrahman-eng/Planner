// Real Audio & Speech Helpers (Web Speech API, MediaRecorder, SpeechRecognition)

export function speakText(text: string, lang: string = 'en-GB') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    alert('No TTS voice available on this device.');
    return;
  }
  const synth = window.speechSynthesis;
  synth.cancel(); // Stop previous speech

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang;

  const voices = synth.getVoices();
  const preferredVoice = voices.find(v => v.lang.includes(lang) || v.lang.includes('en'));
  if (preferredVoice) {
    utterance.voice = preferredVoice;
  }

  synth.speak(utterance);
}

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function isMediaRecorderSupported(): boolean {
  return typeof window !== 'undefined' && 'MediaRecorder' in window && navigator.mediaDevices && !!navigator.mediaDevices.getUserMedia;
}

export function isSpeechRecognitionSupported(): boolean {
  return typeof window !== 'undefined' && (!!(window as any).SpeechRecognition || !!(window as any).webkitSpeechRecognition);
}
