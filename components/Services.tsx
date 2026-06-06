"use client";

import { motion } from "framer-motion";
import { Code2, Server, Palette } from "lucide-react";

export default function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const services = [
    {
      title: "Frontend Development",
      description:
        "Building responsive, high-performance user interfaces using React, Next.js, and TypeScript. Focused on premium motion, accessibility, and zero-bundle server rendering.",
      icon: Code2,
    },
    {
      title: "Backend Development",
      description:
        "Architecting distributed service meshes, secure database models, and high-concurrency JSON APIs using Node.js (Fastify/Express), Python (FastAPI), Redis, and PostgreSQL.",
      icon: Server,
    },
    {
      title: "UI/UX Design",
      description:
        "Designing bold, premium user experiences in Figma. Crafting consistent spacing systems, robust design tokens, and smooth, interactive motion choreographies.",
      icon: Palette,
    },
  ];

  return (
    <section
      id="services"
      className="relative min-h-screen py-24 md:py-32 flex items-center bg-brand-white text-brand-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-16"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter font-display text-brand-black select-none">
              Services
            </h2>
            <div className="w-20 h-2 bg-brand-red mt-4 rounded-full mx-auto md:mx-0" />
          </motion.div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {services.map((service, idx) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ scale: 1.03, y: -5 }}
                  transition={{ type: "spring", stiffness: 350, damping: 20 }}
                  className="bg-white border-2 border-brand-black/5 p-8 md:p-10 rounded-[30px] shadow-sm hover:shadow-2xl hover:border-brand-red/15 transition-all duration-300 flex flex-col items-start text-left group cursor-default"
                >
                  <div className="p-4 bg-brand-red/10 rounded-2xl text-brand-red mb-8 group-hover:bg-brand-red group-hover:text-brand-white transition-colors duration-300">
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-2xl font-bold font-display uppercase tracking-tight text-brand-black">
                    {service.title}
                  </h3>
                  <p className="text-brand-gray mt-4 leading-relaxed font-sans text-sm md:text-base">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
