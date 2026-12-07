/**
 * Personal Digital CV — Wahyu Chandra
 * Interactive behaviors: mobile navigation, scroll spy, reveal animations,
 * skill category filter, project detail modal, clipboard copy, and hero mesh canvas.
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrollEffects();
  initScrollReveal();
  initSkillFilters();
  initProjectModal();
  initCopyEmail();
  initNetworkCanvas();
  setCurrentYear();
});

/**
 * Toggle accessible mobile navigation drawer.
 */
function initMobileNav() {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (!navToggle || !primaryNav) return;

  const setOpenState = (isOpen) => {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    primaryNav.classList.toggle("open", isOpen);
  };

  navToggle.addEventListener("click", () => {
    const currentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
    setOpenState(!currentlyOpen);
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      setOpenState(false);
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          target.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
        }
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && primaryNav.classList.contains("open")) {
      setOpenState(false);
      navToggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      primaryNav.classList.contains("open") &&
      !primaryNav.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setOpenState(false);
    }
  });
}

/**
 * Manage sticky header shadow, back-to-top button, and active nav link state.
 */
function initScrollEffects() {
  const header = document.querySelector(".site-header");
  const backToTopBtn = document.getElementById("backToTop");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 16);
    if (backToTopBtn) backToTopBtn.classList.toggle("visible", y > 420);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }
}

/**
 * Reveal elements smoothly as they enter the viewport.
 */
function initScrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/**
 * Filter Skills section between All, Technical Skills, and Soft Skills.
 */
function initSkillFilters() {
  const filterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillGroups = document.querySelectorAll("[data-skill-category]");
  if (!filterBtns.length || !skillGroups.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-skill-filter");

      filterBtns.forEach((item) => {
        const isActive = item === btn;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-selected", String(isActive));
      });

      skillGroups.forEach((group) => {
        const category = group.getAttribute("data-skill-category");
        const shouldHide = target !== "all" && category !== target;
        group.classList.toggle("is-hidden", shouldHide);
      });
    });
  });
}

/**
 * Display project details in an accessible modal dialog.
 */
function initProjectModal() {
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const closeBtn = document.getElementById("modalCloseBtn");
  const triggerBtns = document.querySelectorAll(".project-detail-btn");

  if (!modal || !modalCategory || !modalTitle || !modalBody || !closeBtn) return;

  const projectData = {
    "smart-door-lock": {
      category: "IoT System • Oktober – Desember 2024",
      title: "IoT Smart Door Lock Dengan ESP32 Menggunakan PIN",
      summary:
        "Tugas Besar Mata Kuliah Mikroprosesor dan Interface (Tim) pada Program Studi D4 Teknik Telekomunikasi Politeknik Negeri Semarang.",
      items: [
        "Perangkat utama berbasis mikrokontroler ESP32 dengan sistem autentikasi PIN.",
        "Mendesain dan merancang brankas untuk pengaplikasian Smart Door Lock sehingga hasil akhir dapat beroperasi dengan andal dan tampak rapi.",
        "Ringkasan ditampilkan secara umum tanpa menyebarkan dokumentasi proyek internal."
      ]
    },
    "smart-trash-bin": {
      category: "IoT System • September 2024 – Januari 2025",
      title: "IoT Smart Trash Pemilah Organik dan Anorganik",
      summary:
        "Tugas Besar Mata Kuliah Rancangan Proyek Telekomunikasi (Tim) untuk otomatisasi pemilahan sampah berbasis sensor IoT.",
      items: [
        "Mendesain dan merancang bentuk fisik Smart Trash guna mempermudah alat dalam mendeteksi jenis sampah yang akan dipilah.",
        "Melakukan troubleshooting terhadap sensor sehingga bekerja lebih sensitif dan akurat dalam pemilahan sampah organik dan anorganik.",
        "Ringkasan ditampilkan secara umum tanpa menyebarkan dokumentasi proyek internal."
      ]
    },
    "wireless-mesh": {
      category: "Network System • Politeknik Negeri Semarang",
      title: "SmartMesh Assistant",
      summary:
        "Implementasi dan Analisis Wi-Fi Mesh Multi-Hop dengan Mekanisme Self-Healing dan Sistem Monitoring Jaringan Berbasis Chatbot (Tugas Akhir D4 Teknik Telekomunikasi Politeknik Negeri Semarang).",
      items: [
        "Mengimplementasikan Wi-Fi mesh multi-hop dengan mekanisme pemulihan rute otomatis (self-healing) saat terjadi gangguan node.",
        "Menguji kinerja jaringan pada 1 sampai 4 hop melalui parameter throughput, latency, jitter, dan packet loss.",
        "Memantau kondisi jaringan secara real-time lewat dashboard dan chatbot."
      ]
    },
    "solar-pju": {
      category: "Electrical • Oktober – Desember 2021",
      title: "Instalasi Penerangan Jalan Umum Menggunakan Solar Cell",
      summary:
        "Tugas Akhir SMK Negeri 3 Semarang (Tim) pada Jurusan Teknik Tenaga Listrik.",
      items: [
        "Menganalisis hasil proyek secara teliti untuk memastikan sistem penerangan tenaga surya berfungsi dengan baik.",
        "Mengaplikasikan langkah-langkah instalasi penerangan sesuai standar keamanan agar tidak terjadi short / korsleting.",
        "Menerapkan kerja sama tim untuk menjaga kinerja, ketelitian, dan kelancaran penyelesaian proyek."
      ]
    }
  };

  let lastFocusedTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  };

  triggerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-project-id");
      const info = projectData[id];
      if (!info) return;

      lastFocusedTrigger = btn;
      modalCategory.textContent = info.category;
      modalTitle.textContent = info.title;

      modalBody.replaceChildren();
      const summaryP = document.createElement("p");
      summaryP.textContent = info.summary;
      modalBody.appendChild(summaryP);

      const list = document.createElement("ul");
      list.className = "modal-list";
      info.items.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        list.appendChild(li);
      });
      modalBody.appendChild(list);

      modal.hidden = false;
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });
}

/**
 * Copy email address to clipboard with live status feedback.
 */
function initCopyEmail() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const feedback = document.getElementById("copyFeedback");
  if (!copyBtn || !feedback) return;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-copy-text") || "";
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = `Alamat email (${email}) berhasil disalin ke clipboard.`;
    } catch {
      feedback.textContent = `Silakan salin email secara manual: ${email}`;
    }

    window.setTimeout(() => {
      feedback.textContent = "";
    }, 4000);
  });
}

/**
 * Subtle animated network topology background in the Hero section.
 */
function initNetworkCanvas() {
  const canvas = document.getElementById("networkCanvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let animId = null;

  const resize = () => {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = canvas.width = Math.max(320, Math.floor(rect.width));
    height = canvas.height = Math.max(320, Math.floor(rect.height));

    const count = Math.min(34, Math.max(14, Math.floor(width / 42)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: 1.8 + Math.random() * 1.5
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const maxDist = 145;

    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);

        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.25;
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "rgba(59, 130, 246, 0.7)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    animId = window.requestAnimationFrame(draw);
  };

  resize();
  draw();

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animId) {
      window.cancelAnimationFrame(animId);
      animId = null;
    } else if (!document.hidden && !animId) {
      draw();
    }
  });
}

/**
 * Keep footer copyright year up to date.
 */
function setCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
