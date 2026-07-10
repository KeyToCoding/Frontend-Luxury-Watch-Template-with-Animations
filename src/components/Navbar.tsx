/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor window scroll to toggle background solid state
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collection", href: "#collection" },
    { name: "Craftsmanship", href: "#craftsmanship" },
    { name: "Configure", href: "#configurator" },
    { name: "Contact", href: "#cta" },
  ];

  // Framer Motion menu overlay variants
  const menuVariants = {
    hidden: { y: "-100vh", opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as any,
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
    exit: {
      y: "-100vh",
      opacity: 0,
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1] as any,
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
  };

  const linkVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { ease: "easeOut" as any, duration: 0.4 } },
    exit: { y: -20, opacity: 0, transition: { ease: "easeIn" as any, duration: 0.3 } },
  } as any;

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 py-6 ${
          isScrolled
            ? "bg-bg-dark/95 backdrop-blur-md border-b border-gold-border py-4"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="font-serif text-2xl tracking-[6px] text-text-primary hover:text-gold transition-colors duration-300 font-semibold"
          >
            TITAN
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-sans text-xs tracking-[2px] uppercase text-text-muted hover:text-text-primary relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:height-[1px] after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#cta"
              className="border border-gold text-gold text-xs tracking-[2px] uppercase px-5 py-2 rounded-full hover:bg-gold hover:text-bg-dark transition-all duration-300"
            >
              Acquire
            </a>
          </nav>

          {/* Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-text-primary focus:outline-none z-50 cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 left-0 w-full h-screen bg-[#070707] z-30 flex flex-col justify-center items-center md:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={linkVariants}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-3xl tracking-[3px] text-text-primary hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
              <motion.div variants={linkVariants} className="mt-4">
                <a
                  href="#cta"
                  onClick={() => setMobileMenuOpen(false)}
                  className="border border-gold text-gold text-sm tracking-[2px] uppercase px-8 py-3 rounded-full hover:bg-gold hover:text-bg-dark transition-all duration-300"
                >
                  Acquire Timepiece
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
