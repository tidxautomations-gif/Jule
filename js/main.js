// AGENTS.md:
// - Write modular and well-commented JavaScript.
// - Use modern ES6+ syntax.
// - Ensure all interactive elements are accessible.
// - Defer script loading for performance.
// - Add error handling where necessary.

document.addEventListener('DOMContentLoaded', () => {
    // --- Global Initializations ---
    initScrollReveal();
    initLanguageToggle();
    initCountdown();
    initSignupForm();
    initModals();
    initIslandUnlockAnimation();
    initValuePropsObserver();
    initTechFeaturesObserver();
});

/**
 * Initializes scroll-reveal animations for sections.
 */
function initScrollReveal() {
    AOS.init({
        duration: 800, // values from 0 to 3000, with step 50ms
        easing: 'ease-in-out', // default easing for AOS animations
        once: true, // whether animation should happen only once - while scrolling down
        mirror: false, // whether elements should animate out while scrolling past them
    });
    console.log('Scroll Reveal (AOS) Initialized');
}

/**
 * Handles the bilingual toggle switch.
 */
function initLanguageToggle() {
    const langSwitch = document.getElementById('lang-switch');
    if (!langSwitch) return;

    const translatableElements = document.querySelectorAll('[data-lang-es], [data-lang-en]');

    const translateElements = (language) => {
        translatableElements.forEach(el => {
            const text = el.dataset[language];
            // Special case for elements that have children, like the H1 with a span
            if (el.children.length > 0) {
                const child = el.querySelector('span');
                if (child) {
                    child.textContent = text;
                }
            } else {
                el.textContent = text;
            }
        });
    };

    langSwitch.addEventListener('change', () => {
        if (langSwitch.checked) {
            translateElements('langEn');
        } else {
            translateElements('langEs');
        }
    });

    console.log('Language Toggle Initialized');
}

/**
 * Starts the exclusive offer countdown.
 */
function initCountdown() {
    const countdownEl = document.getElementById('countdown');
    if (!countdownEl) return;

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    const targetDate = new Date('2026-01-15T00:00:00');

    const updateCountdown = () => {
        const now = new Date();
        const diff = targetDate - now;

        if (diff <= 0) {
            countdownEl.innerHTML = '<div class="countdown__expired" data-lang-es="La oferta ha expirado" data-lang-en="Offer has expired">La oferta ha expirado</div>';
            clearInterval(timer);
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    };

    const timer = setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call

    console.log('Countdown Initialized');
}

/**
 * Manages the two-step signup form wizard.
 */
function initSignupForm() {
    const step1 = document.getElementById('form-step-1');
    const step2 = document.getElementById('form-step-2');
    const successMsg = document.getElementById('form-success');
    if (!step1 || !step2 || !successMsg) return;

    const nextBtn = document.getElementById('form-next-btn');
    const backBtn = document.getElementById('form-back-btn');
    const submitBtn = document.getElementById('form-submit-btn');

    const emailInput = document.getElementById('email');
    const postalCodeInput = document.getElementById('postal-code');
    const gdprCheckbox = document.getElementById('gdpr');

    const emailError = document.getElementById('email-error');
    const postalCodeError = document.getElementById('postal-code-error');

    const reviewEmail = document.getElementById('review-email');
    const reviewPostalCode = document.getElementById('review-postal-code');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const postalRegex = /^(35|38)\d{3}$/;

    const validateEmail = () => {
        if (emailRegex.test(emailInput.value)) {
            emailInput.classList.remove('is-invalid');
            emailError.style.display = 'none';
            return true;
        } else {
            emailInput.classList.add('is-invalid');
            emailError.textContent = 'Por favor, introduce un email válido.';
            emailError.style.display = 'block';
            return false;
        }
    };

    const validatePostalCode = () => {
        if (postalRegex.test(postalCodeInput.value)) {
            postalCodeInput.classList.remove('is-invalid');
            postalCodeError.style.display = 'none';
            return true;
        } else {
            postalCodeInput.classList.add('is-invalid');
            postalCodeError.textContent = 'El código postal debe empezar por 35 o 38 y tener 5 dígitos.';
            postalCodeError.style.display = 'block';
            return false;
        }
    };

    emailInput.addEventListener('input', validateEmail);
    postalCodeInput.addEventListener('input', validatePostalCode);

    nextBtn.addEventListener('click', () => {
        const isEmailValid = validateEmail();
        const isPostalCodeValid = validatePostalCode();
        if (isEmailValid && isPostalCodeValid) {
            step1.classList.remove('is-active');
            step2.classList.add('is-active');
            reviewEmail.textContent = emailInput.value;
            reviewPostalCode.textContent = postalCodeInput.value;
        }
    });

    backBtn.addEventListener('click', () => {
        step2.classList.remove('is-active');
        step1.classList.add('is-active');
    });

    submitBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (!gdprCheckbox.checked) {
            alert('Debes aceptar la política de privacidad para continuar.');
            return;
        }

        // Simulate form submission
        console.log('Form submitted:', {
            email: emailInput.value,
            postalCode: postalCodeInput.value,
            discipline: document.getElementById('discipline').value,
            level: document.getElementById('level').value,
        });

        step2.style.display = 'none';
        successMsg.style.display = 'block';
    });

    console.log('Signup Form Initialized');
}

/**
 * Sets up triggers for all modals.
 */
function initModals() {
    // Tech Demo Modal
    const techModal = document.getElementById('tech-demo-modal');
    const openTechBtn = document.getElementById('open-tech-demo');
    const closeTechBtn = document.getElementById('close-tech-demo');

    if (techModal && openTechBtn && closeTechBtn) {
        const videoIframe = techModal.querySelector('iframe');
        const originalSrc = videoIframe ? videoIframe.src : '';

        const openModal = () => {
            techModal.classList.add('is-open');
            if (videoIframe) videoIframe.src = originalSrc;
        };

        const closeModal = () => {
            techModal.classList.remove('is-open');
            if (videoIframe) videoIframe.src = '';
        };

        openTechBtn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });

        closeTechBtn.addEventListener('click', closeModal);
        techModal.addEventListener('click', (e) => {
            if (e.target === techModal) closeModal();
        });
    }

    // GDPR Modal
    const gdprModal = document.getElementById('gdpr-modal');
    const openGdprBtn = document.getElementById('open-gdpr-modal');
    const closeGdprBtn = document.getElementById('close-gdpr-modal');

    if (gdprModal && openGdprBtn && closeGdprBtn) {
        const openModal = () => gdprModal.classList.add('is-open');
        const closeModal = () => gdprModal.classList.remove('is-open');

        openGdprBtn.addEventListener('click', openModal);
        closeGdprBtn.addEventListener('click', closeModal);
        gdprModal.addEventListener('click', (e) => {
            if (e.target === gdprModal) closeModal();
        });
    }

    console.log('Modals Initialized');
}

/**
 * Controls the animated SVG progress line for Island Unlock.
 */
function initIslandUnlockAnimation() {
    const section = document.getElementById('island-unlock');
    if (!section) return;

    const currentMembersEl = document.getElementById('current-members');
    const progressBarFill = document.getElementById('progress-bar-fill');
    const progressLine = document.getElementById('progress-line');
    const islandNodes = document.querySelectorAll('.island-node');
    const tooltip = document.getElementById('map-tooltip');

    // In a real app, this would be fetched from a server
    const currentMembers = 9500;
    const maxMembers = 15000;

    const animateCount = (el, to) => {
        let from = 0;
        const duration = 1500;
        const step = to / (duration / 16); // approx 60fps

        const counter = setInterval(() => {
            from += step;
            if (from >= to) {
                clearInterval(counter);
                el.textContent = to.toLocaleString('es-ES');
            } else {
                el.textContent = Math.round(from).toLocaleString('es-ES');
            }
        }, 16);
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate numbers and bars
                animateCount(currentMembersEl, currentMembers);
                const progressPercent = (currentMembers / maxMembers) * 100;
                progressBarFill.style.width = `${progressPercent}%`;

                // Animate SVG path
                const pathLength = progressLine.getTotalLength();
                progressLine.style.strokeDasharray = pathLength;
                progressLine.style.strokeDashoffset = pathLength;

                setTimeout(() => {
                    const offset = pathLength - (pathLength * progressPercent / 100);
                    progressLine.style.strokeDashoffset = offset;
                    progressLine.style.transition = 'stroke-dashoffset 1.5s ease-out';
                }, 200);

                // Unlock islands
                islandNodes.forEach(node => {
                    const threshold = parseInt(node.dataset.threshold, 10);
                    if (currentMembers >= threshold) {
                        node.classList.add('unlocked');
                    }
                });

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.6 });

    observer.observe(section);

    // Tooltip logic
    islandNodes.forEach(node => {
        node.addEventListener('mouseover', (e) => {
            tooltip.textContent = `${node.dataset.island}: ${node.dataset.tooltip}`;
            tooltip.style.opacity = '1';
        });
        node.addEventListener('mousemove', (e) => {
            // Position tooltip relative to the container
            const containerRect = section.getBoundingClientRect();
            tooltip.style.left = `${e.clientX - containerRect.left}px`;
            tooltip.style.top = `${e.clientY - containerRect.top - 10}px`;
        });
        node.addEventListener('mouseout', () => {
            tooltip.style.opacity = '0';
        });
    });

    console.log('Island Unlock Animation Initialized');
}

/**
 * Observer for value prop card animations.
 */
function initValuePropsObserver() {
    const cards = document.querySelectorAll('.value-card');
    if (cards.length === 0) return;

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        observer.observe(card);
    });

    console.log('Value Props Observer Initialized');
}

/**
 * Observer for tech feature card animations.
 */
function initTechFeaturesObserver() {
    // Placeholder for Intersection Observer logic for card flips
    console.log('Tech Features Observer Initialized');
}
