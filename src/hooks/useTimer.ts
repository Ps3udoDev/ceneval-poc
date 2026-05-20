"use client";

import { useEffect, useRef } from "react";
import { useExamStore } from "@/lib/store";

export function useTimer() {
  const tick = useExamStore((s) => s.tick);
  const isCompleted = useExamStore((s) => s.isCompleted);
  const timeLeft = useExamStore((s) => s.timeLeft);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isCompleted || timeLeft <= 0) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    intervalRef.current = setInterval(() => {
      tick();
    }, 1000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isCompleted, timeLeft, tick]);
}
