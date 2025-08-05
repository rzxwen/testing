// Portfolio website functionality
// Mobile menu, smooth scrolling, scroll effects, and preloading

class PortfolioApp {
  constructor() {
    this.mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
    this.mobileMenu = document.querySelector(".nav-menu");
    this.smoothScrollLinks = document.querySelectorAll("[data-smooth-scroll]");
    this.isMobileMenuOpen = false;

    this.init();
  }

  init() {
    this.setupMobileMenu();
    this.setupSmoothScrolling();
    this.setupScrollEffects();
    this.preloadProjectPages();

    console.log("🎨 chelsea. portfolio loaded successfully");
  }

  // Mobile menu toggle functionality
  setupMobileMenu() {
    if (!this.mobileMenuToggle || !this.mobileMenu) return;

    this.mobileMenuToggle.addEventListener("click", () => {
      this.toggleMobileMenu();
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (
        this.isMobileMenuOpen &&
        !this.mobileMenuToggle.contains(e.target) &&
        !this.mobileMenu.contains(e.target)
      ) {
        this.closeMobileMenu();
      }
    });

    // Close on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.isMobileMenuOpen) {
        this.closeMobileMenu();
        this.mobileMenuToggle.focus();
      }
    });

    // Close when resizing to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 1100 && this.isMobileMenuOpen) {
        this.closeMobileMenu();
      }
    });

    // Close when nav link is clicked
    this.mobileMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        if (this.isMobileMenuOpen) {
          this.closeMobileMenu();
        }
      });
    });
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    this.mobileMenuToggle.setAttribute("aria-expanded", this.isMobileMenuOpen);
    this.mobileMenu.classList.toggle("active", this.isMobileMenuOpen);

    if (this.isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
      // Focus first link after animation
      setTimeout(() => {
        const firstLink = this.mobileMenu.querySelector(".nav-link");
        if (firstLink) firstLink.focus();
      }, 150);
    } else {
      document.body.style.overflow = "";
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
    this.mobileMenuToggle.setAttribute("aria-expanded", false);
    this.mobileMenu.classList.remove("active");
    document.body.style.overflow = "";
  }

  // Smooth scrolling for anchor links
  setupSmoothScrolling() {
    this.smoothScrollLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");

        // Only handle internal links starting with #
        if (href && href.startsWith("#")) {
          e.preventDefault();

          const targetId = href.substring(1);
          const targetElement = document.getElementById(targetId);

          if (targetElement) {
            // Close mobile menu if open
            if (this.isMobileMenuOpen) {
              this.closeMobileMenu();
            }

            // Calculate offset for sticky header
            const headerHeight =
              document.querySelector(".site-header")?.offsetHeight || 80;
            const targetPosition = targetElement.offsetTop - headerHeight;

            // Smooth scroll to target
            window.scrollTo({
              top: targetPosition,
              behavior: "smooth",
            });

            // Update URL
            history.pushState(null, null, href);
          }
        }
      });
    });
  }

  // Header scroll effects
  setupScrollEffects() {
    let isScrolling = false;

    window.addEventListener(
      "scroll",
      () => {
        if (!isScrolling) {
          requestAnimationFrame(() => {
            this.handleScroll();
            isScrolling = false;
          });
          isScrolling = true;
        }
      },
      { passive: true }
    );
  }

  handleScroll() {
    const scrollY = window.scrollY;
    const header = document.querySelector(".site-header");

    if (header) {
      header.classList.toggle("scrolled", scrollY > 100);
    }
  }

  // Preload project pages on hover for better performance
  preloadProjectPages() {
    // Only preload on fast connections
    if (navigator.connection && navigator.connection.effectiveType === "4g") {
      const projectLinks = document.querySelectorAll(".project-card");

      projectLinks.forEach((link) => {
        link.addEventListener(
          "mouseenter",
          () => {
            const href = link.getAttribute("href");
            if (href && !link.dataset.preloaded) {
              // Create prefetch link
              const preloadLink = document.createElement("link");
              preloadLink.rel = "prefetch";
              preloadLink.href = href;
              document.head.appendChild(preloadLink);
              link.dataset.preloaded = "true";
            }
          },
          { once: true }
        );
      });
    }
  }
}

// Initialize when page loads
function initPortfolio() {
  new PortfolioApp();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}

// shadow DOM for header
window.addEventListener('scroll', function() {
    const header = document.querySelector('.site-header');
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
