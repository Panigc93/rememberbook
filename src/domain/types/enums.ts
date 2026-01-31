// Domain Type Definitions

// Enums for type safety
export enum ProjectType {
  MOTHER = 'mother',
  FATHER = 'father',
  GRANDFATHER = 'grandfather',
  GRANDMOTHER = 'grandmother',
  SELF = 'self',
  OTHER = 'other',
}

export enum Section {
  CHILDHOOD = 'childhood',
  ADOLESCENCE = 'adolescence',
  YOUTH = 'youth',
  ADULTHOOD = 'adulthood',
  REFLECTION = 'reflection',
}

export enum QuestionType {
  NATIVE = 'native',
  CUSTOM = 'custom',
}

export enum MediaType {
  PHOTO = 'photo',
  VIDEO = 'video',
  AUDIO = 'audio',
}

export enum AuthProvider {
  EMAIL = 'email',
  GOOGLE = 'google',
  ANONYMOUS = 'anonymous',
}

export enum LicenseStatus {
  TRIAL = 'trial',
  FULL = 'full',
  BLOCKED = 'blocked',
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  SYSTEM = 'system',
}
