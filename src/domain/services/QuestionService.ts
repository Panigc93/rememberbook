import { QuestionRepository } from '@data/repositories/QuestionRepository';
import { AnswerRepository } from '@data/repositories/AnswerRepository';
import { Question } from '@domain/models/Question';
import { Section, QuestionType } from '@domain/types/enums';

export class QuestionService {
  private questionRepository: QuestionRepository;
  private answerRepository: AnswerRepository;

  constructor() {
    this.questionRepository = new QuestionRepository();
    this.answerRepository = new AnswerRepository();
  }

  /**
   * Get all questions for a project with answered status
   */
  async getQuestionsWithAnswers(projectId: string): Promise<Array<Question & { isAnswered: boolean }>> {
    try {
      const questions = await this.questionRepository.findByProject(projectId);
      const answers = await this.answerRepository.findByProject(projectId);

      return questions.map((question) => ({
        ...question,
        isAnswered: answers.some((answer) => answer.questionId === question.id),
      }));
    } catch (error) {
      console.error('Error getting questions with answers:', error);
      return [];
    }
  }

  /**
   * Get questions for a specific section with answered status
   */
  async getQuestionsBySection(
    projectId: string,
    section: Section,
    language: 'es' | 'en' = 'es'
  ): Promise<Array<Question & { isAnswered: boolean }>> {
    try {
      const questions = await this.questionRepository.findBySection(section, projectId, language);
      const answers = await this.answerRepository.findByProject(projectId);

      return questions.map((question) => ({
        ...question,
        isAnswered: answers.some((answer) => answer.questionId === question.id),
      }));
    } catch (error) {
      console.error('Error getting questions by section:', error);
      return [];
    }
  }

  /**
   * Get question by ID
   */
  async getQuestion(id: string): Promise<Question | null> {
    try {
      return await this.questionRepository.findById(id);
    } catch (error) {
      console.error('Error getting question:', error);
      return null;
    }
  }

  /**
   * Create custom question
   */
  async createCustomQuestion(dto: {
    projectId?: string;
    section: Section;
    text: string;
    language?: 'es' | 'en';
  }): Promise<Question> {
    try {
      const language = dto.language || 'es';
      // Get next order number for this project/section
      const existingQuestions = await this.questionRepository.findBySection(
        dto.section,
        dto.projectId!,
        language
      );
      const maxOrder = Math.max(...existingQuestions.map((q) => q.order), 0);

      const question = await this.questionRepository.create({
        projectId: dto.projectId,
        section: dto.section,
        text: dto.text,
        order: maxOrder + 1,
        type: QuestionType.CUSTOM,
        language,
      });

      return question;
    } catch (error) {
      console.error('Error creating custom question:', error);
      throw new Error('Failed to create custom question');
    }
  }

  /**
   * Delete custom question (only custom questions can be deleted)
   */
  async deleteQuestion(id: string): Promise<void> {
    try {
      const question = await this.questionRepository.findById(id);
      if (!question) {
        throw new Error('Question not found');
      }

      if (question.type === QuestionType.NATIVE) {
        throw new Error('Cannot delete native questions');
      }

      // Delete associated answer if exists
      const answer = await this.answerRepository.findByQuestion(id);
      if (answer) {
        await this.answerRepository.delete(answer.id);
      }

      await this.questionRepository.delete(id);
    } catch (error) {
      console.error('Error deleting question:', error);
      throw error;
    }
  }

  /**
   * Get section progress (total questions vs answered)
   */
  async getSectionProgress(
    projectId: string,
    section: Section,
    language: 'es' | 'en' = 'es'
  ): Promise<{ total: number; answered: number; percentage: number }> {
    try {
      const questions = await this.questionRepository.findBySection(section, projectId, language);
      const answers = await this.answerRepository.findByProject(projectId);

      const answeredQuestions = questions.filter((q) =>
        answers.some((a) => a.questionId === q.id)
      );

      const total = questions.length;
      const answered = answeredQuestions.length;
      const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;

      return { total, answered, percentage };
    } catch (error) {
      console.error('Error getting section progress:', error);
      return { total: 0, answered: 0, percentage: 0 };
    }
  }

  /**
   * Get overall project progress
   */
  async getProjectProgress(projectId: string): Promise<{
    total: number;
    answered: number;
    percentage: number;
  }> {
    try {
      const questions = await this.questionRepository.findByProject(projectId);
      const answers = await this.answerRepository.findByProject(projectId);

      const total = questions.length;
      const answered = answers.length;
      const percentage = total > 0 ? Math.round((answered / total) * 100) : 0;

      return { total, answered, percentage };
    } catch (error) {
      console.error('Error getting project progress:', error);
      return { total: 0, answered: 0, percentage: 0 };
    }
  }
}
