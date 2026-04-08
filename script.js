document.addEventListener('DOMContentLoaded', function () {
    // Loading screen
    setTimeout(function () {
        const ls = document.querySelector('.loading-screen');
        ls.classList.add('hidden');
        setTimeout(() => ls.style.display = 'none', 500);
    }, 1200);

    // Mobile menu
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function () {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Header scroll + back-to-top
    const header = document.querySelector('header');
    const backToTop = document.querySelector('.back-to-top');

    window.addEventListener('scroll', function () {
        const scrolled = window.scrollY > 80;
        header.classList.toggle('scrolled', scrolled);
        backToTop.classList.toggle('show', scrolled);
        updateActiveNavLink();
    });

    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Active nav link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 150) current = s.id;
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        });
    });

    // Scroll reveal animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.about-card, .skill-item, .project-card, .contact-item, .contact-form').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Stagger animations
    document.querySelectorAll('.skills-grid .skill-item').forEach((el, i) => {
        el.style.transitionDelay = (i * 0.05) + 's';
    });
    document.querySelectorAll('.projects-grid .project-card').forEach((el, i) => {
        el.style.transitionDelay = (i * 0.08) + 's';
    });
    document.querySelectorAll('.about-content .about-card').forEach((el, i) => {
        el.style.transitionDelay = (i * 0.1) + 's';
    });
});
