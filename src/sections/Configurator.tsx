"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence } from "framer-motion";

// Dynamically load the 3D Watch canvas to prevent SSR errors and optimize load
const Watch3D = dynamic(() => import("../components/Watch3D"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-text-muted/40 font-serif text-sm tracking-[2px]">
      Calibrating Chronometer...
    </div>
  ),
});

interface Swatch {
  id: string;
  name: string;
  colorCode: string;
  bgValue: string;
  type: string;
}

const swatches: Swatch[] = [
  {
    id: "tan",
    name: "French Tan Calfskin",
    colorCode: "#5c3e2b",
    bgValue: "linear-gradient(135deg, #5c3e2b 0%, #3e2a1d 100%)",
    type: "Leather",
  },
  {
    id: "black",
    name: "Obsidian Vulcanized Rubber",
    colorCode: "#141414",
    bgValue: "linear-gradient(135deg, #1f1f1f 0%, #0d0d0d 100%)",
    type: "Rubber",
  },
  {
    id: "gold",
    name: "Imperial Champagne Link",
    colorCode: "#c9a86a",
    bgValue: "linear-gradient(135deg, #c9a86a 0%, #e8d3a7 50%, #9e7d43 100%)",
    type: "18K Gold Link",
  },
  {
    id: "navy",
    name: "Deep Abyss Rubber",
    colorCode: "#122133",
    bgValue: "linear-gradient(135deg, #122133 0%, #09111c 100%)",
    type: "Rubber",
  },
];

interface ConfiguratorProps {
  strapColor: string;
  setStrapColor: (color: string) => void;
}

export default function Configurator({ strapColor, setStrapColor }: ConfiguratorProps) {
  const [selectedSwatch, setSelectedSwatch] = useState(swatches[0]);

  const handleSwatchClick = (swatch: Swatch) => {
    setSelectedSwatch(swatch);
    setStrapColor(swatch.colorCode);
  };

  return (
    <section id="configurator" className="relative w-full py-20 md:py-32 bg-bg-dark border-b border-gold-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
        
        {/* Left: 3D Configurator Canvas Display */}
        <div className="relative w-full aspect-square rounded-sm border border-gold-border/20 bg-[#090909] flex items-center justify-center overflow-hidden">
          <div className="absolute top-6 left-6 z-10 pointer-events-none select-none">
            <span className="font-serif text-sm tracking-[5px] text-white/5 font-bold uppercase">Bespoke Studio</span>
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 font-serif text-[clamp(4rem,12vw,10rem)] font-bold text-white/[0.015] tracking-[15px] select-none pointer-events-none">
            BESPOKE
          </div>
          <div className="w-[82%] h-[82%] z-10 flex items-center justify-center cursor-grab active:cursor-grabbing">
            <Watch3D strapColor={strapColor} />
          </div>
        </div>

        {/* Right: Customization Dashboard */}
        <div className="flex flex-col">
          <span className="gold-subtitle">Bespoke Fitting</span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary mb-6">
            Tailor Your Strap
          </h2>
          <p className="font-sans text-sm md:text-base leading-relaxed text-text-muted mb-10">
            Indulge in personalized luxury. Select from our hand-stitched French calfskin, brushed vulcanized rubber, or gold Oyster links to complement your TITAN.
          </p>

          {/* Swatch List Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 w-full">
            {swatches.map((swatch) => {
              const isActive = selectedSwatch.id === swatch.id;
              return (
                <div
                  key={swatch.id}
                  onClick={() => handleSwatchClick(swatch)}
                  className={`flex items-center gap-4 p-4 rounded-sm border cursor-pointer bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 ${
                    isActive
                      ? "border-gold bg-[rgba(201,168,106,0.05)] shadow-md"
                      : "border-white/5 hover:border-gold-border"
                  }`}
                >
                  {/* Swatch color ring */}
                  <div
                    className="w-8 h-8 rounded-full border border-white/10 flex-shrink-0 transition-transform duration-300 hover:scale-105"
                    style={{ background: swatch.bgValue }}
                  />
                  <div>
                    <h4 className="font-sans text-sm font-normal text-text-primary">{swatch.name.split(" ")[1]}</h4>
                    <span className="font-sans text-[10px] tracking-wider text-text-muted uppercase">{swatch.type}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Configuration Specs Summary */}
          <div className="border-t border-gold-border pt-6 w-full flex justify-between items-center text-xs tracking-wider uppercase font-sans text-text-muted">
            <span>Strap Configuration:</span>
            <span className="text-gold font-medium">{selectedSwatch.name}</span>
          </div>

        </div>

      </div>
    </section>
  );
}
