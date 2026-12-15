(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. Theme Toggle (Dark / Light)
     ======================================================================== */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  const applyTheme = (theme) => {
    htmlEl.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "bx bx-sun" : "bx bx-moon";
    }
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  };

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (_) {
    savedTheme = "dark";
  }
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  }

  /* ========================================================================
     2. Sticky Header, Scroll Progress & Active Section Spy
     ======================================================================== */
  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-link"));

  const updateOnScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }
    if (header) {
      header.classList.toggle("scrolled", scrollY > 24);
    }

    let currentId = sections[0]?.id || "home";
    for (const section of sections) {
      const top = section.offsetTop - 160;
      if (scrollY >= top) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isMatch);
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  /* ========================================================================
     3. Mobile Navigation Drawer
     ======================================================================== */
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const mobileClose = document.getElementById("mobileClose");
  const mobileLinks = Array.from(document.querySelectorAll(".mobile-link"));

  const setDrawerState = (open) => {
    if (!mobileDrawer || !mobileBackdrop || !menuToggle) return;
    mobileDrawer.classList.toggle("open", open);
    mobileBackdrop.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = mobileDrawer?.classList.contains("open");
    setDrawerState(!isOpen);
  });

  mobileClose?.addEventListener("click", () => setDrawerState(false));
  mobileBackdrop?.addEventListener("click", () => setDrawerState(false));
  mobileLinks.forEach((link) => link.addEventListener("click", () => setDrawerState(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer?.classList.contains("open")) {
      setDrawerState(false);
    }
  });

  /* ========================================================================
     4. Dynamic Role Typewriter
     ======================================================================== */
  const roleTyper = document.getElementById("roleTyper");
  const roles = [
    "Android Developer",
    "Kotlin & Flutter Builder",
    "Mobile App Engineer",
    "Frontend Craftsman",
  ];

  if (roleTyper && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx += 1;
        roleTyper.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 70);
      } else {
        charIdx -= 1;
        roleTyper.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 38);
      }
    };

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2000);
  }

  /* ========================================================================
     5. Spotlight Hover Glow & Subtle Hero 3D Tilt
     ======================================================================== */
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  const heroCard = document.getElementById("heroCard");
  if (heroCard && !prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    heroCard.addEventListener("mousemove", (e) => {
      const rect = heroCard.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      heroCard.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(
        x * 8
      ).toFixed(2)}deg)`;
    });

    heroCard.addEventListener("mouseleave", () => {
      heroCard.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
    });
  }

  /* ========================================================================
     6. Expertise Category Filter
     ======================================================================== */
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const skillCards = Array.from(document.querySelectorAll(".skill-card"));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter || "all";

      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      skillCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) {
          card.classList.add("in-view");
        }
      });
    });
  });

  /* ========================================================================
     7. Scroll Reveal via IntersectionObserver
     ======================================================================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ========================================================================
     8. Contact Form Handling + Toast Notification
     ======================================================================== */
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const toast = document.getElementById("toast");
  const toastIcon = document.getElementById("toastIcon");
  const toastMessage = document.getElementById("toastMessage");
  let toastTimer = null;

  // Optional: set your Google Apps Script endpoint to enable direct spreadsheet delivery
  const GOOGLE_SCRIPT_URL = "";

  const showToast = (message, isError = false) => {
    if (!toast || !toastMessage || !toastIcon) return;
    toastMessage.textContent = message;
    toast.classList.toggle("error", isError);
    toastIcon.className = isError ? "bx bx-error-circle" : "bx bx-check-circle";
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3600);
  };

  if (contactForm && submitBtn) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const fields = Array.from(contactForm.querySelectorAll("input[required], textarea[required]"));
      let valid = true;

      fields.forEach((field) => {
        const value = field.value.trim();
        const isEmailField = field.type === "email";
        const emailOk = !isEmailField || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        const fieldValid = value.length > 0 && emailOk;
        field.classList.toggle("input-error", !fieldValid);
        if (!fieldValid) valid = false;
      });

      if (!valid) {
        showToast("Please complete all required fields with a valid email.", true);
        return;
      }

      const btnLabel = submitBtn.querySelector(".btn-label");
      submitBtn.disabled = true;
      if (btnLabel) btnLabel.textContent = "Sending...";

      try {
        if (GOOGLE_SCRIPT_URL) {
          const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            body: new FormData(contactForm),
          });
          if (!response.ok) throw new Error("Network response error");
        } else {
          await new Promise((resolve) => setTimeout(resolve, 650));
        }

        contactForm.reset();
        showToast("Thanks for reaching out! Your message has been sent.");
      } catch (_) {
        showToast("Oops, something went wrong. Please try via LinkedIn or GitHub.", true);
      } finally {
        submitBtn.disabled = false;
        if (btnLabel) btnLabel.textContent = "Send Message";
      }
    });

    contactForm.addEventListener("input", (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && target.classList.contains("input-error")) {
        target.classList.remove("input-error");
      }
    });
  }

  /* ========================================================================
     9. Dynamic Current Year in Footer
     ======================================================================== */
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
