// Modern Contact Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initAnimations();
    
    // Initialize form validation and submission
    initFormHandling();
    
    // Initialize floating labels
    initFloatingLabels();
    
    // Initialize morphing shapes
    initMorphingShapes();
    
    // Initialize parallax effect
    initParallaxEffect();
});

/**
 * Initialize staggered animations for page elements
 */
function initAnimations() {
    // Define elements to animate
    const fadeInElements = document.querySelectorAll('.fade-in');
    const fadeInUpElements = document.querySelectorAll('.fade-in-up');
    const fadeInLeftElements = document.querySelectorAll('.fade-in-left');
    const fadeInRightElements = document.querySelectorAll('.fade-in-right');
    
    // Set initial delay
    let delay = 0.1;
    
    // Animate fade-in elements
    fadeInElements.forEach(element => {
        element.style.animationDelay = `${delay}s`;
        delay += 0.1;
    });
    
    // Animate fade-in-up elements
    delay = 0.1;
    fadeInUpElements.forEach(element => {
        element.style.animationDelay = `${delay}s`;
        delay += 0.1;
    });
    
    // Animate fade-in-left elements
    delay = 0.1;
    fadeInLeftElements.forEach(element => {
        element.style.animationDelay = `${delay}s`;
        delay += 0.1;
    });
    
    // Animate fade-in-right elements
    delay = 0.1;
    fadeInRightElements.forEach(element => {
        element.style.animationDelay = `${delay}s`;
        delay += 0.1;
    });
}

/**
 * Initialize form validation and submission handling
 */
function initFormHandling() {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.querySelector('.submit-btn');
    const successMessage = document.querySelector('.success-message');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate form
        if (validateForm(contactForm)) {
            // Show loading state
            submitBtn.classList.add('loading');
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                submitBtn.classList.remove('loading');
                contactForm.reset();
                
                // Show success message
                if (successMessage) {
                    successMessage.classList.add('show');
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        successMessage.classList.remove('show');
                    }, 5000);
                }
                
                // Reset floating labels
                const floatingLabels = document.querySelectorAll('.floating-label');
                floatingLabels.forEach(label => {
                    const input = label.querySelector('.form-input');
                    if (input) {
                        input.value = '';
                        input.dispatchEvent(new Event('blur'));
                    }
                });
            }, 2000);
        }
    });
}

/**
 * Validate form fields
 * @param {HTMLFormElement} form - The form to validate
 * @returns {boolean} - Whether the form is valid
 */
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input, textarea');
    
    inputs.forEach(input => {
        // Remove existing error messages
        const existingError = input.parentElement.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Check if required field is empty
        if (input.hasAttribute('required') && !input.value.trim()) {
            isValid = false;
            showError(input, 'This field is required');
        }
        
        // Validate email format
        if (input.type === 'email' && input.value.trim()) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
                isValid = false;
                showError(input, 'Please enter a valid email address');
            }
        }
    });
    
    return isValid;
}

/**
 * Show error message for an input
 * @param {HTMLElement} input - The input with error
 * @param {string} message - The error message
 */
function showError(input, message) {
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message text-red-500 text-sm mt-1';
    errorElement.textContent = message;
    
    // Add error class to input
    input.classList.add('border-red-500');
    
    // Add error message after input
    input.parentElement.appendChild(errorElement);
    
    // Remove error when input changes
    input.addEventListener('input', function() {
        input.classList.remove('border-red-500');
        const error = input.parentElement.querySelector('.error-message');
        if (error) {
            error.remove();
        }
    }, { once: true });
}

/**
 * Initialize floating labels for form inputs
 */
function initFloatingLabels() {
    const floatingLabels = document.querySelectorAll('.floating-label');
    
    floatingLabels.forEach(label => {
        const input = label.querySelector('.form-input');
        const labelElement = label.querySelector('.form-label');
        
        if (!input || !labelElement) return;
        
        // Set initial state
        if (input.value) {
            labelElement.classList.add('active');
        }
        
        // Handle focus event
        input.addEventListener('focus', () => {
            labelElement.classList.add('active');
        });
        
        // Handle blur event
        input.addEventListener('blur', () => {
            if (!input.value) {
                labelElement.classList.remove('active');
            }
        });
    });
}

/**
 * Initialize morphing shapes animation
 */
function initMorphingShapes() {
    // Create random morphing shapes in the background
    const gradientBg = document.querySelector('.gradient-bg');
    
    if (!gradientBg) return;
    
    // Add existing shapes if not already present
    if (!document.querySelector('.shape')) {
        const shape1 = document.createElement('div');
        shape1.className = 'shape shape-1';
        gradientBg.appendChild(shape1);
        
        const shape2 = document.createElement('div');
        shape2.className = 'shape shape-2';
        gradientBg.appendChild(shape2);
    }
}

/**
 * Initialize parallax effect for background elements
 */
function initParallaxEffect() {
    const contactCard = document.querySelector('.contact-card');
    const shapes = document.querySelectorAll('.shape');
    
    if (!contactCard || shapes.length === 0) return;
    
    // Add parallax effect on mouse move
    contactCard.addEventListener('mousemove', (e) => {
        const cardRect = contactCard.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const cardCenterY = cardRect.top + cardRect.height / 2;
        
        const mouseX = e.clientX - cardCenterX;
        const mouseY = e.clientY - cardCenterY;
        
        // Move shapes in opposite direction of mouse
        shapes.forEach((shape, index) => {
            const factor = index === 0 ? 0.03 : 0.05;
            const x = -mouseX * factor;
            const y = -mouseY * factor;
            
            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // Reset shapes position when mouse leaves
    contactCard.addEventListener('mouseleave', () => {
        shapes.forEach(shape => {
            shape.style.transform = 'translate(0, 0)';
            shape.style.transition = 'transform 0.5s ease-out';
        });
    });
    
    // Remove transition when mouse enters again
    contactCard.addEventListener('mouseenter', () => {
        shapes.forEach(shape => {
            shape.style.transition = 'none';
        });
    });
}

/**
 * Add touch ripple effect to buttons
 */
function addRippleEffect() {
    const buttons = document.querySelectorAll('.submit-btn, .social-icon');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;
            
            button.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

/**
 * Initialize dark mode toggle
 */
function initDarkModeToggle() {
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    
    if (!darkModeToggle) return;
    
    // Check user preference
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    // Set initial state
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkMode)) {
        document.documentElement.classList.add('dark');
        darkModeToggle.checked = true;
    }
    
    // Handle toggle change
    darkModeToggle.addEventListener('change', function() {
        if (this.checked) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    });
}