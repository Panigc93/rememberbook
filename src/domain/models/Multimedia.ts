import { MediaType } from '../types/enums';

export interface Multimedia {
  id: string;
  answerId: string;
  type: MediaType;
  path: string; // Local device path
  thumbnailPath?: string; // For videos
  duration?: number; // For audio/video in seconds
  createdAt: Date;
}

export interface CreateMultimediaDto {
  answerId: string;
  type: MediaType;
  path: string;
  thumbnailPath?: string;
  duration?: number;
}
