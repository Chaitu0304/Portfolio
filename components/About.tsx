"use client";

import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const stats = [
    { value: "3+", label: "Years Experience" },
    { value: "20+", label: "Projects Completed" },
    { value: "100%", label: "Passion & Drive" },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen py-24 md:py-32 flex items-center bg-brand-white text-brand-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Side: Huge Title & Description */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter font-display text-brand-black select-none">
                About Me
              </h2>
              <div className="w-20 h-2 bg-brand-red mt-4 rounded-full" />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl font-normal text-brand-gray mt-8 leading-relaxed font-sans"
            >
              I am a Principal Engineer and Tech Lead specializing in high-concurrency systems, distributed architectures, and modern web application scaling. Beyond writing code, I focus on diagnosing system bottlenecks, improving operational reliability, and cultivating high-performing engineering teams through empathetic mentorship and pragmatic architecture reviews.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg font-light text-brand-gray/80 mt-4 leading-relaxed font-sans"
            >
              My design and architectural philosophy centers on clean structure, extreme performance optimization, and scalable modular designs. I enjoy turning complex system challenges into smooth, premium user interfaces that load instantly.
            </motion.p>
          </div>

          {/* Right Side: Statistics Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 w-full lg:pl-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -15, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="bg-white border-2 border-brand-black/5 p-8 rounded-[30px] shadow-sm hover:shadow-xl hover:border-brand-red/10 transition-shadow duration-300 flex flex-col items-center justify-center text-center cursor-default group"
              >
                <span className="text-5xl md:text-6xl font-black font-display text-brand-red group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </span>
                <span className="text-sm md:text-base font-bold font-display uppercase tracking-wider text-brand-black/70 mt-2">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
