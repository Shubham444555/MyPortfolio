"use client";

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";

export function ColourfulText({ text, className = "" }) {
  const colors = Array(10).fill("rgb(35, 206, 250)"); // All same for now

  const [mounted, setMounted] = useState(false);
  const [currentColors, setCurrentColors] = useState(colors);
  const [count, setCount] = useState(0);

  // Only run on client to avoid SSR mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const interval = setInterval(() => {
      const shuffled = [...colors].sort(() => Math.random() - 0.5);
      setCurrentColors(shuffled);
      setCount((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [mounted]);

  if (!mounted) return <span className={className}>{text}</span>; // fallback for SSR

  return (
    <>
      {text.split("").map((char, index) => (
        <motion.span
          key={`${index}-${count}`}
          initial={{ y: 0 }}
          animate={{
            color: currentColors[index % currentColors.length],
            y: [0, -3, 0],
            scale: [1, 1.01, 1],
            filter: ["blur(0px)", "blur(5px)", "blur(0px)"],
            opacity: [1, 0.8, 1],
          }}
          transition={{ duration: 0.5, delay: index * 0.05 }}
          className={`inline-block whitespace-pre font-sans tracking-tight ${className}`}
        >
          {char}
        </motion.span>
      ))}
    </>
  );
}
