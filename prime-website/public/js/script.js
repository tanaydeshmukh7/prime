document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS (Animate On Scroll)
  AOS.init({
    duration: 1000,
    easing: "ease-out-cubic",
    once: true,
    mirror: false,
    offset: 50,
  });

  // Loading Screen
  const loader = document.getElementById("loader");

  // Simulate loading time (or wait for window load)
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      // Allow scroll after loader is gone
      document.body.style.overflow = "auto";
    }, 2000); // 2 seconds minimum display for branding
  });

  // Navbar Scroll Effect
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Mobile Menu Toggle
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");
  const navLinksItems = document.querySelectorAll(".nav-links a");

  if (mobileBtn) {
    mobileBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      mobileBtn.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking a link
  navLinksItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      mobileBtn.classList.remove("active");
    });
  });

  // Smooth Scrolling for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // Video Lazy Loading / Play on Scroll
  const videos = document.querySelectorAll("video");

  if ("IntersectionObserver" in window) {
    const videoObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            // Try to play if not playing
            if (video.paused) {
              video.play().catch((e) => console.log("Autoplay prevented:", e));
            }
          } else {
            // Pause if out of view for performance
            if (!video.paused) {
              video.pause();
            }
          }
        });
      },
      { threshold: 0.5 }
    ); // Trigger when 50% visible

    videos.forEach((video) => {
      videoObserver.observe(video);
    });
  }

  // Parallax Effect (Simple)
  window.addEventListener("scroll", () => {
    const scrolled = window.scrollY;

    // Parallax for hero text
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrolled * 0.4}px)`;
      heroContent.style.opacity = 1 - scrolled * 0.003;
    }
  });

  // Fallback for loader if load event fails or takes too long
  setTimeout(() => {
    if (!loader.classList.contains("hidden")) {
      loader.classList.add("hidden");
    }
  }, 5000);
});
