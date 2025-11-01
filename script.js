document.addEventListener('DOMContentLoaded', () => {
  // 1. Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 2. Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });

  // 3. On-scroll animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.animate-in').forEach(el => {
    observer.observe(el);
  });

  // 4. Form submission
  const form = document.getElementById('registrationForm');
  const formMessage = document.getElementById('formMessage');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Basic validation
    const name = form.querySelector('[name="childName"]').value;
    const age = form.querySelector('[name="age"]').value;
    const phone = form.querySelector('[name="phone"]').value;

    if (!name || !age || !phone) {
      formMessage.textContent = 'Please fill in all required fields.';
      formMessage.style.color = '#c0392b';
      return;
    }

    // Simulate submission
    formMessage.textContent = 'Thank you! Your registration is submitted.';
    formMessage.style.color = 'var(--green)';
    form.reset();

    setTimeout(() => {
      formMessage.textContent = '';
    }, 5000);
  });
});