#  ReadMessage – Voice Assistant for Accessible Message Reading

ReadMessage is a React Native prototype designed to explore voice-driven accessibility in mobile applications.

The goal of this project is to demonstrate how a visually impaired user can interact with their messages using only voice commands — without typing or navigating visually.

This project was built as a technical demonstration inspired by accessibility challenges in mobile environments.


##  Features

-  Speech-to-Text (voice recognition)
-  Simple intent parsing using keyword detection
-  Mock message matching (SMS / WhatsApp simulation)
-  Text-to-Speech (message reading)
-  Pause / Resume / Restart reading
-  Stop reading anytime
-  Android-ready (Expo)


## Example Voice Command

> "Lis le dernier message WhatsApp de maman"

The app will:

1. Convert speech to text  
2. Detect the user's intention  
3. Identify the app and contact  
4. Retrieve the message  
5. Read it aloud  


##  Architecture

User Voice
↓
Speech-to-Text
↓
Intent Parser (keyword-based)
↓
Message Matching (mock data)
↓
Text-to-Speech



This MVP focuses on **logic clarity and accessibility design**, not AI complexity.


##  Tech Stack

- React Native
- Expo
- TypeScript
- expo-speech (Text-to-Speech)
- @react-native-voice/voice (Speech Recognition)


## ▶️ Running the Project

1. Install dependencies:

```bash
npm install
```

2. Start Expo :

```bash
npx expo start

```


