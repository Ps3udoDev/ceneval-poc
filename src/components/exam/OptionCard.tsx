"use client";

import { useExamStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import type { Option } from "@/types/exam";

interface OptionCardProps {
  option: Option;
  questionId: string;
}

export function OptionCard({ option, questionId }: OptionCardProps) {
  const { answers, selectOption } = useExamStore();
  const isSelected = answers[questionId] === option.id;

  return (
    <label
      className={cn(
        "option-card relative flex items-center p-3 rounded-lg border cursor-pointer group",
        isSelected
          ? "border-primary bg-secondary-fixed shadow-[inset_0_0_0_1px_var(--primary)]"
          : "border-outline-variant bg-surface hover:border-secondary-container hover:bg-surface-container-low",
      )}
    >
      <input
        type="radio"
        name={questionId}
        value={option.id}
        checked={isSelected}
        onChange={() => selectOption(questionId, option.id)}
        className="absolute opacity-0 w-0 h-0"
      />
      <div
        className={cn(
          "w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center mr-3 transition-colors",
          isSelected
            ? "border-primary bg-primary"
            : "border-outline-variant group-hover:border-secondary-container",
        )}
      >
        <span
          className={cn(
            "text-label-bold font-semibold",
            isSelected ? "text-on-primary" : "text-on-surface-variant",
          )}
        >
          {option.label}
        </span>
      </div>
      <div
        className={cn(
          "text-[15px] leading-6",
          isSelected ? "text-on-surface font-medium" : "text-on-surface",
        )}
      >
        {option.text}
      </div>
    </label>
  );
}
