/* ==========================================================================
   PORTFOLIO INTERACTIVITY ENGINE
   Owner: Chaitanya Alubilli
   Features: Trailing Cursor, Particles Canvas, CLI Terminal, 3D Tilts,
             Magnetic Targets, Dynamic Section Observer, Active Theme Swaps
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Verify configuration loaded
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

  // Populate technical skills matrix
  const skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    let skillsHtml = "";
    CONFIG.skills.forEach((cat, idx) => {
      skillsHtml += `
        <div class="skill-category scroll-reveal delay-${(idx + 1) * 100}">
          <h3>${cat.name}</h3>
          <div class="skill-list">
      `;
      cat.items.forEach(skill => {
        skillsHtml += `
          <div class="skill-item">
            <div class="skill-name-wrapper">
              <span class="skill-name">${skill.name}</span>
              <span class="skill-percentage">${skill.level}%</span>
            </div>
            <div class="skill-bar-bg">
              <div class="skill-bar-fill" data-level="${skill.level}"></div>
            </div>
          </div>
        `;
      });
      skillsHtml += `
          </div>
        </div>
      `;
    });
    skillsGrid.innerHTML = skillsHtml;
  }

  // Populate dynamic experiences timeline
  const timelineContainer = document.getElementById("timeline");
  if (timelineContainer) {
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

  // Populate dynamic projects grid (runs filterProject('all') at start)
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
      
      // Save user selection to local storage
      localStorage.setItem("portfolio-accent", theme);
    });
  });

  // Apply saved theme color settings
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

  // Close menu when links are clicked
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
    
    // Direct position on the inner dot
    inner.style.left = `${mouseX}px`;
    inner.style.top = `${mouseY}px`;
    
    isMoving = true;
  });

  // Interpolation trailing formula
  function updateCursor() {
    if (isMoving) {
      const dx = mouseX - cursorX;
      const dy = mouseY - cursorY;
      
      // Delay strength coefficient (0.15 gives a modern, elastic float)
      cursorX += dx * 0.15;
      cursorY += dy * 0.15;
      
      outer.style.left = `${cursorX}px`;
      outer.style.top = `${cursorY}px`;
    }
    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Show cursor on mouse movement
  document.addEventListener("mouseenter", () => {
    outer.style.opacity = 1;
    inner.style.opacity = 1;
  });

  document.addEventListener("mouseleave", () => {
    outer.style.opacity = 0;
    inner.style.opacity = 0;
  });

  // Scale cursor actions on hovering interactive points
  const interactiveTargets = "a, button, input, textarea, .terminal-shortcut, .swatch, .project-card, .method-card, .stat-card";
  
  function addHoverEvents() {
    const targets = document.querySelectorAll(interactiveTargets);
    targets.forEach(target => {
      target.addEventListener("mouseenter", () => {
        document.body.classList.add("cursor-hover");
      });
      target.addEventListener("mouseleave", () => {
        document.body.classList.remove("cursor-hover");
      });
    });
  }
  
  addHoverEvents();

  // Re-run setup whenever dynamic lists re-load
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

  // Set sizing
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
  }

  // Particle Blueprint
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

      // Bounce bounds
      if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;

      // Interactive mouse attraction/repel
      if (mouse.x != null && mouse.y != null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.hypot(dx, dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          // Slowly push particles away from pointer
          this.x -= dx / distance * force * 1.2;
          this.y -= dy / distance * force * 1.2;
        }
      }
    }

    draw() {
      // Dynamic accent color translation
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

  // Hook resize events
  window.addEventListener("resize", resizeCanvas);
  
  // Track cursor coordinates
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
    CONFIG.profile.subTitle,
    "Problem Solver & Tech Architect",
    "Creative Interactive Designer"
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function handleTick() {
    const currentText = phraseList[phraseIdx];
    let speed = 100; // Normal typing rate

    if (isDeleting) {
      textEl.textContent = currentText.substring(0, charIdx - 1);
      charIdx--;
      speed = 40; // Deleting rate speeds up
    } else {
      textEl.textContent = currentText.substring(0, charIdx + 1);
      charIdx++;
    }

    // Checking word boundary states
    if (!isDeleting && charIdx === currentText.length) {
      // Pause at full word width
      speed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phraseList.length;
      speed = 500; // Pause before typing next word
    }

    setTimeout(handleTick, speed);
  }

  setTimeout(handleTick, 1000);
}

/* ==========================================================================
   7. SCROLL INTERSECTION ANIMATION & MENU TRACKING
   ========================================================================== */
function initScrollAnimations() {
  const navHeader = document.getElementById("main-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section");

  // Sticky header trigger
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navHeader.classList.add("scrolled");
    } else {
      navHeader.classList.remove("scrolled");
    }
    
    // Header navigation active element syncing
    let currentActive = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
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

  // Reveal elements on scroll observer
  const revealElements = document.querySelectorAll(".scroll-reveal");
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        
        // Custom animation triggers if the container is skills category
        const skillBars = entry.target.querySelectorAll(".skill-bar-fill");
        skillBars.forEach(bar => {
          const level = bar.getAttribute("data-level");
          bar.style.width = `${level}%`;
        });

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

  // Custom CLI Command Registry
  const commands = {
    help: () => `Available commands:
  - about    : Read detailed information about my developer background.
  - skills   : Print key developer capabilities.
  - projects : Print summary list of featured work.
  - contact  : Retrieve contact handles.
  - clear    : Clear terminal text contents.`,
    
    about: () => CONFIG.profile.about,
    
    skills: () => {
      let output = "TECHNICAL EXPERTISE:\n";
      CONFIG.skills.forEach(cat => {
        output += `\n[${cat.name}]\n`;
        cat.items.forEach(skill => {
          const dots = "•".repeat(Math.round(skill.level / 10));
          const spaces = " ".repeat(10 - dots.length);
          output += ` - ${skill.name.padEnd(22)}: [${dots}${spaces}] ${skill.level}%\n`;
        });
      });
      return output;
    },

    projects: () => {
      let output = "FEATURED PROJECTS:\n";
      CONFIG.projects.forEach(p => {
        output += `\n* ${p.title} (${p.category.toUpperCase()})\n  Desc: ${p.description}\n  Tags: ${p.tags.join(", ")}\n`;
      });
      return output;
    },

    contact: () => `CONNECT CHANNELS:
  - Email    : ${CONFIG.profile.email}
  - GitHub   : ${CONFIG.profile.socials.github}
  - LinkedIn : ${CONFIG.profile.socials.linkedin}
  - Twitter  : ${CONFIG.profile.socials.twitter}`,

    clear: () => {
      const history = consoleBody.querySelector(".command-history");
      if (history) history.innerHTML = "";
      return "clear_screen";
    }
  };

  // Run a terminal script line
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
      responseText = `shell: command not found: "${commandStr}". Type "help" for a list of valid commands.`;
    }

    // Append to CLI logs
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

    // Scroll to bottom
    consoleBody.scrollTop = consoleBody.scrollHeight;
    
    // Refresh hover tags for cursor hooks
    if (window.refreshCursorHooks) window.refreshCursorHooks();
  }

  // Handle user inputs
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const value = input.value;
      executeCommand(value);
      input.value = "";
    }
  });

  // Short click buttons helper
  shortcuts.forEach(btn => {
    btn.addEventListener("click", () => {
      const cmd = btn.getAttribute("data-cmd");
      executeCommand(cmd);
    });
  });
}

/* ==========================================================================
   9. DYNAMIC PROJECTS GRID RENDERING & 3D TILT CARDS
   ========================================================================== */
window.filterProjects = function(category) {
  // Update button active classes
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach(btn => {
    btn.classList.remove("active");
    if (btn.getAttribute("data-filter") === category) {
      btn.classList.add("active");
    }
  });

  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  // Filter projects by category value
  const list = CONFIG.projects.filter(p => category === "all" || p.category === category);

  let gridHtml = "";
  if (list.length === 0) {
    gridHtml = `<div class="empty-state">No matching projects found.</div>`;
  } else {
    list.forEach((p, idx) => {
      const tagBadges = p.tags.map(t => `<span class="project-tag">${t}</span>`).join("");
      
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
          </article>
        </div>
      `;
    });
  }

  grid.innerHTML = gridHtml;

  // Refresh Tilt hooks & Trailing Cursor pointer classes
  initTiltCards();
  if (window.refreshCursorHooks) window.refreshCursorHooks();
};

function initTiltCards() {
  const cards = document.querySelectorAll("[data-tilt]");
  
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse coordinates relative to card
      const y = e.clientY - rect.top;
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate rotation intensities (-12deg to +12deg max)
      const rotateY = ((x / width) - 0.5) * 16;
      const rotateX = (((y / height) - 0.5) * -16);
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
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

  // Disable magnetic pulls on touch-based mobile displays
  if (window.matchMedia("(pointer: coarse)").matches) return;

  elements.forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const strength = parseFloat(el.getAttribute("data-strength")) || 15;
      
      // Target center reference offset
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;

      // Translate coordinates using distance strengths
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
    
    // Toggle processing state spinner
    submitBtn.innerHTML = `<span>Processing...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
    submitBtn.disabled = true;

    // Simulate standard high-end server delivery response latency
    setTimeout(() => {
      // Revert button
      submitBtn.innerHTML = originalContent;
      submitBtn.disabled = false;
      
      // Set Success State feedback box
      feedback.textContent = `Thank you! Your message was delivered successfully. I'll get back to you shortly.`;
      feedback.className = "form-feedback success";
      
      // Wipe input elements
      form.reset();
      
      // Hide feedback box after standard view threshold
      setTimeout(() => {
        feedback.style.display = "none";
      }, 5000);

    }, 1500);
  });
}

// Hook Project filter actions globally
const filters = document.querySelectorAll(".filter-btn");
filters.forEach(btn => {
  btn.addEventListener("click", () => {
    const filterValue = btn.getAttribute("data-filter");
    filterProjects(filterValue);
  });
});
