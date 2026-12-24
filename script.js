const navigation = document.querySelector('.navigation');
const menuButton = document.querySelector('.menu-toggle');

// START: shared ProJenius navigation for every public page.
if (navigation) {
  navigation.innerHTML = `
    <a href="index.html">Home</a>
    <a href="about/index.html">About</a>
    <div class="nav-dropdown"><button class="nav-dropdown__toggle" type="button" aria-expanded="false">Solutions <span aria-hidden="true">⌄</span></button><div class="nav-dropdown__menu"><a href="services/index.html">All services</a><a href="services/development/index.html">Software Development</a><a href="services/hardware-embedded-systems/index.html">Hardware &amp; Embedded Systems</a><a href="services/pcb-design-fabrication/index.html">PCB Design &amp; Fabrication</a><a href="services/rapid-prototyping/index.html">Rapid Prototyping</a></div></div>
    <div class="nav-dropdown"><button class="nav-dropdown__toggle" type="button" aria-expanded="false">Learning <span aria-hidden="true">⌄</span></button><div class="nav-dropdown__menu"><a href="learning.html">Learning &amp; Development</a><a href="services/courses/index.html">Courses</a><a href="services/internship/index.html">Internships</a><a href="workshop/index.html">Workshops</a><a href="services/career-guidance/index.html">Career Guidance</a></div></div>
    <a href="products/index.html">Products</a>
    <a href="projects.html">Projects</a>
    <a href="startup-and-innovation/index.html">Startup</a>
    <a href="news-insights/index.html">Insights</a>
    <a href="contact/index.html">Contact</a>`;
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
