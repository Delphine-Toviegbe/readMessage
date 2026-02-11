import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { parseIntent } from './utils/intentParser';
import { findMessage } from './service/messageService';
import { speak, 
  stopSpeaking,
  pauseSpeaking,
  resumeSpeaking,
  restartSpeaking, 
} from './service/speechService';
import { styles } from './styles/theme';

export default function App() {
  const [status, setStatus] = useState<'idle' | 'listening' | 'speaking'>('idle');
  const [transcript, setTranscript] = useState('');

  const simulateVoice = () => {
    const spokenText = "lis le dernier message whatsapp de maman";

    setTranscript(spokenText);
    setStatus('speaking');

    const intent = parseIntent(spokenText);
    const message = findMessage(intent.app, intent.contact);

    if (message) {
      speak(`Message de ${message.contact}. ${message.content}`);
    } else {
      speak("Je n'ai trouvé aucun message.");
    }
  };

  const handleStop = () => {
    stopSpeaking();
    setStatus('idle');
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        
        <Text style={styles.logo}>HANDIPULSE ASSISTANT</Text>

        <View style={styles.card}>

          <Text style={styles.status}>
            {status === 'idle' && "Prêt"}
            {status === 'listening' && "En écoute..."}
            {status === 'speaking' && "Lecture en cours..."}
          </Text>

          <Text style={styles.transcript}>
            {transcript || "Aucune commande détectée"}
          </Text>

          <TouchableOpacity style={styles.primaryButton} onPress={simulateVoice}>
            <Text style={styles.primaryButtonText}>
              🎤 Simuler commande vocale
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={pauseSpeaking}>
            <Text style={styles.secondaryButtonText}>⏸ Pause</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={resumeSpeaking}>
            <Text style={styles.secondaryButtonText}>▶️ Continuer</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.stopButton} onPress={handleStop}>
            <Text style={styles.stopButtonText}>
              ⏹ Stop
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.secondaryButton} onPress={restartSpeaking}>
            <Text style={styles.secondaryButtonText}>🔄 Recommencer</Text>
          </TouchableOpacity>


        </View>

      </View>
    </SafeAreaView>
  );
}
