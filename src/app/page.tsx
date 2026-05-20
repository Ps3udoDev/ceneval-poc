"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import examData from "@/data/poc-exam.json";
import { useExamStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function InstructionsPage() {
  const router = useRouter();
  const loadExam = useExamStore((s) => s.loadExam);
  const [checks, setChecks] = useState({
    camera: false,
    mic: false,
    internet: false,
  });

  const allChecked = checks.camera && checks.mic && checks.internet;

  const toggleCheck = useCallback((key: keyof typeof checks) => {
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const handleStart = () => {
    if (!allChecked) return;
    loadExam(examData as unknown as Parameters<typeof loadExam>[0]);
    router.push("/examen");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 md:px-6 pt-24 pb-8 w-full">
      <div className="w-full max-w-2xl bg-surface-container-lowest rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.04)] border border-outline-variant overflow-hidden flex flex-col relative z-10">
        {/* Header */}
        <div className="bg-primary text-on-primary px-6 py-5 text-center border-b border-outline-variant/20">
          <h2 className="text-headline-lg font-bold mb-1">
            Instrucciones Iniciales
          </h2>
          <p className="text-body-md opacity-90">
            Por favor, lee atentamente las siguientes indicaciones antes de
            comenzar.
          </p>
        </div>

        <div className="p-5 md:p-6 flex flex-col gap-6">
          {/* Instructions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {examData.instructions.map((block) => (
              <div
                key={block.title}
                className="bg-surface-container-low rounded-lg p-4 border border-outline-variant/50 text-center"
              >
                <div className="flex flex-col items-center gap-2 mb-4 text-primary">
                  <span className="material-symbols-outlined fill text-[24px] leading-none">
                    {block.icon}
                  </span>
                  <h3 className="text-label-bold font-semibold uppercase">
                    {block.title}
                  </h3>
                </div>
                <ul className="space-y-2 text-[15px] leading-6 text-on-surface-variant">
                  {block.items.map((item) => (
                    <li key={item} className="mx-auto max-w-[28ch]">
                      <HtmlText html={item} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <hr className="border-outline-variant/30" />

          {/* System Verification */}
          <div>
            <h3 className="text-headline-lg-mobile font-semibold mb-4 text-on-surface">
              Verificación de Sistema
            </h3>
            <div className="flex flex-col gap-3">
              <SystemCheckItem
                icon="videocam"
                title="Cámara Web"
                description="Permitir acceso a la cámara para monitoreo."
                checked={checks.camera}
                onChange={() => toggleCheck("camera")}
              />
              <SystemCheckItem
                icon="mic"
                title="Micrófono"
                description="Permitir acceso al micrófono."
                checked={checks.mic}
                onChange={() => toggleCheck("mic")}
              />
              <SystemCheckItem
                icon="wifi"
                title="Conexión a Internet"
                description="Verificación de conexión estable."
                checked={checks.internet}
                onChange={() => toggleCheck("internet")}
              />
            </div>
          </div>

          {/* Action */}
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={handleStart}
              disabled={!allChecked}
              className={cn(
                "font-semibold text-label-bold uppercase tracking-wider px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-3 w-full sm:w-auto justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
                allChecked
                  ? "bg-primary text-on-primary hover:bg-primary-container shadow-md hover:shadow-lg active:scale-95"
                  : "bg-surface-dim text-on-surface-variant opacity-50 cursor-not-allowed",
              )}
            >
              <span>Comenzar Examen</span>
              <span className="material-symbols-outlined text-xl">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

function HtmlText({ html }: { html: string }) {
  const parts = html.split(/(<strong>|<\/strong>)/);
  const elements: React.ReactNode[] = [];
  let inStrong = false;
  let idx = 0;
  for (const part of parts) {
    if (part === "<strong>") {
      inStrong = true;
    } else if (part === "</strong>") {
      inStrong = false;
    } else {
      elements.push(
        inStrong ? (
          <strong key={`s-${idx}`}>{part}</strong>
        ) : (
          <span key={`n-${idx}`}>{part}</span>
        ),
      );
      idx++;
    }
  }
  return <>{elements}</>;
}

function SystemCheckItem({
  icon,
  title,
  description,
  checked,
  onChange,
}: {
  icon: string;
  title: string;
  description: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={cn(
        "flex items-center justify-between gap-4 p-3 bg-surface-container-lowest rounded-lg border cursor-pointer group transition-colors hover:bg-surface",
        checked
          ? "border-secondary bg-secondary-fixed/40"
          : "border-outline-variant hover:border-secondary-container",
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
            checked
              ? "bg-secondary-container/70 text-on-secondary-container"
              : "bg-surface-container text-on-surface-variant group-hover:bg-secondary-container/40 group-hover:text-on-secondary-container",
          )}
        >
          <span className="material-symbols-outlined text-[22px] leading-none">
            {icon}
          </span>
        </div>
        <div>
          <span className="block text-label-bold font-semibold text-on-surface">
            {title}
          </span>
          <span className="block text-sm leading-5 text-on-surface-variant">
            {description}
          </span>
        </div>
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-5 h-5 shrink-0 border-outline-variant text-secondary rounded focus:ring-secondary focus:ring-2 bg-surface-container cursor-pointer"
      />
    </label>
  );
}
