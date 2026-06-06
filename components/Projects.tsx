"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";

const Github = ({ size = 14, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

interface Project {
  title: string;
  description: string;
  category: string;
  tags: string[];
  githubLink: string;
  liveLink: string;
  image: string;
  postMortem: {
    problem: string;
    details: string;
    fix: string;
  };
}

export default function Projects() {
  const projects: Project[] = [
    {
      title: "Synthetix AI Workspace",
      description: "An AI-powered collaborative editor featuring real-time code execution, multiplayer editing, and intelligent context completions. Solves race conditions under high network latency.",
      category: "Fullstack",
      tags: ["React", "Node.js", "Socket.io", "Redis", "Docker"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "/projects/synthetix.png",
      postMortem: {
        problem: "Multiplayer state synchronization race conditions during network latency spikes.",
        details: "Under high latency, concurrent operational transform (OT) cursor events arrived out-of-order, causing code text to drift and desynchronize between collaborative clients.",
        fix: "Engineered a sequence-verified transaction-ordering queue using Redis on the backend. Implemented client-side optimistic UI state rendering, rolling back and re-playing keystrokes from the last verified server index if out-of-sequence ID sequences are captured."
      }
    },
    {
      title: "Aether DeFi Pricing Aggregator",
      description: "A decentralized DeFi portal parsing pricing models across multiple smart contracts and liquidity pools in real time. Defeats aggressive rate limits and RPC node latency.",
      category: "Frontend",
      tags: ["Next.js", "TypeScript", "Ethers.js", "Chart.js"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "/projects/aether.png",
      postMortem: {
        problem: "Aggressive rate limits and latency from public blockchain RPC nodes.",
        details: "Querying multiple blockchain pools concurrently on user loads triggered RPC node rate-limiting, increasing dashboard load latency to 4.5 seconds.",
        fix: "Built an edge proxy layer using Redis cache with variable cache decay (shorter cache for volatile pools, longer for static assets). Implemented a multi-provider fallback RPC pool that automatically routes around limited nodes."
      }
    },
    {
      title: "Helix Analytics Engine",
      description: "A high-performance analytics platform parsing millions of telemetry records and rendering throughput health maps on an interactive dashboard. Built to resolve database write deadlocks.",
      category: "Backend",
      tags: ["FastAPI", "InfluxDB", "Redis", "Kafka"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "/projects/helix.png",
      postMortem: {
        problem: "Database write deadlock conditions under high telemetry spikes.",
        details: "During log bursts, direct indexing write streams created resource locking conflicts on relational tables, crashing primary query nodes.",
        fix: "Decoupled direct writes by introducing Kafka queues to buffer bursts. Re-architected ingestion pipelines to perform bulk micro-batches (50k rows per transaction) and adjusted indexing keys to prevent page-lock contentions."
      }
    },
    {
      title: "Vortex DevOps Micro-Engine",
      description: "A lightweight CLI tool running bundle size diagnostics and pushing containers to edge locations with high efficiency. Fixes file descriptor depletion under massive parallel builds.",
      category: "Systems",
      tags: ["Rust", "Docker API", "gRPC"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "/projects/vortex.png",
      postMortem: {
        problem: "File descriptor depletion and micro-daemon crashes during massive parallel builds.",
        details: "Spinning up thousands of concurrent container deployment threads exhausted the local OS file descriptor limit, locking up edge worker nodes.",
        fix: "Configured explicit resource constraints within Rust daemon threadpools. Overrode local OS limits using setrlimit commands, and integrated persistent HTTP connection pool recycling to reuse sockets."
      }
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section
      id="projects"
      className="relative py-24 md:py-32 bg-brand-white text-brand-black overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-24"
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tighter font-display text-brand-black select-none">
              Featured Projects
            </h2>
            <div className="w-20 h-2 bg-brand-red mt-4 rounded-full mx-auto md:mx-0" />
          </motion.div>

          {/* Projects List */}
          <div className="flex flex-col gap-24 md:gap-32 w-full">
            {projects.map((project, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}
                >
                  {/* Image Block */}
                  <div className={`lg:col-span-6 w-full ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -8 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="relative w-full h-[250px] sm:h-[350px] md:h-[420px] rounded-[30px] overflow-hidden bg-brand-black/5 border-2 border-brand-black/5 shadow-md hover:shadow-2xl transition-all duration-300"
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover object-center scale-100 hover:scale-105 transition-transform duration-700 select-none"
                      />
                      <div className="absolute top-6 left-6 px-4 py-1.5 bg-brand-red text-brand-white text-xs font-bold uppercase tracking-wider rounded-full">
                        {project.category}
                      </div>
                    </motion.div>
                  </div>

                  {/* Content Block */}
                  <div className={`lg:col-span-6 flex flex-col items-start text-left ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tight font-display text-brand-black">
                      {project.title}
                    </h3>
                    <p className="text-brand-gray mt-6 leading-relaxed font-sans text-sm md:text-base">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-3.5 py-1.5 bg-brand-black/5 text-brand-black/80 text-xs font-semibold rounded-full uppercase tracking-wider border border-brand-black/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Technical Post-Mortem Dropdown/Note */}
                    <div className="w-full mt-6 bg-brand-black/[0.02] border border-brand-black/5 p-5 rounded-2xl text-left">
                      <span className="text-xs font-bold uppercase tracking-widest text-brand-red block mb-2 font-display">
                        Technical Challenge & Solution
                      </span>
                      <p className="text-xs font-semibold text-brand-black/90 leading-relaxed font-sans">
                        <span className="font-bold">Failure:</span> {project.postMortem.problem} <br />
                        <span className="font-bold">Resolution:</span> {project.postMortem.fix}
                      </p>
                    </div>

                    {/* Link buttons */}
                    <div className="flex flex-wrap gap-4 mt-8">
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-brand-black hover:bg-brand-red text-brand-white text-xs font-bold uppercase tracking-wider rounded-full transition-colors duration-300 transform hover:scale-105 shadow-md"
                      >
                        Live Demo
                        <ExternalLink size={14} />
                      </a>
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-brand-black hover:bg-brand-black hover:text-brand-white text-brand-black text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 transform hover:scale-105"
                      >
                        GitHub
                        <Github size={14} />
                      </a>
                    </div>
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
