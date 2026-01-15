/**
 * Signature BAT en ligne - Main JavaScript
 * Animations, counters, and interactive elements
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
        disable: 'mobile'
    });

    // Navbar scroll effect
    initNavbarScroll();

    // Hero stats counter animation
    initHeroCounters();

    // Comparison stats counter animation
    initComparisonCounters();

    // Progress bar animation
    initProgressBars();

    // Smooth scroll for anchor links
    initSmoothScroll();
});

/**
 * Navbar scroll effect
 * Adds/removes 'scrolled' class based on scroll position
 */
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    if (!navbar) return;

    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
}

/**
 * Hero section counter animation
 * Animates numbers in the hero stats section
 */
function initHeroCounters() {
    const statNumbers = document.querySelectorAll('.hero-stats .stat-number');

    if (statNumbers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-count'));
                animateCounter(target, 0, countTo, 2000);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

/**
 * Comparison section counter animation
 * Animates numbers in the before/after comparison cards
 */
function initComparisonCounters() {
    const counters = document.querySelectorAll('.comparison-stats .counter');

    if (counters.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const countTo = parseInt(target.getAttribute('data-target'));
                animateCounter(target, 0, countTo, 1500);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.3 });

    counters.forEach(counter => observer.observe(counter));
}

/**
 * Counter animation function
 * @param {HTMLElement} element - Target element to update
 * @param {number} start - Starting value
 * @param {number} end - Ending value
 * @param {number} duration - Animation duration in ms
 */
function animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    const difference = end - start;

    function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (ease-out-cubic)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(start + difference * easeOut);

        element.textContent = currentValue;

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

/**
 * Progress bar animation
 * Animates progress bars when they come into view
 */
function initProgressBars() {
    const progressBars = document.querySelectorAll('.animated-bar');

    if (progressBars.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');

                // Small delay for better visual effect
                setTimeout(() => {
                    bar.style.width = width + '%';
                    bar.classList.add('animated');
                }, 200);

                observer.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    progressBars.forEach(bar => observer.observe(bar));
}

/**
 * Smooth scroll for anchor links
 * Implements smooth scrolling with offset for fixed navbar
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    const navbarHeight = 80;

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
}

/**
 * Floating cards parallax effect (optional enhancement)
 * Adds subtle parallax movement to floating cards
 */
function initParallaxCards() {
    const cards = document.querySelectorAll('.floating-card');

    if (cards.length === 0) return;

    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;

        cards.forEach((card, index) => {
            const speed = (index + 1) * 10;
            const x = mouseX * speed;
            const y = mouseY * speed;

            card.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

/**
 * Typing effect for hero title (optional enhancement)
 * Can be enabled for a more dynamic hero section
 */
function initTypingEffect() {
    const element = document.querySelector('.hero-title .text-gradient');

    if (!element) return;

    const text = element.textContent;
    element.textContent = '';

    let index = 0;

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }

    // Start typing after a delay
    setTimeout(type, 1000);
}

/**
 * Form validation (for future use)
 * Can be extended when contact/signup forms are added
 */
function validateForm(formElement) {
    const inputs = formElement.querySelectorAll('input[required], textarea[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('is-invalid');
        } else {
            input.classList.remove('is-invalid');
        }
    });

    return isValid;
}

/**
 * Cookie consent banner (for future use)
 * GDPR compliance helper
 */
function showCookieConsent() {
    const consent = localStorage.getItem('cookieConsent');

    if (!consent) {
        // Show cookie banner
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div class="container">
                <p>Ce site utilise des cookies pour améliorer votre expérience.</p>
                <button class="btn btn-primary btn-sm" onclick="acceptCookies()">Accepter</button>
            </div>
        `;
        document.body.appendChild(banner);
    }
}

function acceptCookies() {
    localStorage.setItem('cookieConsent', 'true');
    const banner = document.querySelector('.cookie-banner');
    if (banner) {
        banner.remove();
    }
}

/**
 * Track CTA clicks (for analytics)
 * Can be extended to integrate with Google Analytics or other services
 */
function trackCTAClick(buttonText, location) {
    // Example: Send to analytics
    console.log(`CTA Clicked: ${buttonText} at ${location}`);

    // If Google Analytics is available:
    // gtag('event', 'click', {
    //     'event_category': 'CTA',
    //     'event_label': buttonText,
    //     'value': location
    // });
}

// Add click tracking to all CTA buttons
document.querySelectorAll('a[href*="app.signature-bat-en-ligne.fr"]').forEach(btn => {
    btn.addEventListener('click', function() {
        const section = this.closest('section');
        const sectionId = section ? section.id || 'unknown' : 'unknown';
        trackCTAClick(this.textContent.trim(), sectionId);
    });
});
