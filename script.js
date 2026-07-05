const navbar = document.getElementById('navbar');
const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');
let isOpen = false;

// Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
mobileBtn.addEventListener('click', () => {
    isOpen = !isOpen;
    
    if (isOpen) {
        mobileMenu.style.display = 'flex';
        mobileBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        mobileMenu.style.display = 'none';
        mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-menu .nav-link').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.style.display = 'none';
        isOpen = false;
        mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
    });
});