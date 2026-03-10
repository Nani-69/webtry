// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate__animated', 'animate__fadeInUp');
        }
    });
});

document.querySelectorAll('.card, .blockquote').forEach(el => {
    observer.observe(el);
});

// Contact form handling
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    this.reset();
});

// Dynamic calendar (simple example)
function updateCalendar() {
    const now = new Date();
    const month = now.toLocaleString('default', { month: 'long' });
    const year = now.getFullYear();
    document.querySelector('.calendar h6').textContent = `${month} ${year}`;
}

updateCalendar();

// Photo gallery modal (placeholder)
document.querySelector('.btn-gold').addEventListener('click', function(e) {
    if (e.target.textContent === 'View Photo Gallery') {
        alert('Photo gallery would open here. Add images and modal functionality.');
    }
});

// Parallax effect (simple)
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    document.querySelector('.hero-image').style.transform = `translateY(${rate}px)`;
});