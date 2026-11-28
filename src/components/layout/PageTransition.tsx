"use client";

import React, { useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

let hasCompletedInitialLoad = false;

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimateFull = hasCompletedInitialLoad && !prefersReducedMotion;

  useEffect(() => {
    hasCompletedInitialLoad = true;
  }, []);

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <div className="relative">
      {/* Razor-sharp Crimson Kinetic Sweep along top edge on page navigation */}
      {shouldAnimateFull && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{
            duration: 0.48,
            times: [0, 0.55, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: "left center" }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#D91F2C] via-[#FF4757] to-[#D91F2C] z-[60] pointer-events-none shadow-[0_0_16px_rgba(217,31,44,0.8)]"
        />
      )}

      {/* GPU-composited Page Content Entrance (always settles at opacity: 1) */}
      <motion.div
        initial={
          shouldAnimateFull
            ? { opacity: 0, y: 14 }
            : { opacity: 0.92, y: 4 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldAnimateFull ? 0.36 : 0.22,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
