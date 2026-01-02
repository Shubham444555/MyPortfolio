"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const FlipWords = ({ words, duration = 3000, className }) => {
  const [mounted, setMounted] = useState(false);
  const [currentWord, setCurrentWord] = useState(words[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const startAnimation = useCallback(() => {
    const next =
      words[words.indexOf(currentWord) + 1] || words[0];
    setCurrentWord(next);
    setIsAnimating(true);
  }, [currentWord, words]);

  useEffect(() => {
    if (!mounted || isAnimating) return;

    const timer = setTimeout(startAnimation, duration);
    return () => clearTimeout(timer);
  }, [mounted, isAnimating, duration, startAnimation]);

  // ✅ SSR-safe static render
  if (!mounted) {
    return <span className={className}>{words[0]}</span>;
  }

  return (
    <AnimatePresence onExitComplete={() => setIsAnimating(false)}>
      <motion.div
        key={currentWord}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: -40,
          x: 40,
          filter: "blur(8px)",
          scale: 2,
          position: "absolute",
        }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        className={cn("inline-block relative px-2", className)}
      >
        {currentWord}
      </motion.div>
    </AnimatePresence>
  );
};
