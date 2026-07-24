function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

function submitBooking(event) {
  if (event) event.preventDefault();
  const submitButton = document.querySelector('.btn-book');

  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  if (!fname || !lname || !phone || !email || !service || !date || !time) {
    showToast('Please fill in all required fields.');
    return;
  }

  if (submitButton) {
    submitButton.classList.add('is-loading');
    submitButton.textContent = 'Sending request...';
  }

  setTimeout(() => {
    showToast(`Consultation request received, ${fname}! We'll confirm shortly.`);

    ['fname','lname','phone','email','service','date','time','message'].forEach(id => {
      const el = document.getElementById(id);
      if (el.tagName === 'SELECT') el.value = '';
      else el.value = '';
    });

    document.querySelectorAll('input[name="serviceChoice"]').forEach(input => {
      input.checked = false;
    });

    if (submitButton) {
      submitButton.classList.remove('is-loading');
      submitButton.textContent = 'Request Consultation';
    }
  }, 550);
}

const today = new Date().toISOString().split('T')[0];
document.getElementById('date').min = today;

document.querySelectorAll('input[name="serviceChoice"]').forEach(input => {
  input.addEventListener('change', () => {
    document.getElementById('service').value = input.value;
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });
}

document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    if (menuToggle && siteNav) {
      siteNav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    }
  });
});

document.querySelectorAll('.faq-list details').forEach(detail => {
  detail.addEventListener('toggle', () => {
    if (!detail.open) return;
    document.querySelectorAll('.faq-list details').forEach(other => {
      if (other !== detail) other.open = false;
    });
  });
});
