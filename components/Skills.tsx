"use client";

import { motion } from "framer-motion";
import { Atom, Compass, Code, Cpu, Server, Database, Terminal, Flame } from "lucide-react";

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  // Bento grid config: some cards span larger columns/rows for premium Awwwards feel
  const skills = [
    { name: "React", icon: Atom, color: "text-[#61DAFB]", sizeClass: "col-span-1 md:col-span-2" },
    { name: "Next.js", icon: Compass, color: "text-brand-black", sizeClass: "col-span-1" },
    { name: "TypeScript", icon: Code, color: "text-[#3178C6]", sizeClass: "col-span-1" },
    { name: "Node.js", icon: Cpu, color: "text-[#339933]", sizeClass: "col-span-1 md:col-span-2" },
    { name: "Express", icon: Server, color: "text-brand-gray", sizeClass: "col-span-1" },
    { name: "MongoDB", icon: Database, color: "text-[#47A248]", sizeClass: "col-span-1" },
    { name: "Python", icon: Terminal, color: "text-[#3776AB]", sizeClass: "col-span-1 md:col-span-2" },
    { name: "Tailwind", icon: Flame, color: "text-[#06B6D4]", sizeClass: "col-span-1" },
  ];

  return (
    <section
      id="skills"
      className="relative py-24 md:py-32 bg-brand-white text-brand-black overflow-hidden"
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
              Skills & Tech
            </h2>
            <div className="w-20 h-2 bg-brand-red mt-4 rounded-full mx-auto md:mx-0" />
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full">
            {skills.map((skill, idx) => {
              const IconComponent = skill.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ rotate: 3, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className={`bg-white border-2 border-brand-black/5 p-8 rounded-[30px] shadow-sm hover:shadow-xl hover:border-brand-red/10 transition-shadow duration-300 flex flex-col justify-between items-start text-left cursor-pointer group ${skill.sizeClass}`}
                >
                  <div className={`p-4 bg-brand-black/5 rounded-2xl ${skill.color} group-hover:bg-brand-red group-hover:text-brand-white transition-colors duration-300`}>
                    <IconComponent size={28} />
                  </div>
                  <div className="mt-8">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-gray/60">
                      Technology
                    </span>
                    <h3 className="text-2xl font-black font-display uppercase tracking-tight text-brand-black mt-1">
                      {skill.name}
                    </h3>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
