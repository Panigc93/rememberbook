import { AnswerRepository } from '@data/repositories/AnswerRepository';
import { MultimediaRepository } from '@data/repositories/MultimediaRepository';
import { Answer, CreateAnswerDto, UpdateAnswerDto } from '@domain/models/Answer';
import { Multimedia } from '@domain/models/Multimedia';
import { MediaType } from '@domain/types/enums';

export class AnswerService {
  private answerRepository: AnswerRepository;
  private multimediaRepository: MultimediaRepository;

  constructor() {
    this.answerRepository = new AnswerRepository();
    this.multimediaRepository = new MultimediaRepository();
  }

  /**
   * Create a new answer
   */
  async createAnswer(dto: CreateAnswerDto): Promise<Answer> {
    try {
      const answer = await this.answerRepository.create(dto);
      return answer;
    } catch (error) {
      console.error('Error creating answer:', error);
      throw new Error('Failed to create answer');
    }
  }

  /**
   * Update an existing answer
   */
  async updateAnswer(id: string, dto: UpdateAnswerDto): Promise<Answer> {
    try {
      const answer = await this.answerRepository.update(id, dto);
      if (!answer) {
        throw new Error('Answer not found');
      }
      return answer;
    } catch (error) {
      console.error('Error updating answer:', error);
      throw new Error('Failed to update answer');
    }
  }

  /**
   * Delete an answer and all its multimedia
   */
  async deleteAnswer(id: string): Promise<void> {
    try {
      // Delete all multimedia first
      const multimedia = await this.multimediaRepository.findByAnswer(id);
      for (const media of multimedia) {
        await this.multimediaRepository.delete(media.id);
      }

      // Delete the answer
      await this.answerRepository.delete(id);
    } catch (error) {
      console.error('Error deleting answer:', error);
      throw new Error('Failed to delete answer');
    }
  }

  /**
   * Get answer by ID with multimedia
   */
  async getAnswer(id: string): Promise<Answer | null> {
    try {
      return await this.answerRepository.findById(id);
    } catch (error) {
      console.error('Error getting answer:', error);
      return null;
    }
  }

  /**
   * Get answer by question ID
   */
  async getAnswerByQuestion(questionId: string): Promise<Answer | null> {
    try {
      return await this.answerRepository.findByQuestion(questionId);
    } catch (error) {
      console.error('Error getting answer by question:', error);
      return null;
    }
  }

  /**
   * Get all answers for a project
   */
  async getProjectAnswers(projectId: string): Promise<Answer[]> {
    try {
      return await this.answerRepository.findByProject(projectId);
    } catch (error) {
      console.error('Error getting project answers:', error);
      return [];
    }
  }

  /**
   * Attach multimedia to an answer
   */
  async attachMultimedia(
    answerId: string,
    type: MediaType,
    path: string,
    thumbnailPath?: string,
    duration?: number
  ): Promise<Multimedia> {
    try {
      const multimedia = await this.multimediaRepository.create({
        answerId,
        type,
        path,
        thumbnailPath,
        duration,
      });
      return multimedia;
    } catch (error) {
      console.error('Error attaching multimedia:', error);
      throw new Error('Failed to attach multimedia');
    }
  }

  /**
   * Delete multimedia
   */
  async deleteMultimedia(id: string): Promise<void> {
    try {
      await this.multimediaRepository.delete(id);
    } catch (error) {
      console.error('Error deleting multimedia:', error);
      throw new Error('Failed to delete multimedia');
    }
  }

  /**
   * Get all multimedia for an answer
   */
  async getAnswerMultimedia(answerId: string): Promise<Multimedia[]> {
    try {
      return await this.multimediaRepository.findByAnswer(answerId);
    } catch (error) {
      console.error('Error getting answer multimedia:', error);
      return [];
    }
  }
}
