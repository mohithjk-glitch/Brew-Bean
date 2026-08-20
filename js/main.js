/**
 * Brew & Bean Café — Master JavaScript Controller
 * Premium Specialty Coffee & Café, Lake View Road, Chennai
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMenu();
  initBestsellers();
  initGallery();
  initReviews();
  initInstagram();
  initFullMenuModal();
  initStoryModal();
  initReservationForm();
  initCartDrawer();
  initWhatsAppWidget();
  initScrollAnimations();
  initStoreStatus();
  initNewsletter();
});

/* ==========================================================================
   1. NAVBAR & NAVIGATION SCROLL
   ========================================================================== */
function initNavbar() {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-drawer-backdrop');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-drawer-link');
  const mobileBookBtn = document.getElementById('mobile-drawer-book-btn');

  // Handle scroll class for frosted header
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Drawer Toggle
  const toggleMobileMenu = (open) => {
    const shouldOpen = open !== undefined ? open : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', shouldOpen);
    mobileBackdrop.classList.toggle('open', shouldOpen);
    mobileToggle.classList.toggle('open', shouldOpen);
    mobileToggle.setAttribute('aria-expanded', shouldOpen);
    document.body.style.overflow = shouldOpen ? 'hidden' : '';
  };

  mobileToggle?.addEventListener('click', () => toggleMobileMenu());
  mobileBackdrop?.addEventListener('click', () => toggleMobileMenu(false));
  mobileBookBtn?.addEventListener('click', () => toggleMobileMenu(false));

  // Close drawer on link click and smooth scroll
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      toggleMobileMenu(false);
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  // Active section observer for desktop links
  const sections = document.querySelectorAll('section[id]');
  const desktopLinks = document.querySelectorAll('.nav-links .nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        desktopLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(sec => observer.observe(sec));
}

/* ==========================================================================
   2. FEATURED MENU & CATEGORY TABS
   ========================================================================== */
function initMenu() {
  const menuGrid = document.getElementById('menu-grid');
  const tabButtons = document.querySelectorAll('#menu-tabs .menu-tab-btn');

  if (!menuGrid || !CAFE_DATA.featuredMenu) return;

  function renderMenuItems(category = 'all') {
    const items = category === 'all'
      ? CAFE_DATA.featuredMenu
      : CAFE_DATA.featuredMenu.filter(item => item.category === category);

    menuGrid.innerHTML = '';

    items.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'menu-card reveal-on-scroll revealed';
      card.style.animationDelay = `${index * 0.08}s`;

      const dietaryBadge = item.isVeg
        ? `<span class="badge-veg" title="100% Pure Vegetarian"><span class="badge-veg-icon"></span> Veg</span>`
        : `<span class="badge-egg" title="Contains Egg">🥚 Egg</span>`;

      card.innerHTML = `
        <div class="menu-card-img-wrapper">
          <img src="${item.image}" alt="${item.name}" class="menu-card-img" loading="lazy">
          <span class="badge badge-caramel menu-card-badge">${item.badge}</span>
          <div class="menu-card-dietary">${dietaryBadge}</div>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-header">
            <h3 class="menu-card-title">${item.name}</h3>
            <span class="menu-card-price">₹${item.price}</span>
          </div>
          <p class="menu-card-desc">${item.description}</p>
          <div style="font-size: 0.78rem; color: var(--color-caramel); margin-bottom: 0.85rem; font-weight: 500;">
            ${item.notes}
          </div>
          <div class="menu-card-footer">
            <span class="menu-card-meta">⏱️ ${item.prepTime} • ${item.calories}</span>
            <button class="add-to-bag-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.image}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Add to Bag
            </button>
          </div>
        </div>
      `;

      menuGrid.appendChild(card);
    });

    // Attach Add to Bag listener
    menuGrid.querySelectorAll('.add-to-bag-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const name = btn.getAttribute('data-name');
        const price = parseInt(btn.getAttribute('data-price'), 10);
        const image = btn.getAttribute('data-img');
        addToCart({ id, name, price, image });
      });
    });
  }

  // Initial render
  renderMenuItems('all');

  // Tab buttons click handler
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-category');
      renderMenuItems(category);
    });
  });
}

/* ==========================================================================
   3. BESTSELLERS (MOST LOVED) SECTION
   ========================================================================== */
function initBestsellers() {
  const container = document.getElementById('bestsellers-grid');
  if (!container || !CAFE_DATA.bestsellers) return;

  container.innerHTML = CAFE_DATA.bestsellers.map(item => `
    <div class="bestseller-card reveal-on-scroll">
      <div class="bestseller-img-box">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="bestseller-ribbon">${item.badge}</div>
      </div>
      <div class="bestseller-body">
        <div class="bestseller-title-row">
          <h3>${item.name}</h3>
          <span class="bestseller-price">₹${item.price}</span>
        </div>
        <div class="bestseller-tagline">${item.tagline}</div>
        <p class="bestseller-desc">${item.description}</p>
        <div class="bestseller-rating">${item.rating}</div>
        <button class="btn btn-primary btn-sm bestseller-add-btn" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-img="${item.image}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
          </svg>
          Order This Signature
        </button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.bestseller-add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-id');
      const name = btn.getAttribute('data-name');
      const price = parseInt(btn.getAttribute('data-price'), 10);
      const image = btn.getAttribute('data-img');
      addToCart({ id, name, price, image });
    });
  });
}

/* ==========================================================================
   4. ASYMMETRIC GALLERY & LIGHTBOX
   ========================================================================== */
let currentLightboxIndex = 0;

function initGallery() {
  const container = document.getElementById('gallery-grid');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCategory = document.getElementById('lightbox-category');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const closeBtn = document.getElementById('close-lightbox-btn');
  const prevBtn = document.getElementById('lightbox-prev-btn');
  const nextBtn = document.getElementById('lightbox-next-btn');

  if (!container || !CAFE_DATA.gallery) return;

  container.innerHTML = CAFE_DATA.gallery.map((item, index) => `
    <div class="gallery-item reveal-on-scroll" data-index="${index}">
      <img src="${item.image}" alt="${item.title}" class="gallery-img" loading="lazy">
      <div class="gallery-overlay">
        <span class="gallery-overlay-category">${item.category}</span>
        <h4 class="gallery-overlay-title">${item.title}</h4>
      </div>
    </div>
  `).join('');

  function openLightbox(index) {
    currentLightboxIndex = index;
    const item = CAFE_DATA.gallery[currentLightboxIndex];
    if (!item) return;

    lightboxImg.src = item.image;
    lightboxCategory.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.desc;

    lightboxModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function showPrev() {
    currentLightboxIndex = (currentLightboxIndex - 1 + CAFE_DATA.gallery.length) % CAFE_DATA.gallery.length;
    openLightbox(currentLightboxIndex);
  }

  function showNext() {
    currentLightboxIndex = (currentLightboxIndex + 1) % CAFE_DATA.gallery.length;
    openLightbox(currentLightboxIndex);
  }

  container.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.getAttribute('data-index'), 10);
      openLightbox(idx);
    });
  });

  closeBtn?.addEventListener('click', closeLightbox);
  prevBtn?.addEventListener('click', showPrev);
  nextBtn?.addEventListener('click', showNext);

  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightboxModal.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
  });
}

/* ==========================================================================
   5. CUSTOMER REVIEWS
   ========================================================================== */
function initReviews() {
  const container = document.getElementById('reviews-grid');
  if (!container || !CAFE_DATA.reviews) return;

  container.innerHTML = CAFE_DATA.reviews.map(item => `
    <div class="review-card reveal-on-scroll">
      <div>
        <div class="review-stars">★★★★★</div>
        <p class="review-text">“${item.text}”</p>
      </div>
      <div class="review-author-row">
        <div class="review-avatar">${item.name.charAt(0)}</div>
        <div class="review-author-info">
          <h4>${item.name}</h4>
          <p>${item.role}</p>
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   6. INSTAGRAM SOCIAL FEED
   ========================================================================== */
function initInstagram() {
  const container = document.getElementById('insta-grid');
  if (!container || !CAFE_DATA.instagramFeed) return;

  container.innerHTML = CAFE_DATA.instagramFeed.map(item => `
    <div class="insta-card reveal-on-scroll" title="${item.caption}">
      <img src="${item.image}" alt="Instagram post by @brewandbean" class="insta-img" loading="lazy">
      <div class="insta-overlay">
        <div class="insta-stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
          ${item.likes}
        </div>
        <div class="insta-stat">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
          ${item.comments}
        </div>
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   7. FULL MENU MODAL
   ========================================================================== */
function initFullMenuModal() {
  const modal = document.getElementById('full-menu-modal');
  const openBtn = document.getElementById('view-full-menu-btn');
  const closeBtn = document.getElementById('close-menu-modal-btn');
  const contentContainer = document.getElementById('full-menu-content-container');

  if (!modal || !contentContainer || !CAFE_DATA.fullMenuCategories) return;

  contentContainer.innerHTML = CAFE_DATA.fullMenuCategories.map(cat => `
    <div class="full-menu-section">
      <h4>${cat.title}</h4>
      <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 1rem;">${cat.description}</p>
      <div>
        ${cat.items.map(item => `
          <div class="full-menu-item-row">
            <div>
              <div class="full-menu-item-name">${item.name}</div>
              <div class="full-menu-item-desc">${item.desc}</div>
            </div>
            <div class="full-menu-item-price">${item.price}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  openBtn?.addEventListener('click', () => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  closeBtn?.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   8. OUR STORY MODAL
   ========================================================================== */
function initStoryModal() {
  const modal = document.getElementById('story-modal');
  const openBtn = document.getElementById('discover-story-btn');
  const closeBtn = document.getElementById('close-story-modal-btn');
  const bookCta = document.getElementById('story-modal-book-cta');

  openBtn?.addEventListener('click', () => {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  closeBtn?.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  });

  bookCta?.addEventListener('click', () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' });
  });

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* ==========================================================================
   9. TABLE RESERVATION FORM & CONFIRMATION
   ========================================================================== */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  const dateInput = document.getElementById('res-date');
  const successModal = document.getElementById('reservation-success-modal');
  const closeSuccessBtn = document.getElementById('close-res-success-btn');
  const doneBtn = document.getElementById('confirm-done-btn');
  const whatsappConfirmBtn = document.getElementById('confirm-whatsapp-btn');
  const submitBtn = document.getElementById('reservation-submit-btn');

  // Set min date to today
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('res-name').value.trim();
    const phone = document.getElementById('res-phone').value.trim();
    const email = document.getElementById('res-email').value.trim();
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    const seating = document.getElementById('res-seating').value;
    const notes = document.getElementById('res-notes').value.trim();

    if (!name) {
      showToast('Please enter your full name.', 'warning');
      return;
    }
    if (!phone || phone.length < 10) {
      showToast('Please provide a valid 10-digit phone number.', 'warning');
      return;
    }
    if (!email || !email.includes('@')) {
      showToast('Please enter a valid email address.', 'warning');
      return;
    }
    if (!time) {
      showToast('Please select your preferred time slot.', 'warning');
      return;
    }

    // Button loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin">
        <circle cx="12" cy="12" r="10" stroke-dasharray="32" stroke-dashoffset="12"></circle>
      </svg>
      Reserving Your Table...
    `;

    setTimeout(() => {
      // Generate reference code
      const refCode = 'BB-2026-' + Math.floor(1000 + Math.random() * 9000);

      document.getElementById('confirm-ref-code').textContent = refCode;
      document.getElementById('confirm-guest-name').textContent = name;
      document.getElementById('confirm-slot').textContent = `${date} • ${time}`;
      document.getElementById('confirm-party').textContent = `${guests} Guests • ${seating}`;

      // Setup WhatsApp button
      const waText = encodeURIComponent(
        `Hello Brew & Bean! I made a table reservation request.\n` +
        `Ref: ${refCode}\n` +
        `Name: ${name}\n` +
        `Date & Time: ${date} at ${time}\n` +
        `Guests: ${guests} (${seating})\n` +
        `Looking forward to visiting!`
      );
      whatsappConfirmBtn.onclick = () => {
        window.open(`https://wa.me/919876543210?text=${waText}`, '_blank');
      };

      // Reset form and restore button
      form.reset();
      if (dateInput) {
        dateInput.value = new Date().toISOString().split('T')[0];
      }
      submitBtn.disabled = false;
      submitBtn.textContent = 'Request a Reservation';

      // Open Success Modal
      successModal.classList.add('open');
      document.body.style.overflow = 'hidden';

      showToast(`Reservation #${refCode} received! See you soon.`, 'success');
    }, 800);
  });

  const closeSuccess = () => {
    successModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  closeSuccessBtn?.addEventListener('click', closeSuccess);
  doneBtn?.addEventListener('click', closeSuccess);
  successModal?.addEventListener('click', (e) => {
    if (e.target === successModal) closeSuccess();
  });
}

/* ==========================================================================
   10. INTERACTIVE QUICK ORDER CART DRAWER
   ========================================================================== */
let cartItems = [];

function initCartDrawer() {
  const toggleBtn = document.getElementById('cart-toggle-btn');
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-drawer-backdrop');
  const closeBtn = document.getElementById('close-cart-drawer-btn');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  const openDrawer = () => {
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggleBtn?.addEventListener('click', openDrawer);
  closeBtn?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  checkoutBtn?.addEventListener('click', () => {
    if (cartItems.length === 0) {
      showToast('Your order bag is empty! Add items from the menu.', 'warning');
      return;
    }
    const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    showToast(`Order of ₹${total} placed! Present at counter or table.`, 'success');
    cartItems = [];
    updateCartUI();
    closeDrawer();
  });
}

function addToCart(product) {
  const existing = cartItems.find(item => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }
  updateCartUI();
  showToast(`Added "${product.name}" to your order bag!`, 'success');

  // Trigger bounce on cart icon
  const badge = document.getElementById('cart-count-badge');
  if (badge) {
    badge.style.transform = 'scale(1.4)';
    setTimeout(() => badge.style.transform = 'scale(1)', 200);
  }
}

function updateCartUI() {
  const badge = document.getElementById('cart-count-badge');
  const body = document.getElementById('cart-drawer-body');
  const subtotalEl = document.getElementById('cart-subtotal-amount');

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (badge) badge.textContent = totalCount;
  if (subtotalEl) subtotalEl.textContent = `₹${totalAmount}`;

  if (!body) return;

  if (cartItems.length === 0) {
    body.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--color-text-muted);">
        <div style="font-size: 2.5rem; margin-bottom: 0.75rem;">☕</div>
        <h4 style="font-family: var(--font-serif); font-size: 1.2rem; color: var(--color-espresso); margin-bottom: 0.5rem;">Your Bag is Empty</h4>
        <p style="font-size: 0.88rem;">Explore our specialty coffee, fresh bakes, and brunch items to add to your table order.</p>
      </div>
    `;
    return;
  }

  body.innerHTML = cartItems.map(item => `
    <div class="cart-item">
      <img src="${item.image}" alt="${item.name}" class="cart-item-img">
      <div class="cart-item-details">
        <div class="cart-item-title">${item.name}</div>
        <div class="cart-item-price">₹${item.price} each</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeCartQty('${item.id}', -1)">−</button>
          <span style="font-weight: 600; font-size: 0.9rem; min-width: 20px; text-align: center;">${item.quantity}</span>
          <button class="qty-btn" onclick="changeCartQty('${item.id}', 1)">+</button>
          <span style="font-size: 0.85rem; color: var(--color-espresso); font-weight: 700; margin-left: auto;">
            ₹${item.price * item.quantity}
          </span>
        </div>
      </div>
    </div>
  `).join('');
}

// Global scope helper for qty change in template literal
window.changeCartQty = function(id, delta) {
  const itemIndex = cartItems.findIndex(i => i.id === id);
  if (itemIndex > -1) {
    cartItems[itemIndex].quantity += delta;
    if (cartItems[itemIndex].quantity <= 0) {
      cartItems.splice(itemIndex, 1);
    }
  }
  updateCartUI();
};

/* ==========================================================================
   11. FLOATING WHATSAPP WIDGET
   ========================================================================== */
function initWhatsAppWidget() {
  const triggerBtn = document.getElementById('whatsapp-trigger-btn');
  const popover = document.getElementById('whatsapp-popover');
  const closePopover = document.getElementById('close-whatsapp-popover');
  const locationWaBtn = document.getElementById('location-whatsapp-btn');
  const replyBtns = document.querySelectorAll('.whatsapp-reply-btn');

  const togglePopover = (forceState) => {
    popover.classList.toggle('active', forceState);
  };

  triggerBtn?.addEventListener('click', () => togglePopover());
  closePopover?.addEventListener('click', () => togglePopover(false));

  locationWaBtn?.addEventListener('click', () => {
    const text = encodeURIComponent("Hello Brew & Bean! I'd like to get directions and check table availability.");
    window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
  });

  replyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const msg = btn.getAttribute('data-msg');
      const text = encodeURIComponent(msg);
      togglePopover(false);
      window.open(`https://wa.me/919876543210?text=${text}`, '_blank');
    });
  });
}

/* ==========================================================================
   12. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   13. STORE OPEN/CLOSED STATUS COMPUTATION
   ========================================================================== */
function initStoreStatus() {
  const badge = document.getElementById('store-status-badge');
  if (!badge) return;

  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours + minutes / 60;

  const isWeekend = (day === 0 || day === 6);
  const closingHour = isWeekend ? 23.5 : 22.0; // 11:30 PM weekend, 10:00 PM weekday
  const openingHour = 8.0;

  if (currentTime >= openingHour && currentTime < closingHour) {
    const closeStr = isWeekend ? "11:30 PM" : "10:00 PM";
    badge.className = 'location-status-badge status-open';
    badge.innerHTML = `<span class="status-dot"></span> Open Now • Closes ${closeStr}`;
  } else {
    badge.className = 'location-status-badge';
    badge.style.background = 'rgba(239, 68, 68, 0.15)';
    badge.style.color = '#f87171';
    badge.style.borderColor = 'rgba(239, 68, 68, 0.3)';
    badge.innerHTML = `<span class="status-dot" style="background-color: #f87171;"></span> Closed Now • Opens at 8:00 AM`;
  }
}

/* ==========================================================================
   14. NEWSLETTER SUBSCRIPTION
   ========================================================================== */
function initNewsletter() {
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();
    if (email && email.includes('@')) {
      showToast('Welcome to The Morning Brew! Check your inbox soon.', 'success');
      form.reset();
    } else {
      showToast('Please provide a valid email address.', 'warning');
    }
  });
}

/* ==========================================================================
   15. TOAST NOTIFICATION SYSTEM
   ========================================================================== */
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';

  const icons = {
    success: '✨',
    warning: '⚠️',
    info: '☕'
  };

  toast.innerHTML = `
    <span>${icons[type] || '☕'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
