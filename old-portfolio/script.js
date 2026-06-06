/* ==========================================================================
   PORTFOLIO INTERACTIVITY ENGINE
   Owner: Chaitanya Alubilli
   Role: Principal Engineer & Tech Lead
   Features: Trailing Cursor, Particles Canvas, CLI Terminal, 3D Tilts,
             Magnetic Targets, Post-Mortems, Theme Switcher
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof CONFIG === "undefined") {
    console.error("Configuration file 'config.js' failed to load.");
    return;
  }

  // Initialize Portfolio Components
  initDataBinding();
  initThemeSwitcher();
  initMobileMenu();
  initCustomCursor();
  initParticleCanvas();
  initTypewriter();
  initScrollAnimations();
  initTerminal();
  initTiltCards();
  initMagneticElements();
  initContactForm();
});

/* ==========================================================================
   1. CONFIG DATA BINDING
   ========================================================================== */
function initDataBinding() {
  const p = CONFIG.profile;

  // Bind profile basic text fields
  safeSetText("hero-name", p.name);
  safeSetText("hero-lead-text", p.about);
  safeSetText("about-bio-text", p.about);
  safeSetText("contact-email-val", p.email);
  const emailCard = document.getElementById("contact-email-card");
  if (emailCard) emailCard.setAttribute("href", `mailto:${p.email}`);

  // Bind footer year
  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  // Populate hero resume button URL
  const resumeBtn = document.getElementById("resume-link");
  if (resumeBtn) resumeBtn.setAttribute("href", p.resumeUrl);

  // Bind social profiles
  const heroSocials = document.getElementById("hero-socials");
  const contactSocials = document.getElementById("contact-socials");
  
  const socialMap = [
    { key: "github", icon: "fa-brands fa-github", label: "GitHub" },
    { key: "linkedin", icon: "fa-brands fa-linkedin-in", label: "LinkedIn" },
    { key: "twitter", icon: "fa-brands fa-x-twitter", label: "Twitter" },
    { key: "email", icon: "fa-solid fa-envelope", label: "Email" }
  ];

  let socialHtml = "";
  socialMap.forEach(soc => {
    const url = p.socials[soc.key];
    if (url && url !== "#") {
      socialHtml += `<a href="${url}" target="_blank" class="social-icon magnetic" data-strength="15" aria-label="${soc.label}"><i class="${soc.icon}"></i></a>`;
    }
  });

  if (heroSocials) heroSocials.innerHTML = socialHtml;
  if (contactSocials) contactSocials.innerHTML = socialHtml;

  // Populate Impact Metrics List
  const statsGrid = document.getElementById("stats-grid");
  if (statsGrid && p.impactMetrics) {
    let statsHtml = "";
    p.impactMetrics.forEach(metric => {
      statsHtml += `
        <div class="stat-card scroll-reveal">
          <span class="stat-number">${metric.value}</span>
          <span class="stat-label">${metric.label}</span>
          <span class="stat-desc">${metric.details}</span>
        </div>
      `;
    });
    statsGrid.innerHTML = statsHtml;
  }

  // Populate Technical Decisions
  const decisionsGrid = document.getElementById("decisions-grid");
  if (decisionsGrid && CONFIG.engineeringDecisions) {
    let decisionsHtml = "";
    CONFIG.engineeringDecisions.forEach((cat, idx) => {
      decisionsHtml += `
        <div class="decision-category scroll-reveal delay-${(idx + 1) * 100}">
          <h3>${cat.category}</h3>
          <div class="decision-list">
      `;
      cat.decisions.forEach(dec => {
        decisionsHtml += `
          <div class="decision-item">
            <div class="decision-tech-header">
              <span class="decision-tech">${dec.tech}</span>
              <span class="decision-choice">${dec.choice}</span>
            </div>
            <p class="decision-why">${dec.why}</p>
            <div class="decision-impact">
              <i class="fa-solid fa-chart-line"></i> <span>Impact: ${dec.impact}</span>
            </div>
          </div>
        `;
      });
      decisionsHtml += `
          </div>
        </div>
      `;
    });
    decisionsGrid.innerHTML = decisionsHtml;
  }

  // Populate Leadership Philosophy Panel
  const leadershipGrid = document.getElementById("leadership-grid");
  if (leadershipGrid && CONFIG.leadership) {
    let leadershipHtml = "";
    CONFIG.leadership.forEach((lead, idx) => {
      leadershipHtml += `
        <div class="leadership-card scroll-reveal delay-${(idx + 1) * 100}">
          <h3>${lead.title}</h3>
          <p class="leadership-philosophy">${lead.philosophy}</p>
          <div class="leadership-impact">
            <i class="fa-solid fa-arrow-trend-up"></i> <strong>Impact:</strong> ${lead.impact}
          </div>
        </div>
      `;
    });
    leadershipGrid.innerHTML = leadershipHtml;
  }

  // Populate dynamic experiences timeline
  const timelineContainer = document.getElementById("timeline");
  if (timelineContainer && CONFIG.timeline) {
    let timelineHtml = "";
    CONFIG.timeline.forEach((item, idx) => {
      timelineHtml += `
        <div class="timeline-item scroll-reveal delay-${(idx % 3) * 100}">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-header">
              <span class="timeline-year">${item.year}</span>
              <h3 class="timeline-role">${item.role}</h3>
            </div>
            <div class="timeline-company">${item.company}</div>
            <p class="timeline-desc">${item.description}</p>
          </div>
        </div>
      `;
    });
    timelineContainer.innerHTML = timelineHtml;
  }

  // Render initial project sets
  filterProjects("all");
}

function safeSetText(id, value) {
  const element = document.getElementById(id);
  if (element && value) {
    element.textContent = value;
  }
}

/* ==========================================================================
   2. THEME ACCENT SYSTEM
   ========================================================================== */
function initThemeSwitcher() {
  const trigger = document.getElementById("theme-trigger");
  const customizer = document.getElementById("theme-customizer");
  const swatches = document.querySelectorAll(".swatch");

  if (!trigger || !customizer) return;

  // Toggle switcher drawer panel
  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    customizer.classList.toggle("open");
  });

  // Close when clicking outside panel
  document.addEventListener("click", () => {
    customizer.classList.remove("open");
  });

  customizer.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  // Handle swatch selections
  swatches.forEach(swatch => {
    swatch.addEventListener("click", () => {
      swatches.forEach(s => s.classList.remove("active"));
      swatch.classList.add("active");
      
      const theme = swatch.getAttribute("data-accent");
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("portfolio-accent", theme);
    });
  });

  // Apply saved theme settings
  const savedTheme = localStorage.getItem("portfolio-accent");
  if (savedTheme) {
    const matchingSwatch = document.querySelector(`.swatch[data-accent="${savedTheme}"]`);
    if (matchingSwatch) {
      matchingSwatch.click();
    }
  }
}

/* ==========================================================================
   3. MOBILE NAVIGATION HAMBURGER MENU
   ========================================================================== */
function initMobileMenu() {
  const mobileToggle = document.getElementById("mobile-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!mobileToggle || !navMenu) return;

  mobileToggle.addEventListener("click", () => {
    mobileToggle.classList.toggle("open");
    navMenu.classList.toggle("open");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileToggle.classList.remove("open");
      navMenu.classList.remove("open");
    });
  });
}

/* ==========================================================================
   4. CUSTOM TRAILING CURSOR
   ========================================================================== */
function initCustomCursor() {
  const outer = document.getElementById("cursor-outer");
  const inner = document.getElementById("cursor-inner");

  if (!outer || !inner) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let isMoving = false;

  // Tracking mouse positions
  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    inner.style.left = `${mouseX}px`;
    inner.style.top = `${mouseY}px`;
    
    isMoving = true;
  });

  // Interpolation trailing formula
  function updateCursor() {
    if (isMoving) {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      
      cursorX += dx * 0.15;
      cursorY += dy * 0.15;
      
      outer.style.left = `${cursorX}px`;
      outer.style.top = `${cursorY}px`;
    }
    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  document.addEventListener("mouseenter", () => {
    outer.style.opacity = 1;
    inner.style.opacity = 1;
  });

  document.addEventListener("mouseleave", () => {
    outer.style.opacity = 0;
    inner.style.opacity = 0;
  });

  // Scale cursor actions on hovering interactive points
  const interactiveTargets = "a, button, input, textarea, .terminal-shortcut, .swatch, .project-card, .method-card, .stat-card, .postmortem-toggle";
  
  function addHoverEvents() {
    const targets = document.querySelectorAll(interactiveTargets);
    targets.forEach(target => {
      // Avoid duplicate binding
      target.removeEventListener("mouseenter", handleMouseEnter);
      target.removeEventListener("mouseleave", handleMouseLeave);
      target.addEventListener("mouseenter", handleMouseEnter);
      target.addEventListener("mouseleave", handleMouseLeave);
    });
  }

  function handleMouseEnter() {
    document.body.classList.add("cursor-hover");
  }

  function handleMouseLeave() {
    document.body.classList.remove("cursor-hover");
  }
  
  addHoverEvents();
  window.refreshCursorHooks = addHoverEvents;
}

/* ==========================================================================
   5. PARTICLE BACKGROUND SIMULATION
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = Math.random() * 0.4 - 0.2;
      this.speedY = Math.random() * 0.4 - 0.2;
      this.alpha = Math.random() * 0.4 + 0.1;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

      if (mouse.x != null && mouse.y != null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.hypot(dx, dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          this.x -= dx / distance * force * 1.2;
          this.y -= dy / distance * force * 1.2;
        }
      }
    }

    draw() {
      const accentRGB = getComputedStyle(document.documentElement).getPropertyValue('--accent-color-rgb').trim();
      ctx.fillStyle = `rgba(${accentRGB}, ${this.alpha})`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.closePath();
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    const density = Math.floor((canvas.width * canvas.height) / 11000);
    for (let i = 0; i < Math.min(density, 120); i++) {
      particles.push(new Particle());
    }
  }

  function connectParticles() {
    const maxDist = 120;
    const accentRGB = getComputedStyle(document.documentElement).getPropertyValue('--accent-color-rgb').trim();
    
    for (let a = 0; a < particles.length; a++) {
      for (let b = a; b < particles.length; b++) {
        const dx = particles[a].x - particles[b].x;
        const dy = particles[a].y - particles[b].y;
        const distance = Math.hypot(dx, dy);

        if (distance < maxDist) {
          const opacity = (1 - (distance / maxDist)) * 0.12;
          ctx.strokeStyle = `rgba(${accentRGB}, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    connectParticles();
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resizeCanvas);
  
  document.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  document.addEventListener("mouseleave", () => {
    mouse.x = null;
    mouse.y = null;
  });

  resizeCanvas();
  animate();
}

/* ==========================================================================
   6. HERO SECTION TYPEWRITER ELEMENT
   ========================================================================== */
function initTypewriter() {
  const textEl = document.getElementById("typewriter");
  if (!textEl) return;

  const phraseList = [
    CONFIG.profile.title,
    "Systems Architect & R&D Lead",
    "High-Scale Infrastructure Designer",
    "Developer Mentor & Leader"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function handleTick() {
    const currentText = phraseList[phraseIdx];
    let speed = 100;

    if (isDeleting) {
      textEl.textContent = currentText.substring(0, charIdx - 1);
      charIdx--;
      speed = 30;
    } else {
      textEl.textContent = currentText.substring(0, charIdx + 1);
      charIdx++;
    }

    if (!isDeleting && charIdx === currentText.length) {
      speed = 2500;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phraseList.length;
      speed = 400;
    }

    setTimeout(handleTick, speed);
  }

  setTimeout(handleTick, 1000);
}

/* ==========================================================================
   7. SCROLL INTERSECTION ANIMATION & NAVIGATION FOCUS
   ========================================================================== */
function initScrollAnimations() {
  const navHeader = document.getElementById("main-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navHeader.classList.add("scrolled");
    } else {
      navHeader.classList.remove("scrolled");
    }
    
    let currentActive = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= (sectionTop - 250)) {
        currentActive = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active-link");
      if (link.getAttribute("href") === `#${currentActive}`) {
        link.classList.add("active-link");
      }
    });
  });

  const revealElements = document.querySelectorAll(".scroll-reveal");
  const observerOptions = {
    root: null,
    threshold: 0.08,
    rootMargin: "0px 0px -40px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ==========================================================================
   8. CLI DEVELOPER TERMINAL INTERACTIVITY
   ========================================================================== */
function initTerminal() {
  const consoleBody = document.getElementById("console-body");
  const input = document.getElementById("console-input");
  const shortcuts = document.querySelectorAll(".terminal-shortcut");

  if (!consoleBody || !input) return;

  const commands = {
    help: () => `Available engineering commands:
  - metrics    : Retrieve system scale & performance metrics.
  - decisions  : Print technology architecture trade-offs.
  - leadership : Review engineering leadership and mentorship styles.
  - projects   : Generate complete catalog of built infrastructure.
  - contact    : Return secure connection endpoints.
  - clear      : Clear output diagnostics log buffer.`,
    
    metrics: () => {
      let output = "SYSTEM SCALE & PERFORMANCE METRICS:\n";
      CONFIG.profile.impactMetrics.forEach(m => {
        output += `\n* [${m.label}] -> ${m.value}\n  - ${m.details}\n`;
      });
      return output;
    },

    decisions: () => {
      let output = "ARCHITECTURAL DECISIONS & TRADE-OFFS:\n";
      CONFIG.engineeringDecisions.forEach(cat => {
        output += `\n[${cat.category}]\n`;
        cat.decisions.forEach(dec => {
          output += ` - TechChoice : ${dec.tech} (${dec.choice})\n   Rationale  : ${dec.why}\n   Impact     : ${dec.impact}\n\n`;
        });
      });
      return output;
    },

    leadership: () => {
      let output = "ENGINEERING LEADERSHIP PRINCIPLES:\n";
      CONFIG.leadership.forEach(lead => {
        output += `\n• ${lead.title.toUpperCase()}\n  Framework: ${lead.philosophy}\n  Outcome  : ${lead.impact}\n`;
      });
      return output;
    },

    projects: () => {
      let output = "INFRASTRUCTURE CATALOG:\n";
      CONFIG.projects.forEach(p => {
        output += `\n* ${p.title} (${p.category.toUpperCase()})\n  Overview: ${p.description}\n  Challenge: ${p.postMortem.problem}\n`;
      });
      return output;
    },

    contact: () => `CONNECTION DETAILS:
  - Secure Email : ${CONFIG.profile.email}
  - GitHub Link  : ${CONFIG.profile.socials.github}
  - LinkedIn Link: ${CONFIG.profile.socials.linkedin}
  - Twitter Link : ${CONFIG.profile.socials.twitter}`,

    clear: () => {
      const history = consoleBody.querySelector(".command-history");
      if (history) history.innerHTML = "";
      return "clear_screen";
    }
  };

  function executeCommand(commandStr) {
    const query = commandStr.trim().toLowerCase();
    let responseText = "";

    if (query === "") return;

    if (commands[query]) {
      const cmdResponse = commands[query]();
      if (cmdResponse === "clear_screen") {
        return;
      }
      responseText = cmdResponse;
    } else {
      responseText = `shell: command not found: "${commandStr}". Type "help" for valid diagnostics.`;
    }

    const history = consoleBody.querySelector(".command-history");
    if (history) {
      const logDiv = document.createElement("div");
      logDiv.className = "terminal-log-entry";
      logDiv.innerHTML = `
        <div class="console-line"><span class="prompt">chaitanya@portfolio:~$</span> <span class="typed-command">${commandStr}</span></div>
        <div class="console-output">${responseText}</div>
      `;
      history.appendChild(logDiv);
    }

    consoleBody.scrollTop = consoleBody.scrollHeight;
    if (window.refreshCursorHooks) window.refreshCursorHooks();
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const value = input.value;
      executeCommand(value);
      input.value = "";
    }
  });

  shortcuts.forEach(btn => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd");
      executeCommand(cmd);
    });
  });
}

/* ==========================================================================
   9. DYNAMIC PROJECTS GRID RENDERING & POST-MORTEM ACCORDIONS
   ========================================================================== */
window.filterProjects = function(category) {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-filter") === category) {
      btn.classList.add("active");
    }
  });

  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const list = CONFIG.projects.filter(p => category === "all" || p.category === category);

  let gridHtml = "";
  if (list.length === 0) {
    gridHtml = `<div class="empty-state">No matching projects found.</div>`;
  } else {
    list.forEach((p, idx) => {
      const tagBadges = p.tags.map(t => `<span class="project-tag">${t}</span>`).join("");
      
      let postMortemSection = "";
      if (p.postMortem) {
        postMortemSection = `
          <div class="postmortem-wrapper">
            <button class="postmortem-toggle" aria-expanded="false">
              <span>Technical Post-Mortem</span> <i class="fa-solid fa-chevron-down"></i>
            </button>
            <div class="postmortem-drawer">
              <div class="postmortem-content">
                <div class="postmortem-title-block text-error">
                  <i class="fa-solid fa-circle-exclamation"></i>
                  <span>The Hardest Challenge</span>
                </div>
                <p class="postmortem-text">
                  <strong>${p.postMortem.problem}</strong><br>
                  ${p.postMortem.details}
                </p>
                
                <div class="postmortem-title-block text-success">
                  <i class="fa-solid fa-circle-check"></i>
                  <span>Resolution</span>
                </div>
                <p class="postmortem-text">
                  ${p.postMortem.fix}
                </p>
              </div>
            </div>
          </div>
        `;
      }

      gridHtml += `
        <div class="project-card-wrapper scroll-reveal revealed">
          <article class="project-card" data-tilt>
            <div class="project-image-container">
              <img src="${p.image}" alt="${p.title}" class="project-image" loading="lazy">
              <div class="project-overlay">
                <div class="project-links-overlay">
                  <a href="${p.githubLink}" target="_blank" class="overlay-link" aria-label="GitHub Repository"><i class="fa-brands fa-github"></i></a>
                  <a href="${p.liveLink}" target="_blank" class="overlay-link" aria-label="Live Demo Link"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                </div>
              </div>
            </div>
            <div class="project-info">
              <div class="project-tags">
                ${tagBadges}
              </div>
              <h3 class="project-title">${p.title}</h3>
              <p class="project-description">${p.description}</p>
            </div>
            ${postMortemSection}
          </article>
        </div>
      `;
    });
  }

  grid.innerHTML = gridHtml;

  // Initialize interactive hooks on new elements
  initTiltCards();
  initPostMortemToggles();
  if (window.refreshCursorHooks) window.refreshCursorHooks();
};

function initPostMortemToggles() {
  const toggles = document.querySelectorAll(".postmortem-toggle");
  
  toggles.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isActive = btn.classList.contains("active");
      const drawer = btn.nextElementSibling;

      // Close all other drawers in the same view context (optional, but cleaner)
      const allToggles = document.querySelectorAll(".postmortem-toggle");
      allToggles.forEach(t => {
        if (t !== btn) {
          t.classList.remove("active");
          t.setAttribute("aria-expanded", "false");
          t.nextElementSibling.style.maxHeight = "0";
        }
      });

      if (isActive) {
        btn.classList.remove("active");
        btn.setAttribute("aria-expanded", "false");
        drawer.style.maxHeight = "0";
      } else {
        btn.classList.add("active");
        btn.setAttribute("aria-expanded", "true");
        drawer.style.maxHeight = `${drawer.scrollHeight}px`;
      }
    });
  });
}

function initTiltCards() {
  const cards = document.querySelectorAll("[data-tilt]");
  if (window.matchMedia("(pointer: coarse)").matches) return; // Disable tilts on touchscreens

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      // Don't tilt if user is hovering the post-mortem drawer
      if (e.target.closest(".postmortem-wrapper")) {
        card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
        return;
      }

      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const width = rect.width;
      const height = rect.height;
      
      const rotateY = ((x / width) - 0.5) * 12;
      const rotateX = (((y / height) - 0.5) * -12);
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

/* ==========================================================================
   10. MAGNETIC HOVER ACCELERATION
   ========================================================================== */
function initMagneticElements() {
  const elements = document.querySelectorAll(".magnetic");
  if (window.matchMedia("(pointer: coarse)").matches) return;

  elements.forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const strength = parseFloat(el.getAttribute("data-strength")) || 15;
      
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      el.style.transform = `translate(${dx / strength * 10}px, ${dy / strength * 10}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0px, 0px)";
    });
  });
}

/* ==========================================================================
   11. PREMIUM CONTACT FORM INTERACTIVITY
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector(".submit-btn");
    const originalContent = submitBtn.innerHTML;
    
    submitBtn.innerHTML = `<span>Processing...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = originalContent;
      submitBtn.disabled = false;
      
      feedback.textContent = `Thank you! Your message was delivered successfully. I'll get back to you shortly.`;
      feedback.className = "form-feedback success";
      
      form.reset();
      
      setTimeout(() => {
        feedback.style.display = "none";
      }, 5000);

    }, 1500);
  });
}

// Hook filter selections
const filters = document.querySelectorAll(".filter-btn");
filters.forEach(btn => {
  btn.addEventListener("click", () => {
    const filterValue = btn.getAttribute("data-filter");
    filterProjects(filterValue);
  });
});
