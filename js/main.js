/* ============================================
   iGEM Wiki — Common JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  // --- Mobile Navigation Toggle ---
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      navToggle.classList.toggle('open');
    });
  }

  // --- Mobile Dropdown Toggle ---
  var dropdowns = document.querySelectorAll('.nav-dropdown-toggle');
  dropdowns.forEach(function (toggle) {
    toggle.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });

  // --- Active Link Highlighting ---
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var allLinks = document.querySelectorAll('.navbar-links a');
  allLinks.forEach(function (link) {
    var href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // --- Navbar scroll shadow ---
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // --- Back to Top Button ---
  var backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Smooth Scroll for Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // --- Counter Animation ---
  var statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    var countersAnimated = false;

    function animateCounters() {
      if (countersAnimated) return;
      countersAnimated = true;

      statNumbers.forEach(function (el) {
        var target = parseInt(el.getAttribute('data-target')) || 0;
        var suffix = el.getAttribute('data-suffix') || '';
        var duration = 2000;
        var startTime = null;

        function updateCounter(currentTime) {
          if (!startTime) startTime = currentTime;
          var progress = Math.min((currentTime - startTime) / duration, 1);
          // Ease out cubic
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.floor(eased * target);
          el.textContent = current + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            el.textContent = target + suffix;
          }
        }

        requestAnimationFrame(updateCounter);
      });
    }

    // Trigger counter animation when stats section is in view
    var statsBar = document.querySelector('.stats-bar');
    if (statsBar) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounters();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      observer.observe(statsBar);
    } else {
      // Fallback: animate after a delay
      setTimeout(animateCounters, 500);
    }
  }

  // --- Scroll-triggered reveal fallback ---
  // Use IntersectionObserver as fallback when GSAP/ScrollTrigger is not active.
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
    var revealElements = document.querySelectorAll(
      '.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-scale, .scroll-glow, .scroll-progress-inner, .card-stagger > *, .section-header, .about-card, .explore-card, .cta-content'
    );

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
      revealElements.forEach(function (el) {
        el.classList.add('reveal-ready');
      });

      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });

      revealElements.forEach(function (el) {
        revealObserver.observe(el);
      });
    } else if (revealElements.length > 0) {
      revealElements.forEach(function (el) {
        el.classList.add('reveal-visible');
      });
    }
  }

  // --- Accordion (for inner pages) ---
  var accordionHeaders = document.querySelectorAll('.accordion-header');
  accordionHeaders.forEach(function (header) {
    header.addEventListener('click', function () {
      this.parentElement.classList.toggle('open');
    });
  });

});
