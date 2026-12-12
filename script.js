/* =========================================================
   VOLT – RTX 5060 landing page
   Plain JavaScript, no libraries.
   ========================================================= */
(() => {
  "use strict";

  document.documentElement.classList.remove("no-js");

  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navProgress = document.getElementById("navProgress");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Mobile menu ---------- */
  const setMenu = (open) => {
    navMenu.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };

  navToggle.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- 2. Smooth scrolling for every in-page link ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const id = link.getAttribute("href");
      const target = id.length > 1 && document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- 3. Active section highlight + scroll progress ---------- */
  const setActive = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 20);

    // Progress bar under the nav
    const max = document.documentElement.scrollHeight - window.innerHeight;
    navProgress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;

    // Active section: the last section whose top has passed ~35% of the viewport
    const line = y + window.innerHeight * 0.35;
    let current = sections[0].id;
    sections.forEach((section) => {
      if (section.offsetTop <= line) current = section.id;
    });
    // At the very bottom, always highlight the last section
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    setActive(current);
  };

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        onScroll();
        ticking = false;
      });
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- 4. Reveal-on-scroll animations ---------- */
  const reveals = document.querySelectorAll(".reveal");

  // Stagger items that share a parent (cards in a grid, etc.)
  reveals.forEach((el) => {
    const siblings = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
    const index = siblings.indexOf(el);
    el.style.setProperty("--delay", `${Math.min(index, 6) * 0.08}s`);
  });

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 5. Number count-up ---------- */
  const counters = document.querySelectorAll("[data-count]");

  const runCounter = (el) => {
    const target = Number(el.dataset.count);
    const useComma = el.textContent.includes(",");
    const format = (n) => (useComma ? n.toLocaleString("en-US") : String(n));
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ("IntersectionObserver" in window && !reduceMotion) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.6 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  }

  /* ---------- 6. Spec card cursor spotlight ---------- */
  document.querySelectorAll(".spec-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- 7. Product gallery ---------- */
  const galleryMain = document.getElementById("galleryMain");
  const thumbs = document.querySelectorAll(".gallery__thumb");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      if (thumb.classList.contains("is-active")) return;

      thumbs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      thumb.classList.add("is-active");
      thumb.setAttribute("aria-selected", "true");

      galleryMain.classList.add("is-switching");
      setTimeout(() => {
        galleryMain.src = thumb.dataset.src;
        galleryMain.width = Number(thumb.dataset.w);
        galleryMain.height = Number(thumb.dataset.h);
        galleryMain.alt = thumb.dataset.alt;
        galleryMain.classList.remove("is-switching");
      }, reduceMotion ? 0 : 250);
    });
  });

  /* ---------- 8. Contact form (demo only – nothing is sent) ---------- */
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (v) => (v.length < 2 ? "Please enter your name (at least 2 characters)." : ""),
    email: (v) =>
      !v ? "Please enter your email address." : !EMAIL_RE.test(v) ? "Please enter a valid email, e.g. you@example.com." : "",
    message: (v) => (v.length < 10 ? "Please write a message of at least 10 characters." : ""),
  };

  const validateField = (field) => {
    const error = rules[field.name](field.value.trim());
    const errorEl = document.getElementById(`${field.name}Error`);
    errorEl.textContent = error;
    field.classList.toggle("is-invalid", Boolean(error));
    field.classList.toggle("is-valid", !error);
    field.setAttribute("aria-invalid", String(Boolean(error)));
    return !error;
  };

  const fields = Array.from(form.querySelectorAll("input, textarea"));

  fields.forEach((field) => {
    field.addEventListener("blur", () => {
      if (field.value.trim()) validateField(field);
    });
    field.addEventListener("input", () => {
      success.hidden = true;
      if (field.classList.contains("is-invalid")) validateField(field);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Demo: never send anything

    const results = fields.map(validateField);
    const firstInvalid = fields[results.indexOf(false)];

    if (firstInvalid) {
      success.hidden = true;
      firstInvalid.focus();
      return;
    }

    form.reset();
    fields.forEach((f) => {
      f.classList.remove("is-valid", "is-invalid");
      f.removeAttribute("aria-invalid");
    });
    success.hidden = false;
  });
})();
