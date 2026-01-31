import { Section } from '@domain/types/enums';

export interface NativeQuestion {
  id: string;
  section: Section;
  order: number;
  text: {
    es: string;
    en: string;
  };
}

/**
 * Predefined questions for the "Tell Me Your Story" book
 * 5 sections × 10 questions each = 50 total questions
 */
export const NATIVE_QUESTIONS: NativeQuestion[] = [
  // CHILDHOOD (10 questions)
  {
    id: 'childhood_01',
    section: Section.CHILDHOOD,
    order: 1,
    text: {
      es: '¿Dónde naciste y en qué fecha?',
      en: 'Where and when were you born?',
    },
  },
  {
    id: 'childhood_02',
    section: Section.CHILDHOOD,
    order: 2,
    text: {
      es: '¿Cuál es tu primer recuerdo de la infancia?',
      en: 'What is your earliest childhood memory?',
    },
  },
  {
    id: 'childhood_03',
    section: Section.CHILDHOOD,
    order: 3,
    text: {
      es: '¿Cómo era la casa donde creciste?',
      en: 'What was the house you grew up in like?',
    },
  },
  {
    id: 'childhood_04',
    section: Section.CHILDHOOD,
    order: 4,
    text: {
      es: '¿Cuál era tu juguete o juego favorito?',
      en: 'What was your favorite toy or game?',
    },
  },
  {
    id: 'childhood_05',
    section: Section.CHILDHOOD,
    order: 5,
    text: {
      es: '¿Qué travesuras recuerdas haber hecho?',
      en: 'What mischief do you remember getting into?',
    },
  },
  {
    id: 'childhood_06',
    section: Section.CHILDHOOD,
    order: 6,
    text: {
      es: '¿Cómo eran tus padres o tutores?',
      en: 'What were your parents or guardians like?',
    },
  },
  {
    id: 'childhood_07',
    section: Section.CHILDHOOD,
    order: 7,
    text: {
      es: '¿Tuviste hermanos o hermanas? ¿Cómo era tu relación con ellos?',
      en: 'Did you have siblings? What was your relationship like with them?',
    },
  },
  {
    id: 'childhood_08',
    section: Section.CHILDHOOD,
    order: 8,
    text: {
      es: '¿Cuál era tu comida favorita de niño/a?',
      en: 'What was your favorite food as a child?',
    },
  },
  {
    id: 'childhood_09',
    section: Section.CHILDHOOD,
    order: 9,
    text: {
      es: '¿Recuerdas alguna celebración especial de tu infancia?',
      en: 'Do you remember any special celebration from your childhood?',
    },
  },
  {
    id: 'childhood_10',
    section: Section.CHILDHOOD,
    order: 10,
    text: {
      es: '¿Qué querías ser cuando fueras grande?',
      en: 'What did you want to be when you grew up?',
    },
  },

  // ADOLESCENCE (10 questions)
  {
    id: 'adolescence_01',
    section: Section.ADOLESCENCE,
    order: 1,
    text: {
      es: '¿Cómo fue tu experiencia en la escuela secundaria?',
      en: 'What was your high school experience like?',
    },
  },
  {
    id: 'adolescence_02',
    section: Section.ADOLESCENCE,
    order: 2,
    text: {
      es: '¿Quién fue tu mejor amigo/a en la adolescencia?',
      en: 'Who was your best friend during adolescence?',
    },
  },
  {
    id: 'adolescence_03',
    section: Section.ADOLESCENCE,
    order: 3,
    text: {
      es: '¿Cuál fue tu primer amor o enamoramiento?',
      en: 'What was your first love or crush?',
    },
  },
  {
    id: 'adolescence_04',
    section: Section.ADOLESCENCE,
    order: 4,
    text: {
      es: '¿Qué música o artistas te gustaban en esa época?',
      en: 'What music or artists did you like at that time?',
    },
  },
  {
    id: 'adolescence_05',
    section: Section.ADOLESCENCE,
    order: 5,
    text: {
      es: '¿Practicaste algún deporte o actividad extracurricular?',
      en: 'Did you play any sports or extracurricular activities?',
    },
  },
  {
    id: 'adolescence_06',
    section: Section.ADOLESCENCE,
    order: 6,
    text: {
      es: '¿Cuál fue el momento más rebelde de tu adolescencia?',
      en: 'What was the most rebellious moment of your adolescence?',
    },
  },
  {
    id: 'adolescence_07',
    section: Section.ADOLESCENCE,
    order: 7,
    text: {
      es: '¿Cómo era tu estilo de vestir?',
      en: 'What was your style of dressing?',
    },
  },
  {
    id: 'adolescence_08',
    section: Section.ADOLESCENCE,
    order: 8,
    text: {
      es: '¿Qué lección importante aprendiste en tu adolescencia?',
      en: 'What important lesson did you learn during your adolescence?',
    },
  },
  {
    id: 'adolescence_09',
    section: Section.ADOLESCENCE,
    order: 9,
    text: {
      es: '¿Tuviste tu primer trabajo? ¿Cuál fue?',
      en: 'Did you have your first job? What was it?',
    },
  },
  {
    id: 'adolescence_10',
    section: Section.ADOLESCENCE,
    order: 10,
    text: {
      es: '¿Cómo cambió tu relación con tus padres durante la adolescencia?',
      en: 'How did your relationship with your parents change during adolescence?',
    },
  },

  // YOUTH (10 questions)
  {
    id: 'youth_01',
    section: Section.YOUTH,
    order: 1,
    text: {
      es: '¿Fuiste a la universidad o comenzaste a trabajar?',
      en: 'Did you go to college or start working?',
    },
  },
  {
    id: 'youth_02',
    section: Section.YOUTH,
    order: 2,
    text: {
      es: '¿Cuál fue tu primer gran logro profesional o académico?',
      en: 'What was your first major professional or academic achievement?',
    },
  },
  {
    id: 'youth_03',
    section: Section.YOUTH,
    order: 3,
    text: {
      es: '¿Conociste a tu pareja o esposo/a? ¿Cómo fue?',
      en: 'Did you meet your partner or spouse? How was it?',
    },
  },
  {
    id: 'youth_04',
    section: Section.YOUTH,
    order: 4,
    text: {
      es: '¿Cuál fue el viaje más memorable de tu juventud?',
      en: 'What was the most memorable trip of your youth?',
    },
  },
  {
    id: 'youth_05',
    section: Section.YOUTH,
    order: 5,
    text: {
      es: '¿Qué retos o dificultades enfrentaste en esta etapa?',
      en: 'What challenges or difficulties did you face at this stage?',
    },
  },
  {
    id: 'youth_06',
    section: Section.YOUTH,
    order: 6,
    text: {
      es: '¿Cuál fue tu mayor aventura o experiencia emocionante?',
      en: 'What was your greatest adventure or exciting experience?',
    },
  },
  {
    id: 'youth_07',
    section: Section.YOUTH,
    order: 7,
    text: {
      es: '¿Qué decisión importante tomaste que cambió tu vida?',
      en: 'What important decision did you make that changed your life?',
    },
  },
  {
    id: 'youth_08',
    section: Section.YOUTH,
    order: 8,
    text: {
      es: '¿Cuál era tu mayor sueño o aspiración?',
      en: 'What was your biggest dream or aspiration?',
    },
  },
  {
    id: 'youth_09',
    section: Section.YOUTH,
    order: 9,
    text: {
      es: '¿Quién fue tu mayor influencia o mentor en esos años?',
      en: 'Who was your greatest influence or mentor during those years?',
    },
  },
  {
    id: 'youth_10',
    section: Section.YOUTH,
    order: 10,
    text: {
      es: '¿Qué evento histórico o cultural te marcó más?',
      en: 'What historical or cultural event impacted you the most?',
    },
  },

  // ADULTHOOD (10 questions)
  {
    id: 'adulthood_01',
    section: Section.ADULTHOOD,
    order: 1,
    text: {
      es: '¿Formaste una familia? ¿Cómo fue esa experiencia?',
      en: 'Did you start a family? What was that experience like?',
    },
  },
  {
    id: 'adulthood_02',
    section: Section.ADULTHOOD,
    order: 2,
    text: {
      es: '¿Cuál ha sido tu mayor logro profesional?',
      en: 'What has been your greatest professional achievement?',
    },
  },
  {
    id: 'adulthood_03',
    section: Section.ADULTHOOD,
    order: 3,
    text: {
      es: '¿Cómo ha evolucionado tu carrera o trabajo a lo largo de los años?',
      en: 'How has your career or work evolved over the years?',
    },
  },
  {
    id: 'adulthood_04',
    section: Section.ADULTHOOD,
    order: 4,
    text: {
      es: '¿Qué momentos difíciles has superado en tu vida adulta?',
      en: 'What difficult moments have you overcome in your adult life?',
    },
  },
  {
    id: 'adulthood_05',
    section: Section.ADULTHOOD,
    order: 5,
    text: {
      es: '¿Cuál es el mayor sacrificio que has hecho por tu familia?',
      en: 'What is the greatest sacrifice you have made for your family?',
    },
  },
  {
    id: 'adulthood_06',
    section: Section.ADULTHOOD,
    order: 6,
    text: {
      es: '¿Qué tradiciones familiares has creado o mantenido?',
      en: 'What family traditions have you created or maintained?',
    },
  },
  {
    id: 'adulthood_07',
    section: Section.ADULTHOOD,
    order: 7,
    text: {
      es: '¿Cuál ha sido el momento más orgulloso de tu vida?',
      en: 'What has been the proudest moment of your life?',
    },
  },
  {
    id: 'adulthood_08',
    section: Section.ADULTHOOD,
    order: 8,
    text: {
      es: '¿Qué hobbies o pasatiempos has desarrollado?',
      en: 'What hobbies or pastimes have you developed?',
    },
  },
  {
    id: 'adulthood_09',
    section: Section.ADULTHOOD,
    order: 9,
    text: {
      es: '¿Cómo has equilibrado trabajo y vida personal?',
      en: 'How have you balanced work and personal life?',
    },
  },
  {
    id: 'adulthood_10',
    section: Section.ADULTHOOD,
    order: 10,
    text: {
      es: '¿Qué lección de vida has aprendido que quieras compartir?',
      en: 'What life lesson have you learned that you want to share?',
    },
  },

  // REFLECTION (10 questions)
  {
    id: 'reflection_01',
    section: Section.REFLECTION,
    order: 1,
    text: {
      es: '¿Qué consejo le darías a tu yo más joven?',
      en: 'What advice would you give to your younger self?',
    },
  },
  {
    id: 'reflection_02',
    section: Section.REFLECTION,
    order: 2,
    text: {
      es: '¿Cuáles han sido los momentos más felices de tu vida?',
      en: 'What have been the happiest moments of your life?',
    },
  },
  {
    id: 'reflection_03',
    section: Section.REFLECTION,
    order: 3,
    text: {
      es: '¿Hay algo que te hubiera gustado hacer diferente?',
      en: 'Is there anything you would have liked to do differently?',
    },
  },
  {
    id: 'reflection_04',
    section: Section.REFLECTION,
    order: 4,
    text: {
      es: '¿Qué valores son los más importantes para ti?',
      en: 'What values are most important to you?',
    },
  },
  {
    id: 'reflection_05',
    section: Section.REFLECTION,
    order: 5,
    text: {
      es: '¿Qué legado te gustaría dejar?',
      en: 'What legacy would you like to leave?',
    },
  },
  {
    id: 'reflection_06',
    section: Section.REFLECTION,
    order: 6,
    text: {
      es: '¿Cómo definirías el éxito en la vida?',
      en: 'How would you define success in life?',
    },
  },
  {
    id: 'reflection_07',
    section: Section.REFLECTION,
    order: 7,
    text: {
      es: '¿Qué te gustaría que tus hijos o nietos sepan sobre ti?',
      en: 'What would you like your children or grandchildren to know about you?',
    },
  },
  {
    id: 'reflection_08',
    section: Section.REFLECTION,
    order: 8,
    text: {
      es: '¿Cuál ha sido tu mayor aprendizaje en la vida?',
      en: 'What has been your greatest learning in life?',
    },
  },
  {
    id: 'reflection_09',
    section: Section.REFLECTION,
    order: 9,
    text: {
      es: '¿Qué te hace sentir más agradecido/a?',
      en: 'What makes you feel most grateful?',
    },
  },
  {
    id: 'reflection_10',
    section: Section.REFLECTION,
    order: 10,
    text: {
      es: 'Si pudieras describir tu vida en una palabra, ¿cuál sería?',
      en: 'If you could describe your life in one word, what would it be?',
    },
  },
];
