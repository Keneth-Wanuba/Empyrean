// ===========================
// CAROUSEL FUNCTIONALITY
// ===========================

let currentSlide = 0;

function showSlide(index) {
    const items = document.querySelectorAll('.carousel-item');
    const indicators = document.querySelectorAll('.indicator');

    // Reset all items
    items.forEach(item => item.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Show current item
    items[index].classList.add('active');
    indicators[index].classList.add('active');
}

function nextSlide() {
    const items = document.querySelectorAll('.carousel-item');
    currentSlide = (currentSlide + 1) % items.length;
    showSlide(currentSlide);
}

function prevSlide() {
    const items = document.querySelectorAll('.carousel-item');
    currentSlide = (currentSlide - 1 + items.length) % items.length;
    showSlide(currentSlide);
}

function goToSlide(index) {
    currentSlide = index;
    showSlide(currentSlide);
}

// Auto-rotate carousel every 6 seconds
setInterval(nextSlide, 6000);

// ===========================
// COUNTER ANIMATION FOR STATS
// ===========================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // ~60fps
    let current = 0;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// Trigger counter animation when section is in view
function observeCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.animated) {
                animateCounter(entry.target);
                entry.target.animated = true;
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ===========================
// SMOOTH SCROLL NAVIGATION
// ===========================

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

// ===========================
// FORM HANDLING
// ===========================

document.addEventListener('DOMContentLoaded', function () {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const subject = this.querySelectorAll('input[type="text"]')[1].value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (name && email && subject && message) {
                // Show success message
                const button = this.querySelector('.submit-btn');
                const originalText = button.textContent;
                button.textContent = 'Message Sent Successfully! ✓';
                button.style.background = 'linear-gradient(135deg, #00d26a, #00b359)';
                
                // Reset form
                this.reset();
                
                // Restore button after 3 seconds
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.background = '';
                }, 3000);
                
                console.log('Form submitted:', { name, email, subject, message });
            } else {
                alert('Please fill in all fields!');
            }
        });
    }
    
    observeCounters();
    loadTips();
});

// ===========================
// SCROLL ANIMATIONS
// ===========================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards and team cards
document.querySelectorAll('.service-card, .team-card, .feature-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ===========================
// CODING TIPS SLIDESHOW
// ===========================

let codingTips = [];
let tipIndex = 0;

function showTip(index) {
    const tipText = document.getElementById('tip-text');
    const tipCard = document.querySelector('.tip-card');
    if (!tipText || codingTips.length === 0) return;
    tipIndex = index % codingTips.length;
    tipText.style.opacity = 0;
    if (tipCard) {
        tipCard.classList.remove('pop');
    }
    setTimeout(() => {
        tipText.textContent = codingTips[tipIndex];
        tipText.style.opacity = 1;
        if (tipCard) {
            tipCard.classList.add('pop');
        }
    }, 300);
}

function nextTip() {
    if (codingTips.length === 0) return;
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * codingTips.length);
    } while (newIndex === tipIndex && codingTips.length > 1);
    showTip(newIndex);
}

function prevTip() {
    // for simplicity, previous also picks a random tip
    nextTip();
}

function loadTips() {
    fetch('assets/coding_tips.txt')
        .then(res => res.text())
        .then(text => {
            codingTips = text.split('\n').map(t => t.trim()).filter(t => t);
            if (codingTips.length) {
                const startIndex = Math.floor(Math.random() * codingTips.length);
                showTip(startIndex);
                setInterval(nextTip, 8000);
            }
        })
        .catch(err => console.error('Could not load tips:', err));
}

// ===========================
// HAMBURGER MENU (Mobile)
// ===========================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', function () {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '60px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = 'linear-gradient(135deg, #0093E9 0%, #0057B8 100%)';
        navMenu.style.flexDirection = 'column';
        navMenu.style.gap = '0';
        navMenu.style.padding = '1rem 0';
        
        // Toggle hamburger animation
        this.classList.toggle('active');
    });
}

// ===========================
// MOUSE FOLLOW EFFECT (Optional Interactive Element)
// ===========================

document.addEventListener('mousemove', function (e) {
    const shapes = document.querySelectorAll('.shape');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const offset = (index + 1) * 20;
        shape.style.transform = `translate(${x * offset}px, ${y * offset}px)`;
    });
});

// ===========================
// ADD SCROLL EFFECT TO NAVBAR
// ===========================

let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 147, 233, 0.3)';
    } else {
        navbar.style.boxShadow = '0 10px 40px rgba(0, 147, 233, 0.15)';
    }
    
    lastScrollTop = scrollTop;
});

// ===========================
// BUTTON RIPPLE EFFECT
// ===========================

function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = diameter + 'px';
    circle.style.left = (event.clientX - button.offsetLeft - radius) + 'px';
    circle.style.top = (event.clientY - button.offsetTop - radius) + 'px';
    circle.classList.add('ripple');
    
    const ripple = button.querySelector('.ripple');
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

document.querySelectorAll('.cta-btn, .submit-btn').forEach(button => {
    button.addEventListener('click', createRipple);
});

// ===========================
// PAGE LOAD ANIMATION
// ===========================

window.addEventListener('load', function () {
    document.body.style.opacity = '1';
});

// Set initial opacity
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';

// Fade in body
window.addEventListener('DOMContentLoaded', function () {
    document.body.style.opacity = '1';
});

// ===========================
// LAZY LOADING FOR IMAGES
// ===========================

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.add('loaded');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img').forEach(img => imageObserver.observe(img));

// ===========================
// KEYBOARD NAVIGATION FOR CAROUSEL
// ===========================

document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

// ===========================
// ENHANCED HOVER ANIMATIONS
// ===========================

// Add glow effect to buttons on hover
document.querySelectorAll('button, .nav-link').forEach(element => {
    element.addEventListener('mouseenter', function () {
        this.style.transition = 'all 0.3s ease';
    });
});

// ===========================
// PARALLAX EFFECT FOR HERO
// ===========================

window.addEventListener('scroll', function () {
    const shapes = document.querySelectorAll('.shape');
    const scrollY = window.scrollY;
    
    shapes.forEach((shape, index) => {
        const offset = scrollY * (0.5 + index * 0.2);
        shape.style.transform = `translateY(${offset}px)`;
    });
});

// ===========================
// ENHANCED CARD ANIMATIONS
// ===========================

// Add staggered animation to service cards on load
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.service-card, .feature-item, .team-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
    });
});

// ===========================
// INTERACTIVE ELEMENT TRACKING
// ===========================

// Add a subtle glow effect when hovering over interactive elements
document.querySelectorAll('.service-card, .team-card, .feature-item').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.background = 'linear-gradient(135deg, rgba(0, 147, 233, 0.05), rgba(255, 215, 0, 0.05))';
    });
    
    card.addEventListener('mouseleave', function () {
        this.style.background = '';
    });
});

// ===========================
// SMOOTH PAGE TRANSITIONS
// ===========================

// Add fade in effect when page loads
window.addEventListener('load', function () {
    document.body.style.transition = 'opacity 0.5s ease';
    document.body.style.opacity = '1';
});

console.log('Empyrean Website - Enhanced with Advanced Animations!');
