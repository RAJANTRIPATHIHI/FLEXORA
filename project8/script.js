document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navigationButtons = document.querySelectorAll('[data-navigate]');
    const footerLinks = document.querySelectorAll('.footer-section a[data-page]');
    const articleButtons = document.querySelectorAll('[data-article]');
    const contactForm = document.getElementById('contactForm');
    const newsletterForm = document.getElementById('newsletterForm');
    const socialIcons = document.querySelectorAll('.social-icon');

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');

            const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }

            window.scrollTo({ top: 0, behavior: 'smooth' });

            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
            }
        }
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            window.location.hash = pageId;
        });
    });

    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            showPage(pageId);
            window.location.hash = pageId;
        });
    });

    navigationButtons.forEach(button => {
        button.addEventListener('click', function() {
            const pageId = this.getAttribute('data-navigate');
            showPage(pageId);
            window.location.hash = pageId;
        });
    });

    articleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const articleId = this.getAttribute('data-article');
            alert(`Opening Article ${articleId}. In a full implementation, this would navigate to the full article content.`);
        });
    });

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            const spans = this.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                service: document.getElementById('service').value,
                message: document.getElementById('message').value
            };

            console.log('Contact Form Submitted:', formData);

            alert(`Thank you, ${formData.name}! Your message has been received. We'll get back to you at ${formData.email} within 24 hours.`);

            contactForm.reset();
        });
    }

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = this.querySelector('input[type="email"]').value;

            console.log('Newsletter Subscription:', email);

            alert(`Thank you for subscribing! Welcome emails will be sent to ${email}.`);

            newsletterForm.reset();
        });
    }

    socialIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            const label = this.getAttribute('aria-label');
            alert(`Opening ${label}. In a full implementation, this would link to the actual social media profile.`);
        });
    });

    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash) {
            showPage(hash);
        }
    });

    const initialHash = window.location.hash.substring(1);
    if (initialHash && document.getElementById(initialHash)) {
        showPage(initialHash);
    } else {
        showPage('home');
    }

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.feature-card, .service-card, .blog-card, .pricing-card, .team-member');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    console.log('Flexora Website Initialized');
    console.log('Navigation: Use the menu to switch between pages');
    console.log('All buttons and forms are functional with console logging');
});