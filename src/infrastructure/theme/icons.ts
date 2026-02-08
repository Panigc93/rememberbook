/**
 * Theme Icons - Consistent icon names for MaterialCommunityIcons
 * Use these constants instead of hardcoding icon names
 */

export const THEME_ICONS = {
  // Settings
  license: 'key-outline',
  notifications: 'bell-outline',
  language: 'web',
  theme: 'palette-outline',
  export: 'export',
  
  // Project Types
  mother: 'human-female',
  father: 'human-male',
  grandfather: 'human-male-male',
  grandmother: 'human-female-female',
  myself: 'account-outline',
  other: 'account-group-outline',
  
  // Sections
  childhood: 'baby-face-outline',
  adolescence: 'school-outline',
  youth: 'run',
  adulthood: 'briefcase-outline',
  reflection: 'head-lightbulb-outline',
  
  // Multimedia
  photo: 'camera-outline',
  video: 'video-outline',
  audio: 'microphone-outline',
  play: 'play-circle-outline',
  pause: 'pause-circle-outline',
  
  // Navigation
  projects: 'folder-outline',
  timeline: 'timeline-outline',
  settings: 'cog-outline',
  
  // Empty States
  emptyFolder: 'folder-open-outline',
  emptyCalendar: 'calendar-blank-outline',
  
  // Actions
  add: 'plus-circle-outline',
  edit: 'pencil-outline',
  delete: 'delete-outline',
  save: 'content-save-outline',
  close: 'close',
  back: 'arrow-left',
  check: 'check',
  
  // States
  checkCircle: 'check-circle-outline',
  alert: 'alert-circle-outline',
  info: 'information-outline',
  
  // Misc
  qr: 'qr-code-scan',
  book: 'book-open-outline',
  rocket: 'rocket-launch-outline',
  image: 'image-outline',
} as const;

export type ThemeIcon = keyof typeof THEME_ICONS;
