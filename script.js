let currentSlide = 1;
const totalSlides = 3;

// Touch handling variables
let touchStartX = 0;
let touchEndX = 0;
const minSwipeDistance = 50;

function nextSlide(slideNumber) {
    if (slideNumber >= totalSlides) return;
    goToSlide(currentSlide + 1);
}

function prevSlide() {
    if (currentSlide <= 1) return;
    goToSlide(currentSlide - 1);
}

function goToSlide(slideIndex) {
    // Hide current
    const currentEl = document.getElementById(`slide-${currentSlide}`);
    currentEl.classList.remove('active');

    // Determine direction for exit animation (optional, but CSS handles scale/fade)
    if (slideIndex > currentSlide) {
        currentEl.classList.add('prev');
    } else {
        currentEl.classList.remove('prev');
    }

    // Update state
    currentSlide = slideIndex;

    // Show next
    const nextEl = document.getElementById(`slide-${currentSlide}`);
    nextEl.classList.remove('prev');
    nextEl.classList.add('active');

    updateDots();

    if (currentSlide === 3) {
        triggerConfetti();
    }
}

function restart() {
    // Reset all
    for (let i = 1; i <= totalSlides; i++) {
        const el = document.getElementById(`slide-${i}`);
        el.classList.remove('active', 'prev');
    }

    currentSlide = 1;
    document.getElementById('slide-1').classList.add('active');
    updateDots();
}

function updateDots() {
    for (let i = 1; i <= totalSlides; i++) {
        const dot = document.getElementById(`dot-${i}`);
        if (i === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    }
}

// Swipe Handling
document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) < minSwipeDistance) return;

    if (swipeDistance < 0) {
        // Swipe Left -> Next Slide
        if (currentSlide < totalSlides) {
            nextSlide(currentSlide);
        }
    } else {
        // Swipe Right -> Prev Slide
        if (currentSlide > 1) {
            prevSlide();
        }
    }
}

function triggerConfetti() {
    const duration = 3000;
    const end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#FF9A9E', '#FF6B7D', '#a18cd1', '#fad0c4']
        });
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#FF9A9E', '#FF6B7D', '#a18cd1', '#fad0c4']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());
}
