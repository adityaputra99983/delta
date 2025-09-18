// ===== LUXURY ABOUT PAGE JAVASCRIPT =====

// ===== GLOBAL VARIABLES =====
let isLoading = true;
let scrollPosition = 0;
let ticking = false;

// ===== DOM ELEMENTS =====
const elements = {
    preloader: null,
    navigation: null,
    navToggle: null,
    navMenu: null,
    navLinks: null,
    backToTop: null,
    customCursor: null,
    cursorInner: null,
    cursorOuter: null,
    scrollIndicator: null,
    animateElements: null
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeElements();
    initializePreloader();
    initializeNavigation();
    initializeCustomCursor();
    initializeScrollAnimations();
    initializeBackToTop();
    initializeParallax();
    initializeTypingEffect();
    initializeLuxuryEffects();
    
    // Add smooth scrolling to all anchor links
    initializeSmoothScrolling();
    
    console.log('🌟 Luxury About Page Initialized');
});

// ===== ELEMENT INITIALIZATION =====
function initializeElements() {
    elements.preloader = document.querySelector('.preloader');
    elements.navigation = document.querySelector('.navigation');
    elements.navToggle = document.querySelector('.nav-toggle');
    elements.navMenu = document.querySelector('.nav-menu');
    elements.navLinks = document.querySelectorAll('.nav-link');
    elements.backToTop = document.querySelector('.back-to-top');
    elements.customCursor = document.querySelector('.custom-cursor');
    elements.cursorInner = document.querySelector('.cursor-inner');
    elements.cursorOuter = document.querySelector('.cursor-outer');
    elements.scrollIndicator = document.querySelector('.scroll-indicator');
    elements.animateElements = document.querySelectorAll('.animate-on-scroll');
}

// ===== PRELOADER =====
function initializePreloader() {
    if (!elements.preloader) return;
    
    // Animate loading text
    const loadingText = elements.preloader.querySelector('.loading-text');
    if (loadingText) {
        const text = loadingText.textContent;
        loadingText.innerHTML = text.split('').map((char, index) => 
            `<span style="animation-delay: ${index * 0.1}s">${char}</span>`
        ).join('');
    }
    
    // Hide preloader after page load
    window.addEventListener('load', () => {
        setTimeout(() => {
            elements.preloader.classList.add('hidden');
            isLoading = false;
            
            // Trigger entrance animations
            setTimeout(() => {
                triggerEntranceAnimations();
            }, 500);
        }, 1500);
    });
}

// ===== NAVIGATION =====
function initializeNavigation() {
    if (!elements.navigation) return;
    
    // Mobile menu toggle
    if (elements.navToggle && elements.navMenu) {
        elements.navToggle.addEventListener('click', toggleMobileMenu);
    }
    
    // Close mobile menu when clicking on links
    elements.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (elements.navMenu.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });
    
    // Navigation scroll effect
    window.addEventListener('scroll', handleNavigationScroll);
    
    // Set active navigation link
    updateActiveNavLink();
    window.addEventListener('scroll', updateActiveNavLink);
}

function toggleMobileMenu() {
    elements.navToggle.classList.toggle('active');
    elements.navMenu.classList.toggle('active');
    document.body.style.overflow = elements.navMenu.classList.contains('active') ? 'hidden' : '';
}

function handleNavigationScroll() {
    const scrolled = window.scrollY > 50;
    elements.navigation.classList.toggle('scrolled', scrolled);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (navLink && scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            elements.navLinks.forEach(link => link.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
}

// ===== CUSTOM CURSOR =====
function initializeCustomCursor() {
    if (!elements.customCursor || window.innerWidth <= 768) return;
    
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;
    
    // Mouse move event
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animate cursor
    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        elements.cursorInner.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        elements.cursorOuter.style.transform = `translate(${cursorX}px, ${cursorY}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
    
    // Cursor hover effects
    const hoverElements = document.querySelectorAll('a, button, .hover-cursor');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            elements.cursorInner.style.transform += ' scale(2)';
            elements.cursorOuter.style.transform += ' scale(1.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            elements.cursorInner.style.transform = elements.cursorInner.style.transform.replace(' scale(2)', '');
            elements.cursorOuter.style.transform = elements.cursorOuter.style.transform.replace(' scale(1.5)', '');
        });
    });
}

// ===== SCROLL ANIMATIONS =====
function initializeScrollAnimations() {
    if (!elements.animateElements.length) return;
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    elements.animateElements.forEach(element => {
        observer.observe(element);
    });
}

function triggerEntranceAnimations() {
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle');
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// ===== BACK TO TOP =====
function initializeBackToTop() {
    if (!elements.backToTop) return;
    
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY > 500;
        elements.backToTop.classList.toggle('visible', scrolled);
    });
    
    elements.backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== PARALLAX EFFECTS =====
function initializeParallax() {
    const parallaxElements = document.querySelectorAll('.hero-particles, .hero-background');
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const rate = scrolled * -0.5;
                
                parallaxElements.forEach(element => {
                    element.style.transform = `translateY(${rate}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ===== TYPING EFFECT =====
function initializeTypingEffect() {
    const typeElements = document.querySelectorAll('.typing-effect');
    
    typeElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';
        
        let index = 0;
        const typeInterval = setInterval(() => {
            element.textContent += text[index];
            index++;
            
            if (index >= text.length) {
                clearInterval(typeInterval);
            }
        }, 100);
    });
}

// ===== LUXURY EFFECTS =====
function initializeLuxuryEffects() {
    // Floating animation for cards
    const floatingCards = document.querySelectorAll('.skill-category, .value-card, .timeline-content');
    floatingCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
        card.classList.add('floating-animation');
    });
    
    // Magnetic effect for buttons
    const magneticElements = document.querySelectorAll('.btn, .social-link');
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    });
    
    // Glitch effect for luxury text
    const luxuryTexts = document.querySelectorAll('.luxury-text');
    luxuryTexts.forEach(text => {
        text.addEventListener('mouseenter', () => {
            text.classList.add('glitch-effect');
            setTimeout(() => {
                text.classList.remove('glitch-effect');
            }, 500);
        });
    });
    
    // Particle system
    createParticleSystem();
}

// ===== PARTICLE SYSTEM =====
function createParticleSystem() {
    const particleContainer = document.querySelector('.hero-particles');
    if (!particleContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(212, 175, 55, 0.3);
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${5 + Math.random() * 10}s infinite linear;
            animation-delay: ${Math.random() * 5}s;
        `;
        particleContainer.appendChild(particle);
    }
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Scroll indicator click
    if (elements.scrollIndicator) {
        elements.scrollIndicator.addEventListener('click', () => {
            const nextSection = document.querySelector('.story-section');
            if (nextSection) {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
}

// ===== TIMELINE ANIMATIONS =====
function initializeTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-timeline');
            }
        });
    }, { threshold: 0.5 });
    
    timelineItems.forEach(item => {
        timelineObserver.observe(item);
    });
}

// ===== SKILL PROGRESS ANIMATION =====
function initializeSkillAnimations() {
    const skillTags = document.querySelectorAll('.skill-tag');
    
    skillTags.forEach((tag, index) => {
        tag.style.animationDelay = `${index * 0.1}s`;
        tag.classList.add('skill-appear');
    });
}

// ===== LUXURY LOADING STATES =====
function showLuxuryLoader(element) {
    const loader = document.createElement('div');
    loader.className = 'luxury-loader';
    loader.innerHTML = `
        <div class="loader-ring"></div>
        <div class="loader-ring"></div>
        <div class="loader-ring"></div>
    `;
    element.appendChild(loader);
    
    return loader;
}

function hideLuxuryLoader(loader) {
    if (loader && loader.parentNode) {
        loader.parentNode.removeChild(loader);
    }
}

// ===== PERFORMANCE OPTIMIZATION =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// ===== RESIZE HANDLER =====
window.addEventListener('resize', debounce(() => {
    // Reinitialize cursor on desktop
    if (window.innerWidth > 768 && !elements.customCursor.style.display) {
        initializeCustomCursor();
    } else if (window.innerWidth <= 768) {
        elements.customCursor.style.display = 'none';
    }
    
    // Update navigation state
    if (window.innerWidth > 768 && elements.navMenu.classList.contains('active')) {
        toggleMobileMenu();
    }
}, 250));

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('Luxury About Page Error:', e.error);
});

// ===== EXPORT FOR EXTERNAL USE =====
window.LuxuryAbout = {
    showLoader: showLuxuryLoader,
    hideLoader: hideLuxuryLoader,
    toggleMobileMenu,
    initializeCustomCursor,
    elements
};

// ===== CSS ANIMATIONS (Added via JavaScript) =====
const style = document.createElement('style');
style.textContent = `
    .floating-animation {
        animation: luxuryFloat 6s ease-in-out infinite;
    }
    
    @keyframes luxuryFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
    }
    
    .glitch-effect {
        animation: glitch 0.5s ease-in-out;
    }
    
    @keyframes glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
    }
    
    .animate-timeline {
        animation: timelineSlide 0.8s ease-out forwards;
    }
    
    @keyframes timelineSlide {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .skill-appear {
        animation: skillPop 0.6s ease-out forwards;
    }
    
    @keyframes skillPop {
        from {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
    
    .luxury-loader {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 1000;
    }
    
    .loader-ring {
        width: 40px;
        height: 40px;
        border: 3px solid rgba(212, 175, 55, 0.3);
        border-top: 3px solid #d4af37;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        position: absolute;
    }
    
    .loader-ring:nth-child(2) {
        width: 30px;
        height: 30px;
        top: 5px;
        left: 5px;
        animation-duration: 0.8s;
        animation-direction: reverse;
    }
    
    .loader-ring:nth-child(3) {
        width: 20px;
        height: 20px;
        top: 10px;
        left: 10px;
        animation-duration: 0.6s;
    }
`;
document.head.appendChild(style);

console.log('✨ Luxury About Page JavaScript Loaded Successfully');