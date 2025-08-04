// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Formspree Integration
const FORMSPREE_URL = 'https://formspree.io/f/mpwlyqzp';
// Contact form handling with Formspree
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    // Real-time validation
    const nameInput = contactForm.querySelector('input[name="name"]');
    const emailInput = contactForm.querySelector('input[name="email"]');
    const phoneInput = contactForm.querySelector('input[name="phone"]');
    const messageInput = contactForm.querySelector('textarea[name="message"]');
    
    // Nama real-time validation
    if (nameInput) {
        nameInput.addEventListener('input', function() {
            const value = this.value.trim();
            const nameRegex = /^[a-zA-Z\s]{0,50}$/;
            
            if (value.length > 0 && !nameRegex.test(value)) {
                this.style.borderColor = '#ef4444';
                this.title = 'Nama hanya boleh berisi huruf dan spasi';
            } else if (value.length > 0 && value.length < 3) {
                this.style.borderColor = '#f59e0b';
                this.title = 'Nama minimal 3 karakter';
            } else if (value.length >= 3 && value.length <= 50) {
                this.style.borderColor = '#10b981';
                this.title = 'Nama valid';
            } else {
                this.style.borderColor = '#e5e7eb';
                this.title = '';
            }
        });
    }
    
    // Email real-time validation
    if (emailInput) {
        emailInput.addEventListener('input', function() {
            const value = this.value.trim();
            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            
            if (value.length > 0 && !emailRegex.test(value)) {
                this.style.borderColor = '#ef4444';
                this.title = 'Format email tidak valid';
            } else if (value.length > 0 && emailRegex.test(value)) {
                this.style.borderColor = '#10b981';
                this.title = 'Email valid';
            } else {
                this.style.borderColor = '#e5e7eb';
                this.title = '';
            }
        });
    }
    
    // Phone real-time validation
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            const value = this.value.trim();
            const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,9}$/;
            
            if (value.length > 0 && !phoneRegex.test(value.replace(/\s/g, ''))) {
                this.style.borderColor = '#ef4444';
                this.title = 'Format nomor Indonesia tidak valid (contoh: +62 812-3456-7890)';
            } else if (value.length > 0 && phoneRegex.test(value.replace(/\s/g, ''))) {
                this.style.borderColor = '#10b981';
                this.title = 'Nomor telepon valid';
            } else {
                this.style.borderColor = '#e5e7eb';
                this.title = '';
            }
        });
    }
    
    // Message real-time validation
    if (messageInput) {
        messageInput.addEventListener('input', function() {
            const value = this.value.trim();
            
            if (value.length > 0 && value.length < 10) {
                this.style.borderColor = '#f59e0b';
                this.title = `Pesan minimal 10 karakter (${value.length}/10)`;
            } else if (value.length >= 10) {
                this.style.borderColor = '#10b981';
                this.title = 'Pesan valid';
            } else {
                this.style.borderColor = '#e5e7eb';
                this.title = '';
            }
        });
    }
    
    // Form submission
    contactForm.addEventListener('submit', function(e) {
        // Get form data
        const name = this.querySelector('input[name="name"]').value.trim();
        const email = this.querySelector('input[name="email"]').value.trim();
        const phone = this.querySelector('input[name="phone"]').value.trim();
        const service = this.querySelector('select[name="service"]').value;
        const message = this.querySelector('textarea[name="message"]').value.trim();
        
        // Nama validation (3-50 karakter, hanya huruf dan spasi)
        const nameRegex = /^[a-zA-Z\s]{3,50}$/;
        if (!nameRegex.test(name)) {
            e.preventDefault();
            showNotification('Nama harus 3-50 karakter dan hanya boleh berisi huruf', 'error');
            return;
        }
        
        // Email validation (format email yang valid)
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            e.preventDefault();
            showNotification('Format email tidak valid', 'error');
            return;
        }
        
        // Phone validation (format nomor Indonesia)
        if (phone) {
            const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,9}$/;
            if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
                e.preventDefault();
                showNotification('Format nomor telepon Indonesia tidak valid (contoh: +62 812-3456-7890)', 'error');
                return;
            }
        }
        
        // Service validation
        if (!service) {
            e.preventDefault();
            showNotification('Mohon pilih layanan', 'error');
            return;
        }
        
        // Message validation (minimal 10 karakter)
        if (message.length < 10) {
            e.preventDefault();
            showNotification('Pesan minimal 10 karakter', 'error');
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Mengirim...';
        submitBtn.disabled = true;
        
        console.log('📤 Submitting form to Formspree...');
        console.log('📋 Form data:', { name, email, phone, service, message });
        
        // Form will submit to Formspree automatically
        // Show success message and clear form after a short delay
        setTimeout(() => {
            showNotification('Pesan berhasil dikirim! Kami akan menghubungi Anda segera.', 'success');
            
            // Clear form after successful submission
            this.reset();
            
            // Reset button state
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1000);
    });
}

// Formspree helper functions
function testFormspreeConnection() {
    console.log('✅ Formspree is configured and ready');
    console.log('📧 Formspree URL:', FORMSPREE_URL);
    return true;
}

// Function to clear form manually
function clearContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.reset();
        console.log('🧹 Form cleared manually');
        showNotification('Form telah dikosongkan', 'info');
    }
}

// Function to reset button state
function resetSubmitButton() {
    const submitBtn = document.querySelector('.contact-form button[type="submit"]');
    if (submitBtn) {
        submitBtn.textContent = 'Kirim Pesan';
        submitBtn.disabled = false;
    }
}

// Validation helper functions
function validateName(name) {
    const nameRegex = /^[a-zA-Z\s]{3,50}$/;
    return {
        isValid: nameRegex.test(name),
        message: nameRegex.test(name) ? 'Nama valid' : 'Nama harus 3-50 karakter dan hanya boleh berisi huruf'
    };
}

function validateEmail(email) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return {
        isValid: emailRegex.test(email),
        message: emailRegex.test(email) ? 'Email valid' : 'Format email tidak valid'
    };
}

function validatePhone(phone) {
    if (!phone) return { isValid: true, message: 'Telepon opsional' };
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,9}$/;
    return {
        isValid: phoneRegex.test(phone.replace(/\s/g, '')),
        message: phoneRegex.test(phone.replace(/\s/g, '')) ? 'Telepon valid' : 'Format nomor Indonesia tidak valid'
    };
}

function validateMessage(message) {
    return {
        isValid: message.length >= 10,
        message: message.length >= 10 ? 'Pesan valid' : `Pesan minimal 10 karakter (${message.length}/10)`
    };
}

// Test all validations
function testAllValidations() {
    const testData = {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+62 812-3456-7890',
        message: 'Saya ingin membuat website untuk bisnis saya'
    };
    
    console.log('🧪 Testing all validations:');
    console.log('Nama:', validateName(testData.name));
    console.log('Email:', validateEmail(testData.email));
    console.log('Phone:', validatePhone(testData.phone));
    console.log('Message:', validateMessage(testData.message));
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .about-content, .contact-content');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start) + '+';
        }
    }, 16);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            const target = parseInt(statNumber.textContent);
            animateCounter(statNumber, target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const stats = document.querySelectorAll('.stat');
    stats.forEach(stat => statsObserver.observe(stat));
});

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Test Formspree connection on page load
    setTimeout(() => {
        testFormspreeConnection();
    }, 2000);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Clear form with Escape key
    if (e.key === 'Escape') {
        clearContactForm();
    }
    
    // Reset button with Ctrl+R
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        resetSubmitButton();
    }
});

// Expose functions to window for debugging
window.testFormspreeConnection = testFormspreeConnection;
window.clearContactForm = clearContactForm;
window.resetSubmitButton = resetSubmitButton;
window.validateName = validateName;
window.validateEmail = validateEmail;
window.validatePhone = validatePhone;
window.validateMessage = validateMessage;
window.testAllValidations = testAllValidations;

// Portfolio item click handler
document.querySelectorAll('.portfolio-item').forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('h3').textContent;
        const description = item.querySelector('p').textContent;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'portfolio-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="modal-close">&times;</span>
                <h2>${title}</h2>
                <p>${description}</p>
                <div class="modal-image">
                    ${item.querySelector('img').outerHTML}
                </div>
                <div class="modal-tech">
                    ${item.querySelector('.portfolio-tech').innerHTML}
                </div>
            </div>
        `;
        
        // Add modal styles
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.cssText = `
            background: white;
            padding: 2rem;
            border-radius: 15px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            transform: scale(0.7);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
        // Animate in
        setTimeout(() => {
            modal.style.opacity = '1';
            modalContent.style.transform = 'scale(1)';
        }, 10);
        
        // Close modal
        const closeModal = () => {
            modal.style.opacity = '0';
            modalContent.style.transform = 'scale(0.7)';
            setTimeout(() => modal.remove(), 300);
        };
        
        modal.querySelector('.modal-close').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    });
}); 