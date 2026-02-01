import { ProjectRepository } from '@data/repositories/ProjectRepository';
import { QuestionRepository } from '@data/repositories/QuestionRepository';
import { AnswerRepository } from '@data/repositories/AnswerRepository';
import { LicenseService } from '@infrastructure/services/LicenseService';
import { SeedService } from '@infrastructure/services/SeedService';
import { Project, CreateProjectDto, UpdateProjectDto } from '@domain/models/Project';
import { ProjectType } from '@domain/types/enums';

export class ProjectService {
  private projectRepo: ProjectRepository;
  private questionRepo: QuestionRepository;
  private answerRepo: AnswerRepository;
  private licenseService: LicenseService;
  private seedService: SeedService;

  constructor() {
    this.projectRepo = new ProjectRepository();
    this.questionRepo = new QuestionRepository();
    this.answerRepo = new AnswerRepository();
    this.licenseService = new LicenseService();
    this.seedService = new SeedService();
  }

  /**
   * Creates a new project
   * Validates license limits and seeds native questions
   */
  async createProject(dto: CreateProjectDto): Promise<{ success: boolean; message: string; project?: Project }> {
    try {
      // Check license limit
      const canCreate = await this.checkProjectLimit();
      if (!canCreate.allowed) {
        return {
          success: false,
          message: canCreate.message,
        };
      }

      // Validate input
      if (!dto.name || dto.name.trim().length === 0) {
        return {
          success: false,
          message: 'El nombre del proyecto es requerido',
        };
      }

      if (dto.name.trim().length < 3) {
        return {
          success: false,
          message: 'El nombre debe tener al menos 3 caracteres',
        };
      }

      if (dto.name.trim().length > 100) {
        return {
          success: false,
          message: 'El nombre no puede exceder 100 caracteres',
        };
      }

      // Create project
      const project = await this.projectRepo.create(dto);

      // Seed native questions for this project
      // Convert 'es-ES' to 'es', 'en-US' to 'en'
      const seedLang = dto.language?.startsWith('es') ? 'es' : 'en';
      await this.seedService.seedNativeQuestions(project.id, seedLang);

      return {
        success: true,
        message: 'Proyecto creado exitosamente',
        project,
      };
    } catch (error) {
      console.error('Error creating project:', error);
      return {
        success: false,
        message: 'Error al crear el proyecto. Por favor intenta de nuevo.',
      };
    }
  }

  /**
   * Updates an existing project
   */
  async updateProject(id: string, dto: UpdateProjectDto): Promise<{ success: boolean; message: string; project?: Project }> {
    try {
      // Check if user can edit
      const canEdit = await this.licenseService.canEdit();
      if (!canEdit) {
        return {
          success: false,
          message: 'Tu licencia no permite editar proyectos. Por favor, renueva tu suscripción.',
        };
      }

      // Validate input
      if (dto.name !== undefined) {
        if (!dto.name || dto.name.trim().length === 0) {
          return {
            success: false,
            message: 'El nombre del proyecto es requerido',
          };
        }

        if (dto.name.trim().length < 3) {
          return {
            success: false,
            message: 'El nombre debe tener al menos 3 caracteres',
          };
        }

        if (dto.name.trim().length > 100) {
          return {
            success: false,
            message: 'El nombre no puede exceder 100 caracteres',
          };
        }
      }

      // Check if project exists
      const existing = await this.projectRepo.findById(id);
      if (!existing) {
        return {
          success: false,
          message: 'Proyecto no encontrado',
        };
      }

      // Update project
      const project = await this.projectRepo.update(id, dto);

      return {
        success: true,
        message: 'Proyecto actualizado exitosamente',
        project: project || undefined,
      };
    } catch (error) {
      console.error('Error updating project:', error);
      return {
        success: false,
        message: 'Error al actualizar el proyecto. Por favor intenta de nuevo.',
      };
    }
  }

  /**
   * Deletes a project and all related data
   */
  async deleteProject(id: string): Promise<{ success: boolean; message: string }> {
    try {
      // Check if user can edit
      const canEdit = await this.licenseService.canEdit();
      if (!canEdit) {
        return {
          success: false,
          message: 'Tu licencia no permite eliminar proyectos. Por favor, renueva tu suscripción.',
        };
      }

      // Check if project exists
      const existing = await this.projectRepo.findById(id);
      if (!existing) {
        return {
          success: false,
          message: 'Proyecto no encontrado',
        };
      }

      // Delete project (cascade will handle related data)
      await this.projectRepo.delete(id);

      return {
        success: true,
        message: 'Proyecto eliminado exitosamente',
      };
    } catch (error) {
      console.error('Error deleting project:', error);
      return {
        success: false,
        message: 'Error al eliminar el proyecto. Por favor intenta de nuevo.',
      };
    }
  }

  /**
   * Gets all projects for the current user
   */
  async getProjects(userId: string): Promise<Project[]> {
    try {
      return await this.projectRepo.findAll(userId);
    } catch (error) {
      console.error('Error fetching projects:', error);
      return [];
    }
  }

  /**
   * Gets a single project by ID
   */
  async getProject(id: string): Promise<Project | null> {
    try {
      return await this.projectRepo.findById(id);
    } catch (error) {
      console.error('Error fetching project:', error);
      return null;
    }
  }

  /**
   * Checks if user can create more projects based on license
   */
  async checkProjectLimit(): Promise<{ allowed: boolean; message: string; current: number; max: number | null }> {
    try {
      // Get license status
      const licenseStatus = await this.licenseService.checkLicense();

      // Blocked users cannot create projects
      if (licenseStatus.status === 'blocked') {
        return {
          allowed: false,
          message: 'Tu prueba gratuita ha expirado. Por favor, desbloquea la aplicación para continuar.',
          current: 0,
          max: 0,
        };
      }

      // Get current project count
      const currentCount = await this.projectRepo.count();

      // Check if user can create more projects
      const canCreate = await this.licenseService.canCreateProject(currentCount);

      if (!canCreate) {
        if (licenseStatus.status === 'trial') {
          return {
            allowed: false,
            message: 'Has alcanzado el límite de 1 proyecto en la prueba gratuita. Desbloquea la aplicación para crear proyectos ilimitados.',
            current: currentCount,
            max: 1,
          };
        } else {
          return {
            allowed: false,
            message: 'Has alcanzado el límite de proyectos.',
            current: currentCount,
            max: null,
          };
        }
      }

      return {
        allowed: true,
        message: 'Puedes crear un nuevo proyecto',
        current: currentCount,
        max: licenseStatus.status === 'trial' ? 1 : null,
      };
    } catch (error) {
      console.error('Error checking project limit:', error);
      return {
        allowed: false,
        message: 'Error al verificar el límite de proyectos',
        current: 0,
        max: 0,
      };
    }
  }

  /**
   * Gets project statistics (total questions, answered questions, progress)
   */
  async getProjectStats(projectId: string): Promise<{
    totalQuestions: number;
    answeredQuestions: number;
    progress: number;
  }> {
    try {
      // Get all questions for this project
      const allQuestions = await this.questionRepo.findByProject(projectId);
      const totalQuestions = allQuestions.length;

      // Count answered questions
      let answeredCount = 0;
      for (const question of allQuestions) {
        // Note: isQuestionAnswered takes questionId only, checks if ANY answer exists for that question
        const isAnswered = await this.answerRepo.isQuestionAnswered(question.id);
        if (isAnswered) {
          answeredCount++;
        }
      }

      const progress = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;

      return {
        totalQuestions,
        answeredQuestions: answeredCount,
        progress,
      };
    } catch (error) {
      console.error('Error getting project stats:', error);
      return {
        totalQuestions: 0,
        answeredQuestions: 0,
        progress: 0,
      };
    }
  }

  /**
   * Gets statistics by section for a project
   */
  async getSectionProgress(projectId: string): Promise<Array<{
    section: string;
    totalQuestions: number;
    answeredQuestions: number;
  }>> {
    try {
      const project = await this.projectRepo.findById(projectId);
      if (!project) {
        return [];
      }

      const stats: Array<{
        section: string;
        totalQuestions: number;
        answeredQuestions: number;
      }> = [];

      // Get all sections
      const sections = ['childhood', 'adolescence', 'youth', 'adulthood', 'reflection'];
      
      // Get project language for native questions
      const lang = project.language?.startsWith('es') ? 'es' : 'en';
      
      for (const section of sections) {
        // Get questions for this section (native + custom)
        const questions = await this.questionRepo.findBySection(section as any, projectId, lang);
        const totalQuestions = questions.length;

        // Count answered questions in this section
        let answeredCount = 0;
        for (const question of questions) {
          const isAnswered = await this.answerRepo.isQuestionAnswered(question.id);
          if (isAnswered) {
            answeredCount++;
          }
        }

        stats.push({
          section,
          totalQuestions,
          answeredQuestions: answeredCount,
        });
      }

      return stats;
    } catch (error) {
      console.error('Error getting section progress:', error);
      return [];
    }
  }

  /**
   * Gets the display name for a project type
   */
  getProjectTypeName(type: ProjectType, language: string = 'es-ES'): string {
    const names: Record<ProjectType, { 'es-ES': string; 'en-US': string }> = {
      [ProjectType.MOTHER]: { 'es-ES': 'Madre', 'en-US': 'Mother' },
      [ProjectType.FATHER]: { 'es-ES': 'Padre', 'en-US': 'Father' },
      [ProjectType.GRANDFATHER]: { 'es-ES': 'Abuelo', 'en-US': 'Grandfather' },
      [ProjectType.GRANDMOTHER]: { 'es-ES': 'Abuela', 'en-US': 'Grandmother' },
      [ProjectType.SELF]: { 'es-ES': 'Yo mismo', 'en-US': 'Myself' },
      [ProjectType.OTHER]: { 'es-ES': 'Otro', 'en-US': 'Other' },
    };

    const lang = language === 'en-US' ? 'en-US' : 'es-ES';
    return names[type][lang] || type;
  }
}
