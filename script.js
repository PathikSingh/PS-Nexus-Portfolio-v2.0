/* ========================================
   PREMIUM PORTFOLIO - JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functions
    initCursor();
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initCounterAnimation();
    initTestimonialSlider();
    initProjectFilter();
    initWhyChoose();
    initContactForm();
    initMarquee();
});

/* ---------- Custom Cursor ---------- */
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');

    if (!cursor || !cursorDot) return;

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX - 10 + 'px';
        cursor.style.top = e.clientY - 10 + 'px';
        cursorDot.style.left = e.clientX - 2 + 'px';
        cursorDot.style.top = e.clientY - 2 + 'px';
    });

    document.querySelectorAll('a, button, .project-card, .service-card, .skill-badge, .filter-tab, .why-tab').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

/* ---------- Navbar Scroll Effect ---------- */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ---------- Mobile Menu ---------- */
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const menuOverlay = document.querySelector('.menu-overlay');

    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    if (menuOverlay) {
        menuOverlay.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ---------- Scroll Reveal Animation ---------- */
function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        reveals.forEach((el, index) => {
            const elementTop = el.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight - 100) {
                setTimeout(() => {
                    el.classList.add('active');
                }, index * 100);
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

/* ---------- Counter Animation ---------- */
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;

    let started = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current) + '+';
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target + '+';
                }
            };

            updateCounter();
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !started) {
                started = true;
                animateCounters();
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

/* ---------- Testimonial Slider ---------- */
function initTestimonialSlider() {
    const track = document.querySelector('.testimonials-track');
    const dots = document.querySelectorAll('.dot');
    if (!track || dots.length === 0) return;

    let currentSlide = 0;
    const totalSlides = dots.length;
    let autoplayInterval;

    const goToSlide = (index) => {
        currentSlide = index;
        const slideWidth = document.querySelector('.testimonial-card').offsetWidth + 30;
        track.style.transform = `translateX(-${currentSlide * slideWidth}px)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    };

    // Auto-play
    const startAutoplay = () => {
        autoplayInterval = setInterval(nextSlide, 5000);
    };

    const stopAutoplay = () => {
        clearInterval(autoplayInterval);
    };

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoplay();
            goToSlide(index);
            startAutoplay();
        });
    });

    // Pause on hover
    const wrapper = document.querySelector('.testimonials-wrapper');
    if (wrapper) {
        wrapper.addEventListener('mouseenter', stopAutoplay);
        wrapper.addEventListener('mouseleave', startAutoplay);
    }

    startAutoplay();
}

/* ---------- Project Filter ---------- */
function initProjectFilter() {
    const tabs = document.querySelectorAll('.filter-tab');
    const projects = document.querySelectorAll('.project-card');

    if (tabs.length === 0 || projects.length === 0) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            projects.forEach(project => {
                const category = project.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    project.style.display = 'block';
                    setTimeout(() => {
                        project.style.opacity = '1';
                        project.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    project.style.opacity = '0';
                    project.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        project.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/* ---------- Why Choose Me ---------- */
function initWhyChoose() {
    const tabs = document.querySelectorAll('.why-tab');
    const contentBox = document.querySelector('.why-content');
    if (tabs.length === 0 || !contentBox) return;

    const contents = {
        enterprise: {
            title: 'Enterprise Ready',
            text: 'I build scalable solutions that grow with your business. With robust architecture and best practices, your digital presence can handle increased traffic and evolving requirements without missing a beat.'
        },
        startup: {
            title: 'Startup Friendly',
            text: 'I understand the unique challenges startups face. Quick turnaround times, flexible budgets, and a collaborative approach help bring your MVP to market fast and efficiently.'
        },
        cost: {
            title: 'Cost-Effective',
            text: 'Get premium results without premium prices. I optimize for efficiency, using modern tools and frameworks that reduce development time while maintaining exceptional quality.'
        },
        cross: {
            title: 'Cross-Platform',
            text: 'Every project is built with responsive design at its core. Your website will work flawlessly across all devices, from desktop computers to mobile phones.'
        },
        advanced: {
            title: 'Advanced Tech',
            text: 'I stay ahead of the curve with cutting-edge technologies. From AI integration to WebGL animations, I bring innovative solutions that set you apart from the competition.'
        }
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const key = tab.getAttribute('data-tab');
            const content = contents[key];

            if (content) {
                contentBox.style.opacity = '0';
                setTimeout(() => {
                    contentBox.innerHTML = `<h3>${content.title}</h3><p>${content.text}</p>`;
                    contentBox.style.opacity = '1';
                }, 200);
            }
        });
    });

    // Set initial content
    const activeTab = document.querySelector('.why-tab.active');
    if (activeTab) {
        const key = activeTab.getAttribute('data-tab');
        const content = contents[key];
        if (content) {
            contentBox.innerHTML = `<h3>${content.title}</h3><p>${content.text}</p>`;
        }
    }
}

/* ---------- Contact Form ---------- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMessage = document.querySelector('.form-success');
    const formContent = document.querySelector('.form-content');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const name = form.querySelector('#name').value;
        const email = form.querySelector('#email').value;
        const message = form.querySelector('#message').value;

        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all required fields.');
            return;
        }

        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // Show loading state
        const submitBtn = form.querySelector('.btn-primary');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate form submission
        setTimeout(() => {
            formContent.style.display = 'none';
            successMessage.classList.add('show');
        }, 1500);
    });
}

/* ---------- Marquee Animation Fix ---------- */
function initMarquee() {
    const marquee = document.querySelector('.marquee');
    if (!marquee) return;

    // Clone content for seamless loop
    const content = marquee.innerHTML;
    marquee.innerHTML = content + content;
}
