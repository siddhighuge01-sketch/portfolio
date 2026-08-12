/* ================= MOBILE NAVIGATION MENU ================= */
// Create Hamburger Menu
const hamburger = document.createElement('div');
hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
hamburger.className = 'hamburger-menu';
hamburger.style.cssText = 'font-size: 28px; cursor: pointer; display: none; color: #fff;';

const navbar = document.querySelector('.navbar');
const navLinks = document.querySelector('.nav-links');
const resumeBtn = document.querySelector('.resume-btn');

// Insert before resume button if it exists, otherwise append to navbar
if (resumeBtn) {
    navbar.insertBefore(hamburger, resumeBtn);
} else {
    navbar.appendChild(hamburger);
}

// Toggle Menu Click Event
hamburger.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(20, 20, 20, 0.95)';
        navLinks.style.padding = '20px 0';
    }
});

// Window Resize Handler
window.addEventListener('resize', () => {
    if (window.innerWidth > 968) {
        hamburger.style.display = 'none';
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.background = 'transparent';
        navLinks.style.padding = '0';
    } else {
        hamburger.style.display = 'block';
        navLinks.style.display = 'none';
    }
});

// Initial check on load
if (window.innerWidth <= 968) {
    hamburger.style.display = 'block';
    navLinks.style.display = 'none';
}