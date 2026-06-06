"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

interface ExperienceItem {
  year: string;
  role: string;
  company: string;
  bullets: string[];
}

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll tracking for the vertical progress line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  const experiences: ExperienceItem[] = [
    {
      year: "2024 - Present",
      role: "Principal Engineer & Tech Lead",
      company: "R&D Software Labs",
      bullets: [
        "Architected distributed service meshes scaling past 10k concurrent requests per second under peak load.",
        "Mentored 6 junior engineers to senior/mid levels and led technical architecture reviews.",
        "Reduced average PR cycle times from 2 days to 4 hours while preserving system reliability.",
      ],
    },
    {
      year: "2022 - 2024",
      role: "Senior Software Engineer",
      company: "Aether Technologies",
      bullets: [
        "Led core frontend migrations to Next.js App Router, decreasing Largest Contentful Paint by 1.2 seconds.",
        "Optimized runtime loops and database queries, trimming core API response times by 45%.",
        "Halved infrastructure cloud costs by migrating static servers to dynamically scaling AWS ECS containers.",
      ],
    },
    {
      year: "2020 - 2022",
      role: "Full Stack Engineer",
      company: "Helix Solutions Group",
      bullets: [
        "Boosted JSON API serialization throughput by 3.2x using Fastify schema validations.",
        "Decoupled direct analytics writes using Kafka queue brokers to buffer bursts and prevent locking.",
        "Engineered multiplayer state synchronization protocols using Redis and WebSockets.",
      ],
    },
  ];

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative py-24 md:py-32 bg-brand-white text-brand-black overflow-visible"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        {/* Section Header */}
        <div className="text-center mb-20 md:mb-28">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter font-display text-brand-black select-none">
            Experience Timeline
          </h2>
          <div className="w-20 h-2 bg-brand-red mt-4 rounded-full mx-auto" />
        </div>

        {/* Timeline Container */}
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
          {/* Animated Central Vertical Line */}
          <div className="absolute top-0 bottom-0 left-[20px] md:left-1/2 w-1 bg-brand-black/10 -translate-x-1/2 z-0 rounded-full" />
          <motion.div
            style={{ scaleY, originY: 0 }}
            className="absolute top-0 bottom-0 left-[20px] md:left-1/2 w-1 bg-brand-red -translate-x-1/2 z-10 rounded-full origin-top"
          />

          {/* Timeline Cards */}
          <div className="w-full flex flex-col gap-12 relative z-20">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row w-full items-start ${
                    isEven ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Card wrapper */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`relative w-full md:w-[45%] pl-10 md:pl-0 ${
                      isEven ? "md:pr-10 md:text-right" : "md:pl-10 md:text-left"
                    }`}
                  >
                    {/* Dot on Timeline */}
                    <div
                      className={`absolute top-6 w-5 h-5 rounded-full border-4 border-brand-white bg-brand-red shadow-sm z-30 transition-transform duration-300 hover:scale-125 ${
                        isEven
                          ? "left-[10px] md:left-auto md:-right-[12px]"
                          : "left-[10px] md:-left-[12px]"
                      }`}
                    />

                    {/* Content Box */}
                    <div className="bg-white border-2 border-brand-black/5 p-8 rounded-[30px] shadow-sm hover:shadow-xl hover:border-brand-red/10 transition-shadow duration-300 cursor-default">
                      <span className="inline-block px-3 py-1 bg-brand-red/10 text-brand-red text-xs font-bold uppercase tracking-wider rounded-full mb-4">
                        {exp.year}
                      </span>
                      <h3 className="text-2xl font-black font-display uppercase tracking-tight text-brand-black">
                        {exp.role}
                      </h3>
                      <h4 className="text-sm font-bold uppercase tracking-wide text-brand-gray mt-1 mb-4">
                        {exp.company}
                      </h4>
                      <ul
                        className={`text-sm md:text-base font-normal text-brand-gray/90 space-y-3 font-sans list-none flex flex-col ${
                          isEven ? "md:items-end" : "md:items-start"
                        }`}
                      >
                        {exp.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="relative pl-4">
                            <span className="absolute left-0 text-brand-red">•</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
