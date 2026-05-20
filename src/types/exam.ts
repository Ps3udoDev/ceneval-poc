export interface ExamDefinition {
  id: string;
  title: string;
  subtitle: string;
  instructions: InstructionBlock[];
  sections: Section[];
}

export interface InstructionBlock {
  title: string;
  icon: string;
  items: string[];
}

export interface Section {
  id: string;
  title: string;
  icon: string;
  timeLimitSeconds: number;
  questions: Question[];
}

export interface Question {
  id: string;
  number: number;
  text: string;
  value: number;
  options: Option[];
  correctOptionId: string;
}

export interface Option {
  id: string;
  label: string;
  text: string;
}

// State types
export interface ExamProgress {
  currentSectionIndex: number;
  currentQuestionIndex: number;
  answers: Record<string, string>; // questionId -> optionId
  marked: string[]; // questionIds
  timeLeft: number; // seconds for current section
  isCompleted: boolean;
  finishedSections: string[]; // sectionIds that cannot be returned to
}
