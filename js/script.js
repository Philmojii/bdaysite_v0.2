// script.js

// Simple confetti system that works reliably
document.addEventListener('DOMContentLoaded', function() {
    const confettiContainer = document.getElementById('confetti-container');
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#ff9f43'];
    
    // Create single confetti piece
    function createSingleConfetti(x, y, delay = 0) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.style.position = 'fixed';
            piece.style.left = x + 'px';
            piece.style.top = y + 'px';
            piece.style.width = (Math.random() * 8 + 6) + 'px';
            piece.style.height = (Math.random() * 8 + 6) + 'px';
            piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            piece.style.pointerEvents = 'none';
            piece.style.zIndex = '999';
            piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            
            // Animation
            let posY = y;
            let posX = x;
            let rotation = 0;
            let opacity = 1;
            const fallSpeed = Math.random() * 3 + 2;
            const drift = (Math.random() - 0.5) * 2;
            
            confettiContainer.appendChild(piece);
            
            function animate() {
                posY += fallSpeed;
                posX += drift;
                rotation += 5;
                opacity -= 0.01;
                
                piece.style.top = posY + 'px';
                piece.style.left = posX + 'px';
                piece.style.transform = `rotate(${rotation}deg)`;
                piece.style.opacity = opacity;
                
                if (posY < window.innerHeight && opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    if (piece.parentNode) {
                        piece.parentNode.removeChild(piece);
                    }
                }
            }
            
            requestAnimationFrame(animate);
        }, delay);
    }
    
    // Continuous confetti rain
    function startConfettiRain() {
        setInterval(() => {
            const x = Math.random() * window.innerWidth;
            createSingleConfetti(x, -20);
        }, 200);
    }
    
    // Confetti burst effect
    function createBurst(centerX, centerY, count = 30) {
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const distance = Math.random() * 100 + 50;
            const x = centerX + Math.cos(angle) * distance;
            const y = centerY + Math.sin(angle) * distance;
            createSingleConfetti(x, y, i * 20);
        }
    }
    
    // Initial page load bursts
    function initialBursts() {
        setTimeout(() => createBurst(window.innerWidth * 0.2, window.innerHeight * 0.3, 40), 500);
        setTimeout(() => createBurst(window.innerWidth * 0.8, window.innerHeight * 0.3, 40), 1000);
        setTimeout(() => createBurst(window.innerWidth * 0.5, window.innerHeight * 0.5, 50), 1500);
    }
    
    // Random bursts throughout the page
    function randomBursts() {
        setInterval(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight * 0.6;
            createBurst(x, y, 20);
        }, 3000);
    }
    
    // Click for more confetti
    document.addEventListener('click', function(e) {
        createBurst(e.clientX, e.clientY, 25);
    });
    
    // Start all effects
    console.log('Starting confetti effects...');
    startConfettiRain();
    initialBursts();
    randomBursts();
    
    // Initialize Photo Carousel
    initializeCarousel();
});

// Photo Carousel Functionality (horizontal)
function initializeCarousel() {
    const track = document.getElementById('carouselTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicators = document.querySelectorAll('.indicator');
    
    let currentSlide = 0;
    const totalSlides = track.children.length; // UPDATED LINE
    
    function updateCarousel() {
        const translateX = -currentSlide * 100; // For horizontal scrolling
        track.style.transform = `translateX(${translateX}%)`;
        
        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentSlide);
        });
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }
    
    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);
    
    // Indicator clicks
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            updateCarousel();
        });
    });
    
    // Auto-play carousel
    setInterval(nextSlide, 4000);
    
    console.log('Carousel initialized');
}

// Backup loading method
window.addEventListener('load', function() {
    console.log('Page loaded - backup confetti start');
    
    // Simple fallback confetti if main system doesn't work
    setInterval(() => {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.width = '8px';
        confetti.style.height = '8px';
        confetti.style.backgroundColor = '#ff6b6b';
        confetti.style.zIndex = '999';
        confetti.style.pointerEvents = 'none';
        confetti.style.transition = 'transform 3s linear, opacity 3s linear';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => {
            confetti.style.transform = 'translateY(100vh) rotate(360deg)';
            confetti.style.opacity = '0';
        }, 100);
        
        setTimeout(() => {
            if (confetti.parentNode) {
                confetti.parentNode.removeChild(confetti);
            }
        }, 3100);
    }, 300);
});