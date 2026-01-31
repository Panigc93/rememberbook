import { AuthProvider } from '../types/enums';

export interface User {
  id: string;
  email?: string;
  name?: string;
  provider: AuthProvider;
  createdAt: Date;
  lastSyncAt?: Date; // For future cloud sync
}

export interface CreateUserDto {
  email?: string;
  name?: string;
  provider: AuthProvider;
}

export interface UpdateUserDto {
  email?: string;
  name?: string;
  lastSyncAt?: Date;
}
