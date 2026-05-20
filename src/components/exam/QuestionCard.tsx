"use client";

import { useExamStore } from "@/lib/store";
import { MarkForReviewButton } from "./MarkForReviewButton";
import { OptionCard } from "./OptionCard";

export function QuestionCard() {
  const { getCurrentQuestion } = useExamStore();
  const question = getCurrentQuestion();

  if (!question) return null;

  return (
    <div className="bg-surface-container-lowest rounded-lg shadow-sm border border-outline-variant p-5 md:p-6 flex flex-col gap-5">
      <div className="flex justify-between items-start gap-4">
        <h2 className="text-question-text text-on-surface font-medium leading-relaxed max-w-[70ch]">
          {question.number}. {question.text}
        </h2>
        <MarkForReviewButton />
      </div>
      <div className="w-full h-px bg-outline-variant opacity-50" />
      <div className="flex flex-col gap-3">
        {question.options.map((option) => (
          <OptionCard
            key={option.id}
            option={option}
            questionId={question.id}
          />
        ))}
      </div>
    </div>
  );
}
