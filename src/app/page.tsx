"use client";

import React, { useState, useEffect } from "react";
import Lenis from "lenis";

// Import Components & Sections
import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Marquee from "../sections/Marquee";
import Philosophy from "../sections/Philosophy";
import CollectionGrid from "../sections/CollectionGrid";
import CraftsmanshipPinned from "../sections/CraftsmanshipPinned";
import Configurator from "../sections/Configurator";
import Testimonials from "../sections/Testimonials";
import CTA from "../sections/CTA";
import Footer from "../sections/Footer";

export default function Home() {
  // Global customizable state for strap color to sync Canvas items
  const [strapColor, setStrapColor] = useState("#5c3e2b"); // tan brown default

  // Initialize Lenis smooth scroll on mount
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Clean up on component unmount
    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-bg-dark text-text-primary selection:bg-gold/30 selection:text-white flex flex-col w-full">
      {/* Fixed Sticky Header Navigation */}
      <Navbar />

      {/* Hero Exploded Assembly Section */}
      <Hero strapColor={strapColor} />

      {/* Auto-Scrolled Marquee Text Strip */}
      <Marquee />

      {/* Split philosophy parallax image statement */}
      <Philosophy />

      {/* Product Suite Cards display */}
      <CollectionGrid />

      {/* GSAP Pinned Details Close-up annotation zoom */}
      <CraftsmanshipPinned />

      {/* Real-time watch swatches configurator */}
      <Configurator strapColor={strapColor} setStrapColor={setStrapColor} />

      {/* Grayscale Press Logos and quote slider */}
      <Testimonials />

      {/* Call To Action & Spring Magnetic Button */}
      <CTA />

      {/* Brand Footer */}
      <Footer />
    </main>
  );
}
