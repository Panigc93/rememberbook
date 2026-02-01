import { NavigatorScreenParams } from '@react-navigation/native';
import { Section } from '@domain/types/enums';

// Onboarding Navigator Params
export type OnboardingStackParamList = {
  Welcome: undefined;
  BookCheck: undefined;
  QRScanner: undefined;
  Purchase: undefined;
};

// Auth Navigator Params
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

// Projects Stack Params
export type ProjectsStackParamList = {
  ProjectsList: undefined;
  CreateProject: undefined;
  EditProject: { projectId: string };
  Sections: { projectId: string };
  QuestionsList: {
    projectId: string;
    section: Section;
  };
  CreateQuestion: {
    projectId: string;
    section: Section;
  };
  AnswerDetail: {
    projectId: string;
    questionId: string;
    answerId?: string;
  };
  EditAnswer: {
    answerId: string;
  };
};

// Timeline Stack Params
export type TimelineStackParamList = {
  Timeline: undefined;
};

// Settings Stack Params
export type SettingsStackParamList = {
  Settings: undefined;
  NotificationSettings: undefined;
  LanguageSettings: undefined;
  ThemeSettings: undefined;
  LicenseStatus: undefined;
  Export: undefined;
  Import: undefined;
};

// Main Tab Navigator Params
export type MainTabParamList = {
  ProjectsTab: NavigatorScreenParams<ProjectsStackParamList>;
  TimelineTab: NavigatorScreenParams<TimelineStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

// Root Navigator Params
export type RootStackParamList = {
  Onboarding: NavigatorScreenParams<OnboardingStackParamList>;
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

// Type helpers for navigation
declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
