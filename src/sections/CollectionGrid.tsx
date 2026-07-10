"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface WatchData {
  name: string;
  price: string;
  type: string;
  colorGrad: string;
  strapColor: string;
  accentColor: string;
  isSpecial?: boolean;
}

const watches: WatchData[] = [
  {
    name: "TITAN Chronos",
    price: "$8,500",
    type: "classic",
    colorGrad: "linear-gradient(135deg, #9e7d43 0%, #e8d3a7 50%, #c9a86a 100%)",
    strapColor: "#3c261b",
    accentColor: "#c9a86a",
  },
  {
    name: "TITAN Voyager",
    price: "$9,200",
    type: "voyager",
    colorGrad: "linear-gradient(135deg, #7a7a7a 0%, #d4d4d4 50%, #4d4d4d 100%)",
    strapColor: "#0f1b2b",
    accentColor: "#d4d4d4",
  },
  {
    name: "TITAN Eclipse",
    price: "$7,800",
    type: "eclipse",
    colorGrad: "linear-gradient(135deg, #151515 0%, #2a2a2a 50%, #0a0a0a 100%)",
    strapColor: "#151515",
    accentColor: "#c9a86a",
  },
  {
    name: "TITAN Odyssey",
    price: "$12,500",
    type: "odyssey",
    colorGrad: "linear-gradient(135deg, #b87a63 0%, #e8b6a2 50%, #91533e 100%)",
    strapColor: "#e8b6a2",
    accentColor: "#e8b6a2",
    isSpecial: true,
  },
];

function CollectionCard({ watch }: { watch: WatchData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  // 3D tilt tracking function
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;

    // Scale down tilt on touch devices
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (isTouch) return;
    
    const maxTilt = 12;
    const rx = -((y - yc) / yc) * maxTilt;
    const ry = ((x - xc) / xc) * maxTilt;
    
    setTilt({ x: rx, y: ry });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        scale: hovered ? 1.03 : 1,
        borderColor: hovered ? "rgba(201, 168, 106, 0.45)" : "rgba(201, 168, 106, 0.15)",
        boxShadow: hovered 
          ? "0 12px 30px rgba(201, 168, 106, 0.08), 0 0 1px rgba(201, 168, 106, 0.3)" 
          : "0 0 0px rgba(0,0,0,0)",
      }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="w-full bg-[#0c0c0c] border border-gold-border rounded-sm p-6 cursor-pointer flex flex-col justify-between transition-colors duration-500 select-none"
    >
      {/* Visual Canvas Wrapper */}
      <div 
        className="relative w-full aspect-square bg-[#070707] rounded-sm flex items-center justify-center overflow-hidden mb-6"
        style={{ transform: "translateZ(30px)" }}
      >
        <svg className="w-[82%] h-[82%] transition-transform duration-700 hover:scale-[1.06]" viewBox="0 0 500 500">
          <defs>
            <linearGradient id={`gold-grad-${watch.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9e7d43" />
              <stop offset="30%" stopColor="#e8d3a7" />
              <stop offset="50%" stopColor="#c9a86a" />
              <stop offset="85%" stopColor="#f5e4c3" />
              <stop offset="100%" stopColor="#806230" />
            </linearGradient>
            <linearGradient id={`silver-grad-${watch.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7a7a7a" />
              <stop offset="50%" stopColor="#d4d4d4" />
              <stop offset="100%" stopColor="#4d4d4d" />
            </linearGradient>
            <linearGradient id={`rosegold-grad-${watch.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b87a63" />
              <stop offset="50%" stopColor="#e8b6a2" />
              <stop offset="100%" stopColor="#91533e" />
            </linearGradient>
            <linearGradient id={`stealth-grad-${watch.name}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#151515" />
              <stop offset="50%" stopColor="#2a2a2a" />
              <stop offset="100%" stopColor="#0a0a0a" />
            </linearGradient>
          </defs>

          {/* Straps */}
          <path d="M225,50 L228,180 L272,180 L275,50 Z" fill={watch.strapColor} />
          <path d="M225,450 L228,320 L272,320 L275,450 Z" fill={watch.strapColor} />

          {/* Case Ring */}
          <circle
            cx="250"
            cy="250"
            r="100"
            fill={
              watch.type === "classic"
                ? `url(#gold-grad-${watch.name})`
                : watch.type === "voyager"
                ? `url(#silver-grad-${watch.name})`
                : watch.type === "eclipse"
                ? `url(#stealth-grad-${watch.name})`
                : `url(#rosegold-grad-${watch.name})`
            }
            stroke={watch.type === "eclipse" ? "#222" : "#4a3c25"}
            strokeWidth="1"
          />
          {/* Inner Groove */}
          <circle cx="250" cy="250" r="86" fill="#111" />
          <circle cx="250" cy="250" r="82" fill="none" stroke={watch.accentColor} strokeWidth="1.5" opacity="0.8" />

          {/* Special Open Heart Gear for Odyssey */}
          {watch.isSpecial && (
            <>
              <circle cx="250" cy="285" r="20" fill="#2d1c16" stroke="url(#rosegold-grad-TITAN Odyssey)" strokeWidth="1.5" />
              <circle cx="245" cy="280" r="10" fill="none" stroke="#e8b6a2" strokeWidth="1" strokeDasharray="2,2" />
            </>
          )}

          {/* Ticks */}
          <line x1="250" y1="172" x2="250" y2="180" stroke={watch.accentColor} strokeWidth="2.5" />
          <line x1="330" y1="250" x2="322" y2="250" stroke={watch.accentColor} strokeWidth="2.5" />
          <line x1="250" y1="328" x2="250" y2="320" stroke={watch.accentColor} strokeWidth="2.5" />
          <line x1="170" y1="250" x2="178" y2="250" stroke={watch.accentColor} strokeWidth="2.5" />

          {/* Hands */}
          <line x1="250" y1="250" x2="250" y2="195" stroke={watch.accentColor} strokeWidth="3" strokeLinecap="round" />
          <line x1="250" y1="250" x2="295" y2="250" stroke={watch.accentColor} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="250" cy="250" r="4.5" fill={watch.accentColor} />
        </svg>

        {/* Hover Details overlay */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center pointer-events-none"
        >
          <span className="font-sans text-[10px] tracking-[3px] uppercase text-gold border border-gold px-4 py-2 rounded-full">
            Acquire Timepiece
          </span>
        </motion.div>
      </div>

      {/* Meta Content */}
      <div 
        className="flex justify-between items-center w-full"
        style={{ transform: "translateZ(15px)" }}
      >
        <div>
          <h3 className="font-serif text-lg text-text-primary mb-1">{watch.name}</h3>
          <span className="font-sans text-xs text-text-muted">{watch.type.toUpperCase()} SERIES</span>
        </div>
        <span className="font-sans text-sm text-gold font-light">{watch.price}</span>
      </div>
    </motion.div>
  );
}

export default function CollectionGrid() {
  return (
    <section id="collection" className="w-full py-20 md:py-32 bg-[#050505] border-b border-gold-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        {/* Intro */}
        <div className="mb-16 text-center md:text-left">
          <span className="gold-subtitle">The Chrono Suite</span>
          <h2 className="font-serif text-3xl md:text-5xl font-light text-text-primary">
            The Collection
          </h2>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
          {watches.map((watch) => (
            <CollectionCard key={watch.name} watch={watch} />
          ))}
        </div>
      </div>
    </section>
  );
}
