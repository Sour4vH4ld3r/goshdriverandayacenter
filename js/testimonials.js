// Testimonials JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Testimonials script loaded');
    
    // Testimonial slider functionality
    function setupTestimonialSlider() {
      const testimonials = document.querySelectorAll('.testimonial-card');
      const dots = document.querySelectorAll('.testimonials__dot');
      const prevBtn = document.querySelector('.testimonials__btn--prev');
      const nextBtn = document.querySelector('.testimonials__btn--next');
      
      let currentIndex = 0;
      
      // Function to show a specific testimonial
      function showTestimonial(index) {
        console.log(`Showing testimonial at index: ${index}`);
        
        // Hide all testimonials
        testimonials.forEach(testimonial => {
          testimonial.classList.remove('testimonial-card--active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
          dot.classList.remove('testimonials__dot--active');
        });
        
        // Show the selected testimonial and activate corresponding dot
        testimonials[index].classList.add('testimonial-card--active');
        dots[index].classList.add('testimonials__dot--active');
        
        currentIndex = index;
      }
      
      // Event listener for previous button
      prevBtn.addEventListener('click', function() {
        let newIndex = currentIndex - 1;
        if (newIndex < 0) {
          newIndex = testimonials.length - 1;
        }
        showTestimonial(newIndex);
      });
      
      // Event listener for next button
      nextBtn.addEventListener('click', function() {
        let newIndex = currentIndex + 1;
        if (newIndex >= testimonials.length) {
          newIndex = 0;
        }
        showTestimonial(newIndex);
      });
      
      // Event listeners for dots
      dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
          showTestimonial(index);
        });
      });
      
      // Automatic slideshow
      function startAutoSlide() {
        return setInterval(function() {
          let newIndex = currentIndex + 1;
          if (newIndex >= testimonials.length) {
            newIndex = 0;
          }
          showTestimonial(newIndex);
        }, 5000); // Change testimonial every 5 seconds
      }
      
      let slideInterval = startAutoSlide();
      
      // Pause slideshow on hover
      const sliderContainer = document.querySelector('.testimonials__container');
      
      sliderContainer.addEventListener('mouseenter', function() {
        clearInterval(slideInterval);
      });
      
      sliderContainer.addEventListener('mouseleave', function() {
        slideInterval = startAutoSlide();
      });
      
      // Keyboard navigation
      document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
          prevBtn.click();
        } else if (e.key === 'ArrowRight') {
          nextBtn.click();
        }
      });
    }
    
    // Initialize testimonial slider
    setupTestimonialSlider();
    
    console.log('Testimonial slider initialized');
  });