"use client";

import { useExamStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function MarkForReviewButton() {
  const { getCurrentQuestion, marked, toggleMark } = useExamStore();
  const question = getCurrentQuestion();
  if (!question) return null;

  const isMarked = marked.includes(question.id);

  return (
    <button
      type="button"
      onClick={() => toggleMark(question.id)}
      className={cn(
        "flex flex-col items-center gap-1 transition-colors shrink-0 group rounded-lg px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
        isMarked
          ? "text-on-tertiary-container"
          : "text-on-surface-variant hover:text-on-tertiary-container",
      )}
    >
      <span
        className={cn(
          "material-symbols-outlined text-2xl transition-all",
          isMarked && "fill",
        )}
      >
        {isMarked ? "bookmark" : "bookmark_border"}
      </span>
      <span className="text-xs font-semibold uppercase tracking-wider">
        {isMarked ? "Marked" : "Mark"}
      </span>
    </button>
  );
}
