const navigation = document.querySelector('.navigation');
const menuButton = document.querySelector('.menu-toggle');

// START: shared ProJenius navigation for every public page.
if (navigation) {
  const siteBaseUrl = new URL('.', document.currentScript?.src || window.location.href);
  const navUrl = path => new URL(path, siteBaseUrl).href;
  navigation.innerHTML = `
    <a href="${navUrl('index.html')}">Home</a>
    <a href="${navUrl('about/index.html')}">About</a>
    <div class="nav-dropdown"><button class="nav-dropdown__toggle" type="button" aria-expanded="false">Solutions <span aria-hidden="true">⌄</span></button><div class="nav-dropdown__menu"><a href="${navUrl('services/index.html')}">All services</a><a href="${navUrl('services/development/index.html')}">Software Development</a><a href="${navUrl('services/hardware-embedded-systems/index.html')}">Hardware &amp; Embedded Systems</a><a href="${navUrl('services/pcb-design-fabrication/index.html')}">PCB Design &amp; Fabrication</a><a href="${navUrl('services/rapid-prototyping/index.html')}">Rapid Prototyping</a></div></div>
    <div class="nav-dropdown"><button class="nav-dropdown__toggle" type="button" aria-expanded="false">Learning <span aria-hidden="true">⌄</span></button><div class="nav-dropdown__menu"><a href="${navUrl('learning.html')}">Learning &amp; Development</a><a href="${navUrl('services/courses/index.html')}">Courses</a><a href="${navUrl('services/internship/index.html')}">Internships</a><a href="${navUrl('workshop/index.html')}">Workshops</a><a href="${navUrl('services/career-guidance/index.html')}">Career Guidance</a></div></div>
    <a href="${navUrl('products/index.html')}">Products</a>
    <a href="${navUrl('projects.html')}">Projects</a>
    <a href="${navUrl('startup-and-innovation/index.html')}">Startup</a>
    <a href="${navUrl('news-insights/index.html')}">Insights</a>
    <a href="${navUrl('contact/index.html')}">Contact</a>`;

  const currentPath = new URL(window.location.href).pathname.replace(/\/$/, '/index.html');
  navigation.querySelectorAll('a').forEach(link => {
    if (new URL(link.href).pathname === currentPath) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });
  navigation.querySelectorAll('.nav-dropdown').forEach(dropdown => {
    const isCurrent = [...dropdown.querySelectorAll('a')].some(link => new URL(link.href).pathname === currentPath);
    if (isCurrent) dropdown.querySelector('.nav-dropdown__toggle')?.classList.add('active');
  });
}
// END: shared ProJenius navigation for every public page.

menuButton?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

navigation?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

// START: accessible click controls for the Solutions and Learning navigation menus.
navigation?.querySelectorAll('.nav-dropdown__toggle').forEach(toggle => {
  toggle.addEventListener('click', () => {
    const dropdown = toggle.closest('.nav-dropdown');
    const isOpening = !dropdown.classList.contains('open');
    navigation.querySelectorAll('.nav-dropdown').forEach(item => {
      item.classList.remove('open');
      item.querySelector('.nav-dropdown__toggle')?.setAttribute('aria-expanded', 'false');
    });
    if (isOpening) {
      dropdown.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
    }
  });
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  navigation?.querySelectorAll('.nav-dropdown.open').forEach(dropdown => {
    dropdown.classList.remove('open');
    dropdown.querySelector('.nav-dropdown__toggle')?.setAttribute('aria-expanded', 'false');
  });
});
// END: accessible click controls for the Solutions and Learning navigation menus.
// START: show the navbar for five seconds after upward scrolling.
const scrollHeader = document.querySelector('.site-header');
let navbarHideTimer = null;
let previousScrollY = window.scrollY;

function showNavbarForFiveSeconds() {
  if (!scrollHeader) return;
  window.clearTimeout(navbarHideTimer);
  scrollHeader.classList.remove('nav-hidden');
  scrollHeader.classList.add('nav-shown');
  navbarHideTimer = window.setTimeout(() => {
    if (window.scrollY > 2 && !navigation?.classList.contains('open')) {
      scrollHeader.classList.remove('nav-shown');
      scrollHeader.classList.add('nav-hidden');
    }
  }, 5000);
}

window.addEventListener('scroll', () => {
  if (!scrollHeader) return;
  const currentScrollY = window.scrollY;
  if (currentScrollY <= 2) {
    window.clearTimeout(navbarHideTimer);
    scrollHeader.classList.remove('nav-hidden');
    scrollHeader.classList.add('nav-shown');
  } else if (currentScrollY < previousScrollY - 2) {
    showNavbarForFiveSeconds();
  } else if (currentScrollY > previousScrollY + 2 && !navigation?.classList.contains('open')) {
    window.clearTimeout(navbarHideTimer);
    scrollHeader.classList.remove('nav-shown');
    scrollHeader.classList.add('nav-hidden');
  }
  previousScrollY = currentScrollY;
}, {passive:true});
// END: show the navbar for five seconds after upward scrolling.
// START: ProJenius-style reveal-on-scroll motion across page sections and cards.
function initializePageRevealMotion() {
  const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const revealSelector = '.hero-copy,.hero-art,.hero-proof,.section-heading,.intro-copy,.inner-page > section,.expanded-hero__copy,.expanded-hero__media,.expanded-intro,.expanded-section,.expanded-card,.expanded-steps li,.inner-services article,.learning-list>a,.contact-details article,.update-card,.recognition-card,.page-hero-mark';
  const revealItems = [...document.querySelectorAll(revealSelector)];
  revealItems.forEach((item, index) => {
    item.dataset.reveal = '';
    const siblings = item.parentElement ? [...item.parentElement.querySelectorAll(revealSelector)].filter(node => node.parentElement === item.parentElement) : [];
    item.style.setProperty('--page-reveal-delay', `${Math.min(siblings.indexOf(item), 4) * 70}ms`);
  });
  if (prefersReducedMotion) {
    revealItems.forEach(item => { item.dataset.revealed = 'true'; });
    return;
  }
  document.documentElement.classList.add('page-motion-ready');
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(item => { item.dataset.revealed = 'true'; });
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && (entry.intersectionRatio >= .15 || entry.intersectionRect.height >= 160)) {
        entry.target.dataset.revealed = 'true';
      } else if (!entry.isIntersecting) {
        delete entry.target.dataset.revealed;
      }
    });
  }, {threshold:[0,.15,.3],rootMargin:'0px 0px -6% 0px'});
  revealItems.forEach(item => observer.observe(item));
}
initializePageRevealMotion();
// END: ProJenius-style reveal-on-scroll motion across page sections and cards.
const products = [
  {
    category: 'SMARTER AGRICULTURE',
    title: 'Groundnut-to-Peanut Processing & Sorting',
    description: 'A complete processing solution to separate, sort, grade and measure groundnuts with precision.'
  },
  {
    category: 'CONNECTED SOLUTIONS',
    title: 'ProJenius IoT Learning Kit',
    description: 'A practical kit that helps students explore sensors, microcontrollers, connectivity and automation.'
  }
];
let productIndex = 0;
document.querySelectorAll('.slider-arrow').forEach(button => {
  button.addEventListener('click', () => {
    productIndex = (productIndex + Number(button.dataset.dir) + products.length) % products.length;
    const product = products[productIndex];
    document.querySelector('#product-category').textContent = product.category;
    document.querySelector('#product-title').textContent = product.title;
    document.querySelector('#product-desc').textContent = product.description;
    document.querySelector('#product-count').innerHTML = `0${productIndex + 1} <i>/ 02</i>`;
    const productImage = document.querySelector('#product-image');
    if (productImage) {
      productImage.src = productIndex === 0
        ? 'assets/projenius/Products_1-BjnRCQbm.webp'
        : 'assets/projenius/Products_2-DzTAoYQx.webp';
      productImage.alt = productIndex === 0
        ? 'ProJenius groundnut processing and grading machine'
        : 'ProJenius IoT learning kit';
    }
    document.querySelector('.product-visual').classList.toggle('kit-product', productIndex === 1);
  });
});

// START: homepage hero image carousel with pause-on-hover and manual controls.
function initializeHomeHeroCarousel() {
  const hero = document.querySelector('.hero-image');
  const image = hero?.querySelector('.hero-photo');
  if (!hero || !image) return;
  const slides = [
    {src:'assets/projenius/HomeHero_1-plYQBgZB.webp',alt:'ProJenius innovation workspace and product design wall',caption:'Ideas take shape in the studio.'},
    {src:'assets/projenius/HomeHero_2-B0OuWm2W.webp',alt:'ProJenius team at a product innovation event',caption:'People and ideas move forward together.'},
    {src:'assets/projenius/HomeHero_3-DlzngEHb.webp',alt:'Students and mentors working together on a technology prototype',caption:'From concept to creation.'},
    {src:'assets/projenius/HomeHero_4-BZCEDUTw.webp',alt:'ProJenius product prototype at an engineering exhibition',caption:'Engineering real-world solutions.'},
    {src:'assets/projenius/HomeHero_5-BpXJkoba.webp',alt:'ProJenius mentors reviewing a practical product idea',caption:'Working toward a useful product.'}
  ];
  let currentSlide = Math.max(0, slides.findIndex(slide => image.getAttribute('src')?.endsWith(slide.src.split('/').pop())));
  const captionCount = hero.querySelector('.image-caption span');
  const captionTitle = hero.querySelector('.image-caption strong');
  const controls = document.createElement('div');
  controls.className = 'hero-photo-controls';
  controls.setAttribute('aria-label', 'Homepage photo carousel');
  const previous = document.createElement('button');
  previous.type = 'button';
  previous.className = 'hero-photo-controls__arrow';
  previous.setAttribute('aria-label', 'Previous homepage photo');
  previous.textContent = '‹';
  const dots = slides.map((slide, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hero-photo-controls__dot';
    button.setAttribute('aria-label', `Show photo ${index + 1}: ${slide.alt}`);
    button.addEventListener('click', () => showSlide(index));
    controls.append(button);
    return button;
  });
  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'hero-photo-controls__arrow';
  next.setAttribute('aria-label', 'Next homepage photo');
  next.textContent = '›';
  controls.prepend(previous);
  controls.append(next);
  hero.append(controls);
  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    image.classList.add('hero-photo--changing');
    window.setTimeout(() => {
      image.src = slides[currentSlide].src;
      image.alt = slides[currentSlide].alt;
      if (captionCount) captionCount.textContent = `${String(currentSlide + 1).padStart(2, '0')} — 05`;
      if (captionTitle) captionTitle.textContent = slides[currentSlide].caption;
      image.classList.remove('hero-photo--changing');
    }, 160);
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle('is-active', dotIndex === currentSlide);
      dot.setAttribute('aria-current', dotIndex === currentSlide ? 'true' : 'false');
    });
  }
  previous.addEventListener('click', () => showSlide(currentSlide - 1));
  next.addEventListener('click', () => showSlide(currentSlide + 1));
  showSlide(currentSlide);
  let autoplay = null;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const startAutoplay = () => {
    if (reducedMotion || autoplay || document.hidden) return;
    autoplay = window.setInterval(() => showSlide(currentSlide + 1), 5600);
  };
  const stopAutoplay = () => { window.clearInterval(autoplay); autoplay = null; };
  hero.addEventListener('mouseenter', stopAutoplay);
  hero.addEventListener('mouseleave', startAutoplay);
  hero.addEventListener('focusin', stopAutoplay);
  hero.addEventListener('focusout', startAutoplay);
  document.addEventListener('visibilitychange', () => document.hidden ? stopAutoplay() : startAutoplay());
  startAutoplay();
}
initializeHomeHeroCarousel();
// END: homepage hero image carousel with pause-on-hover and manual controls.
// Reveals only highlighted heading phrases when they enter the viewport.
function revealHighlightedLine(line) {
  if (line.dataset.revealComplete) return;
  const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  const totalCharacters = textNodes.reduce((total, node) => total + node.nodeValue.length, 0);
  const accessibleLabel = textNodes.map(node => node.nodeValue).join('').replace(/\s+/g, ' ').trim();
  line.setAttribute('role', 'text');
  line.setAttribute('aria-label', accessibleLabel);
  line.dataset.revealComplete = 'true';

  let characterIndex = 0;
  textNodes.forEach(node => {
    const fragment = document.createDocumentFragment();
    Array.from(node.nodeValue).forEach(character => {
      const letter = document.createElement('span');
      letter.dataset.revealChar = '';
      letter.setAttribute('aria-hidden', 'true');
      letter.style.setProperty('--reveal-delay', `${(3.7 * characterIndex) / Math.max(1, totalCharacters - 1)}s`);
      letter.textContent = character;
      fragment.append(letter);
      characterIndex += 1;
    });
    node.replaceWith(fragment);
  });
}

// Starts the reveal immediately for each phrase marked in the page markup.
function animateHighlightedPhrases() {
  const lines = document.querySelectorAll('[data-reveal-line]');
  lines.forEach(revealHighlightedLine);
}

// Adds a fixed WhatsApp shortcut that opens a chat with the supplied number.
function addWhatsAppShortcut() {
  if (document.querySelector('[data-floating-whatsapp]')) return;
  const link = document.createElement('a');
  link.dataset.floatingWhatsapp = '';
  link.href = 'https://wa.me/917339600429';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', 'Chat with me on WhatsApp');
  link.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.1A12.7 12.7 0 0 0 5.2 22.5L3.5 29l6.7-1.7A12.9 12.9 0 1 0 16 3.1Zm0 23.3a10.4 10.4 0 0 1-5.3-1.5l-.4-.2-4 .9 1.1-3.9-.3-.4A10.5 10.5 0 1 1 16 26.4Zm5.8-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.2-.4.2-.7.1a8.5 8.5 0 0 1-2.5-1.5 9.2 9.2 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.7l.5-.5.3-.6c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.9 1.2 3.3 1.4 3.5a12.4 12.4 0 0 0 4.8 4.2c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.2-.3-.5-.4Z"/></svg>';
  document.body.append(link);
}

// Opens Gmail with the visitor's enquiry addressed to ProJenius.
const inquiryForm = document.querySelector('[data-inquiry-form]');
if (inquiryForm) {
  inquiryForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(inquiryForm);
    const visitorName = formData.get('visitorName').trim();
    const visitorEmail = formData.get('visitorEmail').trim();
    const topic = formData.get('topic').trim();
    const message = formData.get('visitorMessage').trim();
    const subject = encodeURIComponent(`Website enquiry: ${topic}`);
    const body = encodeURIComponent(`Name: ${visitorName}\nEmail: ${visitorEmail}\nTopic: ${topic}\n\nMessage:\n${message}`);
    const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=divavv15%40gmail.com&su=${subject}&body=${body}`;
    window.open(gmailCompose, '_blank', 'noopener,noreferrer');
  });
}
animateHighlightedPhrases();
addWhatsAppShortcut();
