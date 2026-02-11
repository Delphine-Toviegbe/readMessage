import Voice from '@react-native-voice/voice';

export const startListening = (onResult: (text: string) => void) => {
  Voice.onSpeechResults = (event) => {
    const spokenText = event.value?.[0];
    if (spokenText) {
      onResult(spokenText.toLowerCase());
    }
  };

  Voice.start('fr-FR');
};

export const stopListening = () => {
  Voice.stop();
};
