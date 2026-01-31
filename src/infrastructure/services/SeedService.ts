import { QuestionRepository } from '@data/repositories';
import { NATIVE_QUESTIONS } from '../i18n/fixtures/questions';
import { QuestionType } from '@domain/types/enums';

export class SeedService {
  private questionRepo: QuestionRepository;

  constructor() {
    this.questionRepo = new QuestionRepository();
  }

  /**
   * Seed native questions for a project
   * This should be called when a new project is created
   */
  async seedNativeQuestions(projectId: string, language: 'es' | 'en'): Promise<void> {
    try {
      // Check if questions already exist for this project
      const existing = await this.questionRepo.findByProject(projectId);
      if (existing.length > 0) {
        console.log(`Questions already exist for project ${projectId}, skipping seed`);
        return;
      }

      // Prepare questions for bulk insert
      const questionsToInsert = NATIVE_QUESTIONS.map((nq) => ({
        projectId,
        text: nq.text[language],
        section: nq.section,
        order: nq.order,
        type: QuestionType.NATIVE,
        nativeId: nq.id,
      }));

      // Bulk insert all questions
      await this.questionRepo.bulkInsertNative(questionsToInsert);

      console.log(`✓ Seeded ${questionsToInsert.length} native questions for project ${projectId}`);
    } catch (error) {
      console.error('Error seeding native questions:', error);
      throw error;
    }
  }

  /**
   * Get native question text by nativeId and language
   */
  getNativeQuestionText(nativeId: string, language: 'es' | 'en'): string | null {
    const question = NATIVE_QUESTIONS.find((q) => q.id === nativeId);
    return question ? question.text[language] : null;
  }

  /**
   * Get all native questions (useful for reference)
   */
  getAllNativeQuestions() {
    return NATIVE_QUESTIONS;
  }
}
