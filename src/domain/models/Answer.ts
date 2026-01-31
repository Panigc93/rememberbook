export interface Answer {
  id: string;
  projectId: string;
  questionId: string;
  text?: string; // Optional text response
  eventDate?: Date; // Optional date the story refers to
  author?: string; // Optional, if someone else responds
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateAnswerDto {
  projectId: string;
  questionId: string;
  text?: string;
  eventDate?: Date;
  author?: string;
}

export interface UpdateAnswerDto {
  text?: string;
  eventDate?: Date;
  author?: string;
}

export interface AnswerWithDetails extends Answer {
  questionText?: string;
  multimedia?: number; // Count of multimedia items
}
