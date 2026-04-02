// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Typing Effect
const dynamicTexts = [
    'তুমি আমার সব 💖',
    'তোমাকে ভালোবাসি 💕',
    'চিরকাল একসাথে 🌹'
];
let textIndex = 0;
let charIndex = 0;
const dynamicTextElement = document.querySelector('.dynamic-text');

function typeWriter() {
    if (!dynamicTextElement) return;
    
    if (charIndex < dynamicTexts[textIndex].length) {
        dynamicTextElement.textContent = dynamicTexts[textIndex].slice(0, charIndex + 1);
        charIndex++;
        setTimeout(typeWriter, 150);
    } else {
        setTimeout(() => {
            charIndex = 0;
            textIndex = (textIndex + 1) % dynamicTexts.length;
            typeWriter();
        }, 2000);
    }
}

// Start typing after page load
window.addEventListener('load', () => {
    typeWriter();
});

// Love Explosion Effect
function createLoveExplosion() {
    const hearts = ['💕', '💖', '💗', '💘', '💝', '🌹', '✨'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '100vh';
            heart.style.fontSize = Math.random() * 20 + 15 + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.transition = 'all 0.1s ease';
            
            // Custom animation
            heart.animate([
                { transform: 'translateY(0) scale(0)', opacity: 1 },
                { transform: 'translateY(-100vh) scale(1)', opacity: 0 }
            ], {
                duration: 3000 + Math.random() * 2000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }, i * 80);
    }
}

// Floating Hearts Background
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-float';
    heart.innerHTML = ['💖', '💕', '💗'][Math.floor(Math.random() * 3)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    
    document.querySelector('.hearts-bg').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 14000);
}

// Create floating hearts every 2 seconds
setInterval(createFloatingHeart, 2000);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.love-card, .gallery-item, .promise-item, .section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(el);
    });
});

// Parallax Effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero');
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Preloader (Optional)
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});