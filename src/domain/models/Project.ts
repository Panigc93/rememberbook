import { ProjectType } from '../types/enums';

export interface Project {
  id: string;
  name: string;
  type: ProjectType;
  language: string; // e.g., "es-ES", "en-US"
  userId?: string; // Optional, for future cloud sync
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateProjectDto {
  name: string;
  type: ProjectType;
  language: string;
  userId?: string;
}

export interface UpdateProjectDto {
  name?: string;
  type?: ProjectType;
  language?: string;
}
