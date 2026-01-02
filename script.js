/* ===============================
   Menu Toggle
   =============================== */
const menuToggleBtn = document.getElementById("menuToggle");
const navLinks = document.getElementById("nav-links");

menuToggleBtn.addEventListener("click", () => {
  const expanded = menuToggleBtn.getAttribute("aria-expanded") === "true" || false;
  menuToggleBtn.setAttribute("aria-expanded", !expanded);
  navLinks.classList.toggle("active");
});

/* ===============================
   Scrollspy
   =============================== */
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll(".nav-link");
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {
    if (
      scrollY >= section.offsetTop &&
      scrollY < section.offsetTop + section.offsetHeight
    ) {
      links.forEach((link) => {
        link.classList.remove("active-link");
        if (link.getAttribute("href").substring(1) === section.id) {
          link.classList.add("active-link");
        }
      });
    }
  });
});

/* ===============================
   Back to Top Button
   =============================== */
const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.style.display = "block";
    backToTopBtn.style.opacity = "1";
  } else {
    backToTopBtn.style.opacity = "0";
    setTimeout(() => {
      if (window.scrollY <= 300) backToTopBtn.style.display = "none";
    }, 300);
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===============================
   Theme Toggle (Violet / Light / Black)
   =============================== */
const themeToggleBtn = document.getElementById("themeToggle");
const themes = ["dark", "light", "black"]; // violet = dark
let currentThemeIndex = themes.indexOf(document.documentElement.getAttribute("data-theme")) || 0;

function setTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("theme", mode);

  // Change button icon
  if (mode === "light") {
    themeToggleBtn.textContent = "🌙"; // show moon
  } else if (mode === "dark") {
    themeToggleBtn.textContent = "☀️"; // show sun
  } else if (mode === "black") {
    themeToggleBtn.textContent = "⚫"; // show black circle
  }
}

themeToggleBtn.addEventListener("click", () => {
  currentThemeIndex = (currentThemeIndex + 1) % themes.length;
  setTheme(themes[currentThemeIndex]);
});

// Initialize
(function initTheme() {
  const saved = localStorage.getItem("theme");
  const theme = saved && themes.includes(saved) ? saved : "dark"; // default violet
  currentThemeIndex = themes.indexOf(theme);
  setTheme(theme);
})();


/* ===============================
   Contact Form Validation
   =============================== */
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formMessage.textContent = "";

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    formMessage.textContent = "⚠️ Please fill in all fields.";
    formMessage.style.color = "orange";
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    formMessage.textContent = "⚠️ Please enter a valid email address.";
    formMessage.style.color = "orange";
    return;
  }

  // Simulate success (replace with backend integration if needed)
  formMessage.textContent = "✅ Thank you! Your message has been sent.";
  formMessage.style.color = "limegreen";
  form.reset();
});

/* ===============================
   Footer Year
   =============================== */
document.getElementById("year").textContent = new Date().getFullYear();


/* ===============================
   Typewriter Effect (Multi-color)
   =============================== */
const typewriterEl = document.getElementById("typewriter");
const words = [
  { text: "Web Developer ", color: "#F14A00" },   // Orange
  { text: "Frontend Enthusiast ", color: "#00C2FF" }, // Cyan
  { text: "Problem Solver ", color: "#4CAF50" }   // Green
];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  typewriterEl.style.color = currentWord.color;

  if (isDeleting) {
    typewriterEl.textContent = currentWord.text.substring(0, charIndex--);
  } else {
    typewriterEl.textContent = currentWord.text.substring(0, charIndex++);
  }

  if (!isDeleting && charIndex === currentWord.text.length) {
    isDeleting = true;
    setTimeout(typeEffect, 1500); // pause before deleting
    return;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();

/* ===============================
   Tabs (Projects | Certifications)
   =============================== */
const tabButtons = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active classes
    tabButtons.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    // Add active to clicked
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

/* ===============================
   Certificate Lightbox with Download
   =============================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const lightboxDownload = document.getElementById("lightbox-download");

// Open lightbox on certificate click
document.querySelectorAll(".certificate-card a").forEach(link => {
  const img = link.querySelector("img");
  if (img) {
    img.addEventListener("click", (e) => {
      e.preventDefault();
      lightbox.style.display = "block";
      lightbox.classList.add("show"); // 🔥 add animation class
      lightboxImg.src = img.src;
      lightboxCaption.innerHTML = img.alt;

      // set download link
      lightboxDownload.href = link.href;
      lightboxDownload.setAttribute("download", link.href.split("/").pop());
    });
  }
});

// Close lightbox
lightboxClose.addEventListener("click", () => {
  lightbox.classList.remove("show"); // remove animation class
  lightbox.style.display = "none";
});

// Close when clicking outside
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

