import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ExamDefinition, Question, Section } from "@/types/exam";

interface ExamStore {
  // Data
  exam: ExamDefinition | null;

  // Progress
  currentSectionIndex: number;
  currentQuestionIndex: number;
  answers: Record<string, string>;
  marked: string[];
  finishedSections: string[];
  timeLeft: number;
  isCompleted: boolean;

  // Actions
  loadExam: (exam: ExamDefinition) => void;
  selectOption: (questionId: string, optionId: string) => void;
  toggleMark: (questionId: string) => void;
  goToQuestion: (sectionIndex: number, questionIndex: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  tick: () => void;
  finishSection: () => void;
  completeExam: () => void;
  reset: () => void;

  // Helpers
  getCurrentSection: () => Section | null;
  getCurrentQuestion: () => Question | null;
  getScore: () => { score: number; maxScore: number; percentage: number };
  getTotalQuestions: () => number;
  getAnsweredCount: () => number;
  getMarkedCount: () => number;
  isSectionFinished: (sectionId: string) => boolean;
}

const initialState = {
  exam: null,
  currentSectionIndex: 0,
  currentQuestionIndex: 0,
  answers: {},
  marked: [],
  finishedSections: [],
  timeLeft: 0,
  isCompleted: false,
};

export const useExamStore = create<ExamStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      loadExam: (exam) => {
        // Always reset progress when explicitly starting an exam from instructions.
        // If user refreshes during exam, Zustand persist middleware restores state automatically.
        set({
          exam,
          currentSectionIndex: 0,
          currentQuestionIndex: 0,
          answers: {},
          marked: [],
          finishedSections: [],
          timeLeft: exam.sections[0]?.timeLimitSeconds ?? 0,
          isCompleted: false,
        });
      },

      selectOption: (questionId, optionId) => {
        set((state) => ({
          answers: { ...state.answers, [questionId]: optionId },
        }));
      },

      toggleMark: (questionId) => {
        set((state) => {
          const marked = new Set(state.marked);
          if (marked.has(questionId)) {
            marked.delete(questionId);
          } else {
            marked.add(questionId);
          }
          return { marked: Array.from(marked) };
        });
      },

      goToQuestion: (sectionIndex, questionIndex) => {
        const { exam, finishedSections } = get();
        if (!exam) return;
        const section = exam.sections[sectionIndex];
        if (!section) return;
        if (finishedSections.includes(section.id)) return;

        const _prevSection = exam.sections[get().currentSectionIndex];
        const isSameSection = sectionIndex === get().currentSectionIndex;

        set({
          currentSectionIndex: sectionIndex,
          currentQuestionIndex: questionIndex,
          // Reset timer only when entering a new unfinished section for the first time
          timeLeft: isSameSection
            ? get().timeLeft
            : finishedSections.includes(section.id)
              ? 0
              : section.timeLimitSeconds,
        });
      },

      nextQuestion: () => {
        const { exam, currentSectionIndex, currentQuestionIndex } = get();
        if (!exam) return;
        const section = exam.sections[currentSectionIndex];
        if (!section) return;

        if (currentQuestionIndex < section.questions.length - 1) {
          set({ currentQuestionIndex: currentQuestionIndex + 1 });
        } else if (currentSectionIndex < exam.sections.length - 1) {
          // Auto advance to next section? No, let user finish manually or by timer
          // Just stay on last question
        }
      },

      prevQuestion: () => {
        const { currentQuestionIndex } = get();
        if (currentQuestionIndex > 0) {
          set({ currentQuestionIndex: currentQuestionIndex - 1 });
        }
      },

      tick: () => {
        set((state) => {
          if (state.isCompleted || state.timeLeft <= 0) return state;
          const newTime = state.timeLeft - 1;
          if (newTime <= 0) {
            // Auto finish section when timer reaches 0
            const section = state.exam?.sections[state.currentSectionIndex];
            if (section) {
              const finished = new Set(state.finishedSections);
              finished.add(section.id);
              const nextSectionIndex = state.currentSectionIndex + 1;
              const isLastSection =
                nextSectionIndex >= (state.exam?.sections.length ?? 0);
              if (isLastSection) {
                return {
                  timeLeft: 0,
                  finishedSections: Array.from(finished),
                  isCompleted: true,
                };
              }
              const nextSection = state.exam?.sections[nextSectionIndex];
              return {
                timeLeft: nextSection?.timeLimitSeconds ?? 0,
                currentSectionIndex: nextSectionIndex,
                currentQuestionIndex: 0,
                finishedSections: Array.from(finished),
              };
            }
          }
          return { timeLeft: newTime };
        });
      },

      finishSection: () => {
        const { exam, currentSectionIndex, finishedSections } = get();
        if (!exam) return;
        const section = exam.sections[currentSectionIndex];
        if (!section) return;

        const finished = new Set(finishedSections);
        finished.add(section.id);
        const nextSectionIndex = currentSectionIndex + 1;
        const isLastSection = nextSectionIndex >= exam.sections.length;

        if (isLastSection) {
          set({
            finishedSections: Array.from(finished),
            isCompleted: true,
            timeLeft: 0,
          });
        } else {
          const nextSection = exam.sections[nextSectionIndex];
          set({
            currentSectionIndex: nextSectionIndex,
            currentQuestionIndex: 0,
            finishedSections: Array.from(finished),
            timeLeft: nextSection?.timeLimitSeconds ?? 0,
          });
        }
      },

      completeExam: () => {
        set({ isCompleted: true, timeLeft: 0 });
      },

      reset: () => {
        localStorage.removeItem("exam-storage");
        set(initialState);
      },

      getCurrentSection: () => {
        const { exam, currentSectionIndex } = get();
        return exam?.sections[currentSectionIndex] ?? null;
      },

      getCurrentQuestion: () => {
        const { exam, currentSectionIndex, currentQuestionIndex } = get();
        return (
          exam?.sections[currentSectionIndex]?.questions[
            currentQuestionIndex
          ] ?? null
        );
      },

      getScore: () => {
        const { exam, answers } = get();
        if (!exam) return { score: 0, maxScore: 0, percentage: 0 };

        let score = 0;
        let maxScore = 0;

        for (const section of exam.sections) {
          for (const question of section.questions) {
            maxScore += question.value;
            const selectedOptionId = answers[question.id];
            if (selectedOptionId === question.correctOptionId) {
              score += question.value;
            }
          }
        }

        const percentage = maxScore > 0 ? (score / maxScore) * 100 : 0;
        return {
          score,
          maxScore,
          percentage: Math.round(percentage * 100) / 100,
        };
      },

      getTotalQuestions: () => {
        const { exam } = get();
        if (!exam) return 0;
        return exam.sections.reduce(
          (acc, section) => acc + section.questions.length,
          0,
        );
      },

      getAnsweredCount: () => {
        return Object.keys(get().answers).length;
      },

      getMarkedCount: () => {
        return get().marked.length;
      },

      isSectionFinished: (sectionId) => {
        return get().finishedSections.includes(sectionId);
      },
    }),
    {
      name: "exam-storage",
      partialize: (state) => ({
        exam: state.exam,
        currentSectionIndex: state.currentSectionIndex,
        currentQuestionIndex: state.currentQuestionIndex,
        answers: state.answers,
        marked: state.marked,
        finishedSections: state.finishedSections,
        timeLeft: state.timeLeft,
        isCompleted: state.isCompleted,
      }),
    },
  ),
);
