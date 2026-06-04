/* =========================================
   1. MOBILE MENU TOGGLE
   ========================================= */
const menuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const menuIcon = menuBtn.querySelector('i');

menuBtn.addEventListener('click', function() {
    if (navLinks.style.display === '' || navLinks.style.display === 'none') {
        navLinks.style.display = 'flex';
        menuIcon.className = 'bx bx-x'; 
    } else {
        navLinks.style.display = 'none';
        menuIcon.className = 'bx bx-menu';
    }
});

/* =========================================
   2. SCROLL REVEAL ANIMATION
   ========================================= */
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100; // Jarak trigger animasi

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

// Jalankan fungsi saat di-scroll
window.addEventListener("scroll", reveal);

// Panggil sekali saat web pertama kali diload
reveal();