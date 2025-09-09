document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    
    // Update footer year
    function updateYear() {
      const yearElement = document.querySelector('.footer__bottom p');
      if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', new Date().getFullYear());
      }
    }
    
    // Set page title
    document.title = 'Ghosh Driver and Aya Center - Trusted Services Since 2010';
    
    // Header scroll effect
    function handleHeaderScroll() {
      const header = document.querySelector('.header');
      if (header) {
        window.addEventListener('scroll', function() {
          header.style.backgroundColor = window.scrollY > 50 
            ? 'rgba(255, 255, 255, 0.98)' 
            : 'rgba(255, 255, 255, 0.95)';
          header.style.boxShadow = window.scrollY > 50 
            ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' 
            : '0 2px 10px rgba(0, 0, 0, 0.1)';
        });
      }
    }
    
    // Smooth scrolling
    function setupSmoothScrolling() {
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
            window.scrollTo({
              top: target.offsetTop - headerHeight,
              behavior: 'smooth'
            });
          }
        });
      });
    }
    
    // Mobile menu toggle
    function setupMobileMenu() {
      const hamburger = document.querySelector('.header_hamburger');
      const menu = document.querySelector('.header_menu');
      if (hamburger && menu) {
        hamburger.addEventListener('click', function() {
          this.classList.toggle('active');
          menu.classList.toggle('active');
          document.body.classList.toggle('no-scroll');
        });
      }
    }
    
    // Initialize
    updateYear();
    handleHeaderScroll();
    setupSmoothScrolling();
    setupMobileMenu();
  });