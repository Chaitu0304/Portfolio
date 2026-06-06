"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  const items = [
    "React",
    "Next.js",
    "Node",
    "TypeScript",
    "MongoDB",
    "Python",
    "AI",
    "Tailwind",
  ];

  // Repeat items multiple times to ensure it fills the width and scrolls seamlessly
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <section className="relative py-12 md:py-16 bg-brand-red text-brand-white overflow-hidden border-y-4 border-brand-black select-none">
      <div className="flex w-full overflow-hidden">
        {/* Infinite scrolling wrapper */}
        <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] cursor-pointer">
          {marqueeItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black font-display uppercase tracking-wider px-8"
            >
              <span>{item}</span>
              <span className="text-brand-black ml-16">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
