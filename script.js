// ===== ELITE DENTAL STUDIO - PREMIUM DARK THEME =====

// ===== MOBILE MENU =====
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu__link');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
}

mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== SIDEBAR ACTIVE LINK =====
const sections = document.querySelectorAll('section[id]');
const sidebarLinks = document.querySelectorAll('.sidebar__link');

const highlightSidebarLink = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 200;
        const sectionId = section.getAttribute('id');
        const sidebarLink = document.querySelector(`.sidebar__link[data-section="${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            sidebarLinks.forEach(link => link.classList.remove('active'));
            sidebarLink?.classList.add('active');
        }
    });
};

// Оптимізований scroll listener з throttling та requestAnimationFrame
let scrollTimeout;
let lastScrollTime = 0;
const SCROLL_THROTTLE = 16; // ~60fps

const optimizedScrollHandler = () => {
    const now = Date.now();
    if (now - lastScrollTime >= SCROLL_THROTTLE) {
        lastScrollTime = now;
        if (scrollTimeout) {
            cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = requestAnimationFrame(highlightSidebarLink);
    }
};

window.addEventListener('scroll', optimizedScrollHandler, { passive: true });

// ===== SMOOTH SCROLLING =====
const allLinks = document.querySelectorAll('a[href^="#"]');

allLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===== HERO SCROLL INDICATOR =====
const heroScrollIndicator = document.querySelector('.hero__scroll-indicator');
if (heroScrollIndicator) {
    heroScrollIndicator.addEventListener('click', () => {
        const nextSection = document.querySelector('#company');
        if (nextSection) {
            const offsetTop = nextSection.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
}

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scroll-progress');

const updateScrollProgress = () => {
    const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
    const scrollCurrent = window.pageYOffset;
    const scrollPercent = (scrollCurrent / scrollTotal) * 100;
    
    if (scrollProgress) {
        scrollProgress.style.width = scrollPercent + '%';
    }
};

// Оптимізований scroll progress з requestAnimationFrame
let progressTimeout;
const updateScrollProgressOptimized = () => {
    if (progressTimeout) {
        cancelAnimationFrame(progressTimeout);
    }
    progressTimeout = requestAnimationFrame(updateScrollProgress);
};
window.addEventListener('scroll', updateScrollProgressOptimized, { passive: true });

// ===== GALLERY FILTER =====
const filterButtons = document.querySelectorAll('.filter__btn');
const galleryItems = document.querySelectorAll('.gallery__item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        galleryItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
            
            if (filterValue === 'all' || itemCategory === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// ===== TESTIMONIALS CAROUSEL (10 відгуків) =====
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonials__carousel .testimonial__card');
const dots = document.querySelectorAll('.testimonials__dots .dot');
const prevBtn = document.querySelector('.testimonial__nav-prev');
const nextBtn = document.querySelector('.testimonial__nav-next');
const carousel = document.querySelector('.testimonials__carousel');

const showTestimonial = (index) => {
    // Hide all testimonials
    testimonialCards.forEach(card => {
        card.classList.remove('active');
    });
    
    // Show current testimonial
    if (testimonialCards[index]) {
        testimonialCards[index].classList.add('active');
    }
    
    // Update dots
    dots.forEach(dot => dot.classList.remove('active'));
    if (dots[index]) {
        dots[index].classList.add('active');
    }
    
    currentTestimonial = index;
};

// Initialize - show first testimonial
if (testimonialCards.length > 0) {
    showTestimonial(0);
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        const newIndex = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(newIndex);
        resetTestimonialInterval();
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        const newIndex = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(newIndex);
        resetTestimonialInterval();
    });
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showTestimonial(index);
        resetTestimonialInterval();
    });
});

// Auto-slide testimonials
let testimonialInterval;
const startAutoSlide = () => {
    if (testimonialInterval) {
        clearInterval(testimonialInterval);
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        testimonialInterval = setInterval(() => {
            const newIndex = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(newIndex);
        }, 5000);
    }
};

const resetTestimonialInterval = () => {
    startAutoSlide();
};

// Start auto-slide on load
startAutoSlide();

// ===== BOOKING FORM =====
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(bookingForm);
        
        // Create success notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%);
            color: #0a0a0a;
            padding: 40px 60px;
            border-radius: 20px;
            box-shadow: 0 8px 40px rgba(212, 175, 55, 0.4);
            z-index: 10000;
            text-align: center;
            animation: slideIn 0.5s ease;
        `;
        
        notification.innerHTML = `
            <i class="fas fa-check-circle" style="font-size: 48px; margin-bottom: 20px; display: block;"></i>
            <h3 style="font-size: 28px; margin-bottom: 15px; font-family: 'Cormorant Garamond', serif;">Дякуємо за заявку!</h3>
            <p style="font-size: 16px; font-weight: 500;">Наш адміністратор зв'яжеться з вами протягом 15 хвилин</p>
        `;
        
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 5000);
        
        // Reset form
        bookingForm.reset();
        
        // In production, send data to server
        console.log('Form submitted with data:', Object.fromEntries(formData));
    });
}

// ===== GALLERY IMAGE VIEW =====
const galleryViewButtons = document.querySelectorAll('.gallery__view');

galleryViewButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Create modal overlay
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(10, 10, 10, 0.95);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease;
        `;
        
        modal.innerHTML = `
            <button style="
                position: absolute;
                top: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: rgba(212, 175, 55, 0.1);
                border: 1px solid rgba(212, 175, 55, 0.3);
                border-radius: 50%;
                color: #D4AF37;
                font-size: 24px;
                cursor: pointer;
                transition: all 0.3s ease;
            " onmouseover="this.style.background='#D4AF37'; this.style.color='#0a0a0a';" 
               onmouseout="this.style.background='rgba(212, 175, 55, 0.1)'; this.style.color='#D4AF37';">
                <i class="fas fa-times"></i>
            </button>
            <div style="
                max-width: 90%;
                max-height: 90%;
                background: linear-gradient(135deg, #D4AF37 0%, #F4D03F 100%);
                border-radius: 20px;
                padding: 60px;
                text-align: center;
            ">
                <i class="fas fa-camera" style="font-size: 80px; color: #0a0a0a; opacity: 0.5; margin-bottom: 20px;"></i>
                <h3 style="font-size: 32px; color: #0a0a0a; font-family: 'Cormorant Garamond', serif; margin-bottom: 15px;">Трансформація До/Після</h3>
                <p style="font-size: 18px; color: #0a0a0a; font-weight: 500;">Тут буде реальне зображення результатів роботи</p>
            </div>
        `;
        
        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';
        
        // Close modal on click
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.closest('button')) {
                modal.style.animation = 'fadeOut 0.3s ease';
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = '';
                }, 300);
            }
        });
    });
});

// ===== AOS ANIMATION INITIALIZATION =====
if (typeof AOS !== 'undefined') {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    AOS.init({
        duration: prefersReducedMotion ? 0 : 1000,
        easing: 'ease-out-cubic',
        once: true,
        offset: window.innerWidth < 768 ? 50 : 100,
        delay: prefersReducedMotion ? 0 : 100,
        disable: prefersReducedMotion || window.innerWidth < 480 ? 'mobile' : false
    });
}

// ===== PARALLAX EFFECT ON SCROLL (Desktop Only) =====
const parallaxElements = document.querySelectorAll('[data-parallax]');

// Only enable parallax on desktop devices to improve mobile performance
if (window.innerWidth > 768 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let ticking = false;
    
    const parallaxScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                
                parallaxElements.forEach(element => {
                    const speed = element.getAttribute('data-parallax') || 0.5;
                    const yPos = -(scrolled * speed);
                    element.style.transform = `translateY(${yPos}px)`;
                });
                
                ticking = false;
            });
            
            ticking = true;
        }
    };
    
    // Оптимізований parallax scroll
    let parallaxTimeout;
    const parallaxScrollOptimized = () => {
        if (parallaxTimeout) {
            cancelAnimationFrame(parallaxTimeout);
        }
        parallaxTimeout = requestAnimationFrame(parallaxScroll);
    };
    window.addEventListener('scroll', parallaxScrollOptimized, { passive: true });
}

// ===== HERO PARALLAX & MOUSE EFFECT =====
const heroImage = document.querySelector('.hero__image');
const heroPortrait = document.querySelector('.hero__portrait');
const heroSection = document.querySelector('.hero.section');
const heroLeaves = document.querySelectorAll('.hero__leaf');
const heroLargeText = document.querySelector('.hero__large-text');

if (heroSection && window.innerWidth > 768) {
    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let scrollY = 0;
    
    // Mouse move parallax effect
    heroSection.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 15;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 15;
    });
    
    // Smooth mouse follow animation
    const animateMouseParallax = () => {
        currentX += (mouseX - currentX) * 0.03;
        currentY += (mouseY - currentY) * 0.03;
        
        const scrollOffset = scrollY * 0.2;
        
        if (heroPortrait) {
            heroPortrait.style.transform = `translate(${currentX * 0.2}px, ${currentY * 0.2 - scrollOffset * 0.3}px)`;
        }
        
        if (heroLargeText) {
            // Легкий паралакс для великого тексту
            heroLargeText.style.transform = `translate(${currentX * 0.05}px, ${currentY * 0.05}px)`;
        }
        
        heroLeaves.forEach((leaf, index) => {
            const speed = (index % 3 + 1) * 0.05;
            const baseTransform = leaf.getAttribute('data-base-transform') || '';
            leaf.style.transform = `${baseTransform} translate(${currentX * speed}px, ${currentY * speed}px)`;
        });
        
        requestAnimationFrame(animateMouseParallax);
    };
    
    // Store base transforms for leaves
    heroLeaves.forEach(leaf => {
        const computedStyle = window.getComputedStyle(leaf);
        const transform = computedStyle.transform;
        leaf.setAttribute('data-base-transform', transform || '');
    });
    
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        animateMouseParallax();
    }
    
    // Scroll parallax for hero elements
    const heroScrollParallax = () => {
        scrollY = window.pageYOffset;
    };
    
    // Оптимізований hero parallax scroll
    let heroParallaxTimeout;
    const heroScrollParallaxOptimized = () => {
        if (heroParallaxTimeout) {
            cancelAnimationFrame(heroParallaxTimeout);
        }
        heroParallaxTimeout = requestAnimationFrame(heroScrollParallax);
    };
    window.addEventListener('scroll', heroScrollParallaxOptimized, { passive: true });
}

// ===== ANIMATED COUNTER =====
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value + (element.dataset.suffix || '');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const counters = document.querySelectorAll('.stats-number, .master__stat strong');

const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const text = entry.target.textContent;
            const value = parseInt(text.replace(/\D/g, ''));
            const suffix = text.replace(/[\d\s]/g, '');
            entry.target.dataset.suffix = suffix;
            animateValue(entry.target, 0, value, 2000);
        }
    });
}, observerOptions);

counters.forEach(counter => counterObserver.observe(counter));

// ===== CURSOR GLOW EFFECT (Desktop Only) =====
const createCursorGlow = () => {
    // Only create cursor effect on desktop devices (non-touch)
    if (window.matchMedia('(pointer: fine)').matches && window.innerWidth > 1024) {
        const cursor = document.createElement('div');
        cursor.className = 'cursor-glow';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            border: 2px solid #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.2s ease;
            display: block;
        `;
        document.body.appendChild(cursor);
        
        const cursorDot = document.createElement('div');
        cursorDot.className = 'cursor-dot';
        cursorDot.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: #D4AF37;
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            display: block;
        `;
        document.body.appendChild(cursorDot);
        
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            cursorDot.style.left = mouseX - 4 + 'px';
            cursorDot.style.top = mouseY - 4 + 'px';
        });
        
        const animateCursor = () => {
            cursorX += (mouseX - cursorX) * 0.1;
            cursorY += (mouseY - cursorY) * 0.1;
            
            cursor.style.left = cursorX - 10 + 'px';
            cursor.style.top = cursorY - 10 + 'px';
            
            requestAnimationFrame(animateCursor);
        };
        
        animateCursor();
        
        // Hide default cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, textarea, select');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'scale(1.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'scale(1)';
            });
        });
    }
};

createCursorGlow();

// ===== PREMIUM PAGE LOADER =====
const createPageLoader = () => {
    const loader = document.createElement('div');
    loader.className = 'preloader';
    loader.innerHTML = `
        <div class="preloader__bg">
            <div class="preloader__gradient"></div>
            <div class="preloader__particles">
                <div class="preloader__particle"></div>
                <div class="preloader__particle"></div>
                <div class="preloader__particle"></div>
                <div class="preloader__particle"></div>
                <div class="preloader__particle"></div>
            </div>
        </div>
        <div class="preloader__content">
            <div class="preloader__logo">
                <div class="preloader__logo-icon">
                    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="50" cy="50" r="40" fill="none" stroke="url(#gradient)" stroke-width="3" stroke-linecap="round" stroke-dasharray="251.2" stroke-dashoffset="251.2" class="preloader__circle"/>
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" style="stop-color:#FF7F50;stop-opacity:1" />
                                <stop offset="50%" style="stop-color:#FF8C42;stop-opacity:1" />
                                <stop offset="100%" style="stop-color:#FFA07A;stop-opacity:1" />
                            </linearGradient>
                        </defs>
                        <path d="M 30 50 L 45 65 L 70 40" fill="none" stroke="url(#gradient)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="preloader__check"/>
                    </svg>
                </div>
            </div>
            <h2 class="preloader__title">КУРСИ МАНІКЮРУ</h2>
            <p class="preloader__subtitle">Мистецтво красивих нігтів</p>
            <div class="preloader__progress">
                <div class="preloader__progress-bar"></div>
            </div>
            <div class="preloader__percentage">0%</div>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // Додаємо стилі для прелоадера
    const style = document.createElement('style');
    style.id = 'preloader-styles';
    style.textContent = `
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1f1f1f 0%, #2d1b0f 50%, #1f1f1f 100%);
            background-size: 200% 200%;
            z-index: 99999;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            animation: preloaderBgShift 8s ease infinite;
        }
        
        .preloader__bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
        }
        
        .preloader__gradient {
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255, 127, 80, 0.1) 0%, transparent 70%);
            animation: preloaderRotate 20s linear infinite;
        }
        
        .preloader__particles {
            position: absolute;
            width: 100%;
            height: 100%;
        }
        
        .preloader__particle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: #FF7F50;
            border-radius: 50%;
            opacity: 0.6;
            box-shadow: 0 0 10px rgba(255, 127, 80, 0.8);
            animation: preloaderFloat 15s infinite ease-in-out;
        }
        
        .preloader__particle:nth-child(1) {
            top: 20%;
            left: 20%;
            animation-delay: 0s;
        }
        
        .preloader__particle:nth-child(2) {
            top: 60%;
            left: 80%;
            animation-delay: 2s;
        }
        
        .preloader__particle:nth-child(3) {
            top: 80%;
            left: 30%;
            animation-delay: 4s;
        }
        
        .preloader__particle:nth-child(4) {
            top: 30%;
            left: 70%;
            animation-delay: 6s;
        }
        
        .preloader__particle:nth-child(5) {
            top: 50%;
            left: 10%;
            animation-delay: 8s;
        }
        
        .preloader__content {
            position: relative;
            z-index: 10;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 30px;
            text-align: center;
            animation: preloaderFadeIn 0.8s ease-out;
        }
        
        .preloader__logo {
            width: 120px;
            height: 120px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .preloader__logo-icon {
            width: 100%;
            height: 100%;
            position: relative;
        }
        
        .preloader__logo-icon svg {
            width: 100%;
            height: 100%;
            filter: drop-shadow(0 0 20px rgba(255, 127, 80, 0.6));
        }
        
        .preloader__circle {
            animation: preloaderCircle 2s ease-in-out infinite;
        }
        
        .preloader__check {
            stroke-dasharray: 50;
            stroke-dashoffset: 50;
            animation: preloaderCheck 1.5s ease-in-out 0.5s forwards;
        }
        
        .preloader__title {
            font-family: 'Cormorant Garamond', serif;
            font-size: clamp(32px, 5vw, 48px);
            font-weight: 700;
            color: #FFF8DC;
            letter-spacing: 2px;
            text-shadow: 0 0 20px rgba(255, 127, 80, 0.5);
            margin: 0;
            animation: preloaderTitleGlow 2s ease-in-out infinite;
        }
        
        .preloader__subtitle {
            font-family: 'Poppins', sans-serif;
            font-size: clamp(14px, 2vw, 18px);
            font-weight: 300;
            color: #F5F5DC;
            letter-spacing: 1px;
            margin: 0;
            opacity: 0.8;
        }
        
        .preloader__progress {
            width: 280px;
            max-width: 90%;
            height: 4px;
            background: rgba(255, 127, 80, 0.2);
            border-radius: 10px;
            overflow: hidden;
            position: relative;
            box-shadow: 0 0 10px rgba(255, 127, 80, 0.3);
        }
        
        .preloader__progress-bar {
            height: 100%;
            background: linear-gradient(90deg, #FF7F50 0%, #FF8C42 50%, #FFA07A 100%);
            background-size: 200% 100%;
            border-radius: 10px;
            width: 0%;
            animation: preloaderProgress 2s ease-in-out, preloaderProgressGlow 2s ease-in-out infinite;
            box-shadow: 0 0 15px rgba(255, 127, 80, 0.8);
        }
        
        .preloader__percentage {
            font-family: 'Poppins', sans-serif;
            font-size: 18px;
            font-weight: 600;
            color: #FF7F50;
            letter-spacing: 2px;
            text-shadow: 0 0 10px rgba(255, 127, 80, 0.6);
        }
        
        @keyframes preloaderBgShift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }
        
        @keyframes preloaderRotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        
        @keyframes preloaderFloat {
            0%, 100% {
                transform: translate(0, 0) scale(1);
                opacity: 0.6;
            }
            25% {
                transform: translate(30px, -30px) scale(1.2);
                opacity: 0.8;
            }
            50% {
                transform: translate(-20px, 20px) scale(0.8);
                opacity: 0.4;
            }
            75% {
                transform: translate(20px, 30px) scale(1.1);
                opacity: 0.7;
            }
        }
        
        @keyframes preloaderFadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        @keyframes preloaderCircle {
            0% {
                stroke-dashoffset: 251.2;
            }
            50% {
                stroke-dashoffset: 0;
            }
            100% {
                stroke-dashoffset: 251.2;
            }
        }
        
        @keyframes preloaderCheck {
            to {
                stroke-dashoffset: 0;
            }
        }
        
        @keyframes preloaderTitleGlow {
            0%, 100% {
                text-shadow: 0 0 20px rgba(255, 127, 80, 0.5);
            }
            50% {
                text-shadow: 0 0 30px rgba(255, 127, 80, 0.8), 0 0 40px rgba(255, 140, 66, 0.4);
            }
        }
        
        @keyframes preloaderProgress {
            0% { width: 0%; }
            100% { width: 100%; }
        }
        
        @keyframes preloaderProgressGlow {
            0%, 100% {
                background-position: 0% 50%;
                box-shadow: 0 0 15px rgba(255, 127, 80, 0.8);
            }
            50% {
                background-position: 100% 50%;
                box-shadow: 0 0 25px rgba(255, 127, 80, 1), 0 0 35px rgba(255, 140, 66, 0.6);
            }
        }
        
        .preloader.fade-out {
            animation: preloaderFadeOut 0.6s ease-out forwards;
        }
        
        @keyframes preloaderFadeOut {
            to {
                opacity: 0;
                transform: scale(1.05);
            }
        }
        
        @media (max-width: 768px) {
            .preloader__logo {
                width: 100px;
                height: 100px;
            }
            
            .preloader__title {
                font-size: 28px;
            }
            
            .preloader__subtitle {
                font-size: 14px;
            }
            
            .preloader__progress {
                width: 240px;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Симуляція прогресу завантаження
    let progress = 0;
    const progressBar = loader.querySelector('.preloader__progress-bar');
    const percentage = loader.querySelector('.preloader__percentage');
    
    const updateProgress = () => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        
        progressBar.style.width = progress + '%';
        percentage.textContent = Math.floor(progress) + '%';
        
        if (progress < 100) {
            setTimeout(updateProgress, 100 + Math.random() * 200);
        } else {
            // Чекаємо трохи перед закриттям
            setTimeout(() => {
                loader.classList.add('fade-out');
                setTimeout(() => {
                    if (document.body.contains(loader)) {
                        document.body.removeChild(loader);
                    }
                    if (document.getElementById('preloader-styles')) {
                        document.head.removeChild(document.getElementById('preloader-styles'));
                    }
                }, 600);
            }, 300);
        }
    };
    
    // Починаємо завантаження після невеликої затримки
    setTimeout(() => {
        updateProgress();
    }, 300);
    
    // Мінімальний час показу прелоадера (для кращого UX)
    const minLoadTime = 1500;
    const startTime = Date.now();
    
    // Перевірка готовності сторінки
    const checkReady = () => {
        const elapsed = Date.now() - startTime;
        if (document.readyState === 'complete' && progress >= 100 && elapsed >= minLoadTime) {
            loader.classList.add('fade-out');
            setTimeout(() => {
                if (document.body.contains(loader)) {
                    document.body.removeChild(loader);
                }
                if (document.getElementById('preloader-styles')) {
                    document.head.removeChild(document.getElementById('preloader-styles'));
                }
            }, 600);
        } else if (document.readyState !== 'complete') {
            setTimeout(checkReady, 100);
        }
    };
    
    if (document.readyState === 'complete') {
        setTimeout(checkReady, minLoadTime);
    } else {
        window.addEventListener('load', () => {
            setTimeout(checkReady, minLoadTime);
        });
    }
};

// Запускаємо прелоадер одразу
createPageLoader();

// ===== BOOKING BUTTON ACTIONS =====
const bookingButtons = document.querySelectorAll('[data-modal="booking"]');

bookingButtons.forEach(button => {
    button.addEventListener('click', () => {
        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
            const offsetTop = bookingSection.offsetTop;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Focus on first input after scroll
            setTimeout(() => {
                const firstInput = bookingSection.querySelector('input');
                if (firstInput) {
                    firstInput.focus();
                }
            }, 800);
        }
    });
});

// ===== INTERSECTION OBSERVER FOR FADE-IN ELEMENTS =====
// Only apply fade-in animation if motion is not reduced
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const fadeElements = document.querySelectorAll('.expertise__card, .gallery__item, .master__card, .testimonial__card');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = window.innerWidth < 768 ? index * 50 : index * 100;
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, delay);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: window.innerWidth < 768 ? '50px' : '0px'
    });
    
    fadeElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        fadeObserver.observe(element);
    });
}

// ===== DATE PICKER SETUP =====
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ===== CONSOLE MESSAGE =====
console.log('%c✨ Elite Dental Studio ✨', 'font-size: 24px; font-weight: bold; color: #D4AF37; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);');
console.log('%cМистецтво ідеальної посмішки', 'font-size: 14px; color: #a0a0a0;');
console.log('%cWebsite loaded successfully!', 'font-size: 12px; color: #D4AF37;');

// ===== PERFORMANCE MONITORING =====
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page loaded in ${(loadTime / 1000).toFixed(2)}s`);
    
    // Log device type for debugging
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const deviceType = isMobile ? 'Mobile' : isTablet ? 'Tablet' : 'Desktop';
    console.log(`📱 Device: ${deviceType} (${window.innerWidth}x${window.innerHeight})`);
});

// ===== HANDLE ORIENTATION CHANGE =====
let orientationTimeout;
window.addEventListener('orientationchange', () => {
    clearTimeout(orientationTimeout);
    orientationTimeout = setTimeout(() => {
        // Reinitialize AOS on orientation change
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Recalculate scroll progress
        updateScrollProgress();
    }, 200);
});

// ===== HANDLE RESIZE =====
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Refresh AOS on resize
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
        }
        // Update scroll progress
        updateScrollProgress();
    }, 250);
}, { passive: true });
