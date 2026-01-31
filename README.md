# Tell My Story - Mobile App

A mobile application that replicates a physical storytelling book, allowing users to answer life questions organized by sections and attach multimedia elements.

## 🚀 Quick Start

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac only) or Android Studio with emulator

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Run on iOS (Mac only)
npm run ios

# Run on Android
npm run android
```

## 📁 Project Structure

```
book/
├── src/
│   ├── data/                    # Data layer (database, repositories)
│   ├── domain/                  # Business logic (models, services)
│   ├── presentation/            # UI layer (screens, components)
│   ├── infrastructure/          # External services (i18n, storage)
│   └── store/                   # State management
├── assets/                      # Images, icons, fonts
├── App.tsx                      # Entry point
└── package.json
```

## 🛠️ Tech Stack

- **Framework**: React Native with Expo SDK 52
- **Language**: TypeScript
- **Database**: SQLite (expo-sqlite)
- **Navigation**: React Navigation
- **Internationalization**: i18next
- **State Management**: Zustand
- **Storage**: AsyncStorage

## 📋 Available Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run type-check` - Run TypeScript type checking

## 🌟 Features

- **Offline First**: Full functionality without internet
- **Multi-language**: Spanish and English support
- **Themeable**: Light/dark modes with customizable colors
- **Multimedia Support**: Photos, videos, and audio recordings
- **Daily Reminders**: Notifications for answering questions
- **Export/Import**: Share stories between devices

## 📖 Documentation

- [Project Plan](PROJECT_PLAN.md) - Complete development plan
- [Architecture](docs/ARCHITECTURE.md) - System architecture (coming soon)
- [Roadmap](docs/ROADMAP.md) - Future features (coming soon)

## 🔒 License

Private - All rights reserved

## 👥 Contributors

Built with ❤️ for preserving family stories

---

**Status**: Phase 1 - Foundation & Infrastructure  
**Version**: 1.0.0  
**Last Updated**: January 27, 2026
