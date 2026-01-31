# Tell Me Your Story - Mobile App
## Complete Development Plan

---

## 📱 Project Overview

A mobile application that replicates a physical storytelling book ("Tell Me Your Story"), allowing users to answer life questions organized by sections (childhood, adolescence, etc.) and attach multimedia elements (photos, videos, audio). The app is designed with an **offline-first** approach and prepared to scale with future features like cloud sync, AI, and multiple verticals.

### Core Principles
- **Offline First**: Full functionality without internet connection
- **Multi-language**: Spanish and English from day one
- **Themeable**: Light/dark modes + customizable accent color
- **Scalable Architecture**: Clean architecture ready for cloud sync and AI integration

### Tech Stack
- **Framework**: React Native with Expo SDK (latest version)
- **Language**: TypeScript
- **Database**: expo-sqlite (SQLite)
- **Navigation**: React Navigation
- **Internationalization**: i18next + react-i18next
- **State Management**: Zustand or Redux Toolkit
- **Storage**: AsyncStorage for preferences

---

## 🗂️ Data Model

### Core Entities

#### 1. Project
```typescript
interface Project {
  id: string;
  name: string;                    // e.g., "Mom", "Dad", "Grandpa Juan"
  type: ProjectType;               // mother | father | grandfather | grandmother | self | other
  createdAt: Date;
  language: string;                // e.g., "es-ES", "en-US"
  userId?: string;                 // optional, for future cloud sync
  updatedAt: Date;
}
```

#### 2. Question
```typescript
interface Question {
  id: string;
  projectId?: string;              // null for native questions (templates)
  section: Section;                // childhood | adolescence | youth | adulthood | reflection
  text: string;
  order: number;
  language: string;
  type: QuestionType;              // native | custom
  createdAt: Date;
}
```

#### 3. Answer
```typescript
interface Answer {
  id: string;
  projectId: string;
  questionId: string;
  text?: string;                   // optional text response
  eventDate?: Date;                // optional date the story refers to
  author?: string;                 // optional, if someone else responds
  createdAt: Date;
  updatedAt: Date;
}
```

#### 4. Multimedia
```typescript
interface Multimedia {
  id: string;
  answerId: string;
  type: MediaType;                 // photo | video | audio
  path: string;                    // local device path
  thumbnailPath?: string;          // for videos
  duration?: number;               // for audio/video
  createdAt: Date;
}
```

#### 5. User
```typescript
interface User {
  id: string;
  email?: string;
  name?: string;
  provider: AuthProvider;          // email | google | anonymous
  createdAt: Date;
  lastSyncAt?: Date;              // for future cloud sync
}
```

#### 6. License
```typescript
interface License {
  id: string;
  userId?: string;
  status: LicenseStatus;           // trial | full | blocked
  trialStartDate?: Date;
  trialEndDate?: Date;
  purchaseDate?: Date;
  bookQRCode?: string;             // if unlocked via book
  createdAt: Date;
}
```

#### 7. Settings
```typescript
interface Settings {
  id: string;
  language: string;                // active app language
  theme: Theme;                    // light | dark | system
  accentColor: string;             // hex color
  notificationsEnabled: boolean;
  notificationDays: number[];      // 0-6 (Sunday-Saturday)
  notificationTime: string;        // HH:mm format
}
```

---

## 📐 Architecture

### Folder Structure
```
book/
├── app.json
├── package.json
├── tsconfig.json
├── App.tsx
├── src/
│   ├── data/                    # Data layer
│   │   ├── database/
│   │   │   ├── schema.ts
│   │   │   ├── migrations.ts
│   │   │   └── index.ts
│   │   ├── repositories/
│   │   │   ├── ProjectRepository.ts
│   │   │   ├── QuestionRepository.ts
│   │   │   ├── AnswerRepository.ts
│   │   │   ├── MultimediaRepository.ts
│   │   │   ├── UserRepository.ts
│   │   │   └── LicenseRepository.ts
│   │   └── fixtures/
│   │       ├── questions-es.json
│   │       └── questions-en.json
│   ├── domain/                  # Business logic
│   │   ├── models/
│   │   │   ├── Project.ts
│   │   │   ├── Question.ts
│   │   │   ├── Answer.ts
│   │   │   ├── Multimedia.ts
│   │   │   ├── User.ts
│   │   │   └── License.ts
│   │   ├── services/
│   │   │   ├── ProjectService.ts
│   │   │   ├── QuestionService.ts
│   │   │   ├── AnswerService.ts
│   │   │   ├── LicenseService.ts
│   │   │   ├── NotificationService.ts
│   │   │   ├── ExportService.ts
│   │   │   └── ImportService.ts
│   │   └── types/
│   │       └── index.ts
│   ├── presentation/            # UI layer
│   │   ├── navigation/
│   │   │   ├── AppNavigator.tsx
│   │   │   ├── AuthNavigator.tsx
│   │   │   └── MainNavigator.tsx
│   │   ├── screens/
│   │   │   ├── onboarding/
│   │   │   │   ├── WelcomeScreen.tsx
│   │   │   │   ├── BookCheckScreen.tsx
│   │   │   │   ├── QRScannerScreen.tsx
│   │   │   │   └── PurchaseScreen.tsx
│   │   │   ├── auth/
│   │   │   │   ├── LoginScreen.tsx
│   │   │   │   └── RegisterScreen.tsx
│   │   │   ├── projects/
│   │   │   │   ├── ProjectsListScreen.tsx
│   │   │   │   ├── CreateProjectScreen.tsx
│   │   │   │   └── EditProjectScreen.tsx
│   │   │   ├── sections/
│   │   │   │   └── SectionsScreen.tsx
│   │   │   ├── questions/
│   │   │   │   ├── QuestionsListScreen.tsx
│   │   │   │   └── CreateQuestionScreen.tsx
│   │   │   ├── answers/
│   │   │   │   ├── AnswerDetailScreen.tsx
│   │   │   │   └── EditAnswerScreen.tsx
│   │   │   ├── timeline/
│   │   │   │   └── TimelineScreen.tsx
│   │   │   └── settings/
│   │   │       └── SettingsScreen.tsx
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Button.tsx
│   │   │   │   ├── Card.tsx
│   │   │   │   ├── Input.tsx
│   │   │   │   ├── EmptyState.tsx
│   │   │   │   └── LoadingSpinner.tsx
│   │   │   ├── projects/
│   │   │   │   ├── ProjectCard.tsx
│   │   │   │   └── ProjectTypeSelector.tsx
│   │   │   ├── questions/
│   │   │   │   └── QuestionCard.tsx
│   │   │   ├── answers/
│   │   │   │   ├── AnswerCard.tsx
│   │   │   │   └── MediaAttachmentButton.tsx
│   │   │   └── multimedia/
│   │   │       ├── PhotoPicker.tsx
│   │   │       ├── VideoPicker.tsx
│   │   │       └── AudioRecorder.tsx
│   │   ├── theme/
│   │   │   ├── ThemeProvider.tsx
│   │   │   ├── colors.ts
│   │   │   ├── typography.ts
│   │   │   └── spacing.ts
│   │   └── hooks/
│   │       ├── useTheme.ts
│   │       ├── useTranslation.ts
│   │       ├── useProjects.ts
│   │       ├── useQuestions.ts
│   │       └── useAnswers.ts
│   ├── infrastructure/          # External services
│   │   ├── i18n/
│   │   │   ├── config.ts
│   │   │   └── locales/
│   │   │       ├── es.json
│   │   │       └── en.json
│   │   ├── storage/
│   │   │   └── AsyncStorageService.ts
│   │   └── notifications/
│   │       └── NotificationManager.ts
│   └── store/                   # State management
│       ├── slices/
│       │   ├── authSlice.ts
│       │   ├── projectsSlice.ts
│       │   ├── settingsSlice.ts
│       │   └── licenseSlice.ts
│       └── index.ts
└── assets/
    ├── images/
    ├── icons/
    └── fonts/
```

---

## 🎯 Development Plan by Phases

---

## 🔷 PHASE 1: Foundation & Infrastructure
**Duration**: 2-3 weeks  
**Goal**: Set up project structure, database, i18n, and theming

### Task 1.1: Project Initialization and Scaffolding
**Priority**: Critical  
**Estimated Time**: 1 day

#### Deliverables:
- Create new Expo project with TypeScript template
- Configure project structure (all folders)
- Install and configure dependencies:
  ```bash
  # Core dependencies
  expo install expo-sqlite expo-file-system
  npm install @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
  npm install i18next react-i18next
  npm install zustand
  npm install date-fns
  
  # UI dependencies
  npm install react-native-safe-area-context react-native-screens
  npm install @react-native-async-storage/async-storage
  
  # Dev dependencies
  npm install -D @typescript-eslint/eslint-plugin @typescript-eslint/parser
  npm install -D prettier eslint-config-prettier eslint-plugin-prettier
  ```
- Configure ESLint and Prettier
- Set up TypeScript strict mode
- Create base folder structure

#### Acceptance Criteria:
- [ ] Project runs on iOS simulator/Android emulator
- [ ] All folders created according to architecture
- [ ] ESLint and Prettier configured and working
- [ ] TypeScript compiles without errors

---

### Task 1.2: Database Schema and Models Setup
**Priority**: Critical  
**Estimated Time**: 2-3 days

#### Deliverables:
- Define all TypeScript interfaces/types in `src/domain/models/`
- Create database schema in `src/data/database/schema.ts`
- Implement database initialization with migrations
- Create Repository pattern classes for all entities:
  - ProjectRepository (CRUD operations)
  - QuestionRepository (CRUD + filtering by section/project)
  - AnswerRepository (CRUD + relationships)
  - MultimediaRepository (CRUD + file path management)
  - UserRepository (CRUD)
  - LicenseRepository (CRUD + status checking)
- Create database indexes for performance
- Implement database versioning/migrations system

#### Acceptance Criteria:
- [ ] All entities have TypeScript interfaces
- [ ] Database tables created with proper relationships
- [ ] All repositories have full CRUD operations
- [ ] Database can be queried successfully
- [ ] Migrations system works for schema updates
- [ ] Foreign key constraints properly defined

---

### Task 1.3: Internationalization (i18n) System
**Priority**: Critical  
**Estimated Time**: 2 days

#### Deliverables:
- Configure i18next with react-i18next
- Create translation files:
  - `src/infrastructure/i18n/locales/es.json` (Spanish)
  - `src/infrastructure/i18n/locales/en.json` (English)
- Implement system language detection
- Create language switching functionality
- Create fixture data for predefined questions:
  - `src/data/fixtures/questions-es.json` (10 questions, 5 sections)
  - `src/data/fixtures/questions-en.json` (10 questions, 5 sections)
- Create custom hook `useTranslation` wrapper
- Translate all UI strings (at least 100 common strings)

#### Translation Categories:
- Common (buttons, labels)
- Onboarding flow
- Projects management
- Questions and answers
- Settings
- Error messages
- Empty states

#### Acceptance Criteria:
- [ ] App detects system language on first launch
- [ ] Language can be changed in settings
- [ ] All UI strings are translatable
- [ ] Predefined questions load in correct language
- [ ] Language persists after app restart
- [ ] No hardcoded strings in components

---

### Task 1.4: Theme System and Preferences Storage
**Priority**: High  
**Estimated Time**: 2 days

#### Deliverables:
- Create ThemeProvider component
- Define color palettes for light/dark modes
- Implement accent color customization system
- Create typography scale (large, readable fonts)
- Define spacing constants
- Implement AsyncStorage service for preferences
- Create themed component library:
  - Button (primary, secondary, outline)
  - Card
  - Input/TextArea
  - Select/Picker
  - Switch
  - EmptyState
  - LoadingSpinner
- Implement system theme detection
- Create `useTheme` hook

#### Theme Configuration:
```typescript
interface Theme {
  colors: {
    primary: string;        // Customizable accent
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    // ... more colors
  };
  typography: {
    h1: TextStyle;
    h2: TextStyle;
    body: TextStyle;
    caption: TextStyle;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}
```

#### Acceptance Criteria:
- [ ] Light theme fully defined
- [ ] Dark theme fully defined
- [ ] Accent color can be changed
- [ ] Theme persists after app restart
- [ ] All themed components work in both modes
- [ ] System theme detection works
- [ ] Smooth theme transitions

---

## 🔷 PHASE 2: Core Features
**Duration**: 4-5 weeks  
**Goal**: Implement main user flows and functionality

### Task 2.1: Navigation Structure and Screen Scaffolding
**Priority**: Critical  
**Estimated Time**: 2 days

#### Deliverables:
- Set up React Navigation
- Create navigation structure:
  - AuthNavigator (login/register)
  - OnboardingNavigator (welcome → book check → QR/purchase)
  - MainNavigator (bottom tabs + stacks)
- Create all screen components (empty shells):
  - Onboarding: WelcomeScreen, BookCheckScreen, QRScannerScreen, PurchaseScreen
  - Auth: LoginScreen, RegisterScreen
  - Projects: ProjectsListScreen, CreateProjectScreen, EditProjectScreen
  - Sections: SectionsScreen
  - Questions: QuestionsListScreen, CreateQuestionScreen
  - Answers: AnswerDetailScreen, EditAnswerScreen
  - Timeline: TimelineScreen
  - Settings: SettingsScreen
- Implement navigation flow logic
- Add navigation parameters typing
- Create navigation helpers

#### Navigation Flow:
```
App Launch
    ↓
Check License Status
    ↓
├─ First Time → OnboardingNavigator
│   ↓
│   Welcome → BookCheck
│       ↓
│       ├─ Have Book → QR Scanner → Main
│       └─ No Book → Purchase → Main
│
└─ Returning User → MainNavigator
    ↓
    BottomTabs
    ├─ Projects (Stack)
    │   ├─ ProjectsList
    │   ├─ Sections
    │   ├─ QuestionsList
    │   └─ AnswerDetail
    ├─ Timeline (Stack)
    └─ Settings (Stack)
```

#### Acceptance Criteria:
- [ ] All screens accessible via navigation
- [ ] Back navigation works correctly
- [ ] Navigation state persists appropriately
- [ ] TypeScript types for navigation params
- [ ] Smooth screen transitions
- [ ] Bottom tabs configured

---

### Task 2.2: Onboarding and Monetization Flow
**Priority**: Critical  
**Estimated Time**: 3 days

#### Deliverables:
- WelcomeScreen: App introduction, value proposition
- BookCheckScreen: Two-path choice (have book / don't have book)
- QRScannerScreen:
  - Implement camera permissions (expo-camera)
  - QR code scanning (expo-barcode-scanner)
  - QR validation logic (check against valid book codes)
  - "Scan later" option → starts 7-day trial
- PurchaseScreen:
  - Show Amazon link to buy physical book
  - Show digital unlock option ($2.99)
  - "Start 7-day free trial" button
  - In-app purchase integration placeholder
- Implement LicenseService:
  - Check license status (trial/full/blocked)
  - Track trial dates (7 days)
  - Store book QR code if scanned
  - Handle purchase validation
- Add "Rescan QR" option in settings

#### QR Validation Logic:
```typescript
// Example book QR codes (for testing)
const VALID_BOOK_CODES = [
  'TELLMYHISTORY-2026-BOOK-001',
  'TELLMYHISTORY-2026-BOOK-002',
  // ... more codes
];
```

#### Acceptance Criteria:
- [ ] Welcome screen shows app value
- [ ] User can choose book ownership path
- [ ] QR scanner works and validates codes
- [ ] Valid QR unlocks full app
- [ ] Trial starts correctly (7 days)
- [ ] Purchase flow shows correctly
- [ ] License status stored in database
- [ ] Can rescan QR from settings

---

### Task 2.3: Projects Management Functionality
**Priority**: Critical  
**Estimated Time**: 3 days

#### Deliverables:
- ProjectsListScreen:
  - List all projects
  - Show project cards (name, type, progress)
  - Empty state when no projects
  - "Create New Project" button
  - Edit/delete options (swipe actions)
  - Project limit check based on license (trial = 1 project)
- CreateProjectScreen:
  - Name input
  - Type selector (mother, father, grandfather, grandmother, self, other)
  - Language picker (es-ES, en-US)
  - Form validation
  - Save to database
- EditProjectScreen:
  - Edit name
  - Edit type
  - Delete project confirmation
  - Update in database
- ProjectService:
  - createProject()
  - updateProject()
  - deleteProject()
  - getProjects()
  - checkProjectLimit()
- ProjectCard component:
  - Show progress percentage
  - Show question count (answered/total)
  - Themed styling

#### Acceptance Criteria:
- [ ] Can create new projects
- [ ] Can edit existing projects
- [ ] Can delete projects (with confirmation)
- [ ] Project limit enforced (1 for trial)
- [ ] Empty state shows when no projects
- [ ] Projects list updates in real-time
- [ ] Validation prevents empty names
- [ ] Language and type selectors work

---

### Task 2.4: Sections and Questions Listing
**Priority**: Critical  
**Estimated Time**: 3 days

#### Deliverables:
- SectionsScreen:
  - Show 5 section cards:
    1. Childhood (Infancia)
    2. Adolescence (Adolescencia)
    3. Youth (Juventud)
    4. Adulthood (Edad Adulta)
    5. Reflection (Reflexión)
  - Show progress per section (X/Y answered)
  - Show progress bar
  - Navigate to questions list on tap
- QuestionsListScreen:
  - Filter questions by section and project
  - Show native questions (from fixtures)
  - Show custom questions (user-created)
  - Mark answered/unanswered status
  - "Add Custom Question" button
  - Navigate to answer detail on tap
- CreateQuestionScreen:
  - Text input for question
  - Section selector
  - Language (auto from project or settings)
  - Save as custom question
- QuestionService:
  - loadNativeQuestions() (from fixtures)
  - createCustomQuestion()
  - getQuestionsBySection()
  - getQuestionProgress()
- SectionCard component
- QuestionCard component:
  - Show answered badge
  - Show multimedia count if any

#### Sections Configuration:
```typescript
enum Section {
  CHILDHOOD = 'childhood',
  ADOLESCENCE = 'adolescence',
  YOUTH = 'youth',
  ADULTHOOD = 'adulthood',
  REFLECTION = 'reflection'
}
```

#### Acceptance Criteria:
- [ ] All 5 sections displayed correctly
- [ ] Progress calculated correctly per section
- [ ] Native questions load from fixtures
- [ ] Can create custom questions
- [ ] Questions filtered by section
- [ ] Answered status shows correctly
- [ ] Empty state for sections with no questions
- [ ] Questions in correct language

---

### Task 2.5: Answer Creation and Editing with Multimedia
**Priority**: Critical  
**Estimated Time**: 4 days

#### Deliverables:
- AnswerDetailScreen:
  - Show question text
  - Text area for answer
  - Optional event date picker
  - Optional author input
  - Multimedia attachments section:
    - Photo button (camera/gallery)
    - Video button
    - Audio recorder button
    - Audio-to-text button (placeholder)
  - Display attached media (thumbnails, preview)
  - Save button
  - Edit/delete options
- EditAnswerScreen (similar to detail)
- Media components:
  - PhotoPicker:
    - Use expo-image-picker
    - Camera or gallery selection
    - Image compression
    - Save to device, store path
  - VideoPicker:
    - Use expo-image-picker (video mode)
    - Duration limit (optional)
    - Generate thumbnail
    - Save to device, store path
  - AudioRecorder:
    - Use expo-av
    - Record audio
    - Play/pause/stop controls
    - Save to device, store path
- AnswerService:
  - createAnswer()
  - updateAnswer()
  - deleteAnswer()
  - getAnswersByProject()
  - getAnswerByQuestion()
- MultimediaService:
  - attachMedia()
  - deleteMedia()
  - getMediaByAnswer()
- Handle permissions (camera, microphone, storage)

#### Acceptance Criteria:
- [ ] Can create new answers
- [ ] Can edit existing answers
- [ ] Text input works properly
- [ ] Date picker functional
- [ ] Can attach photos from camera
- [ ] Can attach photos from gallery
- [ ] Can attach videos
- [ ] Can record audio
- [ ] Media thumbnails display correctly
- [ ] Can delete media attachments
- [ ] All data saves to database
- [ ] Permissions requested appropriately

---

### Task 2.6: Daily Reminders and Notifications
**Priority**: High  
**Estimated Time**: 2 days

#### Deliverables:
- NotificationService:
  - Request notification permissions
  - Schedule local notifications
  - Cancel notifications
  - Handle notification taps
  - Generate "question of the day"
- Settings integration:
  - Enable/disable notifications toggle
  - Days of week selector
  - Time picker
  - Save preferences
- Question selection logic:
  - Find unanswered questions
  - Rotate through sections
  - Avoid repeating recent questions
  - Handle edge case (all answered)
- Notification content:
  - Title: "Time to share your story"
  - Body: Question text preview
  - Data: questionId, projectId
  - Navigate to answer screen on tap

#### Acceptance Criteria:
- [ ] Can enable/disable notifications
- [ ] Can select days of week
- [ ] Can select notification time
- [ ] Notifications scheduled correctly
- [ ] Question of the day logic works
- [ ] Tapping notification opens answer screen
- [ ] Preferences persist
- [ ] Works on iOS and Android

---

## 🔷 PHASE 3: Advanced Features
**Duration**: 3-4 weeks  
**Goal**: Authentication, data portability, and user preferences

### Task 3.1: Authentication System Setup
**Priority**: Medium  
**Estimated Time**: 3 days

#### Deliverables:
- LoginScreen:
  - Email input
  - "Send magic link" button
  - "Sign in with Google" button
  - Navigation to register
- RegisterScreen:
  - Email input
  - Name input (optional)
  - "Create account" button
  - "Sign in with Google" button
- AuthService:
  - Magic link simulation (for MVP, just validate email format)
  - Google Sign-In integration (expo-auth-session)
  - Store user session in AsyncStorage
  - Check authentication state
  - Logout functionality
- UserRepository integration
- Auth state management (Zustand slice)
- Protected routes logic

#### Authentication Flow:
```
User enters email
    ↓
Send "magic link" (simulated)
    ↓
User "clicks link" (for MVP, auto-validate)
    ↓
Create/update User in database
    ↓
Store session
    ↓
Navigate to main app
```

#### Acceptance Criteria:
- [ ] Can register with email
- [ ] Can login with email (magic link simulation)
- [ ] Can sign in with Google
- [ ] Session persists after app restart
- [ ] Can logout
- [ ] Auth state syncs across app
- [ ] User data stored in database
- [ ] Offline-first compatible (local auth)

---

### Task 3.2: Export/Import Functionality
**Priority**: Medium  
**Estimated Time**: 3 days

#### Deliverables:
- ExportService:
  - Serialize project data to JSON
  - Include all answers and questions
  - Include multimedia file references
  - Copy multimedia files to export folder
  - Create ZIP archive (project.json + media/)
  - Use expo-file-system
  - Generate export filename (ProjectName_Date.zip)
- ImportService:
  - Parse imported JSON
  - Validate data structure
  - Check for conflicts (duplicate projects)
  - Import project to database
  - Copy multimedia files to app directory
  - Handle errors gracefully
- UI integration in settings:
  - "Export Project" button (project selector)
  - "Import Project" button (file picker)
  - Progress indicators
  - Success/error messages
- Share functionality:
  - Use expo-sharing
  - Allow sharing via any method
  - Email, messaging, cloud storage, etc.

#### Export Format:
```json
{
  "version": "1.0",
  "exportDate": "2026-01-26T10:00:00Z",
  "project": { /* Project object */ },
  "questions": [ /* Array of questions */ ],
  "answers": [ /* Array of answers */ ],
  "multimedia": [ /* Array with relative paths */ ]
}
```

#### Acceptance Criteria:
- [ ] Can export projects with all data
- [ ] Export includes multimedia files
- [ ] Can share exported file
- [ ] Can import project from file
- [ ] Import validates data
- [ ] Import handles conflicts
- [ ] Progress shown during export/import
- [ ] Error handling works

---

### Task 3.3: Settings Screen Implementation
**Priority**: High  
**Estimated Time**: 2 days

#### Deliverables:
- SettingsScreen sections:
  1. **Appearance**
     - Language selector (ES/EN)
     - Theme toggle (light/dark/system)
     - Accent color picker (5-10 preset colors)
  2. **Notifications**
     - Enable toggle
     - Days selector
     - Time picker
  3. **Account** (if authenticated)
     - User email/name display
     - Logout button
  4. **License**
     - Current status (trial/full)
     - Days remaining (if trial)
     - "Rescan QR" button
     - "Upgrade" button (if trial/blocked)
  5. **Data Management**
     - Export project
     - Import project
  6. **About**
     - App version
     - Terms of service link
     - Privacy policy link
     - Contact/support
- All settings persist to AsyncStorage
- Update app state when settings change

#### Acceptance Criteria:
- [ ] All settings sections implemented
- [ ] Language changes immediately
- [ ] Theme changes immediately
- [ ] Accent color changes immediately
- [ ] Notification settings work
- [ ] Can rescan QR
- [ ] Export/import accessible
- [ ] About info shows correctly
- [ ] Settings persist

---

### Task 3.4: Timeline/Overview Screen
**Priority**: Medium  
**Estimated Time**: 2 days

#### Deliverables:
- TimelineScreen:
  - Display all answers chronologically
  - Group by project (optional filter)
  - Group by section (optional filter)
  - Show answer preview (first 100 chars)
  - Show multimedia thumbnails
  - Show event date if available
  - Tap to open full answer
- Timeline filtering:
  - Filter by project
  - Filter by section
  - Sort by date created / event date
- Timeline views:
  - List view (default)
  - Grid view (for multimedia-heavy)
- Empty state when no answers

#### Acceptance Criteria:
- [ ] All answers displayed
- [ ] Chronological ordering works
- [ ] Can filter by project
- [ ] Can filter by section
- [ ] Thumbnails load correctly
- [ ] Can navigate to answer detail
- [ ] Empty state shows
- [ ] Performance good with many answers

---

## 🔷 PHASE 4: Polish & Finalization
**Duration**: 2-3 weeks  
**Goal**: Error handling, content, testing, and launch preparation

### Task 4.1: Empty States and Error Handling
**Priority**: High  
**Estimated Time**: 2 days

#### Deliverables:
- EmptyState component (reusable):
  - Icon/illustration
  - Title
  - Description
  - Optional action button
- Empty states for:
  - No projects created
  - No questions in section
  - No answers yet
  - No multimedia attached
  - No results in timeline
  - No notifications set
- Error boundary component:
  - Catch JavaScript errors
  - Show friendly error screen
  - Option to restart app
  - Log errors (for future analytics)
- Error messages:
  - Network errors
  - Permission errors
  - Database errors
  - Validation errors
  - Generic fallback
- Loading states:
  - Skeleton screens
  - Spinner components
  - Progress indicators
- Retry mechanisms

#### Acceptance Criteria:
- [ ] All screens have empty states
- [ ] Error boundaries catch crashes
- [ ] User-friendly error messages
- [ ] Loading states feel smooth
- [ ] Can retry failed operations
- [ ] No unhandled exceptions

---

### Task 4.2: Predefined Questions Fixture Data
**Priority**: Critical  
**Estimated Time**: 2 days

#### Deliverables:
- Create `questions-es.json`:
  - 5 sections
  - 2 questions per section (10 total)
  - High-quality, meaningful questions
  - Spanish language
- Create `questions-en.json`:
  - Same structure, translated
  - 10 total questions
- Section breakdown:
  1. **Childhood** (2 questions)
  2. **Adolescence** (2 questions)
  3. **Youth** (2 questions)
  4. **Adulthood** (2 questions)
  5. **Reflection** (2 questions)
- Implement data seeding logic:
  - Load fixtures on first app launch
  - Insert into database as native questions
  - Associate with correct sections
  - Mark as type: "native"
- Create fixture loading service

#### Example Questions (Spanish):
```json
{
  "sections": [
    {
      "section": "childhood",
      "questions": [
        {
          "text": "¿Cuál es tu primer recuerdo de infancia?",
          "order": 1
        },
        {
          "text": "¿Cuál era tu juguete favorito?",
          "order": 2
        }
      ]
    },
    // ... more sections
  ]
}
```

#### Acceptance Criteria:
- [ ] 10 questions created in Spanish
- [ ] 10 questions created in English
- [ ] Questions evenly distributed (2 per section)
- [ ] Questions are meaningful and engaging
- [ ] Fixtures load on first launch
- [ ] Questions inserted with correct data
- [ ] No duplicate loading on subsequent launches

---

### Task 4.3: License and Trial Management
**Priority**: Critical  
**Estimated Time**: 2 days

#### Deliverables:
- LicenseService enhancements:
  - checkTrialStatus() - calculate days remaining
  - isTrialExpired() - boolean check
  - enforceLicenseRestrictions() - lock features if needed
  - unlockWithQR(code: string)
  - unlockWithPurchase(receipt: string)
- License status checks throughout app:
  - Creating new projects (limit to 1 in trial)
  - Creating answers (read-only after trial)
  - Creating custom questions (read-only after trial)
- Read-only mode:
  - Show banner: "Trial expired - Upgrade to continue"
  - Disable edit/create buttons
  - Allow viewing all existing data
  - Allow navigation
- Trial countdown display:
  - Show days remaining in settings
  - Show banner when < 3 days
- In-app purchase integration:
  - expo-in-app-purchases setup
  - Product IDs configured
  - Purchase flow ($2.99 unlock)
  - Receipt validation (placeholder for now)
  - Restore purchases option

#### Acceptance Criteria:
- [ ] Trial starts correctly (7 days)
- [ ] Trial expiration calculated correctly
- [ ] Read-only mode enforced after trial
- [ ] Project limit enforced (1 for trial)
- [ ] QR unlock works
- [ ] Purchase flow works (UI placeholder OK)
- [ ] License status persists
- [ ] Upgrade prompts shown appropriately

---

### Task 4.4: Audio-to-Text Functionality Placeholder
**Priority**: Low  
**Estimated Time**: 1 day

#### Deliverables:
- Add "Audio to Text" button in AnswerDetailScreen
- Button UI:
  - Microphone icon
  - "Record & Transcribe" label
  - Position near text input
- Placeholder implementation:
  - Show "Coming Soon" modal on tap
  - Or: Use expo-speech for basic recognition (if available)
  - Or: Mock transcription for demo purposes
- Architecture preparation:
  - Create TranscriptionService interface
  - Define expected input/output
  - Document future integration points:
    - OpenAI Whisper API
    - Google Speech-to-Text
    - Azure Speech Service
- Add to roadmap documentation

#### Future Integration Plan:
```typescript
interface TranscriptionService {
  transcribe(audioPath: string, language: string): Promise<string>;
}

// Future implementation:
// - Upload audio to cloud service
// - Get transcription
// - Insert into answer text
// - Handle errors
```

#### Acceptance Criteria:
- [ ] Button visible and styled
- [ ] Shows placeholder/coming soon message
- [ ] Service interface defined
- [ ] Ready for future AI integration
- [ ] Documented in roadmap

---

### Task 4.5: UI Polish and Accessibility
**Priority**: High  
**Estimated Time**: 3 days

#### Deliverables:
- Typography review:
  - Ensure minimum font size 16px
  - Large headings (24-32px)
  - Good contrast ratios (WCAG AA)
  - Line height 1.5+
- Component polish:
  - Consistent spacing
  - Proper touch targets (44x44 minimum)
  - Visual feedback on interactions
  - Smooth animations
- Accessibility:
  - Add accessibilityLabel to all interactive elements
  - Add accessibilityHint where needed
  - Support screen readers
  - Keyboard navigation (where applicable)
  - Focus indicators
- Responsive design:
  - Test on small phones (iPhone SE)
  - Test on large phones (iPhone Pro Max)
  - Test on tablets
  - Adjust layouts as needed
- Input improvements:
  - Proper keyboard types
  - Auto-capitalize where appropriate
  - Handle keyboard covering inputs
  - Add input validation feedback
- Loading and transitions:
  - Smooth page transitions
  - Skeleton screens for loading
  - Optimistic UI updates
  - Pull-to-refresh where appropriate

#### Acceptance Criteria:
- [ ] All text is readable (size, contrast)
- [ ] All buttons have proper touch targets
- [ ] Screen reader support works
- [ ] Works on various device sizes
- [ ] Keyboard handling is smooth
- [ ] Animations feel polished
- [ ] No visual glitches
- [ ] Passes basic accessibility audit

---

### Task 4.6: Testing and Documentation
**Priority**: High  
**Estimated Time**: 3 days

#### Deliverables:
- Unit tests:
  - LicenseService (trial logic, expiration)
  - ExportService (serialization)
  - ImportService (parsing, validation)
  - QuestionService (filtering, progress)
  - Date utilities
  - Validation functions
- Integration tests:
  - Database operations
  - Repository CRUD
  - Navigation flows
- Test utilities:
  - Mock data generators
  - Database test helpers
- Documentation:
  - README.md:
    - Project overview
    - Setup instructions
    - Available scripts
    - Tech stack
    - Project structure
  - ARCHITECTURE.md:
    - Detailed architecture explanation
    - Data flow diagrams
    - Database schema documentation
    - Offline-first strategy
  - ROADMAP.md:
    - Current features
    - Planned features:
      - Cloud sync (Firebase/Supabase)
      - AI transcription
      - AI question suggestions
      - More project types (pets, friends)
      - Collaborative stories
      - PDF export
  - CONTRIBUTING.md (if open source)
  - API.md:
    - Future API endpoints design
    - Sync protocol specification
    - Authentication flow

#### Test Coverage Goals:
- Critical business logic: 80%+
- Services: 70%+
- Utilities: 90%+

#### Acceptance Criteria:
- [ ] Unit tests written and passing
- [ ] Integration tests passing
- [ ] README complete and clear
- [ ] Architecture documented
- [ ] Roadmap defined
- [ ] Future API documented
- [ ] Code commented where needed

---

## 📊 Screen Map and User Flows

### Complete Screen Hierarchy

```
App
├── OnboardingNavigator
│   ├── WelcomeScreen
│   ├── BookCheckScreen
│   ├── QRScannerScreen
│   └── PurchaseScreen
│
├── AuthNavigator
│   ├── LoginScreen
│   └── RegisterScreen
│
└── MainNavigator (Bottom Tabs)
    ├── ProjectsTab (Stack)
    │   ├── ProjectsListScreen
    │   ├── CreateProjectScreen
    │   ├── EditProjectScreen
    │   ├── SectionsScreen
    │   ├── QuestionsListScreen
    │   ├── CreateQuestionScreen
    │   ├── AnswerDetailScreen
    │   └── EditAnswerScreen
    │
    ├── TimelineTab (Stack)
    │   └── TimelineScreen
    │
    └── SettingsTab (Stack)
        └── SettingsScreen
```

### Key User Flows

#### Flow 1: First Time User (Has Book)
```
1. Launch App
2. WelcomeScreen → "Get Started"
3. BookCheckScreen → "I have the book"
4. QRScannerScreen → Scan QR → Valid Code
5. License unlocked (full access)
6. MainNavigator → ProjectsListScreen (empty state)
7. Create first project
8. Browse sections and questions
9. Answer questions with multimedia
```

#### Flow 2: First Time User (No Book)
```
1. Launch App
2. WelcomeScreen → "Get Started"
3. BookCheckScreen → "I don't have the book"
4. PurchaseScreen → "Start Free Trial"
5. License set to trial (7 days)
6. MainNavigator → ProjectsListScreen
7. Create project (limited to 1)
8. Answer questions during trial
9. Day 7: Upgrade prompt or read-only mode
```

#### Flow 3: Answering a Question
```
1. ProjectsListScreen → Select project
2. SectionsScreen → Select section
3. QuestionsListScreen → Select question
4. AnswerDetailScreen:
   - Type answer text
   - Set event date (optional)
   - Attach photo from gallery
   - Attach video from camera
   - Record audio note
   - Save
5. Back to QuestionsListScreen (question marked answered)
```

#### Flow 4: Daily Reminder
```
1. User receives notification at set time
2. Tap notification
3. App opens to AnswerDetailScreen for "question of the day"
4. User answers and saves
5. Tomorrow: Different question shown
```

#### Flow 5: Exporting and Sharing
```
1. SettingsScreen → "Export Project"
2. Select project to export
3. Export process (with progress)
4. Share dialog appears
5. User shares via email/messaging
6. Recipient receives file
7. Recipient's app → SettingsScreen → "Import Project"
8. Select file → Import
9. Project appears in their ProjectsListScreen (read-only)
```

---

## 🎨 Design Guidelines

### Visual Design Principles

1. **Clarity First**
   - Large, readable text (minimum 16px)
   - High contrast
   - Generous spacing
   - Clear hierarchy

2. **Non-Technical Users**
   - Simple, familiar patterns
   - Obvious actions
   - Helpful empty states
   - Clear error messages

3. **Emotional Design**
   - Warm, personal feel
   - Encouraging tone
   - Celebrate progress
   - Nostalgic elements

### Color Palette

#### Light Theme
```typescript
{
  primary: '#4A90E2',      // Customizable
  background: '#FFFFFF',
  surface: '#F5F5F5',
  text: '#333333',
  textSecondary: '#666666',
  border: '#E0E0E0',
  error: '#D32F2F',
  success: '#388E3C'
}
```

#### Dark Theme
```typescript
{
  primary: '#64B5F6',      // Customizable
  background: '#121212',
  surface: '#1E1E1E',
  text: '#FFFFFF',
  textSecondary: '#B0B0B0',
  border: '#333333',
  error: '#EF5350',
  success: '#66BB6A'
}
```

### Typography Scale
```typescript
{
  h1: { fontSize: 32, fontWeight: 'bold' },
  h2: { fontSize: 24, fontWeight: 'bold' },
  h3: { fontSize: 20, fontWeight: '600' },
  body: { fontSize: 16, fontWeight: 'normal' },
  caption: { fontSize: 14, fontWeight: 'normal' }
}
```

### Spacing Scale
```typescript
{
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32
}
```

---

## 🚀 Future Roadmap (Post-MVP)

### Phase 5: Cloud Sync (Q2 2026)
- Firebase or Supabase integration
- Real-time sync
- Conflict resolution
- Backup and restore
- Multi-device support
- Collaborative features

### Phase 6: AI Features (Q3 2026)
- Audio transcription (Whisper API)
- Smart question suggestions
- Story analysis and insights
- Auto-categorization
- Memory prompts based on answers

### Phase 7: Extended Verticals (Q4 2026)
- Pet stories project type
- Friendship chronicles
- Travel memories
- Business journey
- Custom templates

### Phase 8: Advanced Features (2027)
- PDF/book export
- Professional printing service integration
- Video interviews mode
- Family tree integration
- Timeline visualization
- Social sharing (controlled)
- Gift/legacy features

---

## 📈 Success Metrics

### Key Performance Indicators (KPIs)

1. **Engagement**
   - Daily active users
   - Questions answered per user
   - Multimedia attachments per answer
   - Days streak (consecutive usage)

2. **Conversion**
   - Trial-to-paid conversion rate
   - QR code scan success rate
   - Time to first answer
   - Projects per user

3. **Technical**
   - App crash rate < 0.1%
   - Average load time < 2s
   - Database size growth
   - Offline functionality usage

4. **User Satisfaction**
   - App store rating goal: 4.5+
   - Support ticket volume
   - Feature request themes
   - User testimonials

---

## 🛠️ Development Setup

### Prerequisites
```bash
# Node.js 18+
node --version

# npm or yarn
npm --version

# Expo CLI
npm install -g expo-cli

# iOS (Mac only)
xcode-select --install

# Android
# Install Android Studio with SDK
```

### Initial Setup
```bash
# Clone repository
git clone <repo-url>
cd book

# Install dependencies
npm install

# Start development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Environment Variables
```env
# .env.example
EXPO_PUBLIC_API_URL=http://localhost:3000
EXPO_PUBLIC_AMAZON_BOOK_URL=https://amazon.com/...
EXPO_PUBLIC_IOS_PRODUCT_ID=com.tellmystory.unlock
EXPO_PUBLIC_ANDROID_PRODUCT_ID=com.tellmystory.unlock
```

---

## 📋 Definition of Done

### Feature Completion Checklist

For each feature to be considered "done":

- [ ] Code written and reviewed
- [ ] TypeScript types defined
- [ ] Works in both iOS and Android
- [ ] Works in light and dark themes
- [ ] Translations complete (ES + EN)
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Empty states designed
- [ ] Accessibility labels added
- [ ] Tests written (if applicable)
- [ ] Tested on multiple devices
- [ ] Performance optimized
- [ ] Database migrations work
- [ ] Offline functionality verified
- [ ] Documentation updated

---

## 🎯 Sprint Planning Suggestion

### Sprint 1 (Week 1-2): Foundation
- Tasks 1.1, 1.2

### Sprint 2 (Week 3-4): i18n & Theme
- Tasks 1.3, 1.4

### Sprint 3 (Week 5-6): Navigation & Onboarding
- Tasks 2.1, 2.2

### Sprint 4 (Week 7-8): Projects & Questions
- Tasks 2.3, 2.4

### Sprint 5 (Week 9-10): Answers & Media
- Task 2.5

### Sprint 6 (Week 11): Notifications
- Task 2.6

### Sprint 7 (Week 12-13): Auth & Export
- Tasks 3.1, 3.2

### Sprint 8 (Week 14): Settings & Timeline
- Tasks 3.3, 3.4

### Sprint 9 (Week 15-16): Polish & Content
- Tasks 4.1, 4.2

### Sprint 10 (Week 17-18): License & Testing
- Tasks 4.3, 4.4, 4.5, 4.6

### Sprint 11 (Week 19-20): Final QA & Launch Prep
- Bug fixes
- Performance optimization
- App store assets
- Release preparation

---

## 📞 Support and Resources

### Documentation
- React Native: https://reactnative.dev/
- Expo: https://docs.expo.dev/
- React Navigation: https://reactnavigation.org/
- i18next: https://www.i18next.com/

### Tools
- Design: Figma
- Version Control: Git/GitHub
- Project Management: Jira/Linear/GitHub Projects
- Testing: Jest + React Native Testing Library
- CI/CD: Expo EAS Build

---

## ✅ Project Completion Criteria

The project will be considered complete when:

1. ✅ All 4 phases implemented
2. ✅ All screens functional
3. ✅ Offline-first working perfectly
4. ✅ Both languages fully translated
5. ✅ Light/dark themes polished
6. ✅ All user flows tested
7. ✅ License management working
8. ✅ Export/import functional
9. ✅ 10 predefined questions loaded
10. ✅ Documentation complete
11. ✅ Performance optimized
12. ✅ Accessibility standards met
13. ✅ Ready for App Store submission

---

**Last Updated**: January 26, 2026  
**Version**: 1.0  
**Status**: Planning Phase
