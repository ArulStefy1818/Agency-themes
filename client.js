 // ===============================
// USER EMAIL DISPLAY
// ===============================
const userEmail = document.getElementById("userEmail");

if (userEmail) {
  const savedEmail = localStorage.getItem("userEmail") || "admin@stackly.com";
  userEmail.textContent = savedEmail;
}

// ===============================
// LOGOUT BUTTON
// ===============================
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("userEmail");

    logoutBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Logging Out...`;

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  });
}

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const revealPoint = 120;

  revealElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;

    if (elementTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===============================
// COUNTER ANIMATION FOR STATS
// ===============================
const counters = document.querySelectorAll(".card h3");

function animateCounter(counter) {
  const targetText = counter.innerText.replace(/[^\d]/g, "");
  const target = parseInt(targetText);

  if (!target || isNaN(target)) return;

  let current = 0;
  const increment = Math.ceil(target / 80);

  const updateCounter = () => {
    current += increment;

    if (current < target) {
      if (counter.innerText.includes("%")) {
        counter.innerText = current + "%";
      } else {
        counter.innerText = current.toLocaleString();
      }

      requestAnimationFrame(updateCounter);
    } else {
      if (counter.innerText.includes("%")) {
        counter.innerText = target + "%";
      } else {
        counter.innerText = target.toLocaleString();
      }
    }
  };

  updateCounter();
}

// RUN COUNTERS WHEN VISIBLE
let counterStarted = false;

function startCountersOnScroll() {
  const statsSection = document.querySelector(".stats-grid");

  if (!statsSection) return;

  const sectionTop = statsSection.getBoundingClientRect().top;

  if (sectionTop < window.innerHeight - 100 && !counterStarted) {
    counters.forEach((counter) => animateCounter(counter));
    counterStarted = true;
  }
}

window.addEventListener("scroll", startCountersOnScroll);
window.addEventListener("load", startCountersOnScroll);

// ===============================
// CLIENT ROW HOVER EFFECT
// ===============================
const clientRows = document.querySelectorAll(".client-row");

clientRows.forEach((row) => {
  row.addEventListener("mouseenter", () => {
    row.style.transform = "translateX(8px)";
  });

  row.addEventListener("mouseleave", () => {
    row.style.transform = "translateX(0)";
  });
});

// ===============================
// SMOOTH ACTIVE NAVIGATION
// ===============================
const navItems = document.querySelectorAll(".nav-links li");

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
  });
});

// ===============================
// FLOATING TOPBAR EFFECT
// ===============================
const topbar = document.querySelector(".topbar");

window.addEventListener("scroll", () => {
  if (!topbar) return;

  if (window.scrollY > 50) {
    topbar.style.background = "rgba(15, 23, 42, 0.92)";
    topbar.style.boxShadow = "0 8px 25px rgba(0,0,0,0.25)";
  } else {
    topbar.style.background = "rgba(255,255,255,0.06)";
    topbar.style.boxShadow = "none";
  }
});

// ===============================
// PAGE LOADER EFFECT
// ===============================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// UNIVERSAL STACKLY DASHBOARD SCRIPT
// Use this same file on admin.html, client.html, team.html, projects.html, etc.

// ===============================
// MOBILE SIDEBAR TOGGLE
// ===============================
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
const menuIcon = document.getElementById("menuIcon");

if (menuToggle && sidebar && menuIcon) {
  menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("active");

    if (sidebar.classList.contains("active")) {
      menuIcon.classList.replace("fa-bars", "fa-times");
    } else {
      menuIcon.classList.replace("fa-times", "fa-bars");
    }
  });
}

// CLOSE MOBILE SIDEBAR
document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 992 &&
    sidebar &&
    menuToggle &&
    !sidebar.contains(e.target) &&
    !menuToggle.contains(e.target)
  ) {
    sidebar.classList.remove("active");

    if (menuIcon) {
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
    }
  }
});

// ===============================
// STANDARD ACTIVE NAVIGATION
// Automatically highlights current page
// ===============================
const navLinks = document.querySelectorAll(".nav-links li a");

function setActiveNav() {
  const currentPage = window.location.pathname.split("/").pop() || "admin.html";

  navLinks.forEach((link) => {
    const parentLi = link.parentElement;
    const linkPage = link.getAttribute("href");

    parentLi.classList.remove("active");

    if (linkPage === currentPage) {
      parentLi.classList.add("active");
    }
  });
}

window.addEventListener("load", setActiveNav);

// ===============================
// USER EMAIL DISPLAY
// ===============================
const userEmail = document.getElementById("userEmail");

if (userEmail) {
  const savedEmail = localStorage.getItem("userEmail") || "admin@stackly.com";
  userEmail.textContent = savedEmail;
}

// ===============================
// LOGOUT
// ===============================
const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("userEmail");

    logoutBtn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Logging Out...`;

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  });
}

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================
const revealElements = document.querySelectorAll(
  ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
);

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  revealElements.forEach((element) => {
    const revealTop = element.getBoundingClientRect().top;
    const revealPoint = 100;

    if (revealTop < windowHeight - revealPoint) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===============================
// COUNTER ANIMATION
// ===============================
const counters = document.querySelectorAll(".card h3");
let counterStarted = false;

function animateCounter(counter) {
  const originalText = counter.dataset.target || counter.innerText;
  const numericValue = parseInt(originalText.replace(/[^\d]/g, ""));

  if (!numericValue || isNaN(numericValue)) return;

  let count = 0;
  const increment = Math.ceil(numericValue / 100);

  function updateCounter() {
    count += increment;

    if (count < numericValue) {
      if (originalText.includes("%")) {
        counter.innerText = count + "%";
      } else if (originalText.includes("$")) {
        counter.innerText = "$" + count.toLocaleString();
      } else if (originalText.includes("K")) {
        counter.innerText = "$" + count + "K";
      } else {
        counter.innerText = count.toLocaleString();
      }

      requestAnimationFrame(updateCounter);
    } else {
      counter.innerText = originalText;
    }
  }

  updateCounter();
}

function startCounters() {
  const statsSection = document.querySelector(".stats-grid");

  if (!statsSection || counterStarted) return;

  const statsTop = statsSection.getBoundingClientRect().top;

  if (statsTop < window.innerHeight - 100) {
    counters.forEach((counter) => {
      counter.dataset.target = counter.innerText;
      animateCounter(counter);
    });

    counterStarted = true;
  }
}

window.addEventListener("scroll", startCounters);
window.addEventListener("load", startCounters);

// ===============================
// TOPBAR SCROLL EFFECT
// ===============================
const topbar = document.querySelector(".topbar");

window.addEventListener("scroll", () => {
  if (!topbar) return;

  if (window.scrollY > 40) {
    topbar.style.background = "rgba(15, 23, 42, 0.95)";
    topbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
    topbar.style.backdropFilter = "blur(16px)";
  } else {
    topbar.style.background = "rgba(255,255,255,0.06)";
    topbar.style.boxShadow = "none";
  }
});

// ===============================
// CLIENT / PANEL HOVER ANIMATION
// ===============================
const hoverCards = document.querySelectorAll(".client-row, .service-card, .card");

hoverCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ===============================
// PAGE FADE LOAD
// ===============================
window.addEventListener("load", () => {
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "opacity 0.8s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// ===============================
// SMOOTH SCROLL FOR INTERNAL LINKS
// ===============================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});