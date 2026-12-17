/* ==========================================================================
   MURAGWA BENJAMIN — MAIN INTERACTIVE CONTROLLER
   Preloader, Theme Switcher, GSAP Scroll Choreography, Filtering, Modal & Form
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS_DATA = {
    "chama-yangu": {
      title: "Chama Yangu",
      category: "Web Development",
      badgeClass: "",
      year: "2026",
      image: "my sample projects/sample1.jpeg",
      summary:
        "A fintech web application built for transparent group savings, member loans, and instant Safaricom M-Pesa STK Push contributions.",
      challenge:
        "Community savings groups (chamas) needed a trustworthy onboarding flow that simplifies M-Pesa phone verification while clearly communicating financial audit protections.",
      solution:
        "Designed and engineered a crisp, high-trust split-screen registration experience with step-by-step security callouts, instant validation, and responsive form ergonomics across mobile and desktop.",
      tags: ["HTML5", "CSS3", "JavaScript", "Fintech UX", "M-Pesa STK Flow"],
      service: "Website Design and Development",
    },
    learnhub: {
      title: "LearnHub",
      category: "Web Development",
      badgeClass: "",
      year: "2026",
      image: "my sample projects/sample2.jpeg",
      summary:
        "An interactive EdTech web platform built to connect learners with expert-led courses, clear visual hierarchy, and real-time progress tracking.",
      challenge:
        "Make course discovery and student progress feel motivating at a glance without overwhelming first-time visitors.",
      solution:
        "Crafted a high-contrast dark/light hero layout featuring an embedded live course-progress card (88% completion UI), responsive navigation pills, and intuitive CTA pathways.",
      tags: ["Frontend Development", "Responsive UI", "JavaScript", "EdTech"],
      service: "Responsive Website Development",
    },
    "masai-shop": {
      title: "Masai Shop",
      category: "Web Development",
      badgeClass: "",
      year: "2026",
      image: "my sample projects/sample3.jpeg",
      summary:
        "A modern Kenyan e-commerce storefront offering multi-category browsing, fast product search, and an editorial merchandising experience.",
      challenge:
        "Unify clothing, electronics, computing, and lifestyle categories inside a minimalist storefront that still feels warm, curated, and fast on mobile data.",
      solution:
        "Built a clean grid-driven merchandising layout with category tabs, prominent search bar, live basket counter, and localized KSh pricing cues.",
      tags: ["HTML5", "CSS3 Grid", "E-Commerce UI", "Interactive Basket"],
      service: "Website Design and Development",
    },
    "nairobi-after-hours": {
      title: "Nairobi After Hours",
      category: "Video Production",
      badgeClass: "badge-cyan",
      year: "4K 60fps Reel",
      image: "assets/images/video-nairobi.jpg",
      summary:
        "A high-impact commercial cinematography piece capturing Nairobi's modern glass architecture and golden-hour energy through stabilized motion.",
      challenge:
        "Balance natural golden-hour highlights with deep urban shadows while keeping handheld and gimbal transitions seamless for brand storytelling.",
      solution:
        "Directed 4K cinema camera sequences with anamorphic framing, crafted a bespoke teal-and-amber color grade, and synced rhythmic sound design to architectural cuts.",
      tags: ["Cinematography", "Color Grading", "Gimbal Motion", "Sound Design"],
      service: "Videography and Content Production",
    },
    "founders-unscripted": {
      title: "Founders Unscripted",
      category: "Video Production",
      badgeClass: "badge-cyan",
      year: "Documentary Series",
      image: "assets/images/video-documentary.jpg",
      summary:
        "An intimate multi-camera documentary series spotlighting technology builders, designers, and creative entrepreneurs.",
      challenge:
        "Preserve authentic conversational emotion while maintaining broadcast-grade lighting, crisp dialogue audio, and engaging pacing.",
      solution:
        "Designed a sculpted softbox studio key-light setup, filmed dual-angle cinema coverage, and edited narrative-first episodes paired with clean motion graphics.",
      tags: ["Storytelling", "Video Editing", "Multi-Cam", "Directing"],
      service: "Video Editing",
    },
    "lumina-3d": {
      title: "Lumina 3D Studio",
      category: "Creative Digital",
      badgeClass: "badge-violet",
      year: "Interactive WebGL",
      image: "assets/images/creative-3d.jpg",
      summary:
        "A futuristic digital product showcase merging real-time Three.js 3D geometry with GSAP scroll choreography and glassmorphic UI.",
      challenge:
        "Deliver rich interactive 3D visuals on a clean white canvas without sacrificing frame rate or mobile usability.",
      solution:
        "Built lightweight procedural geometry paired with pointer-reactive camera damping, IntersectionObserver performance pausing, and crisp editorial typography.",
      tags: ["Three.js", "GSAP", "Glassmorphism", "Creative Direction"],
      service: "Digital Creative Solutions",
    },
  };

  /* --------------------------------------------------------------------------
     1. THEME MANAGEMENT (LIGHT / DARK)
     -------------------------------------------------------------------------- */
  const rootEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    rootEl.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#060913" : "#ffffff");
    }
    if (typeof window.updateHero3DTheme === "function") {
      window.updateHero3DTheme(theme);
    }
    try {
      localStorage.setItem("mb-portfolio-theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  let savedTheme = "light";
  try {
    const stored = localStorage.getItem("mb-portfolio-theme");
    if (stored === "dark" || stored === "light") {
      savedTheme = stored;
    }
  } catch (_) {
    savedTheme = "light";
  }
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  /* --------------------------------------------------------------------------
     2. PRELOADER & HERO REVEAL
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById("preloader");
  const preloaderPercent = document.getElementById("preloader-percent");
  const preloaderProgress = document.getElementById("preloader-progress");
  let preloaderDismissed = false;

  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;
    document.body.classList.remove("is-loading");
    if (preloader) {
      preloader.classList.add("is-done");
    }
    runHeroEntrance();
  }

  if (preloader) {
    document.body.classList.add("is-loading");
    let progress = 0;
    const stepTimer = window.setInterval(() => {
      progress = Math.min(progress + Math.floor(Math.random() * 18) + 12, 100);
      if (preloaderPercent) preloaderPercent.textContent = `${progress}%`;
      if (preloaderProgress) preloaderProgress.style.width = `${progress}%`;
      if (progress >= 100) {
        window.clearInterval(stepTimer);
        window.setTimeout(dismissPreloader, 220);
      }
    }, 65);

    // Failsafe guarantee
    window.setTimeout(() => {
      window.clearInterval(stepTimer);
      if (preloaderPercent) preloaderPercent.textContent = "100%";
      if (preloaderProgress) preloaderProgress.style.width = "100%";
      dismissPreloader();
    }, 1400);
  } else {
    runHeroEntrance();
  }

  /* --------------------------------------------------------------------------
     3. GSAP HERO & SCROLL ANIMATIONS
     -------------------------------------------------------------------------- */
  function runHeroEntrance() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || typeof gsap === "undefined") {
      animateSkillBarsFallback();
      return;
    }

    gsap.from(".hero-reveal", {
      y: 26,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "transform",
    });

    if (typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray(".gs-reveal").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
          y: 28,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          clearProps: "transform",
        });
      });

      // Animate skill bars on scroll
      ScrollTrigger.create({
        trigger: "#skills",
        start: "top 78%",
        once: true,
        onEnter: animateSkillBarsFallback,
      });
    } else {
      animateSkillBarsFallback();
    }
  }

  function animateSkillBarsFallback() {
    document.querySelectorAll(".skill-fill").forEach((bar) => {
      const target = bar.getAttribute("data-width") || "90";
      bar.style.width = `${target}%`;
    });
  }

  /* --------------------------------------------------------------------------
     4. HEADER SCROLL STATE, ACTIVE NAV & MOBILE DRAWER
     -------------------------------------------------------------------------- */
  const header = document.getElementById("site-header");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMobileMenu(!isOpen);
    });
  }

  document.querySelectorAll(".mobile-nav-link, .mobile-cta").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }

    let currentId = "home";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (scrollY >= top) {
        currentId = sec.getAttribute("id") || currentId;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("data-section") === currentId);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  /* --------------------------------------------------------------------------
     5. PROJECT FILTERING
     -------------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      const visibleCards = [];
      projectCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        const matches = filter === "all" || cat === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) visibleCards.push(card);
      });

      if (typeof gsap !== "undefined" && visibleCards.length) {
        gsap.fromTo(
          visibleCards,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: "power2.out", clearProps: "transform" }
        );
      }
    });
  });

  /* --------------------------------------------------------------------------
     6. PROJECT CASE STUDY MODAL
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("project-modal");
  const modalImg = document.getElementById("modal-img");
  const modalCat = document.getElementById("modal-category");
  const modalYear = document.getElementById("modal-year");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalChallenge = document.getElementById("modal-challenge");
  const modalSolution = document.getElementById("modal-solution");
  const modalTags = document.getElementById("modal-tags");
  const modalInquire = document.getElementById("modal-inquire");
  const modalClose = document.getElementById("modal-close");
  const modalDismiss = document.getElementById("modal-dismiss");

  function openProjectModal(projectId) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal) return;

    modalImg.src = data.image;
    modalImg.alt = `${data.title} preview`;
    modalCat.textContent = data.category;
    modalCat.className = `project-badge ${data.badgeClass}`.trim();
    modalYear.textContent = data.year;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    if (modalInquire) {
      modalInquire.setAttribute("data-service", data.service);
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll(".open-project-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project-id"));
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalDismiss) modalDismiss.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      setMobileMenu(false);
    }
  });

  /* --------------------------------------------------------------------------
     7. SERVICE -> CONTACT PRE-SELECTION & CLIPBOARD COPY
     -------------------------------------------------------------------------- */
  const serviceSelect = document.getElementById("contact-service");

  document.querySelectorAll("[data-service]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const chosen = trigger.getAttribute("data-service");
      closeProjectModal();
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
      }
    });
  });

  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch (_) {
        showToast(`Contact: ${value}`);
      }
    });
  });

  /* --------------------------------------------------------------------------
     8. CONTACT FORM VALIDATION & INTERACTIVE FEEDBACK
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errEl = document.getElementById(errorId);
    if (!input || !errEl) return;
    const group = input.closest(".form-group");
    if (group) group.classList.toggle("has-error", Boolean(message));
    errEl.textContent = message || "";
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = document.getElementById("contact-name").value.trim();
      const emailVal = document.getElementById("contact-email").value.trim();
      const serviceVal = document.getElementById("contact-service").value.trim();
      const messageVal = document.getElementById("contact-message").value.trim();

      let valid = true;

      if (nameVal.length < 2) {
        setFieldError("contact-name", "error-name", "Please enter your name.");
        valid = false;
      } else {
        setFieldError("contact-name", "error-name", "");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        setFieldError("contact-email", "error-email", "Please enter a valid email address.");
        valid = false;
      } else {
        setFieldError("contact-email", "error-email", "");
      }

      if (!serviceVal) {
        setFieldError("contact-service", "error-service", "Please select a service.");
        valid = false;
      } else {
        setFieldError("contact-service", "error-service", "");
      }

      if (messageVal.length < 10) {
        setFieldError("contact-message", "error-message", "Please share a short project brief (10+ chars).");
        valid = false;
      } else {
        setFieldError("contact-message", "error-message", "");
      }

      if (!valid) return;

      const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${serviceVal} — ${nameVal}`);
      const mailtoBody = encodeURIComponent(
        `Hi Muragwa,\n\nName: ${nameVal}\nEmail: ${emailVal}\nService: ${serviceVal}\n\nProject Brief:\n${messageVal}`
      );
      const mailtoUrl = `mailto:muragwabenny@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      if (formFeedback) {
        formFeedback.className = "form-feedback success";
        formFeedback.innerHTML = `
          <strong>Thank you, ${escapeHtml(nameVal)}!</strong> Your brief for <em>${escapeHtml(serviceVal)}</em> is ready.
          <a href="${mailtoUrl}" style="text-decoration:underline;font-weight:600;margin-left:6px;">Open in your email app &rarr;</a>
        `;
        formFeedback.hidden = false;
      }

      showToast("Inquiry prepared successfully!");
      contactForm.reset();
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // Dynamic footer year
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
