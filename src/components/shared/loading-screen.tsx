"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * Brief branded loading screen shown once per session on first load.
 * Purely cosmetic — never blocks content from rendering underneath, and
 * respects prefers-reduced-motion by skipping straight to done.
 */
export function LoadingScreen({ initials }: { initials: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = sessionStorage.getItem("loading-screen-seen");

    if (reduced || alreadySeen) {
      setDone(true);
      return;
    }

    const timer = setTimeout(() => {
      setDone(true);
      sessionStorage.setItem("loading-screen-seen", "1");
    }, 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-4"
          >
            <span className="font-display text-2xl font-bold uppercase tracking-tight">
              {initials}
            </span>
            <div className="h-[2px] w-32 overflow-hidden bg-surface-2">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="h-full w-1/2 bg-gradient-to-r from-transparent via-foreground to-transparent"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
