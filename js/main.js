/* =====================================================
   GRIT & GRACE FAMILY RESTAURANT
   JavaScript - Mobile Optimized Interactions
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // =====================================================
    // PRELOADER
    // =====================================================
    const preloader = document.getElementById('preloader');
    
    window.addEventListener('load', function() {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.style.overflow = '';
            animateHero();
        }, 800);
    });
    
    function animateHero() {
        const heroElements = document.querySelectorAll('.hero .reveal');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('active');
            }, 150 * index);
        });
    }
    
    // =====================================================
    // NAVBAR
    // =====================================================
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Scroll effect for navbar
    let lastScroll = 0;
    let ticking = false;
    
    function updateNavbar() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }, { passive: true });
    
    // Mobile menu toggle
    navToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    
    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu.classList.contains('active') && 
            !navMenu.contains(e.target) && 
            !navToggle.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
    
    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 150;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', highlightNav, { passive: true });
    
    // =====================================================
    // PARALLAX EFFECT (Desktop Only)
    // =====================================================
    const heroParallax = document.querySelector('.hero-parallax');
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    
    if (!isMobile && heroParallax) {
        let parallaxTicking = false;
        
        function parallaxEffect() {
            const scrolled = window.pageYOffset;
            const heroHeight = document.querySelector('.hero').offsetHeight;
            
            if (scrolled < heroHeight) {
                heroParallax.style.transform = `translateY(${scrolled * 0.35}px)`;
            }
            parallaxTicking = false;
        }
        
        window.addEventListener('scroll', function() {
            if (!parallaxTicking) {
                requestAnimationFrame(parallaxEffect);
                parallaxTicking = true;
            }
        }, { passive: true });
    }
    
    // =====================================================
    // SCROLL REVEAL ANIMATIONS
    // =====================================================
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    
    // Use Intersection Observer for better performance
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => {
        // Skip hero elements - they're animated separately
        if (!el.closest('.hero')) {
            revealObserver.observe(el);
        }
    });
    
    // =====================================================
    // SMOOTH SCROLL
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const headerOffset = 70;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // =====================================================
    // GALLERY LIGHTBOX
    // =====================================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        // Keyboard accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    lightboxClose.addEventListener('click', closeLightbox);
    
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    // Touch swipe to close lightbox
    let touchStartY = 0;
    let touchEndY = 0;
    
    lightbox.addEventListener('touchstart', function(e) {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });
    
    lightbox.addEventListener('touchend', function(e) {
        touchEndY = e.changedTouches[0].screenY;
        if (Math.abs(touchEndY - touchStartY) > 100) {
            closeLightbox();
        }
    }, { passive: true });
    
    // =====================================================
    // COUNTER ANIMATION
    // =====================================================
    const expNumber = document.querySelector('.exp-number');
    let counted = false;
    
    function animateCounter() {
        if (counted || !expNumber) return;
        
        const target = parseFloat(expNumber.textContent);
        const duration = 1500;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = target * easeOut;
            
            expNumber.textContent = current.toFixed(1);
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                expNumber.textContent = target.toFixed(1);
                counted = true;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    // Trigger counter when about section is in view
    const aboutSection = document.getElementById('about');
    
    if (aboutSection && expNumber) {
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter();
                    counterObserver.disconnect();
                }
            });
        }, { threshold: 0.3 });
        
        counterObserver.observe(aboutSection);
    }
    
    // =====================================================
    // LAZY LOADING FOR IMAGES
    // =====================================================
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    // =====================================================
    // SCROLL PROGRESS INDICATOR
    // =====================================================
    const progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #8B4513, #D4A574);
        z-index: 10001;
        transition: width 0.1s ease-out;
    `;
    document.body.appendChild(progressBar);
    
    let progressTicking = false;
    
    function updateProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
        progressTicking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!progressTicking) {
            requestAnimationFrame(updateProgress);
            progressTicking = true;
        }
    }, { passive: true });
    
    // =====================================================
    // TOUCH FEEDBACK FOR BUTTONS
    // =====================================================
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        btn.addEventListener('touchend', function() {
            this.style.transform = '';
        }, { passive: true });
    });
    
    // =====================================================
    // HANDLE MOBILE VIEWPORT HEIGHT
    // =====================================================
    function setViewportHeight() {
        const vh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${vh}px`);
    }
    
    setViewportHeight();
    window.addEventListener('resize', setViewportHeight);
    
    // =====================================================
    // STAGGERED REVEAL FOR GRID ITEMS
    // =====================================================
    function staggeredReveal(selector, delay = 100) {
        const items = document.querySelectorAll(selector);
        
        const observer = new IntersectionObserver((entries) => {
            let visibleCount = 0;
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('active');
                    }, delay * visibleCount);
                    visibleCount++;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });
        
        items.forEach(item => observer.observe(item));
    }
    
    staggeredReveal('.menu-category', 150);
    staggeredReveal('.dessert-card', 100);
    staggeredReveal('.gallery-item', 80);
    staggeredReveal('.community-card', 150);
    
    // =====================================================
    // HANDLE ORIENTATION CHANGE
    // =====================================================
    window.addEventListener('orientationchange', function() {
        // Close mobile menu on orientation change
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
        
        // Update viewport height
        setTimeout(setViewportHeight, 100);
    });
    
    // =====================================================
    // PREVENT ZOOM ON DOUBLE TAP (for buttons)
    // =====================================================
    let lastTouchEnd = 0;
    
    document.addEventListener('touchend', function(e) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            if (e.target.closest('.btn') || e.target.closest('.nav-toggle')) {
                e.preventDefault();
            }
        }
        lastTouchEnd = now;
    }, false);
    
    // =====================================================
    // DESSERT CARDS TOUCH INTERACTION
    // =====================================================
    const dessertCards = document.querySelectorAll('.dessert-card');
    
    dessertCards.forEach(card => {
        card.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        }, { passive: true });
        
        card.addEventListener('touchend', function() {
            this.style.transform = '';
        }, { passive: true });
    });
    
    // =====================================================
    // ACCESSIBILITY: SKIP TO CONTENT LINK
    // =====================================================
    const skipLink = document.createElement('a');
    skipLink.href = '#menu';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--color-primary, #8B4513);
        color: white;
        padding: 8px 16px;
        z-index: 10002;
        transition: top 0.3s;
    `;
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    // =====================================================
    // CONSOLE GREETING
    // =====================================================
    console.log('%c Grit & Grace Family Restaurant ', 
        'background: #8B4513; color: #FDF8F3; font-size: 16px; padding: 8px 16px; font-family: Georgia, serif; border-radius: 4px;');
    console.log('%c Open Daily 7AM - 2PM | Amherst, WI ', 
        'color: #D4A574; font-size: 11px;');
    
});

// =====================================================
// PERFORMANCE: DEFER NON-CRITICAL OPERATIONS
// =====================================================
window.addEventListener('load', function() {
    // Add any deferred operations here
    
    // Preload critical images for gallery
    const criticalImages = [
        '634306115_904253549028326_2250679153496212478_n.jpg',
        '618034196_885607140892967_1807117906021650682_n.jpg'
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
});
