import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { ProjectRepository } from '@data/repositories/ProjectRepository';
import { QuestionRepository } from '@data/repositories/QuestionRepository';
import { AnswerRepository } from '@data/repositories/AnswerRepository';
import { Project } from '@domain/models/Project';
import { Question } from '@domain/models/Question';
import { Answer } from '@domain/models/Answer';

// Dynamic imports for native-only modules
let Print: any = null;
let Sharing: any = null;

if (Platform.OS !== 'web') {
  Print = require('expo-print');
  Sharing = require('expo-sharing');
}

export interface ExportData {
  project: Project;
  questions: Question[];
  answers: Answer[];
  exportDate: Date;
  appVersion: string;
}

export class ExportService {
  private projectRepo: ProjectRepository;
  private questionRepo: QuestionRepository;
  private answerRepo: AnswerRepository;

  constructor() {
    this.projectRepo = new ProjectRepository();
    this.questionRepo = new QuestionRepository();
    this.answerRepo = new AnswerRepository();
  }

  /**
   * Export project to PDF
   */
  async exportToPDF(projectId: string): Promise<{ success: boolean; message: string; uri?: string }> {
    if (Platform.OS === 'web') {
      return {
        success: false,
        message: 'PDF export is not supported on web platform. Please use the mobile app.',
      };
    }

    try {
      const project = await this.projectRepo.findById(projectId);
      if (!project) {
        return { success: false, message: 'Project not found' };
      }

      const questions = await this.questionRepo.findByProject(projectId);
      const answers = await this.answerRepo.findByProject(projectId);

      const htmlContent = this.generateHTML(project, questions, answers);

      const { uri } = await Print.printToFileAsync({
        html: htmlContent,
        base64: false,
      });

      // Share the PDF
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          mimeType: 'application/pdf',
          dialogTitle: `${project.name}.pdf`,
          UTI: 'com.adobe.pdf',
        });
      }

      return {
        success: true,
        message: 'PDF exported successfully',
        uri,
      };
    } catch (error) {
      console.error('Error exporting to PDF:', error);
      return {
        success: false,
        message: 'Failed to export PDF',
      };
    }
  }

  /**
   * Export project to JSON
   */
  async exportToJSON(projectId: string): Promise<{ success: boolean; message: string; uri?: string }> {
    try {
      const project = await this.projectRepo.findById(projectId);
      if (!project) {
        return { success: false, message: 'Project not found' };
      }

      const questions = await this.questionRepo.findByProject(projectId);
      const answers = await this.answerRepo.findByProject(projectId);

      const exportData: ExportData = {
        project,
        questions,
        answers,
        exportDate: new Date(),
        appVersion: '1.0.0',
      };

      const jsonString = JSON.stringify(exportData, null, 2);

      if (Platform.OS === 'web') {
        // Web: download as file
        // @ts-ignore
        const blob = new Blob([jsonString], { type: 'application/json' });
        // @ts-ignore
        const url = URL.createObjectURL(blob);
        // @ts-ignore
        const a = document.createElement('a');
        a.href = url;
        a.download = `${project.name}_${Date.now()}.json`;
        a.click();
        // @ts-ignore
        URL.revokeObjectURL(url);

        return {
          success: true,
          message: 'JSON exported successfully',
        };
      }

      // Mobile: save to file system and share
      const fileUri = `${FileSystem.documentDirectory}${project.name}_${Date.now()}.json`;
      await FileSystem.writeAsStringAsync(fileUri, jsonString);

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri, {
          mimeType: 'application/json',
          dialogTitle: `${project.name}.json`,
        });
      }

      return {
        success: true,
        message: 'JSON exported successfully',
        uri: fileUri,
      };
    } catch (error) {
      console.error('Error exporting to JSON:', error);
      return {
        success: false,
        message: 'Failed to export JSON',
      };
    }
  }

  /**
   * Import project from JSON
   */
  async importFromJSON(jsonData: string): Promise<{ success: boolean; message: string; projectId?: string }> {
    try {
      const data: ExportData = JSON.parse(jsonData);

      // Validate data structure
      if (!data.project || !data.questions || !data.answers) {
        return {
          success: false,
          message: 'Invalid JSON format',
        };
      }

      // Create new project (generate new ID to avoid conflicts)
      const newProject = await this.projectRepo.create({
        name: `${data.project.name} (Imported)`,
        type: data.project.type,
        language: data.project.language,
        userId: data.project.userId,
      });

      // Import questions
      for (const question of data.questions) {
        await this.questionRepo.create({
          projectId: newProject.id,
          section: question.section,
          text: question.text,
          order: question.order,
          language: question.language,
          type: question.type,
        });
      }

      // Import answers (need to map question IDs)
      for (const answer of data.answers) {
        const question = await this.questionRepo.findByProject(newProject.id);
        const matchingQuestion = question.find(q => q.text === answer.questionId); // Match by text for now

        if (matchingQuestion) {
          await this.answerRepo.create({
            projectId: newProject.id,
            questionId: matchingQuestion.id,
            text: answer.text,
            author: answer.author,
            eventDate: answer.eventDate,
          });
        }
      }

      return {
        success: true,
        message: 'Project imported successfully',
        projectId: newProject.id,
      };
    } catch (error) {
      console.error('Error importing from JSON:', error);
      return {
        success: false,
        message: 'Failed to import project',
      };
    }
  }

  /**
   * Generate HTML content for PDF
   */
  private generateHTML(project: Project, questions: Question[], answers: Answer[]): string {
    const answersMap = new Map(answers.map(a => [a.questionId, a]));

    const answeredQuestions = questions
      .filter(q => answersMap.has(q.id))
      .map(q => {
        const answer = answersMap.get(q.id)!;
        return `
          <div class="question-block">
            <p class="question"><strong>P:</strong> ${q.text}</p>
            <p class="answer"><strong>R:</strong> ${answer.text}</p>
            ${answer.author ? `<p class="metadata">Por: ${answer.author}</p>` : ''}
            ${answer.eventDate ? `<p class="metadata">Fecha: ${new Date(answer.eventDate).toLocaleDateString()}</p>` : ''}
          </div>
        `;
      })
      .join('');

    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
              line-height: 1.6;
              color: #333;
            }
            h1 {
              color: #2563eb;
              margin-bottom: 10px;
              font-size: 32px;
            }
            .subtitle {
              color: #666;
              margin-bottom: 40px;
              font-size: 14px;
            }
            .question-block {
              margin-bottom: 30px;
              padding-bottom: 20px;
              border-bottom: 1px solid #e5e7eb;
            }
            .question {
              font-size: 16px;
              color: #1f2937;
              margin-bottom: 10px;
            }
            .answer {
              font-size: 14px;
              color: #4b5563;
              padding-left: 20px;
              margin-bottom: 8px;
            }
            .metadata {
              font-size: 12px;
              color: #9ca3af;
              padding-left: 20px;
              margin: 4px 0;
            }
            .footer {
              margin-top: 60px;
              text-align: center;
              color: #9ca3af;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <h1>${project.name}</h1>
          <p class="subtitle">Exportado el ${new Date().toLocaleDateString()} • ${answers.length} respuestas</p>
          ${answeredQuestions}
          <div class="footer">
            <p>Generado con Cuéntame Tu Historia</p>
          </div>
        </body>
      </html>
    `;
  }
}
