# AriseWallet - Development Changelog

This file documents all changes made to the AriseWallet application.

---

## Date: October 26, 2025

### Initial Setup & Project Structure

| Change                            | File                                      | Lines | Description                                                                                                   |
| --------------------------------- | ----------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------------- |
| Fixed asset paths in app.json     | `app.json`                                | 5-30  | Updated icon, splash, and adaptive icon paths to point to `./app/assets/background.png`                       |
| Created router layout             | `app/_layout.jsx`                         | 1-10  | Added Expo Router Stack configuration with no header                                                          |
| Fixed navigation links            | `app/index.jsx`                           | 30-40 | Updated Create wallet button from "/" to "/recovery-phrase", Import wallet from "/about" to "/input-recovery" |
| Created Recovery Phrase Screen    | `app/screens/RecoveryPhraseScreen.jsx`    | 1-150 | Display 12-word recovery phrase with security warnings and checkboxes                                         |
| Created Input Recovery Screen     | `app/screens/InputRecoveryScreen.jsx`     | 1-140 | Text input for importing existing wallets with paste functionality                                            |
| Created Biometric Security Screen | `app/screens/BiometricSecurityScreen.jsx` | 1-130 | Toggle for enabling biometric authentication                                                                  |
| Created route files               | `app/recovery-phrase.jsx`                 | 1-5   | Route to RecoveryPhraseScreen                                                                                 |
| Created route files               | `app/input-recovery.jsx`                  | 1-5   | Route to InputRecoveryScreen                                                                                  |
| Stopped node processes            | Terminal                                  | N/A   | Killed all node processes to free up ports                                                                    |
| Started Expo dev server           | Terminal                                  | N/A   | Ran `npm start` - server running on port 8081                                                                 |

---

## Bug Fixes

| Change                                   | File                                                                              | Lines         | Description                                                                                                                                                                                                                                                                   |
| ---------------------------------------- | --------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fixed bundling error - import paths      | `app/biometric-security.jsx`, `app/input-recovery.jsx`, `app/recovery-phrase.jsx` | 1-entire file | Inlined component code directly in route files instead of importing from screens/ folder to fix Expo bundler resolution issue                                                                                                                                                 |
| Rebuilt Welcome Screen - Design Accuracy | `app/styles/homeStyles.js`                                                        | 1-112         | Completely rebuilt styles to match Figma design exactly: proper spacing ratios (35% logo, 20% text, 35% buttons), exact colors (#000000, #FF6B00, #1a1a1a), proper font sizes (36px title, 12px terms), exact button heights (52px), border radius (25), and layout hierarchy |

---

## Pending Changes

- [ ] Import recovery phrase screen - Update to match Figma design
- [ ] Recovery phrase screen - Update to match Figma design

---

## Update: Welcome Screen - Exact Design Implementation

| Change                        | File                       | Lines | Description                                                                                                                                                                                                                                                                                   |
| ----------------------------- | -------------------------- | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rebuilt welcome screen styles | `app/styles/homeStyles.js` | 1-108 | Complete redesign to match Figma screenshot: responsive layout with 30% logo space, 25% text space, 35% buttons space, proper gaps (14-16px between elements), typography (32px title, 12px terms), button height 52px, border-radius 30px, exact colors (#000000, #FF6B00, #1a1a1a, #999999) |
| Text styling correct          | `app/index.jsx`            | 26-45 | Mixed font weights: "Secure. Simple." (fontWeight 600 bold), "Bitcoin made easy." (fontWeight 400 regular gray), "Terms of Services" and "Privacy Policy" (fontWeight 600 bold)                                                                                                               |

---
