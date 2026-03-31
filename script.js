/**
 * ThreadPulse Core Engine
 * 30-Year Industry Best Practices: 
 * Using IntersectionObservers and Event Delegation
 */

document.addEventListener('DOMContentLoaded', () => {
    initScrollAnimations();
    initBookingForm();
    logGreeting();
});

// 1. Reveal Animation using Intersection Observer
function initScrollAnimations() {
    const observerOptions = { threshold: 0.1 };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.classList.add('reveal-hidden');
        observer.observe(card);
    });
}

// 2. Appointment Form Logic
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("ThreadPulse: Your inquiry has been received. Our concierge will contact you shortly.");
            form.reset();
        });
    }
}

// 3. Dynamic Console Greeting
function logGreeting() {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good Morning" : "Good Evening";
    console.log(`%c ThreadPulse %c ${greeting}, Curator.`, "color: #C5A059; font-weight: bold;", "color: inherit;");
}
// Dynamic Copyright Year
const footerBottom = document.querySelector('.footer-bottom');
if (footerBottom) {
    const currentYear = new Date().getFullYear();
    footerBottom.innerHTML = `&copy; ${currentYear} THREADPULSE HAUTE COUTURE. ALL RIGHTS RESERVED.`;
}