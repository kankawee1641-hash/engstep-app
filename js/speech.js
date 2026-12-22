export function isSpeechSupported() {
  return 'speechSynthesis' in window;
}

export function speakText(text, rate = 0.85, onEnd = null) {
  if (!isSpeechSupported()) return false;
  window.speechSynthesis.cancel();

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => v.lang === 'en-US' && /samantha|alex|google us|aria|natural/i.test(v.name)) ||
    voices.find((v) => v.lang.startsWith('en-US')) ||
    voices.find((v) => v.lang.startsWith('en'));

  if (preferred) utter.voice = preferred;
  if (onEnd) utter.onend = onEnd;

  window.speechSynthesis.speak(utter);
  return true;
}

export function stopSpeaking() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function isRecognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function startSpeechRecognition({ onResult, onError, onEnd }) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    onError?.('เบราว์เซอร์นี้ไม่รองรับการแปลงเสียงพูดเป็นข้อความ (แนะนำ Safari บน iOS หรือ Chrome)');
    return null;
  }

  const recognition = new SpeechRec();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript || '';
    onResult?.(transcript);
  };

  recognition.onerror = (event) => {
    onError?.(event.error || 'เกิดข้อผิดพลาดในการรับเสียง');
  };

  recognition.onend = () => {
    onEnd?.();
  };

  recognition.start();
  return recognition;
}

export function calculatePronunciationMatch(target, spoken) {
  const clean = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(Boolean);

  const targetWords = clean(target);
  const spokenWords = clean(spoken);
  if (!targetWords.length) return 0;

  let matched = 0;
  const spokenSet = new Set(spokenWords);
  for (const w of targetWords) {
    if (spokenSet.has(w)) matched++;
  }
  return Math.round((matched / targetWords.length) * 100);
}
