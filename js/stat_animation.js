document.addEventListener('DOMContentLoaded', function() {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    
    function animateCounter(element, target, duration = 2000) {
      let start = 0;
      const increment = target > 1000 ? 13 : 1;
      const stepTime = Math.abs(Math.floor(duration / (target / increment)));
      
      const timer = setInterval(() => {
        start += increment;
        element.textContent = start + '+';
        if (start >= target) {
          element.textContent = target + '+';
          clearInterval(timer);
        }
      }, stepTime);
    }
    
    function checkAndAnimate() {
      if (animated) return;
      const statsSection = document.querySelector('.staff-stats');
      if (statsSection && isElementInViewport(statsSection)) {
        animated = true;
        statNumbers.forEach(stat => {
          const target = parseInt(stat.textContent);
          stat.textContent = '0+';
          animateCounter(stat, target);
        });
      }
    }
    
    function isElementInViewport(el) {
      const rect = el.getBoundingClientRect();
      return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
      );
    }
    
    // Start checking
    window.addEventListener('scroll', checkAndAnimate);
    checkAndAnimate(); // Check on load
  });