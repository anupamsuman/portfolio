/* ========================
   CUSTOM CURSOR
======================== */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');

let mx = 0, my = 0;
let rx = 0, ry = 0;

document.addEventListener('mousemove', function(e) {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.transform = 'translate(' + (mx - 6) + 'px, ' + (my - 6) + 'px)';
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = 'translate(' + (rx - 18) + 'px, ' + (ry - 18) + 'px)';
  requestAnimationFrame(animateRing);
}
animateRing();

/* Cursor grows on hover of interactive elements */
document.querySelectorAll('a, button, .skill-card, .project-card').forEach(function(el) {
  el.addEventListener('mouseenter', function() {
    cursor.style.transform += ' scale(2)';
    ring.style.opacity = '1';
    ring.style.borderColor = 'var(--accent2)';
  });
  el.addEventListener('mouseleave', function() {
    ring.style.opacity = '0.5';
    ring.style.borderColor = 'var(--accent)';
  });
});

/* ========================
   GLOW ORB FOLLOW MOUSE
======================== */
const orb = document.getElementById('orb');

document.addEventListener('mousemove', function(e) {
  orb.style.left = (e.clientX - 250) + 'px';
  orb.style.top  = (e.clientY - 250) + 'px';
});

/* ========================
   TYPING ANIMATION
======================== */
const words = ['Web Developer', 'Data Enthusiast'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typedEl = document.getElementById('typed-text');

function type() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    charIndex++;
    typedEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    charIndex--;
    typedEl.textContent = currentWord.slice(0, charIndex);

    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(type, isDeleting ? 60 : 100);
}

type();

/* ========================
   SCROLL REVEAL
======================== */
const revealObserver = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(function(el) {
  revealObserver.observe(el);
});

/* ========================
   ACTIVE NAV HIGHLIGHT
======================== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', function() {
  let current = '';

  sections.forEach(function(section) {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(function(link) {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = 'var(--text)';
    }
  });
});
