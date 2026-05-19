// ====== DRAWER TOGGLE ======
const drawerToggle = document.getElementById('drawerToggle');
const drawer = document.getElementById('drawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const drawerLinks = document.querySelectorAll('.q-drawer-link');

drawerToggle.addEventListener('click', () => {
  drawer.classList.toggle('open');
  drawerOverlay.classList.toggle('open');
});

drawerOverlay.addEventListener('click', () => {
  drawer.classList.remove('open');
  drawerOverlay.classList.remove('open');
});

drawerLinks.forEach(link => {
  link.addEventListener('click', () => {
    drawer.classList.remove('open');
    drawerOverlay.classList.remove('open');
  });
});

// ====== HEADER SCROLL ======
const header = document.getElementById('header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 100) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  lastScroll = currentScroll;
});

// ====== ACTIVE TAB ======
const tabs = document.querySelectorAll('.q-tab');
const sections = document.querySelectorAll('section[id]');

function updateActiveTab() {
  const scrollY = window.pageYOffset;
  
  sections.forEach(section => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    
    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      tabs.forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('href') === `#${sectionId}`) {
          tab.classList.add('active');
        }
      });
      
      drawerLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveTab);

// ====== SMOOTH SCROLL ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 72;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

// ====== COUNTER ANIMATION ======
const statNums = document.querySelectorAll('.q-stat-num');
let animated = false;

function animateCounters() {
  if (animated) return;
  
  const statsSection = document.querySelector('.q-stats');
  const rect = statsSection.getBoundingClientRect();
  
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    animated = true;
    
    statNums.forEach(num => {
      const target = parseInt(num.getAttribute('data-count'));
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;
      
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          num.textContent = target + (target === 100 ? '%' : '+');
          clearInterval(timer);
        } else {
          num.textContent = Math.floor(current) + (target === 100 ? '%' : '+');
        }
      }, 16);
    });
  }
}

window.addEventListener('scroll', animateCounters);
animateCounters();

// ====== INTERSECTION OBSERVER (Fade In) ======
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Observe cards
const cards = document.querySelectorAll('.q-service-card, .q-gallery-card, .q-team-card, .q-testi-card, .q-contact-card, .q-vm-card');
cards.forEach(card => {
  card.classList.add('q-fade-in');
  observer.observe(card);
});

// ====== CONTACT FORM ======
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    subject: formData.get('subject'),
    message: formData.get('message')
  };
  
  // Simulate submission
  alert(`Terima kasih ${data.name}!\n\nPesan Anda telah diterima. Tim kami akan menghubungi Anda segera melalui ${data.email} atau ${data.phone}.`);
  
  contactForm.reset();
  
  // In production, send to backend:
  // fetch('/api/contact', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(data)
  // });
});

// ====== INIT ======
console.log('MI Nahdlatul Ulama Sragen - Material Design loaded');
