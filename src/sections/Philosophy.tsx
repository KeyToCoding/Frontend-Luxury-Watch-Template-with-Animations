/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Philosophy() {
  const sectionRef = useRef<HTMLElement>(null);
  
  // Parallax tracking for image container
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Moves the image box from y=70px to y=-70px as you scroll through the section
  const yParallax = useTransform(scrollYProgress, [0, 1], [70, -70]);

  // Framer Motion text variants
  const textContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const textItem = {
    hidden: { y: 30, opacity: 0 },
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
    <section
      ref={sectionRef}
      id="philosophy"
      className="relative w-full py-20 md:py-32 overflow-hidden bg-bg-dark flex items-center justify-center border-b border-gold-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
        {/* Left: Statement Column */}
        <motion.div
          variants={textContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-15%" }}
          className="flex flex-col justify-center order-2 lg:order-1"
        >
          <motion.span variants={textItem} className="gold-subtitle">
            Our Creed
          </motion.span>
          <motion.h2
            variants={textItem}
            className="font-serif text-3xl md:text-5xl font-light leading-snug mb-8 text-text-primary"
          >
            Time is not measured by the passing of ticks, but by the legacy we leave in metal and glass.
          </motion.h2>
          <motion.p
            variants={textItem}
            className="font-sans text-sm md:text-base leading-relaxed text-text-muted mb-6"
          >
            At the core of every TITAN lies an unyielding dedication to horological purity. Each micro-component is refined in our Swiss ateliers, merging centuries-old handcrafting traditions with avant-garde mechanical engineering to birth objects that transcend generations.
          </motion.p>
          <motion.div
            variants={textItem}
            className="w-24 h-[1px] bg-gradient-to-r from-gold to-transparent mt-4"
          />
        </motion.div>

        {/* Right: Parallax Image Column */}
        <div className="flex justify-center order-1 lg:order-2 w-full">
          <motion.div
            style={{ y: yParallax }}
            className="relative w-full max-w-[420px] aspect-[4/5] overflow-hidden rounded-sm border border-gold-border bg-bg-offset shadow-xl"
          >
            <Image
              src="/assets/dial.png"
              alt="TITAN Dial Close Up"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              priority
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
