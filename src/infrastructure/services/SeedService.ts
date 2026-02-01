import { QuestionRepository } from '@data/repositories';
import { QuestionType, Section } from '@domain/types/enums';
import questionsEs from '@data/fixtures/questions-es.json';
import questionsEn from '@data/fixtures/questions-en.json';

interface NativeQuestionFixture {
  id: string;
  section: string;
  text: string;
  order: number;
}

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
      // Check if native questions already exist globally (not per project)
      const existingNative = await this.questionRepo.findNativeQuestions(language);
      if (existingNative.length > 0) {
        console.log(`Native questions already exist for language ${language}, skipping seed`);
        return;
      }

      // Load questions from JSON fixture
      const questions: NativeQuestionFixture[] = language === 'es' ? questionsEs : questionsEn;

      // Prepare questions for bulk insert
      // Native questions should NOT have a projectId (they're shared across all projects)
      const questionsToInsert = questions.map((q) => ({
        projectId: undefined, // Native questions don't belong to a specific project
        text: q.text,
        section: q.section as Section,
        order: q.order,
        type: QuestionType.NATIVE,
        nativeId: q.id,
        language, // Add language field
      }));

      // Bulk insert all questions
      await this.questionRepo.bulkInsertNative(questionsToInsert);

      console.log(`✓ Seeded ${questionsToInsert.length} native questions for language ${language}`);
    } catch (error) {
      console.error('Error seeding native questions:', error);
      throw error;
    }
  }

  /**
   * Get native question text by nativeId and language
   */
  getNativeQuestionText(nativeId: string, language: 'es' | 'en'): string | null {
    const questions: NativeQuestionFixture[] = language === 'es' ? questionsEs : questionsEn;
    const question = questions.find((q) => q.id === nativeId);
    return question ? question.text : null;
  }

  /**
   * Get all native questions for a language
   */
  getAllNativeQuestions(language: 'es' | 'en'): NativeQuestionFixture[] {
    return language === 'es' ? questionsEs : questionsEn;
  }
}
