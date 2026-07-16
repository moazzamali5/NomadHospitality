// Navigation Active State Management
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navRight = document.querySelector('.nav-right');
    
    if (mobileMenuToggle && navRight) {
        mobileMenuToggle.addEventListener('click', function() {
            mobileMenuToggle.classList.toggle('active');
            navRight.classList.toggle('active');
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (navRight.classList.contains('active') && 
                !navRight.contains(e.target) && 
                !mobileMenuToggle.contains(e.target) &&
                !navRight.closest('.navbar').contains(e.target)) {
                mobileMenuToggle.classList.remove('active');
                navRight.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });

        // Close menu when clicking a nav link
        const navLinks = navRight.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navRight.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu on window resize if it's larger than mobile
        window.addEventListener('resize', function() {
            if (window.innerWidth > 767) {
                mobileMenuToggle.classList.remove('active');
                navRight.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Set active navigation link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || 
            (currentPage === '' && linkPage === 'index.html') ||
            (currentPage === 'index.html' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Statistics Counting Animation
    function animateCounter(element, target, duration = 2000, suffix = '') {
        let start = 0;
        const startTime = Date.now();
        const endTime = startTime + duration;
        
        const updateCounter = () => {
            const now = Date.now();
            const progress = Math.min((now - startTime) / duration, 1);
            
            // Easing function for smooth animation
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * easeOut);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + suffix;
            }
        };
        
        updateCounter();
    }

    // Observe statistics section for counting animation
    const statsSection = document.querySelector('.stats-banner');
    if (statsSection) {
        // Check if already in viewport on page load
        function checkStatsVisibility() {
            const rect = statsSection.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
            if (isInViewport && !statsSection.dataset.animated) {
                statsSection.dataset.animated = 'true';
                const statNumbers = statsSection.querySelectorAll('.stat-number');
                
                statNumbers.forEach((stat, index) => {
                    setTimeout(() => {
                        const originalText = stat.textContent.trim();
                        let target = 0;
                        let suffix = '';
                        
                        // Store original text if not already stored
                        if (!stat.dataset.original) {
                            stat.dataset.original = originalText;
                        }
                        
                        const text = stat.dataset.original;
                        
                        if (text.includes('%')) {
                            target = 100;
                            suffix = '%';
                        } else if (text.includes('+')) {
                            target = parseInt(text.replace('+', '')) || 0;
                            suffix = '+';
                        } else {
                            target = parseInt(text) || 0;
                        }
                        
                        if (target > 0) {
                            stat.textContent = '0' + suffix;
                            animateCounter(stat, target, 2500, suffix);
                        }
                    }, index * 300);
                });
            }
        }
        
        // Check immediately and after a short delay
        checkStatsVisibility();
        setTimeout(checkStatsVisibility, 100);
        
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '100px 0px'
        };

        const statsObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    
                    statNumbers.forEach((stat, index) => {
                        setTimeout(() => {
                            const originalText = stat.textContent.trim();
                            let target = 0;
                            let suffix = '';
                            
                            // Store original text if not already stored
                            if (!stat.dataset.original) {
                                stat.dataset.original = originalText;
                            }
                            
                            const text = stat.dataset.original;
                            
                            if (text.includes('%')) {
                                target = 100;
                                suffix = '%';
                            } else if (text.includes('+')) {
                                target = parseInt(text.replace('+', '')) || 0;
                                suffix = '+';
                            } else {
                                target = parseInt(text) || 0;
                            }
                            
                            if (target > 0) {
                                stat.textContent = '0' + suffix;
                                animateCounter(stat, target, 2500, suffix);
                            }
                        }, index * 300);
                    });
                    
                    statsObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statsObserver.observe(statsSection);
    }

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Check if elements are already in viewport on page load
    function checkInitialVisibility() {
        // Check fade-in elements
        document.querySelectorAll('.fade-in').forEach(el => {
            const rect = el.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
            if (isInViewport) {
                // Add visible class immediately if already in viewport
                el.classList.add('visible');
            }
        });
        
        // Ensure stat-items are always visible (they're in stats-banner which is always visible)
        document.querySelectorAll('.stat-item').forEach(el => {
            el.style.opacity = '1';
            el.style.visibility = 'visible';
        });
        
        // Ensure segment-cards are always visible (especially on about page)
        document.querySelectorAll('.segment-card').forEach(el => {
            el.style.opacity = '1';
            el.style.visibility = 'visible';
        });
    }

    // Check immediately and after a short delay to catch any layout shifts
    checkInitialVisibility();
    setTimeout(checkInitialVisibility, 100);
    setTimeout(checkInitialVisibility, 500);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Add fade-in class to cards and sections
    const cards = document.querySelectorAll('.segment-card, .team-card, .brand-card, .stat-item');
    cards.forEach((card, index) => {
        card.classList.add('fade-in');
        card.style.animationDelay = `${index * 0.1}s`;
    });

    // Close login modal handler
    const closeLoginBtn = document.getElementById('closeLogin');
    if (closeLoginBtn) {
        closeLoginBtn.addEventListener('click', function() {
            window.location.href = 'index.html';
        });
    }
});
