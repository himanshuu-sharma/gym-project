// ==========================================
// 1. High Performance Sticky Navbar
// ==========================================
const nav = document.querySelector("nav");
let isTicking = false;

if (nav) {
  window.addEventListener("scroll", () => {
    if (!isTicking) {
      window.requestAnimationFrame(() => {
        // Scrolled past 50px activates sticky class
        nav.classList.toggle("sticky", window.scrollY > 50);
        isTicking = false;
      });
      isTicking = true;
    }
  });
}

// ==========================================
// 2. Mobile Navigation Toggle Logic
// ==========================================
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

if (menuBtn && navLinks) {
  // Menu Open/Close Toggle
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Mobile menu clicks par menu auto-close karne ke liye
  document.querySelectorAll(".nav__links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// ==========================================
// 3. ScrollReveal Animations
// ==========================================
if (typeof ScrollReveal !== "undefined") {
  const sr = ScrollReveal({
    origin: "bottom",
    distance: "60px",
    duration: 1000,
    delay: 200,
    reset: false,
  });

  // Header Reveal
  sr.reveal(".header__content h1", {});
  sr.reveal(".header__content h2", { delay: 300 });
  sr.reveal(".header__content p", { delay: 400 });
  sr.reveal(".header__btn", { delay: 500 });
  sr.reveal(".header__image", { origin: "right", delay: 600 });

  // About Reveal
  sr.reveal(".about__image", { origin: "left" });
  sr.reveal(".about__content", { origin: "right" });

  // Cards Reveal
  sr.reveal(".service__card", { interval: 150 });
  sr.reveal(".popular__card", { interval: 100 });
  sr.reveal(".mentor__card", { interval: 150 });
  
  // Facility & Banner Reveal
  sr.reveal(".facility__image", { origin: "left" });
  sr.reveal(".facility__content", { origin: "right" });
  sr.reveal(".banner__content", { origin: "left" });
  sr.reveal(".banner__image", { origin: "right" });
}
