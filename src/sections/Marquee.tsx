"use client";

import React from "react";

export default function Marquee() {
  const marqueeText = "SWISS MOVEMENT — SAPPHIRE CRYSTAL — HANDCRAFTED — LIMITED EDITION — ";

  return (
    <section className="relative overflow-hidden bg-[#0d0d0d] border-y border-gold-border py-5 rotate-[-1.5deg] scale-105 my-12 select-none z-10">
      <div className="flex w-full overflow-hidden">
        {/* Double wrap text for infinite scrolling effect */}
        <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] cursor-pointer">
          {Array.from({ length: 4 }).map((_, idx) => (
            <span
              key={idx}
              className="font-serif text-xl md:text-2xl tracking-[4px] text-transparent stroke-gold font-medium uppercase pr-8"
              style={{
                WebkitTextStroke: "0.5px #c9a86a",
              }}
            >
              {marqueeText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
