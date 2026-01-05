document.addEventListener("DOMContentLoaded", function() {
    var typed = new Typed(".auto-type", {
        strings: ["WEB DEVELOPER", "GRAPHIC DESIGNER", "FREE-LANCER", "WEB DESIGNER"],
        typeSpeed: 100,
        backSpeed: 50,
        loop: true
    });
});

/*Responsive Navigation*/
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');

    hamburger.addEventListener('click', function() {
        navbar.classList.toggle('active');
    });

    document.querySelectorAll('.navbar a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
        });
    });
});

