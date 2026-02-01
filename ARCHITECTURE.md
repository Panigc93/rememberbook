# Architecture Documentation

## Overview

"Tell Me Your Story" follows a **Clean Architecture** pattern, separating concerns into distinct layers with clear dependencies.

## Architectural Layers

```
┌─────────────────────────────────────────┐
│          Presentation Layer             │
│  (UI, Screens, Components, Navigation)  │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Domain Layer                   │
│   (Business Logic, Models, Services)    │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Data Layer                     │
│   (Repositories, Database, Fixtures)    │
└─────────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│     Infrastructure Layer                │
│  (External Services: i18n, Storage)     │
└─────────────────────────────────────────┘
```

## Layer Details

### 1. Presentation Layer (`src/presentation/`)

**Responsibility**: UI and user interactions

**Structure**:
```
presentation/
├── components/         # Reusable UI components
│   ├── themed/         # Theme-aware components
│   ├── common/         # Generic components (EmptyState, ErrorState)
│   ├── projects/       # Project-specific components
│   └── ...
├── screens/            # Full-screen views
│   ├── onboarding/     # Welcome, QR Scanner, etc.
│   ├── projects/       # Project CRUD
│   ├── sections/       # Sections and questions
│   ├── answers/        # Answer creation/editing
│   └── ...
└── navigation/         # React Navigation setup
    ├── AppNavigator.tsx
    ├── types.ts
    └── ...
```

**Key principles**:
- Components only interact with services via hooks
- No direct database access
- Themed components for consistency
- Accessibility-first approach

### 2. Domain Layer (`src/domain/`)

**Responsibility**: Business logic and rules

**Structure**:
```
domain/
├── models/            # Entity definitions and DTOs
│   ├── User.ts
│   ├── Project.ts
│   ├── Question.ts
│   ├── Answer.ts
│   └── ...
├── services/          # Business logic services
│   ├── ProjectService.ts
│   ├── QuestionService.ts
│   ├── AnswerService.ts
│   └── ...
└── types/             # Shared types and enums
    ├── enums.ts
    └── interfaces.ts
```

**Key principles**:
- Platform-agnostic business rules
- Services orchestrate repository operations
- Models define data structures
- No UI or database dependencies

**Service Example**:
```typescript
export class ProjectService {
  private projectRepo: ProjectRepository;

  async createProject(dto: CreateProjectDto): Promise<Project> {
    // Validate business rules
    const validation = this.validateProject(dto);
    if (!validation.isValid) {
      throw new Error(validation.error);
    }

    // Create via repository
    return await this.projectRepo.create(dto);
  }
}
```

### 3. Data Layer (`src/data/`)

**Responsibility**: Data persistence and retrieval

**Structure**:
```
data/
├── database/          # SQLite configuration
│   ├── init.ts        # Database initialization
│   ├── migrations.ts  # Schema migrations
│   └── schema.ts      # Table definitions
├── fixtures/          # Seed data
│   ├── questions-es.json
│   └── questions-en.json
└── repositories/      # Data access layer
    ├── ProjectRepository.ts
    ├── QuestionRepository.ts
    ├── AnswerRepository.ts
    └── ...
```

**Key principles**:
- Repository pattern for data access
- Platform detection (iOS/Android/Web)
- Mock data for web platform
- Migrations for schema evolution

**Repository Pattern**:
```typescript
export class ProjectRepository {
  async create(dto: CreateProjectDto): Promise<Project> {
    // SQLite operations
    const id = uuid.v4();
    await this.db.runAsync(
      `INSERT INTO projects (id, name, type, ...) VALUES (?, ?, ?)`,
      [id, dto.name, dto.type, ...]
    );
    return this.findById(id);
  }

  async findById(id: string): Promise<Project | null> {
    const row = await this.db.getFirstAsync(
      'SELECT * FROM projects WHERE id = ?',
      [id]
    );
    return row ? this.mapRowToProject(row) : null;
  }
}
```

### 4. Infrastructure Layer (`src/infrastructure/`)

**Responsibility**: External integrations and cross-cutting concerns

**Structure**:
```
infrastructure/
├── i18n/              # Internationalization
│   ├── config.ts
│   └── locales/
│       ├── es.json
│       └── en.json
├── theme/             # Theme system
│   ├── ThemeProvider.tsx
│   ├── constants.ts
│   └── types.ts
├── notifications/     # Push notifications
│   └── NotificationService.ts
├── services/          # External services
│   ├── ExportService.ts
│   ├── LicenseService.ts
│   └── SeedService.ts
├── storage/           # AsyncStorage wrapper
│   └── AsyncStorageService.ts
└── utils/             # Utilities
    ├── accessibility.ts
    └── animations.ts
```

**Key principles**:
- Abstracts external dependencies
- Provides app-wide utilities
- Configuration and setup logic
- Platform-specific implementations

## Data Flow

### User Action Flow
```
User Tap Button
    ↓
Screen Handler (Presentation)
    ↓
Service Method (Domain)
    ↓
Repository Method (Data)
    ↓
SQLite Database
    ↓
Return Data
    ↓
Map to Model (Domain)
    ↓
Update UI (Presentation)
```

### Example: Creating a Project

```typescript
// 1. User taps "Create Project" (Presentation)
const handleCreateProject = async () => {
  setLoading(true);
  
  // 2. Call service (Domain)
  const projectService = new ProjectService();
  const result = await projectService.createProject({
    name: projectName,
    type: projectType,
    userId: currentUserId,
  });
  
  // 3. Service validates and calls repository
  // 4. Repository inserts to SQLite
  // 5. Return created project
  
  if (result.success) {
    navigation.goBack();
  }
  
  setLoading(false);
};
```

## Key Design Patterns

### 1. Repository Pattern
- Abstracts data access
- Provides consistent interface
- Handles platform differences

### 2. Service Layer
- Encapsulates business logic
- Coordinates multiple repositories
- Validates business rules

### 3. Dependency Injection
- Services create repositories
- Repositories get database instance
- Easy to test and mock

### 4. DTO (Data Transfer Objects)
- Separate DTOs for create/update
- Type-safe data transfer
- Validation at boundaries

## State Management

### Local State
- React `useState` for component state
- React `useEffect` for lifecycle

### Global State (Zustand)
```typescript
// Store structure
store/
├── slices/
│   ├── authSlice.ts      # User authentication
│   ├── projectsSlice.ts  # Current project
│   ├── settingsSlice.ts  # App settings
│   └── licenseSlice.ts   # License status
└── index.ts
```

## Navigation Architecture

### Navigator Hierarchy
```
RootNavigator
├── OnboardingNavigator
│   ├── Welcome
│   ├── BookCheck
│   ├── QRScanner
│   └── Purchase
├── AuthNavigator
│   ├── Login
│   └── Register
└── MainNavigator (Tab)
    ├── ProjectsNavigator (Stack)
    │   ├── ProjectsList
    │   ├── CreateProject
    │   ├── Sections
    │   ├── QuestionsList
    │   └── AnswerDetail
    ├── TimelineNavigator
    │   └── Timeline
    └── SettingsNavigator (Stack)
        ├── Settings
        ├── Notifications
        ├── Language
        ├── Theme
        ├── License
        └── Export
```

## Database Schema

### Tables

**users**
- id (PRIMARY KEY)
- email, name, password_hash
- created_at, updated_at

**licenses**
- id (PRIMARY KEY)
- user_id (FOREIGN KEY)
- status (TRIAL | FULL | BLOCKED)
- trial_start_date, trial_end_date
- book_qr_code
- purchase_date

**projects**
- id (PRIMARY KEY)
- user_id (FOREIGN KEY)
- name, type, language
- created_at, updated_at

**questions**
- id (PRIMARY KEY)
- project_id (FOREIGN KEY)
- text, section, order
- type (NATIVE | CUSTOM)
- native_id, language

**answers**
- id (PRIMARY KEY)
- project_id, question_id (FOREIGN KEYS)
- text, author, event_date
- created_at, updated_at

**multimedia**
- id (PRIMARY KEY)
- answer_id (FOREIGN KEY)
- type (PHOTO | VIDEO | AUDIO)
- file_uri, file_size

## Testing Strategy

### Unit Tests (TODO)
- Test services in isolation
- Mock repositories
- Test business logic

### Integration Tests (TODO)
- Test repository operations
- Test service orchestration
- Use in-memory SQLite

### E2E Tests (TODO)
- Test complete user flows
- Use Detox framework
- Test on real devices

## Performance Considerations

### Database
- Indexed foreign keys
- Batch operations for bulk inserts
- Lazy loading for large datasets

### UI
- FlatList for large lists
- React.memo for expensive components
- useCallback for event handlers
- Animated.View for smooth animations

### Storage
- AsyncStorage for lightweight data
- SQLite for structured data
- File system for multimedia

## Security Considerations

### Current Implementation
- Local-only data storage
- No network communication (MVP)
- Platform-specific encryption (SQLite)

### Future Improvements
- End-to-end encryption
- Secure authentication tokens
- API rate limiting
- Input sanitization

## Scalability

### Current Limits
- 1 project in trial mode
- Unlimited projects with full license
- Local device storage only

### Future Scaling
- Cloud backup
- Multi-device sync
- Collaborative projects
- Server-side processing

## Error Handling

### Layers
1. **UI Layer**: Display user-friendly messages
2. **Service Layer**: Validate and throw business errors
3. **Repository Layer**: Handle database errors

### Example
```typescript
try {
  await projectService.createProject(dto);
} catch (error) {
  if (error.message === 'PROJECT_LIMIT_REACHED') {
    Alert.alert('Limit reached', 'Upgrade to create more projects');
  } else {
    Alert.alert('Error', 'Could not create project');
  }
}
```

## Dependency Graph

```
Presentation → Domain → Data
     ↓
Infrastructure (shared)
```

- **Presentation** depends on Domain and Infrastructure
- **Domain** depends on Data
- **Data** is independent
- **Infrastructure** is shared across all layers

## Code Style

### TypeScript
- Strict mode enabled
- Explicit types for public APIs
- Interfaces over types for extensibility

### Naming Conventions
- PascalCase: Components, Types, Interfaces
- camelCase: variables, functions
- UPPER_CASE: constants, enums

### File Organization
- One component per file
- Colocate styles with components
- Index files for clean exports

## Documentation Standards

### Code Comments
```typescript
/**
 * Creates a new project for the user
 * @param dto - Project creation data
 * @returns Created project with generated ID
 * @throws Error if project limit is reached
 */
async createProject(dto: CreateProjectDto): Promise<Project>
```

### Component Props
```typescript
interface ProjectCardProps {
  /** The project to display */
  project: Project;
  /** Progress percentage (0-100) */
  progress: number;
  /** Callback when card is tapped */
  onPress: () => void;
}
```

## Monitoring & Debugging

### Logging
- Use `console.log` for development
- Prefix with module: `[ProjectService]`
- Remove in production builds

### Performance
- Use Flipper for debugging
- React DevTools for component tree
- Network inspector for API calls

### Database
- SQLite browser for inspecting data
- Log queries in development
- Migration rollback strategy

---

**Last Updated**: February 2026
