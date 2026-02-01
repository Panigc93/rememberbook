import * as FileSystem from 'expo-file-system';
import { MultimediaRepository } from '@data/repositories/MultimediaRepository';
import { Multimedia, CreateMultimediaDto } from '@domain/models/Multimedia';
import { MediaType } from '@domain/types/enums';

export class MultimediaService {
  private multimediaRepo: MultimediaRepository;
  private mediaDirectory: string;

  constructor() {
    this.multimediaRepo = new MultimediaRepository();
    // Directory where we'll store all multimedia files
    this.mediaDirectory = `${FileSystem.documentDirectory}media/`;
  }

  /**
   * Initialize media directory if it doesn't exist
   */
  private async ensureMediaDirectory(): Promise<void> {
    const dirInfo = await FileSystem.getInfoAsync(this.mediaDirectory);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(this.mediaDirectory, { intermediates: true });
    }
  }

  /**
   * Save a media file and create database entry
   * @param answerId - The answer this media belongs to
   * @param sourceUri - The source URI of the media file
   * @param type - Type of media (photo, video, audio)
   * @param duration - Optional duration for audio/video
   * @param title - Optional title for the media
   */
  async saveMedia(
    answerId: string,
    sourceUri: string,
    type: MediaType,
    duration?: number,
    title?: string
  ): Promise<Multimedia> {
    await this.ensureMediaDirectory();

    // Generate unique filename
    const timestamp = Date.now();
    const extension = this.getFileExtension(sourceUri, type);
    const filename = `${type}_${timestamp}${extension}`;
    const destinationUri = `${this.mediaDirectory}${filename}`;

    // Copy file to our app directory
    await FileSystem.copyAsync({
      from: sourceUri,
      to: destinationUri,
    });

    // Create database entry
    const dto: CreateMultimediaDto = {
      answerId,
      type,
      path: destinationUri,
      duration,
      title,
    };

    return await this.multimediaRepo.create(dto);
  }

  /**
   * Get file extension based on URI or media type
   */
  private getFileExtension(uri: string, type: MediaType): string {
    // Try to extract from URI
    const match = uri.match(/\.(\w+)(\?|$)/);
    if (match) {
      return `.${match[1]}`;
    }

    // Default extensions by type
    switch (type) {
      case MediaType.PHOTO:
        return '.jpg';
      case MediaType.VIDEO:
        return '.mp4';
      case MediaType.AUDIO:
        return '.m4a';
      default:
        return '.dat';
    }
  }

  /**
   * Get all media for an answer
   */
  async getMediaByAnswer(answerId: string): Promise<Multimedia[]> {
    return await this.multimediaRepo.findByAnswer(answerId);
  }

  /**
   * Get media by type for an answer
   */
  async getMediaByAnswerAndType(answerId: string, type: MediaType): Promise<Multimedia[]> {
    return await this.multimediaRepo.findByAnswerAndType(answerId, type);
  }

  /**
   * Delete a media file and its database entry
   */
  async deleteMedia(id: string): Promise<boolean> {
    const media = await this.multimediaRepo.findById(id);
    if (!media) {
      return false;
    }

    // Delete physical file
    try {
      const fileInfo = await FileSystem.getInfoAsync(media.path);
      if (fileInfo.exists) {
        await FileSystem.deleteAsync(media.path);
      }

      // Delete thumbnail if exists
      if (media.thumbnailPath) {
        const thumbInfo = await FileSystem.getInfoAsync(media.thumbnailPath);
        if (thumbInfo.exists) {
          await FileSystem.deleteAsync(media.thumbnailPath);
        }
      }
    } catch (error) {
      console.error('[MultimediaService] Error deleting file:', error);
    }

    // Delete database entry
    return await this.multimediaRepo.delete(id);
  }

  /**
   * Delete all media for an answer
   */
  async deleteAllMediaByAnswer(answerId: string): Promise<number> {
    const mediaList = await this.multimediaRepo.findByAnswer(answerId);

    // Delete physical files
    for (const media of mediaList) {
      try {
        const fileInfo = await FileSystem.getInfoAsync(media.path);
        if (fileInfo.exists) {
          await FileSystem.deleteAsync(media.path);
        }
      } catch (error) {
        console.error('[MultimediaService] Error deleting file:', error);
      }
    }

    // Delete database entries
    return await this.multimediaRepo.deleteByAnswer(answerId);
  }

  /**
   * Check if a media file exists
   */
  async mediaExists(mediaId: string): Promise<boolean> {
    const media = await this.multimediaRepo.findById(mediaId);
    if (!media) {
      return false;
    }

    const fileInfo = await FileSystem.getInfoAsync(media.path);
    return fileInfo.exists;
  }
}
