/* 
  ========================================
  VANILLA JAVASCRIPT FUNCTIONALITY
  ========================================
  This script handles interactive elements of the page, such as the hamburger menu and smooth scrolling.
  It runs after the DOM is fully loaded to ensure all elements are available.
*/
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    // Toggles the 'active' class on the navigation links when the hamburger menu is clicked.
    // This is used to show/hide the menu on mobile devices.
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    });

    // Smooth scroll for scroll-down arrows
    document.querySelectorAll('.scroll-down-arrow').forEach(arrow => {
        arrow.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Observer to add/remove '.no-scroll' class based on the visible section
    const sections = document.querySelectorAll('.scroll-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                                if (entry.target.id === 'home' || entry.target.id === 'listen' || entry.target.id === 'contact' || entry.target.id === 'footer') {
                    document.body.classList.add('no-scroll');
                } else {
                    document.body.classList.remove('no-scroll');
                }
            }
        });
    }, { threshold: 0.5 }); // Trigger when 50% of the section is visible

    sections.forEach(section => {
        observer.observe(section);
    });
});
