"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function CTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate distance from pointer to center of the button container
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const dx = e.clientX - centerX;
    const dy = e.clientY - centerY;
    
    // Disable magnetic effect on mobile touch screens
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;

    // Pull strength factor
    const strength = 0.38;
    setPosition({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition({ x: 0, y: 0 });
  };

  return (
    <section
      id="cta"
      className="relative h-[80vh] w-full flex items-center justify-center text-center overflow-hidden border-b border-gold-border select-none"
    >
      {/* Background underlay image using optimized next/image */}
      <div className="absolute inset-0 w-full h-full z-0 transition-transform duration-1000 hover:scale-[1.03]">
        <Image
          src="/assets/lifestyle.png"
          alt="TITAN Luxury Lifestyle"
          fill
          sizes="100vw"
          className="object-cover opacity-25 filter grayscale-[30%] contrast-[110%]"
        />
        {/* Cinematic Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-bg-dark via-bg-dark/45 to-bg-dark z-1" />
      </div>

      {/* CTA Content */}
      <div className="relative z-10 px-6 max-w-2xl flex flex-col items-center">
        <h2 className="font-serif text-4xl md:text-6xl font-light text-text-primary tracking-wide mb-6">
          Discover Your TITAN
        </h2>
        <p className="font-sans text-sm md:text-base leading-relaxed text-text-muted mb-12 max-w-lg">
          Private consultations by appointment in our Geneva, Zürich, and London salons.
        </p>

        {/* Magnetic Button Area */}
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="p-10 cursor-pointer flex items-center justify-center"
        >
          <motion.a
            href="#acquire"
            animate={{ x: position.x, y: position.y }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 12,
              mass: 0.1,
            }}
            className="relative border border-gold px-10 py-4 rounded-full flex items-center justify-center overflow-hidden group select-none cursor-pointer"
          >
            {/* Sliding Gold Background */}
            <span className="absolute inset-0 bg-gold translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
            
            {/* Text details */}
            <motion.span
              animate={{
                x: position.x * 0.3,
                y: position.y * 0.3,
              }}
              transition={{ type: "spring", stiffness: 150, damping: 12 }}
              className="font-sans text-xs tracking-[3px] uppercase text-text-primary group-hover:text-bg-dark font-medium transition-colors duration-300 z-10 pointer-events-none"
            >
              Acquire Timepiece
            </motion.span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
