"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle } from "lucide-react";

const Github = ({ size = 20, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Linkedin = ({ size = 20, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Twitter = ({ size = 20, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const socials = [
    { icon: Github, href: "https://github.com", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Mail, href: "mailto:chaitanya.alubilli@example.com", label: "Email" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: "", email: "", message: "" });

    // Reset success state after a few seconds
    setTimeout(() => setIsSuccess(false), 5000);
  };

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
      id="contact"
      className="relative py-24 md:py-32 bg-brand-white text-brand-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Side: Large typography & social icons */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter font-display leading-[0.9] select-none text-brand-black">
                Let's Build <br />
                Something <br />
                <span className="text-brand-red">Amazing</span>
              </h2>
              <div className="w-20 h-2 bg-brand-red mt-6 rounded-full" />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg font-normal text-brand-gray mt-6 leading-relaxed max-w-md font-sans"
            >
              Have a complex architecture to build, a team to scale, or a high-concurrency bottleneck to solve? Drop me a message and let's configure the solution.
            </motion.p>

            {/* Social Icons */}
            <motion.div variants={itemVariants} className="flex gap-4 mt-8">
              {socials.map((social, idx) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-4 bg-brand-black/5 text-brand-black hover:bg-brand-red hover:text-brand-white rounded-full transition-colors duration-300 shadow-sm hover:shadow-md hover:scale-105 transform"
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Right Side: Form */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-6 w-full bg-white border-2 border-brand-black/5 p-8 md:p-10 rounded-[30px] shadow-sm relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                >
                  {/* Name field */}
                  <div className="flex flex-col items-start">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-black/75 mb-2 font-display">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 bg-brand-black/5 border border-brand-black/5 focus:border-brand-red/50 focus:outline-none rounded-full font-sans text-sm text-brand-black transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col items-start">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-black/75 mb-2 font-display">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 bg-brand-black/5 border border-brand-black/5 focus:border-brand-red/50 focus:outline-none rounded-full font-sans text-sm text-brand-black transition-colors"
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col items-start">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-black/75 mb-2 font-display">
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Hey, let's collaborate on..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-6 py-4 bg-brand-black/5 border border-brand-black/5 focus:border-brand-red/50 focus:outline-none rounded-[20px] font-sans text-sm text-brand-black transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-brand-black hover:bg-brand-red text-brand-white text-sm font-bold uppercase tracking-wider rounded-full transition-colors duration-300 flex items-center justify-center gap-2 transform hover:scale-102 shadow-md disabled:bg-brand-gray/50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-brand-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Message
                        <Send size={14} />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success-message"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="p-4 bg-brand-red/10 text-brand-red rounded-full mb-6"
                  >
                    <CheckCircle size={54} />
                  </motion.div>
                  <h3 className="text-2xl font-black font-display uppercase tracking-tight text-brand-black">
                    Message Sent!
                  </h3>
                  <p className="text-brand-gray mt-2 leading-relaxed font-sans text-sm max-w-xs">
                    Thanks for reaching out! I've received your request and will get back to you shortly.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
