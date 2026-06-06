"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
}

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      quote: "Chaitanya is a rare talent who combines deep technical systems expertise with high-emotional intelligence leadership. He restructured our API services to support peak loads with zero downtime.",
      name: "Sarah Jenkins",
      role: "VP of Engineering",
      company: "Aether Technologies",
    },
    {
      quote: "Working with Chaitanya was an absolute game-changer. He translates complex architectural constraints into logical, clean milestones. His database optimizations saved us 60% on read workloads.",
      name: "Marcus Chen",
      role: "Senior Product Manager",
      company: "DeFi Pricing Corp",
    },
    {
      quote: "Chaitanya's mentorship transformed our engineering team. He built system architectures and ownership pipelines that reduced PR cycles from days to hours while boosting code reliability.",
      name: "Elena Rostova",
      role: "Engineering Director",
      company: "CloudScale Systems",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="testimonials"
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
              Client Feedback
            </h2>
            <div className="w-20 h-2 bg-brand-red mt-4 rounded-full mx-auto md:mx-0" />
          </motion.div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
            {testimonials.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ scale: 1.03, y: -8 }}
                transition={{ type: "spring", stiffness: 350, damping: 20 }}
                className="bg-white border-2 border-brand-black/5 p-8 md:p-10 rounded-[30px] shadow-sm hover:shadow-2xl hover:border-brand-red/10 transition-all duration-300 flex flex-col justify-between items-start text-left cursor-default group relative"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-8 text-brand-red/10 group-hover:text-brand-red/20 transition-colors duration-300">
                  <Quote size={48} />
                </div>

                <p className="text-brand-gray/95 font-sans leading-relaxed italic text-sm md:text-base relative z-10">
                  "{item.quote}"
                </p>

                <div className="mt-8 flex flex-col pt-6 border-t border-brand-black/5 w-full">
                  <span className="text-lg font-black font-display uppercase tracking-tight text-brand-black">
                    {item.name}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-gray/70 mt-1">
                    {item.role} • {item.company}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
