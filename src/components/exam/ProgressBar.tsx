"use client";

import { useExamStore } from "@/lib/store";

export function ProgressBar() {
  const exam = useExamStore((state) => state.exam);
  const currentSectionIndex = useExamStore(
    (state) => state.currentSectionIndex,
  );
  const currentQuestionIndex = useExamStore(
    (state) => state.currentQuestionIndex,
  );
  const answers = useExamStore((state) => state.answers);
  const section = exam?.sections[currentSectionIndex];

  if (!section) return null;

  const totalInSection = section.questions.length;
  const progress = ((currentQuestionIndex + 1) / totalInSection) * 100;
  const questionIds =
    exam?.sections.flatMap((examSection) =>
      examSection.questions.map((question) => question.id),
    ) ?? [];
  const globalTotal = questionIds.length;
  const globalAnswered = questionIds.filter((questionId) =>
    Boolean(answers[questionId]),
  ).length;

  return (
    <div className="w-full flex items-center gap-3">
      <div className="flex-1 h-2 bg-surface-container-high rounded-full overflow-hidden">
        <div
          className="h-full bg-secondary rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-label-bold font-semibold text-on-surface-variant whitespace-nowrap">
        Pregunta {currentQuestionIndex + 1} de {totalInSection}
      </span>
      <span className="text-label-bold font-semibold text-on-surface-variant whitespace-nowrap hidden sm:block">
        ({globalAnswered}/{globalTotal} total)
      </span>
    </div>
  );
}
