document.addEventListener('DOMContentLoaded', () => {
    
    // 1. MOBILE MENU TOGGLE
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const closeBtn = document.querySelector('.close-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const overlay = document.querySelector('.mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-links a');

    function toggleMenu() {
        mobileMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
    }

    mobileBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });


    // 2. DARK MODE
    const themeBtn = document.getElementById('theme-toggle');
    const themeIcon = themeBtn.querySelector('i');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }

    themeBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });


    // 3. CALCULATOR LOGIC
    const productRadios = document.querySelectorAll('input[name="product"]');
    const qtyInput = document.getElementById('qty-input');
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const totalPriceEl = document.getElementById('total-price');
    const serviceRadios = document.querySelectorAll('input[name="service"]');

    function calculatePrice() {
        let basePrice = 0;
        productRadios.forEach(radio => {
            if(radio.checked) basePrice = parseInt(radio.value);
        });

        let qty = parseInt(qtyInput.value);
        if(isNaN(qty) || qty < 1) qty = 1; // Prevent invalid input

        let multiplier = 1;
        serviceRadios.forEach(radio => {
            if(radio.checked) multiplier = parseFloat(radio.value);
        });

        const total = basePrice * qty * multiplier;
        
        totalPriceEl.textContent = new Intl.NumberFormat('id-ID', { 
            style: 'currency', 
            currency: 'IDR',
            maximumFractionDigits: 0
        }).format(total);
    }

    qtyMinus.addEventListener('click', () => {
        if(qtyInput.value > 1) {
            qtyInput.value--;
            calculatePrice();
        }
    });
    qtyPlus.addEventListener('click', () => {
        qtyInput.value++;
        calculatePrice();
    });
    qtyInput.addEventListener('input', calculatePrice);
    
    productRadios.forEach(radio => radio.addEventListener('change', calculatePrice));
    serviceRadios.forEach(radio => radio.addEventListener('change', calculatePrice));

    calculatePrice();


    // 4. FAQ ACCORDION
    const accHeaders = document.querySelectorAll('.accordion-header');

    accHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const body = header.nextElementSibling;
            header.classList.toggle('active');
            
            if (header.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + "px";
            } else {
                body.style.maxHeight = 0;
            }

            accHeaders.forEach(otherHeader => {
                if(otherHeader !== header && otherHeader.classList.contains('active')) {
                    otherHeader.classList.remove('active');
                    otherHeader.nextElementSibling.style.maxHeight = 0;
                }
            });
        });
    });


    // 5. MOUSE PARALLAX (Desktop Only Check)
    const heroSection = document.querySelector('.hero');
    const cards = document.querySelectorAll('.card-float');
    const mainImg = document.querySelector('.main-img');

    if(heroSection && window.innerWidth > 968) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;

            cards.forEach(card => {
                const speed = card.getAttribute('data-speed');
                card.style.transform = `translateX(${x * speed / 10}px) translateY(${y * speed / 10}px)`;
            });

            if(mainImg) {
                const imgSpeed = mainImg.getAttribute('data-speed');
                mainImg.style.transform = `translateX(${x * imgSpeed / 10}px) translateY(${y * imgSpeed / 10}px)`;
            }
        });
    }


    // 6. SCROLL ANIMATIONS
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 4px 20px var(--shadow-color)";
        } else {
            navbar.style.boxShadow = "none";
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    });

    document.querySelectorAll('.product-card, .step, .hero-text, .calc-container, .accordion-item').forEach((el, index) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        el.style.transitionDelay = `${index * 0.05}s`; // Stagger effect
        observer.observe(el);
    });
});