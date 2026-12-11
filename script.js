// The Daily Grind - minimal interactivity

document.addEventListener('DOMContentLoaded', function () {

  // --- mobile menu toggle ---
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  menuToggle.addEventListener('click', function () {
    nav.classList.toggle('nav-open');
    menuToggle.textContent = nav.classList.contains('nav-open') ? '✕' : '☰';
  });

  // close menu when a nav link is clicked
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function () {
      nav.classList.remove('nav-open');
      menuToggle.textContent = '☰';
    });
  });

  // --- smooth scrolling for nav links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // --- live open / closed status ---
  const contactContainer = document.querySelector('#contact .container');
  const statusBadge = document.createElement('div');
  statusBadge.classList.add('status-badge');
  contactContainer.prepend(statusBadge);

  function updateOpenStatus() {
    const hour = new Date().getHours();
    const isOpen = hour >= 7 && hour < 18;
    if (isOpen) {
      statusBadge.textContent = '🟢 Open now — come grab a coffee!';
      statusBadge.classList.add('open');
      statusBadge.classList.remove('closed');
    } else {
      statusBadge.textContent = '🔴 Closed — see you tomorrow at 7am!';
      statusBadge.classList.add('closed');
      statusBadge.classList.remove('open');
    }
  }

  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);
});
