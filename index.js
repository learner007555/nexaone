window.NEXAONE_FALLBACK_LOGO =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#C9144E"/>
        <stop offset="55%" stop-color="#8A0B31"/>
        <stop offset="100%" stop-color="#4B0419"/>
      </linearGradient>
      <linearGradient id="nGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FF8CC6"/>
        <stop offset="45%" stop-color="#EC2077"/>
        <stop offset="100%" stop-color="#9E1444"/>
      </linearGradient>
      <linearGradient id="nGrad2" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FFB8DC"/>
        <stop offset="100%" stop-color="#D61A6B"/>
      </linearGradient>
    </defs>
    <rect x="20" y="20" width="360" height="360" rx="82" fill="url(#bg)" stroke="#F43B8C" stroke-width="5"/>
    <path d="M120 265 V135 C120 118 138 112 150 125 L245 225 C255 236 270 228 270 212 V115 H310 V245 C310 262 292 268 280 255 L185 155 C175 144 160 152 160 168 V265 Z" fill="url(#nGrad)"/>
    <path d="M230 115 H270 V170 L230 145 Z" fill="url(#nGrad2)" opacity="0.9"/>
    <path d="M90 250 C130 290 240 290 305 220" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/>
    <circle cx="305" cy="220" r="11" fill="#FFFFFF"/>
    <path d="M322 190 C332 198 332 212 322 220" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <path d="M332 180 C348 196 348 214 332 230" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <path d="M342 170 C364 194 364 216 342 240" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
    <text x="200" y="318" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-weight="800" font-size="52" fill="#FFFFFF">Nexa<tspan fill="#FF4FA3">one</tspan></text>
    <text x="200" y="348" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="500" font-size="19" fill="#FFFFFF">— Connect, Access, Subscribe —</text>
  </svg>
`);

const SERVICES = [
  { icon:'phone',  title:'Airtime Recharge',      desc:'Instant airtime top-up for MTN, Airtel, Glo and 9mobile at the best rates.',          tag:'All Networks' },
  { icon:'globe',  title:'Data Bundles',          desc:'Affordable internet bundles for all networks — daily, weekly, monthly and unlimited.',  tag:'All Networks' },
  { icon:'bolt',   title:'Electricity Bills',     desc:'Buy prepaid tokens and pay postpaid bills for any distribution company instantly.',     tag:'Prepaid & Postpaid' },
  { icon:'tv',     title:'Cable TV Subscription', desc:'Renew DSTV, GOTV and Startimes subscriptions in seconds with zero stress.',             tag:'DSTV • GOTV • Startimes' },
  { icon:'cap',    title:'Education Scratch Cards',desc:'WAEC, NECO, JAMB and other result checker PINs — delivered instantly after payment.',   tag:'WAEC • NECO • JAMB' },
  { icon:'target', title:'Betting Wallet Funding',desc:'Fund your favourite betting accounts quickly and securely, any time of the day.',       tag:'Instant Funding' },
  { icon:'mail',   title:'Bulk SMS & Airtime',    desc:'Send bulk messages or airtime to customers and teams at discounted rates.',             tag:'Business Friendly' },
  { icon:'check',  title:'Wallet & Instant Funding',desc:'Top up your NexaOne wallet once and enjoy instant payments across all services.',      tag:'One-Click Pay' }
];

const ICONS = {
  phone:  '<path d="M17 1H7a2 2 0 00-2 2v18a2 2 0 002 2h10a2 2 0 002-2V3a2 2 0 00-2-2zm0 18H7V5h10v14z"/>',
  globe:  '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.81 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 015.07 16zm2.95-8H5.07a7.99 7.99 0 014.33-3.56A15.65 15.65 0 008.02 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8 8 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>',
  bolt:   '<path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/>',
  tv:     '<path d="M21 6h-7.59l3.3-3.3-1.42-1.4L12 4.58 8.71 1.3 7.29 2.7 10.59 6H3a2 2 0 00-2 2v12a2 2 0 002 2h18a2 2 0 002-2V8a2 2 0 00-2-2zm0 14H3V8h18v12z"/>',
  cap:    '<path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/>',
  target: '<path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm0-14a6 6 0 100 12 6 6 0 000-12zm0 10a4 4 0 110-8 4 4 0 010 8zm0-6a2 2 0 100 4 2 2 0 000-4z"/>',
  mail:   '<path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>',
  check:  '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>'
};

function initLogoFallback(){
  document.querySelectorAll('.logo-mark img').forEach(img => {
    img.addEventListener('error', () => {
      img.onerror = null;
      img.src = window.NEXAONE_FALLBACK_LOGO;
    });
  });
}

function renderServices(){
  const grid = document.getElementById('servicesGrid');
  if(!grid) return;
  grid.innerHTML = SERVICES.map(s => `
    <article class="service-card reveal">
      <div class="service-icon"><svg viewBox="0 0 24 24">${ICONS[s.icon] || ICONS.check}</svg></div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <span class="tag">${s.tag}</span>
    </article>
  `).join('');
}

function initMobileNav(){
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const overlay   = document.getElementById('overlay');
  const closeNav  = document.getElementById('closeNav');
  if(!hamburger || !mobileNav) return;

  const open = () => {
    mobileNav.classList.add('open');
    overlay.style.display = 'block';
    requestAnimationFrame(() => overlay.classList.add('show'));
    hamburger.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    mobileNav.classList.remove('open');
    overlay.classList.remove('show');
    setTimeout(() => overlay.style.display = 'none', 300);
    hamburger.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', open);
  closeNav.addEventListener('click', close);
  overlay.addEventListener('click', close);
  document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if(e.key === 'Escape') close(); });
}

function initNavbarScroll(){
  const navbar = document.getElementById('navbar');
  if(!navbar) return;
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive:true });
}

function initScrollSpy(){
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  if(!sections.length) return;
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const id = entry.target.getAttribute('id');
        navLinks.forEach(a => {
          const href = a.getAttribute('href');
          if(href && href.startsWith('#')){
            a.classList.toggle('active', href === `#${id}`);
          }
        });
      }
    });
  }, { rootMargin:'-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));
}

function initScrollReveal(){
  const els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold:0.1, rootMargin:'0px 0px -30px 0px' });
  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 60}ms`;
    obs.observe(el);
  });
}

function initFooterYear(){
  const y = document.getElementById('year');
  if(y) y.textContent = new Date().getFullYear();
}

function initNewsletterForm(){
  const form = document.getElementById('newsletterForm');
  if(!form) return;
  const msg = document.getElementById('newsletterMsg');
  const email = document.getElementById('newsletterEmail');
  const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    msg.className = 'newsletter-msg';
    msg.textContent = '';
    if(!emailRule.test(email.value.trim())){
      msg.classList.add('error');
      msg.textContent = 'Please enter a valid email address.';
      return;
    }
    msg.classList.add('success');
    msg.textContent = '✓ Subscribed! Watch your inbox for updates.';
    email.value = '';
    setTimeout(() => { msg.textContent = ''; msg.className = 'newsletter-msg'; }, 4000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initLogoFallback();
  renderServices();
  initMobileNav();
  initNavbarScroll();
  initScrollSpy();
  initScrollReveal();
  initFooterYear();
  initNewsletterForm();
});