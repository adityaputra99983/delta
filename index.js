// JavaScript untuk interaktivitas halaman portofolio
document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.style.opacity = '0';
            preloader.style.visibility = 'hidden';
        }, 1000);
    });
    
    // Custom cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');
    
    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', function(e) {
            const posX = e.clientX;
            const posY = e.clientY;
            
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;
            cursorOutline.style.left = `${posX}px`;
            cursorOutline.style.top = `${posY}px`;
            
            cursorDot.style.opacity = '1';
            cursorOutline.style.opacity = '1';
        });
        
        window.addEventListener('mouseout', function() {
            cursorDot.style.opacity = '0';
            cursorOutline.style.opacity = '0';
        });
        
        // Efek hover pada link
        const links = document.querySelectorAll('a, button, .project-card, .social-link');
        links.forEach(link => {
            link.addEventListener('mouseover', function() {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.borderWidth = '3px';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            });
            
            link.addEventListener('mouseout', function() {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.borderWidth = '2px';
                cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            });
        });
    }
    
    // Initialize touch support for expertise cards
    handleExpertiseCardHover();
    
    // Navigasi sticky
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Menutup menu saat link diklik
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', function() {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Animasi scroll halus untuk navigasi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animasi untuk team members
    const teamMembers = document.querySelectorAll('.team-member');
    let teamMembersAnimated = false;
    
    function animateTeamMembers() {
        if (teamMembersAnimated) return;
        teamMembersAnimated = true;
        
        teamMembers.forEach((member, index) => {
            setTimeout(() => {
                member.style.opacity = '1';
                member.style.transform = 'translateY(0)';
            }, 200 * index);
        });
    }
    
    // Memanggil animasi team members saat halaman dimuat
    if (teamMembers.length > 0) {
        animateTeamMembers();
    }
    
    // Animasi hover untuk team member stats
    teamMembers.forEach(member => {
        const statsElement = member.querySelector('.member-stats');
        const memberImage = member.querySelector('.member-image');
        
        // Touch device handling with improved mobile support
         if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
             let isVisible = false;
             
             // Use the image for click target to improve touch experience
             if (memberImage) {
                 memberImage.addEventListener('click', function(e) {
                     e.preventDefault();
                     
                     // Remove active class from all members first
                     teamMembers.forEach(m => {
                         if (m !== member) {
                             m.classList.remove('touch-active');
                             const s = m.querySelector('.member-stats');
                             if (s) s.style.transform = 'translateY(100%)';
                         }
                     });
                     
                     isVisible = !isVisible;
                     
                     if (isVisible) {
                         statsElement.style.transform = 'translateY(0)';
                         member.classList.add('touch-active');
                     } else {
                         statsElement.style.transform = 'translateY(100%)';
                         member.classList.remove('touch-active');
                     }
                 });
             } else {
                 member.addEventListener('click', function() {
                     // Remove active class from all members first
                     teamMembers.forEach(m => {
                         if (m !== member) {
                             m.classList.remove('touch-active');
                             const s = m.querySelector('.member-stats');
                             if (s) s.style.transform = 'translateY(100%)';
                         }
                     });
                     
                     isVisible = !isVisible;
                     
                     if (isVisible) {
                         statsElement.style.transform = 'translateY(0)';
                         member.classList.add('touch-active');
                     } else {
                         statsElement.style.transform = 'translateY(100%)';
                         member.classList.remove('touch-active');
                     }
                 });
             }
             
             // Hide stats when tapping elsewhere
             document.addEventListener('click', function(e) {
                 if (!member.contains(e.target) && isVisible) {
                     statsElement.style.transform = 'translateY(100%)';
                     member.classList.remove('touch-active');
                     isVisible = false;
                 }
             });
        } else {
            // For non-touch devices, use hover
            member.addEventListener('mouseenter', function() {
                statsElement.style.transform = 'translateY(0)';
            });
            
            member.addEventListener('mouseleave', function() {
                statsElement.style.transform = 'translateY(100%)';
            });
        }
    });
    
    // Particle effect for team section with mobile optimization
const teamSection = document.querySelector('.team-members');

if (teamSection) {
    // Reduce particle count on mobile devices
    const isMobile = window.innerWidth <= 768;
    const isSmallMobile = window.innerWidth <= 480;
    
    // Adjust particle count based on device size
    let particleCount = 20; // Desktop
    
    if (isSmallMobile) {
        particleCount = 8; // Very small devices
    } else if (isMobile) {
        particleCount = 12; // Tablets and phones
    }
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(teamSection);
    }
}

function createParticle(parent) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Adjust size based on device
    const isMobile = window.innerWidth <= 768;
    const maxSize = isMobile ? 4 : 5;
    
    // Random size between 2 and maxSize+3 px
    const size = Math.random() * maxSize + (isMobile ? 2 : 3);
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random position
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    
    // Random animation duration - shorter on mobile
    const maxDuration = isMobile ? 12 : 15;
    const duration = Math.random() * maxDuration + (isMobile ? 10 : 15);
    particle.style.animationDuration = `${duration}s`;
    
    // Random delay for smoother animation
    particle.style.animationDelay = `${Math.random() * 5}s`;
    
    parent.appendChild(particle);
}

// Handle expertise card hover effects for touch devices
function handleExpertiseCardHover() {
    const expertiseCards = document.querySelectorAll('.expertise-card');
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (isTouchDevice) {
        expertiseCards.forEach(card => {
            const cardGlow = card.querySelector('.card-glow');
            const cardBorder = card.querySelector('.card-border');
            
            card.addEventListener('click', () => {
                // Remove active class from all cards first
                expertiseCards.forEach(c => {
                    c.classList.remove('touch-active');
                    const g = c.querySelector('.card-glow');
                    const b = c.querySelector('.card-border');
                    if (g) g.style.opacity = '0';
                    if (b) b.style.opacity = '0';
                });
                
                // Add active class to clicked card
                card.classList.add('touch-active');
                if (cardGlow) cardGlow.style.opacity = '1';
                if (cardBorder) cardBorder.style.opacity = '1';
            });
        });
        
        // Hide effects when tapping elsewhere
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.expertise-card')) {
                expertiseCards.forEach(card => {
                    card.classList.remove('touch-active');
                    const g = card.querySelector('.card-glow');
                    const b = card.querySelector('.card-border');
                    if (g) g.style.opacity = '0';
                    if (b) b.style.opacity = '0';
                });
            }
        });
    }
}
    
    // Animasi skill bars
    const skillBars = document.querySelectorAll('.skill-progress');
    const animateSkills = function() {
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    };
    
    // Intersection Observer untuk animasi saat elemen terlihat
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('skills')) {
                    animateSkills();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    const skills = document.querySelector('.skills');
    if (skills) observer.observe(skills);
    
    // Filter proyek berdasarkan kategori
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Menghapus kelas active dari semua tombol
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Menambahkan kelas active ke tombol yang diklik
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                // Menampilkan semua kartu jika filter adalah 'all'
                if (filterValue === 'all') {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 100);
                } else {
                    // Menyembunyikan kartu yang tidak sesuai dengan filter
                    if (card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 100);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
    
    // Animasi zoom gambar saat diklik
    document.querySelectorAll('.project-zoom').forEach(zoom => {
        zoom.addEventListener('click', function(e) {
            e.preventDefault();
            const imageUrl = this.closest('.project-card').querySelector('.project-image img').src;
            
            // Membuat elemen modal untuk menampilkan gambar yang diperbesar
            const modal = document.createElement('div');
            modal.classList.add('image-modal');
            modal.innerHTML = `
                <div class="modal-content">
                    <span class="close-modal">&times;</span>
                    <img src="${imageUrl}" alt="Project Image">
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Menampilkan modal dengan animasi
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
            
            // Menutup modal saat tombol close diklik
            modal.querySelector('.close-modal').addEventListener('click', function() {
                modal.classList.remove('active');
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            });
            
            // Menutup modal saat klik di luar gambar
            modal.addEventListener('click', function(e) {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    setTimeout(() => {
                        document.body.removeChild(modal);
                    }, 300);
                }
            });
        });
    });
    
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Simulasi pengiriman form
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            
            setTimeout(() => {
                alert('Thank you for your message! We will get back to you soon.');
                submitBtn.textContent = originalText;
                contactForm.reset();
            }, 1500);
        });
    }
    
    // Efek parallax pada header
    const headerBg = document.querySelector('.header-bg');
    if (headerBg) {
        window.addEventListener('scroll', function() {
            const scrollY = window.scrollY;
            headerBg.style.transform = `translateY(${scrollY * 0.5}px)`;
        });
    }
});