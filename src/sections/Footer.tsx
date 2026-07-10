"use client";

import React from "react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#060606] pt-20 pb-10 border-t border-gold-border select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-20 w-full mb-16">
        
        {/* Brand Creed */}
        <div className="flex flex-col gap-5">
          <h3 className="font-serif text-2xl tracking-[6px] text-gold font-semibold">TITAN</h3>
          <p className="font-sans text-sm leading-relaxed text-text-muted max-w-sm">
            Precision instruments engineered in Switzerland for those who value eternity.
          </p>
        </div>

        {/* Links Col */}
        <div className="flex flex-col gap-4">
          <h4 className="font-sans text-xs tracking-wider uppercase text-gold font-medium mb-1">
            Navigation
          </h4>
          <nav className="flex flex-col gap-3 font-sans text-sm text-text-muted">
            <a href="#hero" className="hover:text-text-primary hover:pl-1 transition-all duration-300">
              Home
            </a>
            <a href="#philosophy" className="hover:text-text-primary hover:pl-1 transition-all duration-300">
              Heritage
            </a>
            <a href="#collection" className="hover:text-text-primary hover:pl-1 transition-all duration-300">
              Collection
            </a>
            <a href="#craftsmanship" className="hover:text-text-primary hover:pl-1 transition-all duration-300">
              Craftsmanship
            </a>
            <a href="#configurator" className="hover:text-text-primary hover:pl-1 transition-all duration-300">
              Configurator
            </a>
          </nav>
        </div>

        {/* Newsletter Allocation signup */}
        <div className="flex flex-col gap-4">
          <h4 className="font-sans text-xs tracking-wider uppercase text-gold font-medium mb-1">
            Register Interest
          </h4>
          <p className="font-sans text-sm text-text-muted mb-2">
            Subscribe to receive private allocations for our upcoming limited additions.
          </p>
          <form
            className="flex gap-2 w-full"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Allocation interest registered.");
            }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-grow bg-[#121212] border border-white/5 focus:border-gold rounded-full px-5 py-2.5 text-xs text-text-primary outline-none transition-colors duration-300 font-sans"
            />
            <button
              type="submit"
              className="bg-gold hover:bg-gold-hover text-bg-dark rounded-full px-5 py-2.5 text-xs tracking-wider uppercase font-sans font-medium transition-colors duration-300 cursor-pointer"
            >
              Entry
            </button>
          </form>
        </div>

      </div>

      {/* Footer Bottom metadata */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="w-full h-[1px] bg-white/5 mb-8" />
        
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-muted font-sans font-light">
          <span>&copy; {new Date().getFullYear()} TITAN Chronometres. All rights reserved.</span>
          <div className="flex gap-6">
            <a href="#" className="hover:text-text-primary transition-colors duration-300">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-text-primary transition-colors duration-300">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-text-primary transition-colors duration-300">
              Geneva Atelier
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
