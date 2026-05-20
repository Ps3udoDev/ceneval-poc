"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ProgressBar } from "@/components/exam/ProgressBar";
import { QuestionCard } from "@/components/exam/QuestionCard";
import { ExamFooter } from "@/components/layout/ExamFooter";
import { SideNav } from "@/components/layout/SideNav";
import { Toast } from "@/components/ui/Toast";
import { useTimer } from "@/hooks/useTimer";
import { useExamStore } from "@/lib/store";

export default function ExamPage() {
  const router = useRouter();
  const {
    exam,
    isCompleted,
    getCurrentSection,
    getCurrentQuestion,
    currentSectionIndex,
    currentQuestionIndex,
    answers,
  } = useExamStore();
  const [showToast, setShowToast] = useState(false);
  const [toastKey, setToastKey] = useState(0);

  useTimer();

  // Redirect if no exam loaded
  useEffect(() => {
    if (!exam) {
      router.replace("/");
    }
  }, [exam, router]);

  // Redirect when completed
  useEffect(() => {
    if (isCompleted) {
      router.push("/completado");
    }
  }, [isCompleted, router]);

  // Show toast when answering current question
  const currentQuestion = getCurrentQuestion();
  const currentAnswer = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;
  useEffect(() => {
    if (currentAnswer) {
      setShowToast(true);
      setToastKey((k) => k + 1);
      const t = setTimeout(() => setShowToast(false), 2000);
      return () => clearTimeout(t);
    }
  }, [currentAnswer]);

  const section = getCurrentSection();
  const question = getCurrentQuestion();

  if (!exam || !section || !question) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-16 text-on-surface-variant">
        <div className="rounded-lg border border-outline-variant bg-surface-container-lowest px-5 py-4 text-label-bold font-semibold">
          Cargando examen...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pt-16 pb-20 md:pl-72">
      <SideNav />

      <main className="flex-1 w-full max-w-[920px] mx-auto px-4 md:px-6 py-6 flex flex-col gap-5">
        <ProgressBar />

        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSectionIndex}-${currentQuestionIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <QuestionCard />
          </motion.div>
        </AnimatePresence>
      </main>

      <ExamFooter />
      <Toast key={toastKey} message="Respuesta guardada" visible={showToast} />
    </div>
  );
}
