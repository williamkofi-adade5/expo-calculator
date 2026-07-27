# Expo Calculator

A simple iOS-style calculator built with React Native + Expo, ready to run in Expo Go.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS version) installed on your computer
- The **Expo Go** app installed on your phone (iOS App Store or Android Play Store)
- Your phone and computer connected to the same Wi-Fi network

## Setup

1. Unzip this project and open a terminal in the project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npx expo start
   ```

4. A QR code will appear in the terminal / browser tab.
   - **iOS**: open the Camera app and scan the QR code, then tap the notification to open it in Expo Go.
   - **Android**: open the Expo Go app and use its built-in QR scanner.

The calculator will load on your phone. Any time you edit `App.js` and save, the app will hot-reload automatically.

## Project structure

```
expo-calculator/
├── App.js            # Calculator UI and logic
├── app.json           # Expo app configuration
├── babel.config.js     # Babel config for Expo
├── package.json        # Dependencies and scripts
```

## Features

- Basic operations: add, subtract, multiply, divide
- Percent (%) and sign toggle (+/-)
- Clear (C / AC)
- Auto-shrinking display text for long numbers
