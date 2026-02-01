import { MediaType } from '../types/enums';

export interface Multimedia {
  id: string;
  answerId: string;
  type: MediaType;
  path: string; // Local device path
  title?: string; // Optional title for the media
  thumbnailPath?: string; // For videos
  duration?: number; // For audio/video in seconds
  createdAt: Date;
}

export interface CreateMultimediaDto {
  answerId: string;
  type: MediaType;
  path: string;
  title?: string;
  thumbnailPath?: string;
  duration?: number;
}
