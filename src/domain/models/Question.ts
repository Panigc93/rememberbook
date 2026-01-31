import { Section, QuestionType } from '../types/enums';

export interface Question {
  id: string;
  projectId?: string; // null for native questions (templates)
  section: Section;
  text: string;
  order: number;
  language: string;
  type: QuestionType;
  createdAt: Date;
}

export interface CreateQuestionDto {
  projectId?: string;
  section: Section;
  text: string;
  order: number;
  language: string;
  type: QuestionType;
}

export interface UpdateQuestionDto {
  text?: string;
  order?: number;
  section?: Section;
}
