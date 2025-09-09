document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const carousel = document.querySelector('.emergency-carousel');
    const cards = document.querySelectorAll('.emergency-card');
    const prevBtn = document.querySelector('.emergency-prev-btn');
    const nextBtn = document.querySelector('.emergency-next-btn');
    
    if (!carousel || !cards.length || !prevBtn || !nextBtn) {
      console.error('Carousel elements missing');
      return;
    }
  
    // State
    let currentIndex = 0;
    let cardWidth, cardsToShow, maxIndex;
    let autoSlide;
    const SLIDE_INTERVAL = 5000; // 5 seconds
  
    // Initialize
    initCarousel();
    startAutoSlide();
  
    // Event Listeners
    window.addEventListener('resize', debounce(initCarousel, 250));
    prevBtn.addEventListener('click', handleNavigationClick.bind(null, -1));
    nextBtn.addEventListener('click', handleNavigationClick.bind(null, 1));
    
    // Touch Events
    let touchStartX = 0;
    carousel.addEventListener('touchstart', handleTouchStart, { passive: true });
    carousel.addEventListener('touchend', handleTouchEnd, { passive: true });
  
    // Hover Controls
    carousel.addEventListener('mouseenter', stopAutoSlide);
    carousel.addEventListener('mouseleave', startAutoSlide);
  
    // ===== FUNCTIONS ===== //
    function initCarousel() {
      const cardStyle = window.getComputedStyle(cards[0]);
      cardWidth = cards[0].offsetWidth + parseInt(cardStyle.marginLeft) * 2;
      cardsToShow = calculateCardsToShow();
      maxIndex = Math.max(0, cards.length - cardsToShow);
      currentIndex = Math.min(currentIndex, maxIndex);
      updateCarousel(false); // No animation on init
    }
  
    function handleNavigationClick(step) {
      stopAutoSlide();
      navigate(step);
      // Optional: Restart auto-slide after delay
      // setTimeout(startAutoSlide, SLIDE_INTERVAL * 3);
    }
  
    function navigate(step) {
      const newIndex = currentIndex + step;
      if (newIndex >= 0 && newIndex <= maxIndex) {
        currentIndex = newIndex;
        updateCarousel();
      }
    }
  
    function handleTouchStart(e) {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoSlide();
    }
  
    function handleTouchEnd(e) {
      const touchEndX = e.changedTouches[0].screenX;
      const swipeThreshold = 50;
      
      if (touchEndX < touchStartX - swipeThreshold) navigate(1); // Swipe left
      else if (touchEndX > touchStartX + swipeThreshold) navigate(-1); // Swipe right
      
      startAutoSlide();
    }
  
    function nextSlide() {
      currentIndex = currentIndex < maxIndex ? currentIndex + 1 : 0;
      updateCarousel();
    }
  
    function startAutoSlide() {
      stopAutoSlide(); // Clear existing interval
      autoSlide = setInterval(nextSlide, SLIDE_INTERVAL);
    }
  
    function stopAutoSlide() {
      if (autoSlide) clearInterval(autoSlide);
    }
  
    function calculateCardsToShow() {
      return window.innerWidth >= 1200 ? 3 : 
             window.innerWidth >= 768 ? 2 : 1;
    }
  
    function updateCarousel(animate = true) {
      carousel.style.transition = animate ? 'transform 0.5s ease' : 'none';
      carousel.style.transform = `translateX(${-currentIndex * cardWidth}px)`;
      
      // Update button states
      [prevBtn, nextBtn].forEach(btn => btn.style.opacity = 1);
      prevBtn.disabled = currentIndex === 0;
      nextBtn.disabled = currentIndex === maxIndex;
    }
  
    function debounce(func, wait) {
      let timeout;
      return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
      };
    }
  });