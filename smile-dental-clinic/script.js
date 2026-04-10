"use strict";

/* === DOM ELEMENTS === */
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const faders = document.querySelectorAll('.fade-in');
const statNumbers = document.querySelectorAll('.stat-number');
const bookingForm = document.getElementById('booking-form');
const formFeedback = document.getElementById('form-feedback');

/* === NAVIGATION LOGIC === */
// Sticky Navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Hamburger Menu Toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close Mobile Menu on Link Click
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.remove('fa-times');
            hamburger.querySelector('i').classList.add('fa-bars');
        }
    });
});

/* === SCROLL ANIMATIONS === */
const appearOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('appear');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});

/* === STATS COUNTER ANIMATION === */
const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const targetNumber = +target.getAttribute('data-target');
        
        let count = 0;
        const updateCount = () => {
            const increment = targetNumber / 40; // Adjust speed
            if (count < targetNumber) {
                count += increment;
                target.innerText = Math.ceil(count);
                setTimeout(updateCount, 40);
            } else {
                target.innerText = targetNumber;
            }
        };
        updateCount();
        observer.unobserve(target);
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statsObserver.observe(stat);
});

/* === FORM VALIDATION & SECURITY === */

// Sanitize inputs (strip basic HTML tags to prevent XSS)
const sanitizeInput = (str) => {
    return str.replace(/[<>]/g, "").trim();
};

// Validate Email
const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

// Validate Phone (10 digits basic check for India)
const isValidPhone = (phone) => {
    const re = /^[0-9]{10}$/;
    return re.test(phone);
};

// Rate Limiting (1 submission per 60 seconds)
const checkRateLimit = () => {
    const lastSubmit = localStorage.getItem('lastFormSubmit');
    if (lastSubmit) {
        const timeDiff = Date.now() - parseInt(lastSubmit, 10);
        if (timeDiff < 60000) { // 60 seconds
            return false;
        }
    }
    return true;
};

/* === FORM SUBMISSION === */
if(bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Reset styles
        const formGroups = bookingForm.querySelectorAll('.form-group, .half-width');
        formGroups.forEach(grp => grp.classList.remove('error'));
        formFeedback.style.display = 'none';
        
        // Honeypot Check (Bot Protection)
        const botCheck = document.getElementById('bot_check').value;
        if (botCheck !== "") {
            // Silently reject bots
            console.warn("Bot detected.");
            return;
        }

        // Rate Limit Check
        if (!checkRateLimit()) {
            formFeedback.innerText = "Please wait a minute before submitting again.";
            formFeedback.style.color = "red";
            formFeedback.style.background = "#ffecec";
            formFeedback.style.display = "block";
            return;
        }

        let isValid = true;

        // Fetch values
        const name = sanitizeInput(document.getElementById('name').value);
        const phone = sanitizeInput(document.getElementById('phone').value);
        const email = sanitizeInput(document.getElementById('email').value);
        const service = document.getElementById('service').value;
        const date = document.getElementById('date').value;
        const time = document.getElementById('time').value;
        const message = sanitizeInput(document.getElementById('message').value);

        // Name Validation
        if (name === "") {
            document.getElementById('name').parentElement.classList.add('error');
            document.getElementById('name').nextElementSibling.innerText = "Name is required.";
            isValid = false;
        }

        // Phone Validation
        if (!isValidPhone(phone)) {
            document.getElementById('phone').parentElement.classList.add('error');
            document.getElementById('phone').nextElementSibling.innerText = "Enter valid 10-digit number.";
            isValid = false;
        }

        // Email Validation
        if (!isValidEmail(email)) {
            document.getElementById('email').parentElement.classList.add('error');
            document.getElementById('email').nextElementSibling.innerText = "Enter a valid email.";
            isValid = false;
        }

        // Service Validation
        if (service === "") {
            document.getElementById('service').parentElement.classList.add('error');
            document.getElementById('service').nextElementSibling.innerText = "Please select a service.";
            isValid = false;
        }

        // Date Validation
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0,0,0,0);
        if (date === "" || selectedDate < today) {
            document.getElementById('date').parentElement.classList.add('error');
            document.getElementById('date').nextElementSibling.innerText = "Select a valid future date.";
            isValid = false;
        }

        // Time Validation
        if (time === "") {
            document.getElementById('time').parentElement.classList.add('error');
            document.getElementById('time').nextElementSibling.innerText = "Time is required.";
            isValid = false;
        }

        if (!isValid) return;

        // Update Rate Limit Timer
        localStorage.setItem('lastFormSubmit', Date.now().toString());

        // WhatsApp Formulation
        const clinicPhone = "919392320207"; // Format required for wa.me
        const waMessage = `New Appointment Request 🦷\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nDate: ${date}\nTime: ${time}\nMessage: ${message}`;
        const encodedWaMessage = encodeURIComponent(waMessage);
        const waUrl = `https://wa.me/${clinicPhone}?text=${encodedWaMessage}`;

        // Email Formulation
        const clinicEmail = "ganeshbochkarkolu@gmail.com";
        const emailSubject = encodeURIComponent(`New Appointment - Smile Dental Clinic - ${name}`);
        const emailBody = encodeURIComponent(`You have a new appointment request.\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\nDate: ${date}\nTime: ${time}\n\nMessage:\n${message}`);
        const mailtoUrl = `mailto:${clinicEmail}?subject=${emailSubject}&body=${emailBody}`;

        // Actions
        // Open WhatsApp in new tab
        window.open(waUrl, '_blank');
        
        // Open Mail client (using slight timeout to ensure WhatsApp opens properly first)
        setTimeout(() => {
            window.location.href = mailtoUrl;
        }, 500);

        // Success UI Feedback
        formFeedback.innerText = "Request initiated! Redirecting to WhatsApp & Email.";
        formFeedback.style.color = "green";
        formFeedback.style.background = "#e6ffe6";
        formFeedback.style.display = "block";
        
        bookingForm.reset();
    });
}
