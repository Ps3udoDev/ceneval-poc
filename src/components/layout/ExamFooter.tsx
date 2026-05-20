"use client";

import { useExamStore } from "@/lib/store";

export function ExamFooter() {
  const {
    exam,
    prevQuestion,
    nextQuestion,
    finishSection,
    currentSectionIndex,
    currentQuestionIndex,
    getCurrentSection,
  } = useExamStore();
  const section = getCurrentSection();
  const isFirst = currentQuestionIndex === 0;
  const isLast = section
    ? currentQuestionIndex === section.questions.length - 1
    : false;
  const isLastSection = exam
    ? currentSectionIndex === exam.sections.length - 1
    : false;
  const primaryLabel = isLast
    ? isLastSection
      ? "Finalizar examen"
      : "Siguiente sección"
    : "Siguiente";
  const handlePrimaryAction = () => {
    if (isLast) {
      finishSection();
      return;
    }
    nextQuestion();
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 md:left-72 z-40 bg-surface-container-lowest shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] border-t border-outline-variant px-3 sm:px-4 md:px-6 py-3">
      <div className="mx-auto flex w-full max-w-[920px] items-center justify-between gap-3">
        <div className="hidden lg:block text-sm text-on-surface-variant">
          &copy; 2025 CENEVAL - Centro Nacional de Evaluación para la Educación
          Superior
        </div>
        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={prevQuestion}
            disabled={isFirst}
            className="min-w-0 justify-center text-primary border border-primary px-3 sm:px-4 py-2 rounded-lg text-label-bold font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined text-sm">
              chevron_left
            </span>
            <span className="truncate">Anterior</span>
          </button>
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="min-w-0 justify-center bg-primary text-on-primary px-3 sm:px-6 py-2 rounded-lg text-label-bold font-semibold hover:bg-primary-container active:scale-95 transition-all flex items-center gap-2 shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="truncate">{primaryLabel}</span>
            <span className="material-symbols-outlined text-sm">
              {isLast && isLastSection ? "task_alt" : "chevron_right"}
            </span>
          </button>
          <button
            type="button"
            onClick={finishSection}
            className="text-on-surface-variant text-label-bold font-semibold hover:bg-surface-container px-3 py-2 rounded-lg transition-colors hidden sm:block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            Terminar sección
          </button>
        </div>
      </div>
    </footer>
  );
}
