document.addEventListener('DOMContentLoaded', () => {

    // --- MOBILE NAVIGATION ---
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    hamburger.addEventListener("click", () => navMenu.classList.toggle("active"));
    navLinks.forEach(link => link.addEventListener("click", () => navMenu.classList.remove("active")));

    // --- SCROLL-TRIGGERED ANIMATIONS ---
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                animationObserver.unobserve(entry.target); // Optional: stop observing after animation
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => animationObserver.observe(el));
    
    // --- ACTIVE NAVIGATION LINK HIGHLIGHTING ---
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.toggle('active-link', link.getAttribute('href').substring(1) === entry.target.id);
                });
            }
        });
    }, { rootMargin: '-50% 0px -50% 0px' });

    document.querySelectorAll('.observed-section').forEach(section => sectionObserver.observe(section));

    // --- CONTACT FORM VALIDATION & SUBMISSION ---
    const form = document.getElementById('contact-form');
    const fullName = document.getElementById('full-name');
    const email = document.getElementById('company-email');
    const formFeedback = document.getElementById('form-feedback');

    const validateField = (field, validationFn) => {
        const errorDiv = field.nextElementSibling;
        if (!validationFn(field.value.trim())) {
            field.classList.add('invalid');
            errorDiv.textContent = field.getAttribute('data-error-message') || 'Invalid input.';
            return false;
        } else {
            field.classList.remove('invalid');
            errorDiv.textContent = '';
            return true;
        }
    };
    
    // Set custom error messages
    fullName.setAttribute('data-error-message', 'Full name is required.');
    email.setAttribute('data-error-message', 'Please enter a valid email address.');

    // Validation functions
    const isNotEmpty = value => value !== '';
    const isValidEmail = value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    // Real-time validation
    fullName.addEventListener('blur', () => validateField(fullName, isNotEmpty));
    email.addEventListener('blur', () => validateField(email, isValidEmail));

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Final validation check on submit
        const isNameValid = validateField(fullName, isNotEmpty);
        const isEmailValid = validateField(email, isValidEmail);
        
        if (!isNameValid || !isEmailValid) {
            formFeedback.textContent = 'Please correct the errors before submitting.';
            formFeedback.className = 'error';
            return;
        }

        // --- Simulate form submission ---
        formFeedback.textContent = 'Submitting...';
        formFeedback.className = 'info'; // You can add an .info style if you want
        
        setTimeout(() => {
            // SIMULATED SUCCESS
            formFeedback.textContent = 'Thank you for your message! We will get back to you shortly.';
            formFeedback.className = 'success';
            form.reset();

            // To reset feedback after a few seconds
            setTimeout(() => {
                formFeedback.style.display = 'none';
                formFeedback.className = '';
            }, 5000);

            /*
            // SIMULATED ERROR
            formFeedback.textContent = 'Something went wrong. Please try again later.';
            formFeedback.className = 'error';
            */

        }, 1500); // Simulate network delay
    });
});
