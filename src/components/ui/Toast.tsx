"use client";

import { AnimatePresence, motion } from "framer-motion";

interface ToastProps {
  message: string;
  visible: boolean;
  icon?: string;
}

export function Toast({ message, visible, icon = "check_circle" }: ToastProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-50 bg-surface-container-highest text-on-surface px-4 py-3 rounded-lg shadow-sm border border-outline-variant flex items-center justify-center sm:justify-start gap-3"
        >
          <span className="material-symbols-outlined text-secondary">
            {icon}
          </span>
          <span className="text-label-bold font-semibold uppercase tracking-wider">
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
