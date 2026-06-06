/**
 * Portfolio Configuration - Chaitanya Alubilli
 * Senior-level Engineering & Tech Lead data registry.
 */

const CONFIG = {
  profile: {
    name: "Chaitanya Alubilli",
    title: "Principal Engineer & Tech Lead",
    subTitle: "Architecting High-Scale Systems & Mentoring High-Performing Teams",
    about: "I am an R&D Lead and Principal Engineer specializing in high-concurrency systems, distributed architectures, and modern web application scaling. Beyond writing code, I focus on diagnosing system bottlenecks, improving operational reliability, and cultivating high-performing engineering teams through empathetic mentorship and pragmatic architecture reviews.",
    email: "chaitanya.alubilli@example.com", // Replace with actual email
    resumeUrl: "#", // Add link to resume PDF
    socials: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:chaitanya.alubilli@example.com"
    },
    // Contextualized engineering impact metrics (replacing vanity percentages)
    impactMetrics: [
      {
        value: "10k+ RPS",
        label: "Concurrency Scaling",
        details: "Architected distributed service meshes scaling past 10k concurrent requests per second under peak load."
      },
      {
        value: "99.99%",
        label: "Service Availability",
        details: "Maintained 99.99% service uptime across cloud deployments through auto-healing infrastructure."
      },
      {
        value: "45% Delay Cuts",
        label: "Latency Optimization",
        details: "Optimized runtime execution loops and database queries, trimming core API response times by 45%."
      }
    ]
  },

  // Tech stack items re-framed as "Engineering Decisions" with trade-off context
  engineeringDecisions: [
    {
      category: "Frontend Architecture",
      decisions: [
        {
          tech: "Next.js (App Router) & React",
          choice: "Server Actions & Streaming",
          why: "Adopted Next.js App Router for zero-bundle Server Actions, streaming critical layout sections using React Suspense boundaries to bypass standard API latency overhead.",
          impact: "Reduced Client-Side bundle size by 35% and decreased Largest Contentful Paint (LCP) by 1.2 seconds."
        },
        {
          tech: "TypeScript & strict-mode compilation",
          choice: "Design-Time Safety Contracts",
          why: "Enforced strict compilation schemas and auto-generated API types from backend swagger logs to prevent runtime issues.",
          impact: "Decreased production type mismatch errors to zero."
        }
      ]
    },
    {
      category: "Backend & Systems",
      decisions: [
        {
          tech: "Node.js (Fastify) vs Express",
          choice: "High-Performance JSON Schema Validation",
          why: "Replaced Express with Fastify due to its pre-compiled JSON schema compilation engines, accelerating serialization speeds for heavy API routes.",
          impact: "Boosted JSON serialization throughput by 3.2x under high load."
        },
        {
          tech: "PostgreSQL & Redis Caching",
          choice: "Read-Replica Routing & Multi-Tier Caching",
          why: "Routed analytics queries to read-replicas while keeping write channels isolated. Added Redis cache layers for static lookup endpoints.",
          impact: "Reduced primary DB read workloads by 60%, maintaining latencies under 50ms."
        }
      ]
    },
    {
      category: "Deployment & Scale",
      decisions: [
        {
          tech: "Docker & AWS ECS/Fargate",
          choice: "Serverless Container Orchestration",
          why: "Migrated standard servers to ECS container tasks scaling dynamically on CPU thresholds to avoid hardware overhead.",
          impact: "Halved cloud infrastructure run costs while auto-handling traffic spikes smoothly."
        },
        {
          tech: "CI/CD & Automated Testing",
          choice: "Zero-Human Deployment Pipelines",
          why: "Set up GitHub Actions with regression suites, unit tests, and Playwright end-to-end tests, pushing only verified commits to edge clusters.",
          impact: "Reduced release rollbacks by 90% and shortened deployment cycle times to 8 minutes."
        }
      ]
    }
  ],

  // Leadership & Mentorship Philosophy details
  leadership: [
    {
      title: "Empathetic Mentorship",
      philosophy: "Guiding developers through objective-based growth paths, weekly pair programming, and interactive system-design mocks.",
      impact: "Mentored 6 junior engineers to senior/mid levels; fostered collaborative team environments."
    },
    {
      title: "Pragmatic Code Ownership",
      philosophy: "Structuring asynchronous review pipelines focusing on scalability, interface design, security, and edge-cases rather than pedantic style lint formatting.",
      impact: "Reduced average PR cycle times from 2 days to 4 hours while preserving system reliability."
    },
    {
      title: "Tech-Debt Management",
      philosophy: "Balancing code refactoring with business shipping priorities. Dedicating 20% of standard sprints to refactoring legacy bottlenecks.",
      impact: "Refactored legacy billing systems with zero downtime while shipping feature iterations on schedule."
    }
  ],

  // Projects upgraded with real technical post-mortems (Failures & Fixes)
  projects: [
    {
      title: "Synthetix AI Workspace",
      description: "An AI-powered collaborative editor featuring real-time code execution, multiplayer editing, and intelligent context completions.",
      category: "fullstack",
      tags: ["React", "Node.js", "Socket.io", "Redis", "Docker"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1618401471353-b98aedd07871?q=80&w=600&auto=format&fit=crop",
      postMortem: {
        problem: "Multiplayer state synchronization race conditions during network latency spikes.",
        details: "Under high latency, concurrent operational transform (OT) cursor events arrived out-of-order, causing code text to drift and desynchronize between collaborative clients.",
        fix: "Engineered a sequence-verified transaction-ordering queue using Redis on the backend. Implemented client-side optimistic UI state rendering, rolling back and re-playing keystrokes from the last verified server index if out-of-sequence ID sequences are captured."
      }
    },
    {
      title: "Aether DeFi Pricing Aggregator",
      description: "A decentralized DeFi portal parsing pricing models across multiple smart contracts and liquidity pools in real time.",
      category: "frontend",
      tags: ["Next.js", "TypeScript", "Ethers.js", "Chart.js"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop",
      postMortem: {
        problem: "Aggressive rate limits and latency from public blockchain RPC nodes.",
        details: "Querying multiple blockchain pools concurrently on user loads triggered RPC node rate-limiting, increasing dashboard load latency to 4.5 seconds.",
        fix: "Built an edge proxy layer using Redis cache with variable cache decay (shorter cache for volatile pools, longer for static assets). Implemented a multi-provider fallback RPC pool that automatically routes around limited nodes."
      }
    },
    {
      title: "Helix Analytics Engine",
      description: "A high-performance system parsing millions of telemetry records and rendering throughput health maps on an interactive dashboard.",
      category: "backend",
      tags: ["FastAPI", "InfluxDB", "Redis", "Kafka"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
      postMortem: {
        problem: "Database write deadlock conditions under high telemetry spikes.",
        details: "During log bursts, direct indexing write streams created resource locking conflicts on relational tables, crashing primary query nodes.",
        fix: "Decoupled direct writes by introducing Kafka queues to buffer bursts. Re-architected ingestion pipelines to perform bulk micro-batches (50k rows per transaction) and adjusted indexing keys to prevent page-lock contentions."
      }
    },
    {
      title: "Vortex DevOps Micro-Engine",
      description: "A lightweight CLI tool running bundle size diagnostics and pushing containers to edge locations with high efficiency.",
      category: "utilities",
      tags: ["Rust", "Docker API", "gRPC"],
      githubLink: "https://github.com",
      liveLink: "https://example.com",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?q=80&w=600&auto=format&fit=crop",
      postMortem: {
        problem: "File descriptor depletion and micro-daemon crashes during massive parallel builds.",
        details: "Spinning up thousands of concurrent container deployment threads exhausted the local OS file descriptor limit, locking up edge worker nodes.",
        fix: "Configured explicit resource constraints within Rust daemon threadpools. Overrode local OS limits using setrlimit commands, and integrated persistent HTTP connection pool recycling to reuse sockets."
      }
    }
  ]
};
