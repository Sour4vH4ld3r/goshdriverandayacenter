/**
 * INFINITE CAROUSEL SLIDER
 * Creates an infinitely scrolling carousel by cloning images
 * Features: smooth continuous animation, dynamic speed calculation
 */
document.addEventListener('DOMContentLoaded', function() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    
    // Wait for images to load
    const images = Array.from(track.querySelectorAll('img'));
    
    // The issue is here - missing closing parenthesis for the Promise.all call
    // Fixed version:
    Promise.all(
      images.map(img => 
        img.complete ? Promise.resolve() : new Promise(resolve => img.onload = resolve)
      )
    ).then(() => {
      // Clone images for infinite loop
      images.forEach(img => track.appendChild(img.cloneNode(true)));
      
      // Calculate total width
      const setWidth = images.reduce((total, img) => {
        const style = getComputedStyle(img);
        return total + img.offsetWidth + parseInt(style.marginRight);
      }, 0);
      
      // Create animation
      const styleSheet = document.createElement('style');
      styleSheet.textContent = `
        @keyframes carouselScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${setWidth}px); }
        }
      `;
      document.head.appendChild(styleSheet);
      
      // Apply animation
      track.style.animation = `carouselScroll ${setWidth / 100}s linear infinite`;
    });
  });
  