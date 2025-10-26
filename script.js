// ==========================================
// Wedding Website - Custom JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // Initialize EmailJS
    // ==========================================
    // Replace with your EmailJS public key
    emailjs.init("n_7KGKBrq5N8lJ5ut");
    
    // ==========================================
    // Initialize AOS (Animate On Scroll)
    // ==========================================
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // ==========================================
    // Navbar Scroll Effect
    // ==========================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================
    // Smooth Scrolling for Navigation Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = navbar.offsetHeight;
                const extraOffset = 0; // No extra offset needed
                const targetPosition = target.offsetTop - navHeight - extraOffset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            }
        });
    });

    // ==========================================
    // Countdown Timer
    // ==========================================
    function updateCountdown() {
        // Set wedding date (December 6, 2025, 3:00 PM)
        const weddingDate = new Date('2025-12-06T15:00:00').getTime();
        
        // Update countdown every second
        const countdownInterval = setInterval(function() {
            const now = new Date().getTime();
            const distance = weddingDate - now;
            
            // Calculate time units
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            // Display countdown
            document.getElementById('days').textContent = String(days);
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
            
            // If countdown is finished
            if (distance < 0) {
                clearInterval(countdownInterval);
                document.getElementById('countdown').innerHTML = '<h2 class="text-white">We\'re Married!</h2>';
            }
        }, 1000);
    }
    
    updateCountdown();

    // ==========================================
    // Gallery Lightbox Effect
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const imgSrc = img.src;
            
            // Create lightbox
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="lightbox-close">&times;</span>
                    <img src="${imgSrc}" alt="Gallery Image">
                </div>
            `;
            
            document.body.appendChild(lightbox);
            
            // Add styles dynamically
            lightbox.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.3s ease;
            `;
            
            const lightboxContent = lightbox.querySelector('.lightbox-content');
            lightboxContent.style.cssText = `
                position: relative;
                max-width: 90%;
                max-height: 90%;
                animation: zoomIn 0.3s ease;
            `;
            
            const lightboxImg = lightbox.querySelector('img');
            lightboxImg.style.cssText = `
                width: 100%;
                height: 100%;
                object-fit: contain;
            `;
            
            const closeBtn = lightbox.querySelector('.lightbox-close');
            closeBtn.style.cssText = `
                position: absolute;
                top: -40px;
                right: 0;
                font-size: 40px;
                color: white;
                cursor: pointer;
                transition: transform 0.3s ease;
            `;
            
            // Close lightbox on click
            closeBtn.addEventListener('click', function() {
                lightbox.remove();
            });
            
            lightbox.addEventListener('click', function(e) {
                if (e.target === lightbox) {
                    lightbox.remove();
                }
            });
            
            // Close with Escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape') {
                    lightbox.remove();
                }
            });
            
            closeBtn.addEventListener('mouseenter', function() {
                this.style.transform = 'rotate(90deg)';
            });
            
            closeBtn.addEventListener('mouseleave', function() {
                this.style.transform = 'rotate(0deg)';
            });
        });
    });

    // ==========================================
    // RSVP Form Submission with EmailJS
    // ==========================================
    const rsvpForm = document.getElementById('rsvpForm');
    const formSuccess = document.getElementById('formSuccess');
    const submitBtn = document.getElementById('submitBtn');
    
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Disable submit button and show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        // Get form data
        const templateParams = {
            first_name: rsvpForm.first_name.value,
            last_name: rsvpForm.last_name.value,
            email: rsvpForm.email.value,
            attendance: rsvpForm.attendance.value,
            guest_count: rsvpForm.guest_count.value,
            special_requests: rsvpForm.special_requests.value || 'None',
            to_name: 'Benjamin & Thelma' // Your names
        };
        
        // Send email using EmailJS
        // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs
        emailjs.send('service_qjc9gxl', 'template_7zd8u6i', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                
                // Show success message
                rsvpForm.style.display = 'none';
                formSuccess.style.display = 'block';
                
                // Scroll to success message
                formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Reset form and button after 5 seconds
                setTimeout(function() {
                    rsvpForm.reset();
                    rsvpForm.style.display = 'block';
                    formSuccess.style.display = 'none';
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send RSVP';
                }, 5000);
                
            }, function(error) {
                console.log('FAILED...', error);
                
                // Show error message
                alert('Oops! Something went wrong. Please try again or contact us directly.');
                
                // Re-enable button
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send RSVP';
            });
    });

    // ==========================================
    // Parallax Effect for Hero Section
    // ==========================================
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        
        if (heroSection) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });

    // ==========================================
    // Scroll Reveal Animation
    // ==========================================
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.reveal');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 150;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', revealOnScroll);

    // ==========================================
    // Add Hover Effect to Cards
    // ==========================================
    const cards = document.querySelectorAll('.detail-card, .info-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.15)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });

    // ==========================================
    // Animate Numbers on Scroll (for countdown)
    // ==========================================
    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = String(value).padStart(element.textContent.length, '0');
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        
        window.requestAnimationFrame(step);
    }

    // ==========================================
    // Loading Animation
    // ==========================================
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });

    // ==========================================
    // Add animation to hero content on load
    // ==========================================
    setTimeout(function() {
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }
    }, 100);

    // ==========================================
    // Active Navigation Link on Scroll
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    function setActiveLink() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', setActiveLink);

    // ==========================================
    // Prevent FOUC (Flash of Unstyled Content)
    // ==========================================
    document.body.style.visibility = 'visible';

    // ==========================================
    // Easter Egg: Confetti on couple names click
    // ==========================================
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroTitle) {
        heroTitle.addEventListener('dblclick', function() {
            createConfetti();
        });
    }
    
    function createConfetti() {
        const colors = ['#c9a96e', '#8b7355', '#e8d5c0', '#ffffff'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}%;
                top: -10px;
                opacity: 1;
                transform: rotate(${Math.random() * 360}deg);
                pointer-events: none;
                z-index: 9999;
            `;
            
            document.body.appendChild(confetti);
            
            const duration = Math.random() * 3 + 2;
            const fallDistance = window.innerHeight + 10;
            
            confetti.animate([
                { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
                { transform: `translateY(${fallDistance}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            setTimeout(() => confetti.remove(), duration * 1000);
        }
    }

    // ==========================================
    // Console Message
    // ==========================================
    console.log('%c💍 Welcome to Benjamin & Thelma Wedding Website! 💍', 
                'font-size: 20px; font-weight: bold; color: #c9a96e;');
    console.log('%cDouble-click the couple\'s names for a surprise! 🎉', 
                'font-size: 14px; color: #8b7355;');

});

// ==========================================
// Add CSS animations dynamically
// ==========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes zoomIn {
        from { 
            transform: scale(0.5);
            opacity: 0;
        }
        to { 
            transform: scale(1);
            opacity: 1;
        }
    }
    
    .hero-content {
        opacity: 0;
        transform: translateY(30px);
        transition: all 1s ease;
    }
    
    body {
        visibility: hidden;
    }
    
    body.loaded {
        visibility: visible;
    }
`;
document.head.appendChild(style);

