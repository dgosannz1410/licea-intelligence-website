// =====================================================
// LICEA INTELLIGENCE GROUP - INTERACTIVE SCRIPTS
// =====================================================

// =====================================================
// NAVBAR SCROLL EFFECT
// =====================================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// =====================================================
// MOBILE MENU TOGGLE
// =====================================================
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// =====================================================
// SMOOTH SCROLL
// =====================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =====================================================
// ANIMATED COUNTER FOR STATS
// =====================================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = Math.round(target);
            clearInterval(timer);
        } else {
            element.textContent = Math.round(current);
        }
    }, 16);
}

// =====================================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// =====================================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Trigger counter animation for stats
            if (entry.target.classList.contains('stat-number')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }

            // Trigger service card animations
            if (entry.target.classList.contains('service-card')) {
                entry.target.style.opacity = '1';
                observer.unobserve(entry.target);
            }
        }
    });
}, observerOptions);

// Observe stat numbers
document.querySelectorAll('.stat-number').forEach(stat => {
    observer.observe(stat);
});

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    observer.observe(card);
});

// Observe resultado cards
document.querySelectorAll('.resultado-card').forEach(card => {
    observer.observe(card);
});

// =====================================================
// FORM HANDLING
// =====================================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        // Get submit button
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.textContent;

        // Disable button and show loading state
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
        submitButton.style.opacity = '0.6';
        submitButton.style.cursor = 'not-allowed';

        // Get form data
        const formData = {
            nombre: document.getElementById('nombre').value,
            empresa: document.getElementById('empresa').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value,
            mensaje: document.getElementById('mensaje').value,
            fecha: new Date().toISOString(),
            origen: 'Sitio Web - Licea Intelligence Group'
        };

        // Webhook URL
        const webhookURL = 'https://n8ndiegolicea-n8n.p2ur9k.easypanel.host/webhook/dac06674-5eb6-4f34-875d-a790f719a90e';

        try {
            // Send data to n8n webhook
            console.log('📤 Enviando datos al webhook:', formData);
            console.log('🌐 URL del webhook:', webhookURL);

            const response = await fetch(webhookURL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            console.log('📥 Respuesta recibida:', {
                status: response.status,
                statusText: response.statusText,
                ok: response.ok,
                headers: Object.fromEntries(response.headers.entries())
            });

            if (response.ok) {
                // Try to parse response
                let responseData;
                try {
                    responseData = await response.json();
                    console.log('✅ Datos de respuesta:', responseData);
                } catch (e) {
                    console.log('⚠️ Respuesta no es JSON, pero fue exitosa');
                }

                // Success
                console.log('✅ Formulario enviado exitosamente');

                // Show success message
                showFormMessage('success', '¡Gracias por tu interés! Nos pondremos en contacto contigo pronto.');

                // Reset form
                contactForm.reset();
            } else {
                // Error response from server
                const errorText = await response.text();
                console.error('❌ Error del servidor:', {
                    status: response.status,
                    statusText: response.statusText,
                    body: errorText
                });
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }

        } catch (error) {
            // Handle errors
            console.error('❌ Error al enviar formulario:', error);
            console.error('📋 Detalles del error:', {
                name: error.name,
                message: error.message,
                stack: error.stack
            });

            showFormMessage('error', 'Hubo un problema al enviar tu solicitud. Por favor, intenta nuevamente o contáctanos directamente a ventas@liceaintelgroup.com');
        } finally {
            // Re-enable button
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
            submitButton.style.opacity = '1';
            submitButton.style.cursor = 'pointer';
        }
    });
}

// =====================================================
// FORM MESSAGE DISPLAY
// =====================================================
function showFormMessage(type, message) {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message form-message-${type}`;
    messageDiv.textContent = message;

    // Style the message
    messageDiv.style.padding = '16px';
    messageDiv.style.marginTop = '16px';
    messageDiv.style.borderRadius = '4px';
    messageDiv.style.fontSize = '0.9375rem';
    messageDiv.style.fontWeight = '500';
    messageDiv.style.textAlign = 'center';
    messageDiv.style.animation = 'fade-in-up 0.3s ease';

    if (type === 'success') {
        messageDiv.style.backgroundColor = '#D1FAE5';
        messageDiv.style.color = '#065F46';
        messageDiv.style.border = '1px solid #10B981';
    } else {
        messageDiv.style.backgroundColor = '#FEE2E2';
        messageDiv.style.color = '#991B1B';
        messageDiv.style.border = '1px solid #DC2626';
    }

    // Insert message after form
    contactForm.appendChild(messageDiv);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        messageDiv.style.transition = 'opacity 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 5000);
}

// =====================================================
// FORM VALIDATION
// =====================================================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', function () {
        if (this.value.trim() === '' && this.hasAttribute('required')) {
            this.style.borderColor = '#DC2626';
        } else {
            this.style.borderColor = '';
        }
    });

    input.addEventListener('focus', function () {
        this.style.borderColor = '';
    });
});

// =====================================================
// SVG ANIMATIONS
// =====================================================
const heroSvg = document.querySelector('.hero-svg');

if (heroSvg) {
    // Add subtle animation to SVG elements
    const rotateElements = heroSvg.querySelectorAll('.rotate-element');
    const floatElements = heroSvg.querySelectorAll('.float-element');

    // These animations are handled by CSS, but we can add interactive effects here
    heroSvg.addEventListener('mousemove', (e) => {
        const rect = heroSvg.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        rotateElements.forEach(el => {
            el.style.transform = `rotate(${x * 10}deg)`;
        });
    });

    heroSvg.addEventListener('mouseleave', () => {
        rotateElements.forEach(el => {
            el.style.transform = '';
        });
    });
}

// =====================================================
// PAGE LOAD ANIMATIONS
// =====================================================
window.addEventListener('load', () => {
    // Add loaded class to body for any CSS animations
    document.body.classList.add('loaded');

    // Trigger hero animations
    const heroElements = document.querySelectorAll('.hero-title, .hero-subtitle, .hero-cta');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
        }, index * 100);
    });
});

// =====================================================
// DEBOUNCE UTILITY
// =====================================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// =====================================================
// RESIZE HANDLER
// =====================================================
const handleResize = debounce(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth >= 768) {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    }
}, 250);

window.addEventListener('resize', handleResize);

// =====================================================
// CONSOLE MESSAGE
// =====================================================
console.log('%c🦁 Licea Intelligence Group', 'font-size: 20px; font-weight: bold; color: #001A33;');
console.log('%cEcosistemas de IA para Inmobiliarias', 'font-size: 14px; color: #003A66;');
console.log('%c© 2026 Todos los derechos reservados', 'font-size: 12px; color: #5A6C7D;');
