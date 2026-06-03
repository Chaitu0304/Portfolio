/**
 * Portfolio Configuration - Chaitanya Alubilli
 * Easily customize your details, skills, experiences, and projects here.
 */

const CONFIG = {
  profile: {
    name: "Chaitanya Alubilli",
    title: "Full Stack Web Developer",
    subTitle: "Architecting Premium Digital Experiences",
    about: "I am a high-performance Full Stack Developer passionate about crafting visually stunning, ultra-fast, and deeply intuitive web applications. Combining clean architectural design with modern interactive interfaces, I translate complex requirements into state-of-the-art software solutions.",
    email: "chaitanya.alubilli@example.com", // Replace with actual email
    resumeUrl: "#", // Add link to resume PDF or keep "#"
    socials: {
      github: "https://github.com", // Replace with actual GitHub profile
      linkedin: "https://linkedin.com", // Replace with actual LinkedIn profile
      twitter: "https://twitter.com", // Replace with actual Twitter profile
      email: "mailto:chaitanya.alubilli@example.com"
    }
  },

  // Highlighted Tech Stacks with proficiency percentages for animations
  skills: [
    { name: "Frontend", items: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "CSS3 / SCSS / Tailwind", level: 95 },
      { name: "Three.js / WebGL", level: 75 }
    ]},
    { name: "Backend & Cloud", items: [
      { name: "Node.js / Express", level: 90 },
      { name: "Python / Django", level: 85 },
      { name: "PostgreSQL / MongoDB", level: 88 },
      { name: "AWS / Docker / CI/CD", level: 80 }
    ]},
    { name: "Specialties", items: [
      { name: "System Architecture", level: 85 },
      { name: "RESTful & GraphQL APIs", level: 95 },
      { name: "UI/UX Micro-Interactions", level: 90 },
      { name: "Performance Optimization", level: 92 }
    ]}
  ],

  // Career and Education History
  timeline: [
    {
      year: "2024 - Present",
      role: "Lead Full Stack Engineer",
      company: "Apex Tech Solutions",
      description: "Spearheaded the development of a real-time collaborative workspace, reducing server latency by 40% and increasing user retention by 25%."
    },
    {
      year: "2022 - 2024",
      role: "Senior Frontend Developer",
      company: "Innovate Labs",
      description: "Designed responsive SaaS dashboards, engineered complex interactive data visualizations, and migrated legacy applications to React/Next.js."
    },
    {
      year: "2020 - 2022",
      role: "Full Stack Developer",
      company: "PixelCraft Agency",
      description: "Developed and maintained dozens of bespoke client websites. Built custom REST APIs and payment gateway integrations."
    },
    {
      year: "2016 - 2020",
      role: "B.Tech in Computer Science",
      company: "University of Technology",
      description: "Graduated with honors. Specialized in software engineering, database management, and human-computer interaction."
    }
  ],

  // Projects - easy to add, modify, or delete
  projects: [
    {
      title: "Synthetix AI Workspace",
      description: "An AI-powered IDE and collaborative platform featuring real-time code execution, multiplayer editing, and intelligent context-aware completions.",
      category: "fullstack",
      tags: ["React", "Node.js", "Socket.io", "OpenAI API", "Docker"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Aether Web3 Gateway",
      description: "A decentralized decentralized finance dashboard supporting multi-chain token swaps, liquidity pooling, and real-time smart contract transaction analysis.",
      category: "frontend",
      tags: ["Next.js", "TypeScript", "Ethers.js", "Web3Modal", "Chart.js"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Helix Analytics Engine",
      description: "A high-performance pipeline parsing millions of records and visualizing throughput data, error logs, and system health in a fully responsive, canvas-rendered dashboard.",
      category: "backend",
      tags: ["Python", "FastAPI", "InfluxDB", "Redis", "WebGL"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Vortex DevOps Engine",
      description: "A developer tool designed to capture local bundle assets, run CI/CD diagnostics, and deploy lightweight containers to edge clusters with single-command speed.",
      category: "utilities",
      tags: ["Rust", "Bash", "Go", "Docker API", "gRPC"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=600&auto=format&fit=crop"
    }
  ]
};
