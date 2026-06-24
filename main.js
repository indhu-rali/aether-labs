document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & SCROLL STATE
       ========================================================================== */
    const header = document.getElementById('main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once at load

    /* ==========================================================================
       2. MOBILE MENU TOGGLE
       ========================================================================== */
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link, .btn-outline');

    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = mobileMenuToggle.classList.toggle('open');
            navMenu.classList.toggle('open');
            mobileMenuToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuToggle.classList.remove('open');
                navMenu.classList.remove('open');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ==========================================================================
       3. INTERSECTION OBSERVER FOR SCROLL REVEALS
       ========================================================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add a small delay for child animations if needed, or trigger immediately
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12, // Trigger when 12% of the element is visible
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // Stagger feature cards entry animations
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    /* ==========================================================================
       4. ACTIVE NAV LINK TRACKING
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    const activeSectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                
                navItems.forEach(item => {
                    const href = item.getAttribute('href').substring(1);
                    if (href === sectionId) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.4, // Section must cover 40% of viewport
        rootMargin: '-20% 0px -40% 0px'
    });

    sections.forEach(section => {
        activeSectionObserver.observe(section);
    });

    /* ==========================================================================
       5. INTERACTIVE SERVICES TAB SHOWCASE
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetPanelId = button.getAttribute('aria-controls');
            
            // Deactivate all tabs
            tabButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.setAttribute('aria-selected', 'false');
            });
            
            // Hide all panels
            tabPanels.forEach(panel => {
                panel.classList.remove('active');
                panel.setAttribute('hidden', 'true');
            });

            // Activate current tab
            button.classList.add('active');
            button.setAttribute('aria-selected', 'true');

            // Show current panel
            const targetPanel = document.getElementById(targetPanelId);
            if (targetPanel) {
                targetPanel.classList.add('active');
                targetPanel.removeAttribute('hidden');
            }
        });
    });

    /* ==========================================================================
       6. TESTIMONIALS CAROUSEL
       ========================================================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    let currentSlide = 0;
    let autoPlayInterval;

    const showSlide = (index) => {
        // Reset index bounds
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Toggle slides visibility
        slides.forEach((slide, i) => {
            if (i === currentSlide) {
                slide.classList.add('active');
                slide.removeAttribute('hidden');
            } else {
                slide.classList.remove('active');
                slide.setAttribute('hidden', 'true');
            }
        });

        // Toggle dots active state
        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        showSlide(currentSlide + 1);
    };

    const prevSlide = () => {
        showSlide(currentSlide - 1);
    };

    // Auto play setup
    const startAutoPlay = () => {
        autoPlayInterval = setInterval(nextSlide, 6000); // Shift slides every 6 seconds
    };

    const resetAutoPlay = () => {
        clearInterval(autoPlayInterval);
        startAutoPlay();
    };

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });

        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });

        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const targetSlide = parseInt(e.target.getAttribute('data-slide'));
                showSlide(targetSlide);
                resetAutoPlay();
            });
        });

        startAutoPlay();
    }

    /* ==========================================================================
       7. CONTACT FORM BUDGET RANGE SLIDER
       ========================================================================== */
    const budgetSlider = document.getElementById('contact-budget');
    const budgetValue = document.getElementById('budget-value');

    if (budgetSlider && budgetValue) {
        budgetSlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            let displayVal = '';

            if (val >= 250000) {
                displayVal = '$250,000+';
            } else if (val >= 100000) {
                displayVal = `$${(val / 1000).toFixed(0)}k`;
            } else {
                displayVal = `$${val.toLocaleString()}`;
            }

            budgetValue.textContent = displayVal;
        });
    }

    /* ==========================================================================
       8. CONTACT FORM VALIDATION & SUBMISSION HANDLER
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const statusAlert = document.getElementById('form-status-alert');

    const validateField = (input, errorElId) => {
        const value = input.value.trim();
        const errorEl = document.getElementById(errorElId);
        const group = input.closest('.form-group');

        if (!value || (input.type === 'email' && !validateEmail(value))) {
            group.classList.add('invalid');
            return false;
        } else {
            group.classList.remove('invalid');
            return true;
        }
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    if (contactForm) {
        const inputs = contactForm.querySelectorAll('.form-input');
        
        // Remove error states when inputs are edited
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                const group = input.closest('.form-group');
                group.classList.remove('invalid');
            });
        });

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('contact-name');
            const emailInput = document.getElementById('contact-email');
            const serviceSelect = document.getElementById('contact-service');
            const messageTextarea = document.getElementById('contact-message');

            const isNameValid = validateField(nameInput, 'name-error');
            const isEmailValid = validateField(emailInput, 'email-error');
            const isServiceValid = validateField(serviceSelect, 'service-error');
            const isMessageValid = validateField(messageTextarea, 'message-error');

            if (isNameValid && isEmailValid && isServiceValid && isMessageValid) {
                const submitBtn = document.getElementById('form-submit-btn');
                const originalBtnText = submitBtn.innerHTML;

                // Simulate submitting
                submitBtn.disabled = true;
                submitBtn.innerHTML = 'Sending... <span class="spinner"></span>';
                statusAlert.hidden = true;

                setTimeout(() => {
                    // Success Transition
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;

                    statusAlert.hidden = false;
                    statusAlert.className = 'form-status success';
                    statusAlert.querySelector('.status-text').textContent = 'Message sent successfully! Our team will contact you shortly.';
                    
                    // Reset Form
                    contactForm.reset();
                    if (budgetValue) budgetValue.textContent = '$50,000+';
                }, 1800);
            } else {
                statusAlert.hidden = false;
                statusAlert.className = 'form-status error';
                statusAlert.querySelector('.status-text').textContent = 'Please correct the highlighted fields above.';
            }
        });
    }

    /* ==========================================================================
       9. NEWSLETTER SUBSCRIPTION FORM HANDLER
       ========================================================================== */
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterEmail = document.getElementById('newsletter-email');
    const newsletterError = document.getElementById('newsletter-error');
    const newsletterSuccess = document.getElementById('newsletter-success');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterEmail.value.trim();

            if (!email || !validateEmail(email)) {
                newsletterError.style.display = 'block';
                newsletterSuccess.style.display = 'none';
            } else {
                newsletterError.style.display = 'none';
                newsletterSuccess.style.display = 'block';
                newsletterEmail.value = '';
                
                setTimeout(() => {
                    newsletterSuccess.style.display = 'none';
                }, 4000);
            }
        });

        newsletterEmail.addEventListener('input', () => {
            newsletterError.style.display = 'none';
        });
    }

    /* ==========================================================================
       10. SPOTLIGHT HOVER EFFECTS (Feature Cards Mouse Tracking)
       ========================================================================== */
    const cards = document.querySelectorAll('.feature-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});
