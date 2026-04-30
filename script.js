// ============================================
//   ECOSTACKAI — WEBSITE SCRIPTS
// ============================================

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- REVEAL ON SCROLL ----
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children in the same parent
      const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
      let delay = 0;
      siblings.forEach(sib => {
        if (!sib.classList.contains('visible')) {
          sib.style.transitionDelay = delay + 'ms';
          delay += 80;
        }
      });
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => observer.observe(el));

// ---- FORM SUBMIT ----
function handleSubmit(e) {
  e.preventDefault();
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3800);
  e.target.reset();
}

// ---- MOBILE NAV (hamburger) ----
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const navLinks = document.querySelector('.nav-links');
  if (navLinks.style.display === 'flex') {
    navLinks.style.display = '';
    navLinks.style.position = '';
  } else {
    navLinks.style.display = 'flex';
    navLinks.style.flexDirection = 'column';
    navLinks.style.position = 'fixed';
    navLinks.style.top = '68px';
    navLinks.style.left = '0';
    navLinks.style.right = '0';
    navLinks.style.background = 'rgba(10,12,15,0.97)';
    navLinks.style.padding = '24px';
    navLinks.style.gap = '20px';
    navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.07)';
    navLinks.style.backdropFilter = 'blur(16px)';
    navLinks.style.zIndex = '999';
  }
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = '';
    navLinks.style.position = '';
  });
});

// ---- SMOOTH PIPE HOVER ----
document.querySelectorAll('.pipe-step').forEach(step => {
  step.addEventListener('mouseenter', () => {
    step.style.transform = 'scale(1.07)';
    step.style.transition = 'transform 0.25s ease';
  });
  step.addEventListener('mouseleave', () => {
    step.style.transform = 'scale(1)';
  });
});

// ---- ACTIVE NAV LINK ON SCROLL ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const top = section.offsetTop - 100;
    if (window.scrollY >= top) {
      current = section.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) {
      a.style.color = '#22c55e';
    }
  });
});

// ---- STAMP STATUS ANIMATION ----
// Animate CEMS status color subtly
const statusBadge = document.querySelector('.status-badge');
if (statusBadge) {
  let toggle = false;
  setInterval(() => {
    toggle = !toggle;
    statusBadge.style.color = toggle ? '#22c55e' : '#4ade80';
  }, 1800);
}

console.log('🌿 EcoStackAI Website Loaded — Building India\'s Green Future');
