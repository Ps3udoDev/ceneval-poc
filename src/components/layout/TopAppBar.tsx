"use client";

import { usePathname } from "next/navigation";
import { useTimer } from "@/hooks/useTimer";
import { useExamStore } from "@/lib/store";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function TopAppBar() {
  const pathname = usePathname();
  const isExam = pathname === "/examen";

  return (
    <header className="fixed top-0 left-0 w-full z-50 h-16 bg-surface-container-lowest shadow-sm flex justify-between items-center px-4 md:px-6 border-b border-outline-variant">
      <div className="flex min-w-0 items-center gap-3">
        <span className="material-symbols-outlined text-primary text-[24px]">
          school
        </span>
        <h1 className="truncate font-semibold text-headline-lg-mobile text-primary leading-tight">
          EXANI-INE 2025
        </h1>
      </div>
      {isExam && <ExamTimer />}
      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Cuenta"
          className="flex h-10 w-10 items-center justify-center text-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary transition-colors duration-200 rounded-full"
        >
          <span className="material-symbols-outlined text-[24px]">
            account_circle
          </span>
        </button>
      </div>
    </header>
  );
}

function ExamTimer() {
  useTimer();
  const timeLeft = useExamStore((s) => s.timeLeft);
  const isWarning = timeLeft < 300;

  return (
    <div className="flex items-center gap-2 bg-surface-container py-1.5 px-3 rounded-lg border border-outline-variant shadow-sm">
      <span className="material-symbols-outlined text-on-surface-variant text-[18px]">
        timer
      </span>
      <span
        className={`font-bold text-timer-display tracking-wide ${
          isWarning ? "text-error" : "text-on-surface"
        }`}
      >
        {formatTime(timeLeft)}
      </span>
    </div>
  );
}
