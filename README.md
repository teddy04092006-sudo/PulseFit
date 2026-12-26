# PulseFit

Mobile workout & daily habit tracker app built with **React Native**, **Expo**, and **TypeScript**.

## Features

- Daily habit & workout checklist (`cardio`, `strength`, `mobility`, `hydration`)
- Real-time daily summary: completion percentage, active minutes, and estimated calories burned
- Consecutive-day streak calculator (`calculateStreak`) with unit tests and GitHub Actions CI

## Architecture

```mermaid
flowchart LR
  App[App.tsx] --> Screen[src/screens/HomeScreen.tsx]
  Screen --> Card[src/components/HabitCard.tsx]
  Screen --> Engine[src/engine/tracker.ts]
```

## Local Setup & Verification

```bash
npm install
npm run typecheck
npm test
```

> To run on iOS/Android via Expo Go, install `expo` and `react-native` (`npx expo install expo react-native`) and run `npx expo start`.
