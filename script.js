// 1. DARK MODE TOGGLE LOGIC
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', () => {
    // Check current theme attribute
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙 Dark Mode';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️ Light Mode';
    }
});

// 2. CONTACT FORM SIMULATION
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop form page reload

    const name = document.getElementById('name').value;
    
    // Display interactive response
    formStatus.style.color = 'green';
    formStatus.textContent = Thank you, ${name}! Your message has been sent successfully.;

    // Clear the form
    contactForm.reset();
});