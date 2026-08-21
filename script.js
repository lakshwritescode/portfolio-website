const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const revealItems = document.querySelectorAll('.reveal');
const scrollTopButton = document.querySelector('.scroll-top');
const form = document.getElementById('contact-form');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const sections = document.querySelectorAll('main section[id]');

const setActiveLink = () => {
  const offset = window.scrollY + 120;

  sections.forEach((section) => {
    const { id, offsetTop, offsetHeight } = section;
    const active = offset >= offsetTop && offset < offsetTop + offsetHeight;

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isMatch && active);
    });
  });
};

window.addEventListener('scroll', setActiveLink);
setActiveLink();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

if (scrollTopButton) {
  scrollTopButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

if (form) {
  const nameField = document.getElementById('name');
  const emailField = document.getElementById('email');
  const messageField = document.getElementById('message');
  const status = document.querySelector('.form-status');

  const validateField = (field) => {
    const group = field.closest('.field-group');
    const error = document.querySelector(`[data-error-for="${field.name}"]`);
    let message = '';

    if (!field.value.trim()) {
      message = 'This field is required.';
    } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
      message = 'Please enter a valid email address.';
    }

    group.classList.toggle('has-error', Boolean(message));
    if (error) {
      error.textContent = message;
    }

    return !message;
  };

  [nameField, emailField, messageField].forEach((field) => {
    if (!field) return;

    field.addEventListener('input', () => {
      if (field.value.trim()) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateField(nameField);
    const isEmailValid = validateField(emailField);
    const isMessageValid = validateField(messageField);

    if (!(isNameValid && isEmailValid && isMessageValid)) {
      if (status) {
        status.textContent = 'Please correct the highlighted fields and try again.';
        status.style.color = 'var(--color-error)';
      }
      return;
    }

    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();
    const mailtoSubject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    if (status) {
      status.textContent = 'Your message is ready to send. This form can be connected to a backend later.';
      status.style.color = 'var(--color-success)';
    }

    window.location.href = `mailto:your.email@example.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    form.reset();
  });
}
