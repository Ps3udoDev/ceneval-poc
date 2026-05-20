"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { generateResultPDF } from "@/lib/pdf";
import { useExamStore } from "@/lib/store";

export default function CompletedPage() {
  const router = useRouter();
  const { exam, isCompleted, getScore, reset } = useExamStore();
  const { score, maxScore, percentage } = getScore();

  useEffect(() => {
    if (!isCompleted || !exam) {
      router.replace("/");
    }
  }, [isCompleted, exam, router]);

  const handleDownload = () => {
    if (!exam) return;
    generateResultPDF({
      examTitle: exam.title,
      candidateName: "Juan Pérez",
      candidateId: "2025-00421",
      score,
      maxScore,
      percentage,
    });
  };

  const handleLogout = () => {
    reset();
    router.push("/");
  };

  if (!exam) return null;

  return (
    <main className="min-h-screen flex items-center justify-center px-4 pt-24 pb-8">
      <div className="w-full max-w-2xl bg-surface-container-lowest shadow-sm rounded-lg border border-outline-variant p-6 md:p-8 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-2 bg-success" />

        {/* Success Icon */}
        <div className="mx-auto w-16 h-16 bg-success-container rounded-lg flex items-center justify-center mb-6 border border-outline-variant shadow-sm">
          <span
            className="material-symbols-outlined text-success fill"
            style={{ fontSize: 36 }}
          >
            check_circle
          </span>
        </div>

        {/* Success Message */}
        <h1 className="text-display-lg text-on-surface mb-3">
          ¡Felicitaciones!
        </h1>
        <p className="text-body-md text-on-surface-variant mb-6 max-w-lg mx-auto">
          Has completado el {exam.title}. Tu puntaje será procesado y enviado a
          tu correo en las próximas 48 horas.
        </p>

        {/* Score Summary */}
        <div className="bg-surface-container-low rounded-lg p-4 md:p-5 mb-6 border border-outline-variant/50 inline-block w-full">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <div className="text-label-bold text-on-surface-variant uppercase tracking-wider">
                Puntaje
              </div>
              <div className="text-headline-lg-mobile font-bold text-primary mt-1">
                {score}/{maxScore}
              </div>
            </div>
            <div>
              <div className="text-label-bold text-on-surface-variant uppercase tracking-wider">
                Porcentaje
              </div>
              <div className="text-headline-lg-mobile font-bold text-secondary mt-1">
                {percentage}%
              </div>
            </div>
            <div>
              <div className="text-label-bold text-on-surface-variant uppercase tracking-wider">
                Estado
              </div>
              <div className="text-headline-lg-mobile font-bold text-success mt-1">
                {percentage >= 60 ? "Aprobado" : "No aprobado"}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full sm:w-auto bg-primary text-on-primary px-6 py-3 rounded-lg text-label-bold font-semibold hover:bg-primary-container transition-colors duration-200 flex items-center justify-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined">download</span>
            Descargar comprobante
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full sm:w-auto text-primary border border-primary px-6 py-3 rounded-lg text-label-bold font-semibold hover:bg-surface-container transition-colors duration-200 flex items-center justify-center gap-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <span className="material-symbols-outlined">logout</span>
            Cerrar sesión
          </button>
        </div>

        {/* Institutional Footer */}
        <div className="mt-8 pt-6 border-t border-outline-variant/30 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-outline">
            assured_workload
          </span>
          <span className="text-body-md text-outline">
            CENEVAL - Centro Nacional de Evaluación para la Educación Superior
          </span>
        </div>
      </div>
    </main>
  );
}
