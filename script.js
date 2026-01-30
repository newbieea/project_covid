// Handle section navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Get the section name
        const sectionName = this.getAttribute('data-section');
        
        // Remove active class from all sections and links
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(navLink => {
            navLink.classList.remove('active');
        });
        
        // Add active class to selected section and link
        document.getElementById(sectionName).classList.add('active');
        this.classList.add('active');
    });
});

// Helper function to scroll to section
function scrollToSection(sectionName) {
    const link = document.querySelector(`[data-section="${sectionName}"]`);
    if (link) {
        link.click();
    }
}

// Handle form submission
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // Validate form
    if (!name || !email || !message) {
        alert('Semua field harus diisi!');
        return;
    }
    
    // Show success message
    alert(`Terima kasih ${name}! Pesan Anda telah dikirim.\n\nKami akan menghubungi Anda di ${email} segera.`);
    
    // Reset form
    event.target.reset();
}

// Add scroll animation for elements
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

// Observe cards and content boxes
document.querySelectorAll('.card, .content-box, .symptom-item, .prevention-card, .contact-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(element);
});

// Update active link on page load
window.addEventListener('load', function() {
    // Make sure beranda section is active by default
    const berandaSection = document.getElementById('beranda');
    const berandaLink = document.querySelector('[data-section="beranda"]');
    
    if (berandaSection && berandaLink) {
        berandaSection.classList.add('active');
        berandaLink.classList.add('active');
    }
});

// Handle smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#beranda' && href !== '#informasi' && href !== '#gejala' && href !== '#pencegahan' && href !== '#kontak') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
