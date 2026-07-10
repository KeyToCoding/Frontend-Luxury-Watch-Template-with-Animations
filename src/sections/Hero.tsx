/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamically import Three.js canvas to prevent SSR errors and optimize load
const Watch3D = dynamic(() => import("../components/Watch3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-text-muted/40 font-serif text-sm tracking-[2px]">
      Loading Caliber...
    </div>
  ),
});

interface HeroProps {
  strapColor: string;
}

export default function Hero({ strapColor }: HeroProps) {
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loader progress
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);
    return () => clearTimeout(timer);
  }, []);

  // Title variants for staggered letter-by-letter reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { y: 60, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <>
      {/* 1. Page Loader Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              y: "-100%", // custom exit translation slide up
              opacity: 0,
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as any },
            }}
            className="fixed inset-0 bg-[#050505] z-50 flex items-center justify-center"
          >
            <div className="text-center">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="font-serif text-4xl md:text-5xl text-gold tracking-[12px] text-indent-[12px] mb-6 font-semibold"
              >
                TITAN
              </motion.h2>
              <div className="w-32 h-[1px] bg-white/10 mx-auto overflow-hidden relative mb-4">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full bg-gold absolute top-0"
                />
              </div>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.4 }}
                className="font-sans text-[9px] tracking-[4px] uppercase text-text-muted"
              >
                Swiss Chronometres
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Hero Content Section */}
      <section
        id="hero"
        className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-bg-dark pt-16"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(25,25,25,0.4)_0%,rgba(10,10,10,0.95)_100%)] pointer-events-none" />

        {/* 3D Model Container */}
        {!isLoading && (
          <motion.div
            initial={{ scale: 0.75, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="w-full h-[55vh] md:h-[60vh] relative z-10 flex items-center justify-center cursor-grab active:cursor-grabbing"
          >
            <Watch3D strapColor={strapColor} />
          </motion.div>
        )}

        {/* Brand Header & Staggered Reveal */}
        {!isLoading && (
          <div className="text-center relative z-20 mt-4 px-4 select-none pointer-events-none">
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="font-serif text-6xl md:text-8xl tracking-[20px] text-indent-[20px] font-light leading-none mb-4 uppercase"
            >
              {"TITAN".split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 1.2 }}
              className="font-sans text-xs md:text-sm tracking-[8px] uppercase text-gold font-light"
            >
              Engineered for Eternity
            </motion.p>
          </div>
        )}

        {/* Scroll Indicator */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8, duration: 0.8 }}
            className="absolute bottom-8 left-50% -translate-x-50% flex flex-col items-center gap-3 z-25"
          >
            <span className="text-[9px] uppercase tracking-[3px] text-text-muted font-sans font-light">
              Scroll to Explore
            </span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent relative overflow-hidden">
              <motion.div
                animate={{
                  y: ["-100%", "400%"],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut",
                }}
                className="w-full h-3 bg-gold-hover absolute top-0 left-0"
              />
            </div>
          </motion.div>
        )}
      </section>
    </>
  );
}
