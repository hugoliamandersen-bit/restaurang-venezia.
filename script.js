/**
 * Restaurang Venezia – Elite Experience Script
 * Handles: premium animations, menu rendering, cart logic,
 * testimonials carousel, and dynamic interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize core systems
  initIcons();
  initNavbar();
  initBackToTop();
  initMenu();
  initCart();
  initOpeningHours();
  initSmoothScroll();
  initScrollReveal();
  initTestimonials();
  initGiftCard();
});

// ---------- Gift Cards ----------
function initGiftCard() {
  window.openGiftCard = function() {
    window.open('https://merchants.beezit.se/GiftCard?mid=30932881-2246-47b1-91ea-020556f67232', '_blank');
  };
}

// ---------- Icons (Lucide) ----------
function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

// ---------- Navbar & Progress Bar ----------
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navInner = document.getElementById('nav-inner');
  const scrollProgress = document.getElementById('scroll-progress');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percentage = (scrolled / height) * 100;

    // Update progress bar
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${percentage / 100})`;
    }

    // Navbar style on scroll
    if (scrolled > 50) {
      navInner.classList.remove('bg-white/70', 'h-18', 'md:h-20');
      navInner.classList.add('bg-white/95', 'h-16', 'md:h-18', 'shadow-soft');
    } else {
      navInner.classList.add('bg-white/70', 'h-18', 'md:h-20');
      navInner.classList.remove('bg-white/95', 'h-16', 'md:h-18', 'shadow-soft');
    }
  });

  // Mobile menu toggle
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isExpanded = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', !isExpanded);
      mobileMenu.classList.toggle('hidden');

      // Update icon
      const icon = mobileBtn.querySelector('i');
      if (icon) {
        if (!isExpanded) {
          icon.setAttribute('data-lucide', 'x');
        } else {
          icon.setAttribute('data-lucide', 'menu');
        }
        initIcons();
      }
    });
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll('#mobile-menu a').forEach(link => {
    link.addEventListener('click', () => {
      if (mobileMenu) mobileMenu.classList.add('hidden');
      if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
      const icon = mobileBtn?.querySelector('i');
      if (icon) {
        icon.setAttribute('data-lucide', 'menu');
        initIcons();
      }
    });
  });

  // Active link highlighting
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    document.querySelectorAll('[data-nav-link]').forEach(link => {
      link.classList.remove('text-venezia-600');
      link.classList.add('text-gray-600');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('text-venezia-600');
        link.classList.remove('text-gray-600');
      }
    });
  });
}

// ---------- Scroll Reveal Animations ----------
function initScrollReveal() {
  const options = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('opacity-100', 'translate-y-0');
        entry.target.classList.remove('opacity-0', 'translate-y-10');
        observer.unobserve(entry.target);
      }
    });
  }, options);

  // Add initial classes to elements we want to reveal
  const revealElements = document.querySelectorAll('section h2, section p, .menu-item, .testimonial-card, #order > div > div');
  revealElements.forEach(el => {
    el.classList.add('transition-all', 'duration-700', 'ease-expo', 'opacity-0', 'translate-y-10');
    observer.observe(el);
  });
}

// ---------- Back to top ----------
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100');
      btn.style.transform = 'translateY(0)';
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100');
      btn.style.transform = 'translateY(20px)';
    }
  });
}

window.scrollToTop = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// ---------- Smooth scroll for anchor links ----------
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ---------- Menu data ----------
const menuItems = [
  // Klassiker
  { id: 1, category: 'klassiker', name: 'Margherita', desc: 'Tomatsås, fior di latte, basilika, extra jungfruolivolja', price: 114, popular: false, image: 'images/margherita.jpg' },
  { id: 2, category: 'klassiker', name: 'Vesuvio', desc: 'Tomatsås, ost, kokt skinka (prosciutto cotto)', price: 114, popular: true, image: 'images/vesuvio.jpg' },
  { id: 3, category: 'klassiker', name: 'Capricciosa', desc: 'Skinka, färska champinjoner, havssalt, olivolja', price: 119, popular: true, image: 'images/capricciosa.jpg' },
  { id: 4, category: 'klassiker', name: 'Hawaii', desc: 'Skinka, färsk ananas (inte från burk), mozzarella', price: 119, popular: false, image: 'images/hawaii.jpg' },
  { id: 5, category: 'klassiker', name: 'Quattro Stagione', desc: 'Skinka, champinjoner, handskalade räkor, blåmusslor, grillad kronärtskocka', price: 129, popular: false, image: 'images/quattro.jpg' },
  { id: 6, category: 'klassiker', name: 'Italia Special', desc: 'Skinka, hemlagad köttfärssås, salami, lök, bearnaisesås, chili flakes', price: 129, popular: true, image: 'images/italia.jpg' },

  // Gourmet & Pinsa
  { id: 7, category: 'gourmet', name: 'Pinsa Parma', desc: 'Lättsmält deg, 24 mån parmaskinka, buffelmozzarella, pesto, pinjenötter, ruccola, parmesan, balsamico', price: 159, popular: true, image: 'images/pinsa-parma.jpg' },
  { id: 8, category: 'gourmet', name: 'Carpaccio Pizza', desc: 'Tunt skivad rå oxfilé, mozzarella, hyvlad parmesan, tryffelkräm, färsk ruccola', price: 169, popular: true, image: 'images/carpaccio.jpg' },
  { id: 9, category: 'gourmet', name: 'Quattro Formaggi', desc: 'Gorgonzola, parmesan, krämig chèvre, mozzarella, honung, valnötter, ruccola', price: 149, popular: false, image: 'images/quattro-formaggi.jpg' },

  // Kebab & Grill
  { id: 10, category: 'grill', name: 'Kebabtallrik Venezia', desc: 'Nyskurit kebabkött, krispiga pommes, stor mixsallad, lök, feferoni, husets såser', price: 129, popular: true, image: 'images/kebabtallrik.jpg' },
  { id: 11, category: 'grill', name: 'Lyxrulle', desc: 'Kebabkött, nybakat bröd, picklad rödlök, gurka, tomat, isbergssallad, mild sås', price: 119, popular: false, image: 'images/kebabrulle.jpg' },
  { id: 12, category: 'grill', name: 'Pommespizza', desc: 'Vår klassiska botten, kebabkött, krispiga pommes, mild & stark sås', price: 139, popular: false, image: 'images/pommespizza.jpg' },

  // Hamburgare
  { id: 13, category: 'hamburgare', name: 'Ödåkra Smash', desc: '150g svenskt nötkött, cheddarost, krispigt bacon, tryffelmajonnäs, karamelliserad lök, briochebröd', price: 149, popular: true, image: 'images/odakra-burger.jpg' },
  { id: 14, category: 'hamburgare', name: 'Spicy Venezia Burger', desc: '150g burgare, jalapeños, pepper jack ost, chili-dressing, picklad lök, brioche', price: 155, popular: false, image: 'images/tryffelburgare.jpg' },

  // Sallader & À la carte
  { id: 15, category: 'ovrigt', name: 'Caesarsallad Pro', desc: 'Majskyckling, krispigt bacon, krispig romansallad, surdegskrutonger, 24 mån parmesan, klassisk dressing', price: 135, popular: false, image: 'images/caesarsallad.jpg' },
  { id: 16, category: 'ovrigt', name: 'Schweizerschnitzel', desc: 'Pankopanerad schnitzel fylld med ost och skinka. Serveras med klyftpotatis, citron och bearnaise', price: 179, popular: true, image: 'images/schnitzel.jpg' },
];

// ---------- Menu rendering ----------
function initMenu() {
  const grid = document.getElementById('menu-grid');
  const buttons = document.querySelectorAll('.tab-btn');
  const loadMoreBtn = document.getElementById('load-more-btn');

  let currentCategory = 'alla';
  let itemsToShow = window.innerWidth < 1024 ? 6 : menuItems.length;

  function render() {
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = currentCategory === 'alla'
      ? menuItems
      : menuItems.filter(item => item.category === currentCategory);

    const visibleItems = filtered.slice(0, itemsToShow);

    visibleItems.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'menu-item group bg-white rounded-3xl border border-venezia-100 p-5 hover:border-venezia-300 hover:shadow-card-hover transition-all duration-500 ease-expo flex flex-col relative overflow-hidden';

      const popularBadge = item.popular
        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-venezia-600 text-white text-[9px] font-bold uppercase tracking-widest ml-2">
             <i data-lucide="star" class="w-2.5 h-2.5 fill-current"></i>
             Populär
           </span>`
        : '';

      card.innerHTML = `
        <div class="flex justify-between items-start mb-2">
          <div class="flex flex-col">
            <h3 class="text-heading-md font-serif font-bold text-gray-900 group-hover:text-venezia-600 transition-colors duration-300">
              ${item.name}
              ${popularBadge}
            </h3>
          </div>
          <span class="text-heading-sm font-bold text-venezia-600 shrink-0 ml-4">${item.price} kr</span>
        </div>
        <p class="text-body-sm text-gray-500 mb-6 line-clamp-2">${item.desc}</p>
        <div class="mt-auto">
          <button class="add-to-cart-btn w-full py-3.5 px-6 bg-venezia-25 border border-venezia-100 rounded-2xl text-sm font-bold text-gray-800 hover:bg-venezia-600 hover:text-white hover:border-venezia-600 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 group-hover:shadow-soft" data-id="${item.id}">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            Lägg till
          </button>
        </div>
      `;

      grid.appendChild(card);
    });

    // Toggle Load More button
    if (loadMoreBtn) {
      if (itemsToShow < filtered.length) {
        loadMoreBtn.classList.remove('hidden');
      } else {
        loadMoreBtn.classList.add('hidden');
      }
    }

    // Re-init icons and button events
    initIcons();
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = parseInt(btn.dataset.id);
        const item = menuItems.find(m => m.id === id);
        if (item) addToCart(item);
      });
    });

    // Update active button state
    buttons.forEach(b => {
      const isActive = b.dataset.category === currentCategory;
      if (isActive) {
        b.classList.remove('bg-white', 'text-gray-700', 'border', 'border-venezia-200');
        b.classList.add('bg-venezia-600', 'text-white', 'shadow-card');
      } else {
        b.classList.add('bg-white', 'text-gray-700', 'border', 'border-venezia-200');
        b.classList.remove('bg-venezia-600', 'text-white', 'shadow-card');
      }
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      currentCategory = btn.dataset.category;
      itemsToShow = window.innerWidth < 1024 ? 6 : menuItems.length;
      render();
    });
  });

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      itemsToShow += 6;
      render();
    });
  }

  render();
}

// ---------- Cart System ----------
let cart = [];

function initCart() {
  const savedCart = localStorage.getItem('venezia_cart');
  if (savedCart) {
    try {
      cart = JSON.parse(savedCart);
      renderCart();
    } catch (e) {
      cart = [];
    }
  }
}

function addToCart(item) {
  const existing = cart.find(i => i.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  renderCart();
  showToast(`La till ${item.name}`);
}

window.updateQty = function(id, delta) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    saveCart();
    renderCart();
  }
};

function saveCart() {
  localStorage.setItem('venezia_cart', JSON.stringify(cart));
}

function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartCount = document.getElementById('cart-count');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');
  const cartEmpty = document.getElementById('cart-empty');
  const cartSummary = document.getElementById('cart-summary');
  const checkoutBtn = document.getElementById('checkout-btn');
  const mobileCartText = document.getElementById('mobile-cart-text');

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  // Update counters
  if (cartCount) cartCount.textContent = totalItems;
  if (mobileCartText) mobileCartText.textContent = `${totalItems} varor • ${subtotal} kr`;

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.classList.remove('hidden');
    if (cartSummary) cartSummary.classList.add('hidden');
    if (checkoutBtn) checkoutBtn.disabled = true;
  } else {
    if (cartEmpty) cartEmpty.classList.add('hidden');
    if (cartSummary) cartSummary.classList.remove('hidden');
    if (checkoutBtn) checkoutBtn.disabled = false;

    if (cartItemsContainer) {
      cartItemsContainer.innerHTML = cart.map(item => `
        <div class="flex items-center gap-4 py-4 group animate-fade-in">
          <div class="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-venezia-50">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-bold text-gray-900 truncate">${item.name}</h4>
            <p class="text-caption text-venezia-600 font-semibold">${item.price} kr</p>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex items-center bg-venezia-25 rounded-xl border border-venezia-100 p-1">
              <button onclick="updateQty(${item.id}, -1)" class="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors text-gray-500">
                <i data-lucide="minus" class="w-3.5 h-3.5"></i>
              </button>
              <span class="w-6 text-center font-bold text-sm text-gray-900">${item.qty}</span>
              <button onclick="updateQty(${item.id}, 1)" class="w-8 h-8 flex items-center justify-center hover:bg-white rounded-lg transition-colors text-gray-500">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }

    if (cartSubtotal) cartSubtotal.textContent = `${subtotal} kr`;
    if (cartTotal) cartTotal.textContent = `${subtotal} kr`; // Free delivery for now
  }

  initIcons();
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'flex items-center gap-3 bg-gray-900 text-white px-6 py-4 rounded-2xl shadow-elevated animate-slide-up pointer-events-auto border border-white/10 mb-2';
  toast.innerHTML = `
    <div class="w-8 h-8 rounded-full bg-venezia-600 flex items-center justify-center shrink-0">
      <i data-lucide="shopping-basket" class="w-4 h-4 text-white"></i>
    </div>
    <span class="font-bold text-sm">${message}</span>
  `;

  container.appendChild(toast);
  initIcons();

  setTimeout(() => {
    toast.classList.replace('animate-slide-up', 'opacity-0');
    toast.style.transform = 'translateY(-20px)';
    toast.style.transition = 'all 0.5s ease-expo';
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// ---------- Testimonials Carousel ----------
function initTestimonials() {
  const inner = document.getElementById('testimonials-inner');
  const prev = document.getElementById('testimonial-prev');
  const next = document.getElementById('testimonial-next');
  const dotsContainer = document.getElementById('testimonial-dots');

  if (!inner || !prev || !next) return;

  let currentIndex = 0;
  const cards = document.querySelectorAll('.testimonial-card');
  const cardWidth = 100 / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);

  // Create dots
  dotsContainer.innerHTML = '';
  const totalSteps = cards.length - (window.innerWidth >= 1024 ? 2 : window.innerWidth >= 768 ? 1 : 0);

  for (let i = 0; i < totalSteps; i++) {
    const dot = document.createElement('button');
    dot.className = `w-2 h-2 rounded-full transition-all duration-300 ${i === 0 ? 'bg-venezia-600 w-6' : 'bg-venezia-200 hover:bg-venezia-300'}`;
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Sida ${i + 1}`);
    dot.addEventListener('click', () => {
      currentIndex = i;
      updateCarousel();
    });
    dotsContainer.appendChild(dot);
  }

  function updateCarousel() {
    const offset = currentIndex * (cards[0].offsetWidth + 24); // 24 is gap-6
    inner.style.transform = `translateX(-${offset}px)`;
    inner.style.transition = 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';

    // Update dots
    const dots = dotsContainer.querySelectorAll('button');
    dots.forEach((dot, i) => {
      if (i === currentIndex) {
        dot.classList.add('bg-venezia-600', 'w-6');
        dot.classList.remove('bg-venezia-200');
      } else {
        dot.classList.remove('bg-venezia-600', 'w-6');
        dot.classList.add('bg-venezia-200');
      }
    });

    // Toggle prev/next visibility or styling
    prev.style.opacity = currentIndex === 0 ? '0.5' : '1';
    prev.disabled = currentIndex === 0;
    next.style.opacity = currentIndex >= totalSteps - 1 ? '0.5' : '1';
    next.disabled = currentIndex >= totalSteps - 1;
  }

  prev.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateCarousel();
    }
  });

  next.addEventListener('click', () => {
    if (currentIndex < totalSteps - 1) {
      currentIndex++;
      updateCarousel();
    }
  });

  // Handle window resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      currentIndex = 0;
      initTestimonials(); // Re-init
    }, 250);
  });

  updateCarousel();
}

// ---------- Opening Hours ----------
function initOpeningHours() {
  const days = ['Söndag', 'Måndag', 'Tisdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lördag'];
  const now = new Date();
  const todayName = days[now.getDay()];
  const display = document.getElementById('today-hours');

  const hours = {
    Måndag: '16:00 – 21:00',
    Tisdag: '16:00 – 21:00',
    Onsdag: '16:00 – 21:00',
    Torsdag: '16:00 – 21:00',
    Fredag: '16:00 – 22:00',
    Lördag: '13:00 – 22:00',
    Söndag: '13:00 – 22:00',
  };

  if (display) {
    const time = hours[todayName];
    display.innerHTML = `${todayName} <span class="text-white ml-1">${time}</span>`;
  }
}
