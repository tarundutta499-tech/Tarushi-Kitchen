// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        navbar.classList.remove('nav-scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetElement = document.querySelector(this.getAttribute('href'));
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// WhatsApp Integration functionality
function openWhatsApp(plan = "General Inquiry", price = null) {
    // Replace this with your actual WhatsApp number (include country code without + or 00)
    // E.g., for Indian number 9876543210, use "919876543210"
    const WHATSAPP_NUMBER = "919664143424";

    let message = `Hello Tarushi Kitchen! I am interested in your Pure Veg Tiffin Service in Greater Noida!`;

    if (plan !== "General Inquiry") {
        message = `Hello Tarushi Kitchen! I would like to order the *${plan}* (₹${price}/meal). Please let me know the next steps!`;
    }

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
}

// Add to cart buttons interaction
document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', function () {
        const btnOriginalText = this.innerHTML;
        this.innerHTML = '✓';
        this.style.background = '#10b981';
        this.style.borderColor = '#10b981';

        const plan = this.getAttribute('data-plan');
        const price = this.getAttribute('data-price');
        openWhatsApp(plan, price);

        setTimeout(() => {
            this.innerHTML = btnOriginalText;
            this.style.background = '';
            this.style.borderColor = '';
        }, 1500);
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply initial state for scroll animations and observe
document.querySelectorAll('.feature-card, .menu-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    observer.observe(el);
});
