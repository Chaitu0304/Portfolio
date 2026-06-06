"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, useMotionValue, useTransform } from "framer-motion";

export default function Hero() {
  // Mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      // Normalize values between -1 and 1
      const x = (clientX - innerWidth / 2) / (innerWidth / 2);
      const y = (clientY - innerHeight / 2) / (innerHeight / 2);
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Map mouse movement to translation coordinates
  const parallaxX = useTransform(mouseX, [-1, 1], [-25, 25]);
  const parallaxY = useTransform(mouseY, [-1, 1], [-25, 25]);

  // Reverse parallax for decorative shapes for depth
  const revParallaxX = useTransform(mouseX, [-1, 1], [30, -30]);
  const revParallaxY = useTransform(mouseY, [-1, 1], [30, -30]);

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center bg-brand-red text-brand-white overflow-visible pt-24 pb-16 md:py-0"
    >
      {/* Decorative Rotating Background Shapes (Opacity 30%) */}
      <motion.div
        style={{ x: revParallaxX, y: revParallaxY }}
        className="absolute top-[15%] left-[10%] opacity-30 select-none pointer-events-none hidden md:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor">
          <path d="M20 0L24 16L40 20L24 24L20 40L16 24L0 20L16 16Z" />
        </svg>
      </motion.div>

      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute bottom-[20%] left-[45%] opacity-30 select-none pointer-events-none hidden md:block"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="15" cy="15" r="13" />
        </svg>
      </motion.div>

      <motion.div
        style={{ x: revParallaxX, y: revParallaxY }}
        className="absolute top-[25%] right-[25%] opacity-30 select-none pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <span className="text-4xl font-light font-display">+</span>
      </motion.div>

      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        className="absolute top-[60%] right-[10%] opacity-20 select-none pointer-events-none"
        animate={{ rotate: 90 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      >
        <svg width="25" height="25" viewBox="0 0 25 25" fill="currentColor">
          <rect x="2" y="2" width="21" height="21" rx="4" fill="none" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
        {/* Left Side: Massive Typography */}
        <div className="md:col-span-7 flex flex-col items-start text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter uppercase font-display select-none">
              Hi, I'm <br />
              <span className="text-brand-black">Chaitanya</span>
            </h1>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display uppercase tracking-tight text-brand-black/90 mt-4">
              Full Stack Developer
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl font-normal max-w-xl text-brand-white/95 mt-6 leading-relaxed font-sans"
          >
            I build scalable web applications using React, Next.js, Node.js and modern technologies. Specializing in high-concurrency systems and premium designs.
          </motion.p>

          {/* Pill-shaped buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 mt-10"
          >
            <button
              onClick={(e) => handleScrollTo(e, "#projects")}
              className="px-8 py-4 bg-brand-black hover:bg-brand-white hover:text-brand-black text-brand-white text-base font-bold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-brand-black/20"
            >
              View My Work
            </button>
            <button
              onClick={(e) => handleScrollTo(e, "#contact")}
              className="px-8 py-4 bg-transparent border-2 border-brand-white hover:bg-brand-white hover:text-brand-black text-brand-white text-base font-bold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Contact Me
            </button>
          </motion.div>
        </div>

        {/* Right Side: Floating Portrait extending outside container */}
        <div className="md:col-span-5 relative w-full h-[450px] md:h-[600px] flex items-center justify-center overflow-visible">
          {/* Portrait Container */}
          <motion.div
            style={{ x: parallaxX, y: parallaxY }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[320px] h-[400px] sm:w-[380px] sm:h-[480px] md:w-[400px] md:h-[550px] overflow-visible"
          >
            {/* Background Accent Box to emphasize offset/extension */}
            <div className="absolute top-8 left-8 w-full h-full border-4 border-brand-black rounded-[35px] -z-10 select-none pointer-events-none" />

            {/* Main Image Frame */}
            <motion.div
              className="w-full h-full rounded-[30px] overflow-hidden bg-brand-white shadow-2xl relative border-8 border-brand-black"
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="/developer_portrait.png"
                alt="Chaitanya Alubilli Portrait"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-center scale-105 hover:scale-110 transition-transform duration-700"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decorative slant or overlap transition on bottom */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-brand-white pointer-events-none" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }} />
    </section>
  );
}
