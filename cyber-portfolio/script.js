/**
 * Cybersecurity Portfolio - Interactive Logic
 * Implementation: Scroll Reveals & Dynamic Text
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll Reveal Logic ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;

        revealElements.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < triggerBottom) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // --- Typewriter Effect for Hero ---
    const textElement = document.getElementById('typewriter');
    const originalText = textElement.textContent;
    textElement.textContent = '';
    let i = 0;

    const typeWriter = () => {
        if (i < originalText.length) {
            textElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };

    // Delay typing slightly for hero entrance
    setTimeout(typeWriter, 500);

    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetID = this.getAttribute('href');
            const targetSection = document.querySelector(targetID);

            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // Offset for header
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Subtle Glitch Effect on Hover (Optional/Interactive) ---
    const logo = document.querySelector('.logo');
    logo.addEventListener('mouseover', () => {
        logo.style.textShadow = '2px 0 #06b6d4, -2px 0 #10b981';
    });
    logo.addEventListener('mouseout', () => {
        logo.style.textShadow = 'none';
    });

});
