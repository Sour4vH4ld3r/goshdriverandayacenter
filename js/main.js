// When the DOM content is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');
      
    // Function to update the year in the footer
    function updateYear() {
      const yearElement = document.querySelector('.footer__bottom p');
      const currentYear = new Date().getFullYear();
          
      if (yearElement) {
        yearElement.textContent = yearElement.textContent.replace('2025', currentYear);
      }
    }
      
    // Set page title
    document.title = 'Ghosh Driver and Aya Center - Trusted Services Since 2010';
      
    // Header scroll effect
    function handleHeaderScroll() {
      const header = document.querySelector('.header');
          
      window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
          header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
          header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
          header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
          header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
      });
    }
      
    // Smooth scrolling for anchor links
    function setupSmoothScrolling() {
      const anchorLinks = document.querySelectorAll('a[href^="#"]');
          
      anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
                  
          // Close mobile menu if open
          const mobileMenu = document.querySelector('.header_menu');
          const hamburger = document.querySelector('.header_hamburger');
                  
          if (mobileMenu && hamburger && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            hamburger.classList.remove('active');
          }
                  
          const targetId = this.getAttribute('href');
          const targetElement = document.querySelector(targetId);
                  
          if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                      
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          } else {
            console.error(`Target element ${targetId} not found`);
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
          hamburger.classList.toggle('active');
          menu.classList.toggle('active');
          document.body.classList.toggle('no-scroll');
        });
      }
    }
      
    // Initialize functions
    updateYear();
    handleHeaderScroll();
    setupSmoothScrolling();
    setupMobileMenu();
      
    // Log that initialization is complete
    console.log('Main script initialized');
  });
  


  document.addEventListener('DOMContentLoaded', function() {
    // Function to check if an element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Function to animate counting
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target > 1000 ? 13 : 1;
        const stepTime = Math.abs(Math.floor(duration / (target / increment)));
        
        const timer = setInterval(function() {
            start += increment;
            element.textContent = start + '+';
            
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            }
        }, stepTime);
    }
    
    // Get all stat number elements
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    
    // Function to start animation if elements are in viewport
    function checkAndAnimate() {
        if (animated) return;
        
        const statsSection = document.querySelector('.staff-stats');
        if (isInViewport(statsSection)) {
            animated = true;
            
            statNumbers.forEach(statNumber => {
                // Get the target number from the text content
                const targetNumber = parseInt(statNumber.textContent);
                // Clear the current content
                statNumber.textContent = '0+';
                // Start the animation
                animateCounter(statNumber, targetNumber, 2000);
            });
            
            // Remove scroll listener once animation has started
            window.removeEventListener('scroll', checkAndAnimate);
        }
    }
    
    // Add a pulse effect to stat cards when animation completes
    function addPulseEffect() {
        const statCards = document.querySelectorAll('.stat-card');
        
        statCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.05)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
    
    // Check on load and scroll
    checkAndAnimate();
    window.addEventListener('scroll', checkAndAnimate);
    
    // Add pulse effect
    addPulseEffect();
});




document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.emergency-carousel');
    const cards = document.querySelectorAll('.emergency-card');
    const prevBtn = document.querySelector('.emergency-prev-btn');
    const nextBtn = document.querySelector('.emergency-next-btn');
    
    // Exit if elements don't exist
    if (!carousel || !cards.length || !prevBtn || !nextBtn) {
      console.error('Carousel elements not found');
      return;
    }
    
    let currentIndex = 0;
    let cardWidth;
    let cardsToShow;
    let maxIndex;
    
    // Initialize
    initCarousel();
    
    // Event listeners
    window.addEventListener('resize', debounce(initCarousel, 250));
    
    prevBtn.addEventListener('click', function() {
      if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
      }
    });
    
    nextBtn.addEventListener('click', function() {
      if (currentIndex < maxIndex) {
        currentIndex++;
        updateCarousel();
      }
    });
    
    // Touch support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    carousel.addEventListener('touchstart', function(e) {
      touchStartX = e.changedTouches[0].screenX;
      clearInterval(autoSlide);
    }, { passive: true });
    
    carousel.addEventListener('touchend', function(e) {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipe();
      autoSlide = setInterval(nextSlide, 5000);
    }, { passive: true });
    
    function handleSwipe() {
      const swipeThreshold = 50;
      if (touchEndX < touchStartX - swipeThreshold) {
        // Swipe left
        if (currentIndex < maxIndex) {
          currentIndex++;
          updateCarousel();
        }
      } else if (touchEndX > touchStartX + swipeThreshold) {
        // Swipe right
        if (currentIndex > 0) {
          currentIndex--;
          updateCarousel();
        }
      }
    }
    
    // Auto slide every 5 seconds
    let autoSlide = setInterval(nextSlide, 500000);
    
    carousel.addEventListener('mouseenter', function() {
      clearInterval(autoSlide);
    });
    
    carousel.addEventListener('mouseleave', function() {
      autoSlide = setInterval(nextSlide, 500000);
    });
    
    // Functions
    function initCarousel() {
      // Get the actual width of a card including margins
      const cardRect = cards[0].getBoundingClientRect();
      cardWidth = cardRect.width + parseInt(window.getComputedStyle(cards[0]).marginLeft) * 2;
      
      cardsToShow = calculateCardsToShow();
      maxIndex = Math.max(0, cards.length - cardsToShow);
      
      // Reset position if needed
      if (currentIndex > maxIndex) {
        currentIndex = maxIndex;
      }
      
      updateCarousel(false);
    }
    
    function nextSlide() {
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0; // Loop back to the beginning
      }
      updateCarousel();
    }
    
    function calculateCardsToShow() {
      const viewportWidth = window.innerWidth;
      if (viewportWidth >= 1200) {
        return 3; // Show 3 cards on large screens
      } else if (viewportWidth >= 768) {
        return 2; // Show 2 cards on medium screens
      } else {
        return 1; // Show 1 card on small screens
      }
    }
    
    function updateCarousel(animate = true) {
      const translateX = -currentIndex * cardWidth;
      
      if (animate) {
        carousel.style.transition = 'transform 0.5s ease';
      } else {
        carousel.style.transition = 'none';
      }
      
      carousel.style.transform = `translateX(${translateX}px)`;
      
      // Update button states
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === maxIndex;
      
      prevBtn.style.opacity = currentIndex === 0 ? '0.5' : '1';
      nextBtn.style.opacity = currentIndex === maxIndex ? '0.5' : '1';
    }
    
    // Utility function to debounce resize events
    function debounce(func, wait) {
      let timeout;
      return function() {
        const context = this;
        const args = arguments;
        clearTimeout(timeout);
        timeout = setTimeout(function() {
          func.apply(context, args);
        }, wait);
      };
    }
  });

    // Carousel slider

  document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('carouselTrack');
    const images = Array.from(track.querySelectorAll('img'));
    
    // Function to ensure all images are loaded
    const imagesLoaded = Promise.all(
      images.map(img => {
        if (img.complete) return Promise.resolve();
        return new Promise(resolve => {
          img.onload = resolve;
        });
      })
    );
    
    imagesLoaded.then(() => {
      // Clone images for the infinite loop
      images.forEach(img => {
        const clone = img.cloneNode(true);
        track.appendChild(clone);
      });
      
      // Calculate the width of one set of images (including margins)
      let setWidth = 0;
      for (let i = 0; i < images.length; i++) {
        const style = window.getComputedStyle(images[i]);
        const width = images[i].offsetWidth + parseInt(style.marginRight, 10);
        setWidth += width;
      }
      
      // Create a keyframe animation dynamically
      const animationName = 'carouselScroll';
      const keyframes = `
        @keyframes ${animationName} {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-${setWidth}px);
          }
        }
      `;
      
      // Add the keyframes to the document
      const styleSheet = document.createElement('style');
      styleSheet.textContent = keyframes;
      document.head.appendChild(styleSheet);
      
      // Apply the animation to the track
      // The animation duration is proportional to the width for consistent speed
      const duration = setWidth / 100; // Adjust this divisor to control speed
      track.style.animation = `${animationName} ${duration}s linear infinite`;
    });
  });