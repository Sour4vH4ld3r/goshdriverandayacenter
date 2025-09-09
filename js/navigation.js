// Navigation JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Navigation script loaded');
    
    // Mobile menu toggle
    function setupMobileMenu() {
      const hamburger = document.querySelector('.header__hamburger');
      const mobileMenu = document.querySelector('.header__menu');
      
      hamburger.addEventListener('click', function() {
        console.log('Hamburger menu clicked');
        this.classList.toggle('active');
        mobileMenu.classList.toggle('active');
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', function(event) {
        const isClickInsideMenu = mobileMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideMenu && !isClickOnHamburger && mobileMenu.classList.contains('active')) {
          mobileMenu.classList.remove('active');
          hamburger.classList.remove('active');
        }
      });
      
      // Handle window resize
      window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && mobileMenu.classList.contains('active')) {
          mobileMenu.classList.remove('active');
          hamburger.classList.remove('active');
        }
      });
    }
    
    // Highlight active menu item based on scroll position
    function highlightActiveMenuItem() {
      const sections = document.querySelectorAll('section');
      const navLinks = document.querySelectorAll('.header__menu-link');
      
      window.addEventListener('scroll', function() {
        let current = '';
        const headerHeight = document.querySelector('.header').offsetHeight;
        
        sections.forEach(section => {
          const sectionTop = section.offsetTop - headerHeight - 100;
          const sectionHeight = section.offsetHeight;
          
          if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
          }
        });
        
        navLinks.forEach(link => {
          link.parentElement.classList.remove('active');
          if (link.getAttribute('href') === `#${current}`) {
            link.parentElement.classList.add('active');
          }
        });
      });
    }
    
    // Initialize navigation functions
    setupMobileMenu();
    highlightActiveMenuItem();
    
    console.log('Navigation functionality initialized');
  });