import * as Speech from 'expo-speech';

let currentText = '';
let currentIndex = 0;
let isPaused = false;

type SpeechBoundaryEvent = {
  name?: string;
  charIndex?: number;
};

export const speak = (text: string) => {
  currentText = text;
  currentIndex = 0;
  isPaused = false;

  Speech.speak(text, {
    language: 'fr-FR',
    rate: 0.9,
    onBoundary: (event: SpeechBoundaryEvent) => {
      if (event.name === 'word' && event.charIndex !== undefined) {
        currentIndex = event.charIndex;
      }
    },
  });
};


export const pauseSpeaking = () => {
  Speech.stop();
  isPaused = true;
};

export const resumeSpeaking = () => {
  if (isPaused && currentText) {
    const remainingText = currentText.slice(currentIndex);
    Speech.speak(remainingText, {
      language: 'fr-FR',
      rate: 0.9,
    });
    isPaused = false;
  }
};

export const restartSpeaking = () => {
  if (currentText) {
    Speech.stop();
    speak(currentText);
  }
};

export const stopSpeaking = () => {
  Speech.stop();
  currentText = '';
  currentIndex = 0;
  isPaused = false;
};
