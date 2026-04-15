document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('birthdayCard');
    const nameInput = document.getElementById('nameInput');
    const wishNote = document.getElementById('wishNote');
    const displayName = document.getElementById('displayName');
    const displayWish = document.getElementById('displayWish');
    const extraContent = document.getElementById('extraContent');
    const carousel = document.getElementById('carousel3d');
    const butterflyContainer = document.getElementById('butterflyContainer');
    const replayBtn = document.getElementById('replayBtn');

    let hasOpened = false;

    // --- Butterfly System ---
    const butterflies = [];
    const colors = ['#d4af37', '#1e90ff', '#ff69b4', '#9370db'];

    function initButterflies() {
        for (let i = 0; i < 8; i++) {
            createButterfly();
        }
        animateButterflies();
    }

    function createButterfly() {
        const bf = document.createElement('div');
        bf.className = 'butterfly';
        
        const leftWing = document.createElement('div');
        leftWing.className = 'wing left';
        const rightWing = document.createElement('div');
        rightWing.className = 'wing right';
        
        // Random color
        const color = colors[Math.floor(Math.random() * colors.length)];
        leftWing.style.background = color;
        rightWing.style.background = color;
        
        bf.appendChild(leftWing);
        bf.appendChild(rightWing);
        butterflyContainer.appendChild(bf);
        
        const data = {
            el: bf,
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            angle: Math.random() * 360
        };
        butterflies.push(data);
    }

    function animateButterflies() {
        butterflies.forEach(bf => {
            bf.x += bf.vx;
            bf.y += bf.vy;
            
            // Subtle angle change for organic movement
            bf.angle += (Math.random() - 0.5) * 5;
            bf.vx += Math.sin(bf.angle * Math.PI / 180) * 0.1;
            bf.vy += Math.cos(bf.angle * Math.PI / 180) * 0.1;
            
            // Limit speed
            const speed = Math.sqrt(bf.vx * bf.vx + bf.vy * bf.vy);
            if (speed > 2) {
                bf.vx *= 0.9;
                bf.vy *= 0.9;
            }

            // Boundary wrap
            if (bf.x < -50) bf.x = window.innerWidth + 50;
            if (bf.x > window.innerWidth + 50) bf.x = -50;
            if (bf.y < -50) bf.y = window.innerHeight + 50;
            if (bf.y > window.innerHeight + 50) bf.y = -50;

            bf.el.style.transform = `translate(${bf.x}px, ${bf.y}px) rotate(${bf.angle}deg)`;
        });
        requestAnimationFrame(animateButterflies);
    }

    initButterflies();

    // --- Card Opening Logic ---
    card.addEventListener('click', () => {
        if (!card.classList.contains('open')) {
            openCard();
        }
    });

    function openCard() {
        card.classList.add('open');
        
        // Reveal background layers with focus
        setTimeout(() => {
            extraContent.classList.remove('hidden');
            setTimeout(() => {
                extraContent.classList.add('vibrant');
            }, 50);
        }, 100);

        // Trigger confetti celebration
        triggerConfettiForce();
        hasOpened = true;
    }

    // --- Customization Sync ---
    nameInput.addEventListener('input', (e) => {
        const name = e.target.value.trim();
        displayName.textContent = name || '[Name]';
    });

    wishNote.addEventListener('input', (e) => {
        const note = e.target.value.trim();
        displayWish.textContent = note ? `"${note}"` : '"Wishing you a year filled with magic and joy!"';
    });

    // --- 3D Carousel Logic ---
    let rotationY = 0;
    let isDragging = false;
    let startX = 0;
    const carouselContainer = document.querySelector('.carousel-container');

    const handleDragStart = (e) => {
        isDragging = true;
        startX = e.pageX || (e.touches ? e.touches[0].pageX : 0);
    };

    const handleDragMove = (e) => {
        if (!isDragging) return;
        const x = e.pageX || (e.touches ? e.touches[0].pageX : 0);
        const walk = (x - startX) * 0.5;
        carousel.style.transform = `rotateY(${rotationY + walk}deg)`;
    };

    const handleDragEnd = (e) => {
        if (!isDragging) return;
        const x = e.changedTouches ? e.changedTouches[0].pageX : (e.pageX || 0);
        const walk = (x - startX) * 0.5;
        rotationY += walk;
        isDragging = false;
    };

    if (carouselContainer) {
        carouselContainer.addEventListener('mousedown', handleDragStart);
        carouselContainer.addEventListener('touchstart', handleDragStart);
    }
    window.addEventListener('mousemove', handleDragMove);
    window.addEventListener('mouseup', handleDragEnd);
    window.addEventListener('touchmove', handleDragMove);
    window.addEventListener('touchend', handleDragEnd);

    // Auto-rotate effect
    setInterval(() => {
        if (!isDragging && extraContent.classList.contains('vibrant')) {
            rotationY -= 0.1;
            carousel.style.transform = `rotateY(${rotationY}deg)`;
        }
    }, 30);

    // --- Replay Functionality ---
    replayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        card.classList.remove('open');
        extraContent.classList.remove('vibrant');
        setTimeout(() => {
            extraContent.classList.add('hidden');
        }, 1000);
    });

    // --- Confetti Celebration ---
    function triggerConfettiForce() {
        const duration = 4 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 100, zIndex: 100 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
            }));
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);
    }
});
