/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Quote {
  text: string;
  author: string;
  source: string;
}

const quotes: Quote[] = [
  {
    text: "“TITAN isn't a watch. It is an architectural masterwork worn on the wrist. The mechanical layout is pure kinetic poetry.”",
    author: "Arthur Pendelton",
    source: "The Hodinkee Journal",
  },
  {
    text: "“The Caliber 9000 sets a new precedent in vertical integration. A stunning testament to high-end Swiss horology.”",
    author: "Marcella Vance",
    source: "Robb Report",
  },
  {
    text: "“Its matte-black finishes, champagne gold accents, and fluid curves present a rare mixture of architectural aggression and poise.”",
    author: "Lucas Sinclair",
    source: "GQ Luxury",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  // Auto-advance slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % quotes.length);
  };

  // Framer Motion fade/slide variants
  const slideVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as any } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.4, ease: "easeIn" as any } },
  } as any;

  const pressLogos = [
    "THE HODINKEE JOURNAL",
    "ROBB REPORT",
    "GQ LUXURY",
    "VANITY TIME",
  ];

  return (
    <section className="relative w-full py-20 bg-[#050505] border-b border-gold-border overflow-hidden select-none">
      {/* 1. Press Logos Auto-Marquee */}
      <div className="w-full flex overflow-hidden border-b border-white/5 pb-10 mb-12">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 4 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex gap-16 pr-16 items-center">
              {pressLogos.map((logo) => (
                <span
                  key={logo}
                  className="font-serif text-sm md:text-base tracking-[6px] text-text-muted opacity-30 hover:opacity-100 hover:text-gold transition-all duration-300 cursor-pointer"
                >
                  {logo}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Review Quote Slider */}
      <div className="max-w-4xl mx-auto px-6 text-center flex flex-col justify-center items-center">
        <div className="relative min-h-[160px] md:min-h-[130px] flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full flex flex-col items-center justify-center"
            >
              <p className="font-serif text-xl md:text-3xl leading-relaxed font-light italic text-text-primary mb-6 max-w-3xl">
                {quotes[index].text}
              </p>
              <cite className="font-sans text-[10px] tracking-[3px] uppercase text-gold font-normal not-italic">
                — {quotes[index].author}, <span className="opacity-80">{quotes[index].source}</span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Manual Slides Controls */}
        <div className="flex items-center gap-4 mt-10">
          <button
            onClick={handlePrev}
            aria-label="Previous Review"
            className="w-10 h-10 rounded-full border border-gold-border text-text-primary hover:text-gold hover:border-gold hover:bg-gold/5 flex items-center justify-center transition-all duration-300 cursor-pointer text-xs"
          >
            &larr;
          </button>
          <button
            onClick={handleNext}
            aria-label="Next Review"
            className="w-10 h-10 rounded-full border border-gold-border text-text-primary hover:text-gold hover:border-gold hover:bg-gold/5 flex items-center justify-center transition-all duration-300 cursor-pointer text-xs"
          >
            &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
