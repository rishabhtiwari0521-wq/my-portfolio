// ========================================
// PROJECT NIGHTFALL — INTERACTION SYSTEM
// ========================================

document.addEventListener("DOMContentLoaded", () => {

  // 1. PRELOADER
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    setTimeout(() => {
      preloader?.classList.add("hide");
    }, 1200);
  });

  // Fallback in case page load event has already fired
  setTimeout(() => {
    preloader?.classList.add("hide");
  }, 3000);


  // 2. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");

  menuToggle?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");

    const isOpen = navLinks?.classList.contains("open");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navItems.forEach(link => {
    link.addEventListener("click", () => {
      navLinks?.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });


  // 3. CHARACTER IMAGE LOADING
  const character = document.querySelector(".character-image");
  const avatarFallback = document.getElementById("avatarFallback");

  if (character) {
    character.addEventListener("load", () => {
      character.classList.add("loaded");

      if (avatarFallback) {
        avatarFallback.style.display = "none";
      }
    });

    character.addEventListener("error", () => {
      character.style.display = "none";

      if (avatarFallback) {
        avatarFallback.style.display = "block";
      }

      console.warn("Character image not found. Check assets/character.png");
    });

    if (character.complete && character.naturalWidth > 0) {
      character.classList.add("loaded");

      if (avatarFallback) {
        avatarFallback.style.display = "none";
      }
    }
  }


  // 4. SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(
    ".content-section, .info-card"
  );

  revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(35px)";
    element.style.transition = "opacity .8s ease, transform .8s ease";
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });


  // 5. ACTIVE NAVIGATION ON SCROLL
  const sections = document.querySelectorAll("main section[id]");

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });


  // 6. CHARACTER MOUSE MOVEMENT
  const heroVisual = document.querySelector(".hero-visual");
  const avatarFrame = document.querySelector(".avatar-frame");

  if (heroVisual && avatarFrame && window.matchMedia("(pointer: fine)").matches) {
    heroVisual.addEventListener("mousemove", (event) => {
      const rect = heroVisual.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      avatarFrame.style.setProperty("--look-x", `${x * 12}px`);
      avatarFrame.style.setProperty("--look-y", `${y * 12}px`);
    });

    heroVisual.addEventListener("mouseleave", () => {
      avatarFrame.style.setProperty("--look-x", "0px");
      avatarFrame.style.setProperty("--look-y", "0px");
    });
  }


  // 7. DYNAMIC FOOTER YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // 8. CONSOLE MESSAGE
  console.log(
    "%c PROJECT NIGHTFALL ",
    "background:#50f5ff;color:#070817;font-size:16px;font-weight:bold;padding:8px;"
  );

  console.log("Rishabh Tiwari portfolio initialized.");

});