"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Dynamically import the 3D Watch canvas to prevent SSR errors and optimize load
const Watch3D = dynamic(() => import("../components/Watch3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-text-muted/40 font-serif text-sm tracking-[2px]">
      Loading Caliber...
    </div>
  ),
});

export default function CraftsmanshipPinned() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    // Pin left side watch view while right side scrolls
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: true,
        start: "top top",
        end: "+=220%",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          // Dynamically set active step based on scroll progress
          if (progress < 0.35) {
            setActiveStep(1);
          } else if (progress >= 0.35 && progress < 0.7) {
            setActiveStep(2);
          } else {
            setActiveStep(3);
          }
        },
      },
    });

    // Cleanup triggers on unmount
    return () => {
      if (tl.scrollTrigger) tl.scrollTrigger.kill();
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="craftsmanship"
      className="relative w-full bg-bg-dark border-b border-gold-border"
    >
      <div className="flex flex-col lg:grid lg:grid-cols-2 w-full min-h-screen">
        
        {/* Left: Sticky 3D watch visual focus window */}
        <div className="h-[50vh] lg:h-screen w-full flex items-center justify-center bg-[#070707] lg:sticky lg:top-0 overflow-hidden border-b lg:border-b-0 lg:border-r border-gold-border/40">
          <div className="relative w-[85%] h-[85%] max-w-[420px] max-h-[420px]">
            <Watch3D strapColor="#5c3e2b" activeStep={activeStep} />

            {/* Hotspots overlay (Clean solid glowing dots that fade based on activeStep) */}
            <div
              className={`absolute w-3.5 h-3.5 bg-gold rounded-full -translate-x-1/2 -translate-y-1/2 z-35 pointer-events-none transition-all duration-500 ${
                activeStep === 1 ? "scale-100 opacity-100" : "scale-0 opacity-0"
              } shadow-[0_0_12px_#c9a86a]`}
              style={{ top: "50%", left: "62%" }}
            />
            <div
              className={`absolute w-3.5 h-3.5 bg-gold rounded-full -translate-x-1/2 -translate-y-1/2 z-35 pointer-events-none transition-all duration-500 ${
                activeStep === 2 ? "scale-100 opacity-100" : "scale-0 opacity-0"
              } shadow-[0_0_12px_#c9a86a]`}
              style={{ top: "50%", left: "50%" }}
            />
            <div
              className={`absolute w-3.5 h-3.5 bg-gold rounded-full -translate-x-1/2 -translate-y-1/2 z-35 pointer-events-none transition-all duration-500 ${
                activeStep === 3 ? "scale-100 opacity-100" : "scale-0 opacity-0"
              } shadow-[0_0_12px_#c9a86a]`}
              style={{ top: "50%", left: "50%" }}
            />
          </div>
        </div>

        {/* Right: Scrolling Narrative Columns */}
        <div className="flex flex-col px-6 md:px-16 lg:px-20 py-20 lg:py-[35vh] gap-[25vh] lg:gap-[40vh] w-full">
          
          {/* Feature 1: The Crown */}
          <div
            className={`transition-opacity duration-700 flex flex-col justify-center ${
              activeStep === 1 ? "opacity-100" : "opacity-15"
            }`}
          >
            <span className="font-serif text-2xl text-gold mb-2 block">01</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-text-primary mb-6">
              The Fluted Crown
            </h3>
            <p className="font-sans text-sm md:text-base leading-relaxed text-text-muted mb-6">
              Sculpted from 18-karat champagne gold, the TITAN winding crown features high-grip fluted ridges. Fitted with quadruple-gasket protection, it offers deep-sea water resistance while providing a tactile connection to the mechanical heart within.
            </p>
            <div className="flex flex-col gap-2 font-sans text-xs tracking-wider text-gold font-light">
              <span>Material: 18K Solid Gold</span>
              <span>Seals: Quadruple Viton O-Rings</span>
            </div>
          </div>

          {/* Feature 2: Sapphire Crystal */}
          <div
            className={`transition-opacity duration-700 flex flex-col justify-center ${
              activeStep === 2 ? "opacity-100" : "opacity-15"
            }`}
          >
            <span className="font-serif text-2xl text-gold mb-2 block">02</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-text-primary mb-6">
              AR Sapphire Glass
            </h3>
            <p className="font-sans text-sm md:text-base leading-relaxed text-text-muted mb-6">
              Shaped under extreme heat, the double-domed sapphire crystal yields near-diamond hardness. Coated with seven layers of anti-reflective film on both sides, the glass vanishes under bright light, providing unfiltered access to the dial details.
            </p>
            <div className="flex flex-col gap-2 font-sans text-xs tracking-wider text-gold font-light">
              <span>Hardness: 9 Mohs Scale</span>
              <span>Coating: Double-Sided 7-Layer AR</span>
            </div>
          </div>

          {/* Feature 3: Caliber 9000 */}
          <div
            className={`transition-opacity duration-700 flex flex-col justify-center ${
              activeStep === 3 ? "opacity-100" : "opacity-15"
            }`}
          >
            <span className="font-serif text-2xl text-gold mb-2 block">03</span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-text-primary mb-6">
              Caliber 9000 Calibre
            </h3>
            <p className="font-sans text-sm md:text-base leading-relaxed text-text-muted mb-6">
              Our signature mechanical movement. As the dial plate fades away, observe the heart: a self-winding mechanism operating at 28,800 vibrations per hour. Incorporating 31 synthetic rubies and a gold-decorated rotor, it delivers a 72-hour power reserve.
            </p>
            <div className="flex flex-col gap-2 font-sans text-xs tracking-wider text-gold font-light">
              <span>Power Reserve: 72 Hours</span>
              <span>Jewels: 31 Synthetic Rubies</span>
              <span>Frequency: 4Hz (28,800 vph)</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
