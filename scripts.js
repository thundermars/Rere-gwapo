// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = navMenu.querySelectorAll('a');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// Smooth scroll to section and close menu
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    // Close mobile menu
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    
    // Smooth scroll to target
    targetSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  }
});

// Contact Form Validation
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  // Clear previous errors
  document.querySelectorAll('.form-group').forEach(group => {
    group.classList.remove('error');
  });
  
  let isValid = true;
  
  // Validate name
  const name = document.getElementById('name');
  if (name.value.trim() === '') {
    name.closest('.form-group').classList.add('error');
    isValid = false;
  }
  
  // Validate email
  const email = document.getElementById('email');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.value.trim())) {
    email.closest('.form-group').classList.add('error');
    isValid = false;
  }
  
  // Validate message
  const message = document.getElementById('message');
  if (message.value.trim() === '') {
    message.closest('.form-group').classList.add('error');
    isValid = false;
  }
  
  // If all validations pass
  if (isValid) {
    const successMessage = document.getElementById('successMessage');
    successMessage.classList.add('show');
    
    // Reset form
    this.reset();
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      successMessage.classList.remove('show');
    }, 5000);
  }
});

// Remove error styling on input
document.querySelectorAll('input, textarea').forEach(field => {
  field.addEventListener('input', function() {
    this.closest('.form-group').classList.remove('error');
  });
});