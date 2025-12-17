document.addEventListener('DOMContentLoaded', () => {
    
    /* ============================
       Mobile Navigation Toggle 
       ============================ */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links li a');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate hamburger to X (optional, simple logic here for now)
        hamburger.classList.toggle('active'); 
    });

    // Close mobile menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });


    /* ============================
       Scroll Animations (Fade In)
       ============================ */
    const fadeElements = document.querySelectorAll('.fade-in');
    const sections = document.querySelectorAll('.section');

    const appearOptions = {
        threshold: 0.2, // Trigger when 20% of element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                appearOnScroll.unobserve(entry.target);
            }
        });
    }, appearOptions);

    fadeElements.forEach(element => {
        appearOnScroll.observe(element);
    });
    
    // Also animate sections title and content slightly
    sections.forEach(section => {
        section.classList.add('fade-in');
        appearOnScroll.observe(section);
    });


    /* ============================
       Active Navigation Link on Scroll
       ============================ */
    /* 
       This part highlights the nav link corresponding to the current section
       being viewed.
    */
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // 150px offset for header
            if(pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        // Loop through home as well since it's a header/hero not a .section usually
        const hero = document.getElementById('home');
        if(pageYOffset < (hero.clientHeight - 150)) {
             current = 'home';
        }

        navLinksItems.forEach(a => {
            a.classList.remove('active-link'); // Note: You'd need CSS for .active-link
            if(a.getAttribute('href').includes(current)) {
                a.style.color = 'var(--accent)';
            } else {
                a.style.color = 'var(--text-secondary)';
            }
        });
    });

});
