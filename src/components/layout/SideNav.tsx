"use client";

import { useExamStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SideNav() {
  const { exam, currentSectionIndex, goToQuestion, finishedSections } =
    useExamStore();

  if (!exam) return null;

  return (
    <nav className="hidden md:flex fixed left-0 top-0 h-full w-72 bg-surface-container-low border-r border-outline-variant pt-16 flex-col">
      {/* Student Profile */}
      <div className="p-4 border-b border-outline-variant flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary-container flex items-center justify-center text-on-primary font-bold text-sm">
          JP
        </div>
        <div>
          <h2 className="text-label-bold font-semibold text-primary">
            Juan Pérez
          </h2>
          <p className="text-body-md text-on-surface-variant text-sm">
            ID: 2025-00421
          </p>
        </div>
      </div>

      {/* Section Tabs */}
      <div className="p-3 flex flex-col gap-1.5">
        {exam.sections.map((section, idx) => {
          const isActive = idx === currentSectionIndex;
          const isFinished = finishedSections.includes(section.id);
          return (
            <button
              type="button"
              key={section.id}
              onClick={() => {
                if (!isFinished) goToQuestion(idx, 0);
              }}
              disabled={isFinished}
              className={cn(
                "flex items-center gap-3 p-2.5 rounded-lg transition-all text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
                isActive
                  ? "bg-secondary-container text-on-secondary-container font-bold"
                  : isFinished
                    ? "text-surface-dim cursor-not-allowed opacity-50"
                    : "text-on-surface-variant hover:bg-surface-container-highest",
              )}
            >
              <span className="material-symbols-outlined">{section.icon}</span>
              <span className="text-sm">{section.title}</span>
            </button>
          );
        })}
        <button
          type="button"
          className="flex items-center gap-3 p-2.5 text-on-surface-variant hover:bg-surface-container-highest rounded-lg transition-colors text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <span className="material-symbols-outlined">grid_view</span>
          <span className="text-sm">Review Grid</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-3 p-2.5 text-on-surface-variant hover:bg-surface-container-highest rounded-lg transition-colors text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          <span className="material-symbols-outlined">info</span>
          <span className="text-sm">Exam Instructions</span>
        </button>
      </div>

      {/* Question Grid */}
      <div className="mt-3 p-4 border-t border-outline-variant flex-1 overflow-y-auto sidebar-scroll">
        <h3 className="text-label-bold font-semibold text-on-surface-variant mb-4 uppercase tracking-wider text-xs">
          Question Grid
        </h3>
        <QuestionGrid />
        <GridLegend />
      </div>
    </nav>
  );
}

function QuestionGrid() {
  const {
    exam,
    currentSectionIndex,
    currentQuestionIndex,
    answers,
    marked,
    goToQuestion,
  } = useExamStore();

  if (!exam) return null;
  const section = exam.sections[currentSectionIndex];
  if (!section) return null;

  return (
    <div className="grid grid-cols-5 gap-2">
      {section.questions.map((q, idx) => {
        const isAnswered = !!answers[q.id];
        const isMarked = marked.includes(q.id);
        const isCurrent = idx === currentQuestionIndex;

        return (
          <button
            type="button"
            key={q.id}
            onClick={() => goToQuestion(currentSectionIndex, idx)}
            className={cn(
              "w-9 h-9 rounded text-sm font-medium flex items-center justify-center transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
              isCurrent
                ? "bg-surface text-on-surface ring-2 ring-secondary ring-offset-2 ring-offset-surface shadow-sm"
                : isAnswered
                  ? "bg-primary text-on-primary"
                  : isMarked
                    ? "border-2 border-on-tertiary-container text-on-tertiary-container bg-surface"
                    : "bg-surface-container-highest text-on-surface-variant hover:bg-surface-variant",
            )}
          >
            {q.number}
          </button>
        );
      })}
    </div>
  );
}

function GridLegend() {
  return (
    <div className="mt-6 space-y-2 text-xs text-on-surface-variant">
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded bg-primary" />
        <span>Answered</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded border-2 border-on-tertiary-container bg-surface" />
        <span>Marked for Review</span>
      </div>
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded bg-surface-container-highest" />
        <span>Unanswered</span>
      </div>
    </div>
  );
}
