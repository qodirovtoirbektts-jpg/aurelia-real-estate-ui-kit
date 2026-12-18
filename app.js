/**
 * AURELIA LUXE - Real Estate Agent Platform & UI KIT
 * Interactive Controller & Design System Logic
 */

// Property Database
const PROPERTIES = [
  {
    id: 1,
    title: "The Bel-Air Glass Promenade",
    category: "villa",
    categoryLabel: "Modern Villa",
    priceUSD: 28500000,
    location: "Bel-Air, Los Angeles, CA",
    beds: 6,
    baths: 9,
    sqft: 12400,
    garage: 5,
    tag: "Exclusive",
    tagClass: "badge-exclusive",
    image: "./assets/images/hero-villa.jpg",
    featured: true,
    virtualTour: true,
    description: "Cantilevered architectural masterpiece perched above the city with zero-edge heated infinity pool, private wellness spa, and frameless floor-to-ceiling glass walls."
  },
  {
    id: 2,
    title: "The Azure Waterfront Villa",
    category: "waterfront",
    categoryLabel: "Waterfront Estate",
    priceUSD: 34900000,
    location: "Star Island, Miami Beach, FL",
    beds: 7,
    baths: 10,
    sqft: 14800,
    garage: 6,
    tag: "Featured",
    tagClass: "badge-featured",
    image: "./assets/images/coastal-villa.jpg",
    featured: true,
    virtualTour: true,
    description: "Ultra-luxury modern coastal residence with 130ft private deepwater yacht dock, tropical botanical gardens, and rooftop sunset lounge."
  },
  {
    id: 3,
    title: "The Skyline Crown Penthouse",
    category: "penthouse",
    categoryLabel: "Sky Penthouse",
    priceUSD: 19750000,
    location: "Tribeca, Manhattan, NY",
    beds: 4,
    baths: 5,
    sqft: 8200,
    garage: 2,
    tag: "New Release",
    tagClass: "badge-new",
    image: "./assets/images/interior-penthouse.jpg",
    featured: true,
    virtualTour: true,
    description: "Duplex sky mansion with double-height 26-foot marble salon, private wraparound terrace overlooking Hudson River, and direct private key elevator."
  },
  {
    id: 4,
    title: "The Cantilever Modern Pavilion",
    category: "villa",
    categoryLabel: "Modern Villa",
    priceUSD: 16400000,
    location: "Pacific Palisades, CA",
    beds: 5,
    baths: 7,
    sqft: 9800,
    garage: 4,
    tag: "Private Sale",
    tagClass: "badge-exclusive",
    image: "./assets/images/modern-estate.jpg",
    featured: false,
    virtualTour: true,
    description: "Sleek architectural pavilion featuring black basalt stone, imported Japanese cedar accents, heated lap pool, and intelligent smart home integration."
  },
  {
    id: 5,
    title: "Palm Jumeirah Water Sanctum",
    category: "waterfront",
    categoryLabel: "Waterfront Estate",
    priceUSD: 42000000,
    location: "Frond G, Palm Jumeirah, Dubai",
    beds: 6,
    baths: 8,
    sqft: 16200,
    garage: 4,
    tag: "Exclusive",
    tagClass: "badge-exclusive",
    image: "./assets/images/coastal-villa.jpg",
    featured: true,
    virtualTour: true,
    description: "Custom signature villa with private white sand beach, temperature-regulated infinity oasis, and bespoke Italian furnishings throughout."
  },
  {
    id: 6,
    title: "The Central Park Observatory",
    category: "penthouse",
    categoryLabel: "Sky Penthouse",
    priceUSD: 24500000,
    location: "Billionaires' Row, Manhattan, NY",
    beds: 5,
    baths: 6,
    sqft: 9100,
    garage: 3,
    tag: "Featured",
    tagClass: "badge-featured",
    image: "./assets/images/interior-penthouse.jpg",
    featured: false,
    virtualTour: true,
    description: "Soaring 78 stories above Manhattan with 360-degree unobstructed panoramas of Central Park and the Atlantic Ocean skyline."
  }
];

// State
let currentCurrency = 'USD';
let currencyRates = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
  GBP: { symbol: '£', rate: 0.79 },
  UZS: { symbol: "so'm", rate: 12850 }
};

let favorites = new Set([1, 3]);
let currentCategoryFilter = 'all';

// Component Code Snippets for UI KIT
const UI_SNIPPETS = {
  propertyCard: `<!-- Real Estate UI Kit: Luxury Property Card -->
<div class="property-card">
  <div class="card-media">
    <img src="assets/images/property.jpg" alt="Property">
    <div class="media-badges">
      <span class="badge-status badge-exclusive">Exclusive</span>
    </div>
    <button class="btn-icon-round media-fav-btn" aria-label="Favorite">
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
    </button>
  </div>
  <div class="card-body">
    <div class="card-price-row">
      <div class="card-price">$28,500,000</div>
      <div class="card-price-sqft">$2,298 / sq ft</div>
    </div>
    <h3 class="card-title">The Bel-Air Glass Promenade</h3>
    <div class="card-location">Bel-Air, Los Angeles, CA</div>
    <div class="card-specs">
      <div class="spec-item"><span class="spec-label">Beds</span><span class="spec-val">6</span></div>
      <div class="spec-item"><span class="spec-label">Baths</span><span class="spec-val">9</span></div>
      <div class="spec-item"><span class="spec-label">Area</span><span class="spec-val">12,400 sqft</span></div>
    </div>
    <div class="card-footer">
      <button class="btn btn-outline-gold btn-sm">Schedule Tour</button>
      <button class="btn btn-glass btn-sm">Virtual 3D</button>
    </div>
  </div>
</div>`,

  searchCapsule: `<!-- Real Estate UI Kit: Floating Search Capsule -->
<div class="search-capsule">
  <div class="search-field">
    <label>Location</label>
    <select><option>Beverly Hills & Bel-Air</option><option>Manhattan, NY</option><option>Miami Beach, FL</option></select>
  </div>
  <div class="search-field">
    <label>Property Type</label>
    <select><option>All Types</option><option>Sky Penthouse</option><option>Modern Villa</option></select>
  </div>
  <div class="search-field">
    <label>Price Range</label>
    <select><option>$10M - $25M</option><option>$25M - $50M+</option></select>
  </div>
  <div class="search-field">
    <label>Bedrooms</label>
    <select><option>4+ Bedrooms</option><option>5+ Bedrooms</option></select>
  </div>
  <button class="btn btn-gold">Search Estates</button>
</div>`,

  agentTrustCard: `<!-- Real Estate UI Kit: Agent Floating Trust Card -->
<div class="agent-floating-card">
  <div class="agent-star-box">★</div>
  <div class="agent-floating-meta">
    <h4>Top 0.1% Producer</h4>
    <p>$340M+ Closed Transaction Volume</p>
  </div>
</div>`,

  leadForm: `<!-- Real Estate UI Kit: Lead Capture Form Widget -->
<form class="lead-form-widget">
  <div class="form-group">
    <label>Full Name</label>
    <input type="text" class="form-input" placeholder="Lord / Lady / Investor" required>
  </div>
  <div class="form-group">
    <label>Email Address</label>
    <input type="email" class="form-input" placeholder="investor@domain.com" required>
  </div>
  <div class="form-group">
    <label>Preferred Estate</label>
    <select class="form-input">
      <option>Bel-Air Glass Promenade ($28.5M)</option>
      <option>Azure Waterfront Villa ($34.9M)</option>
    </select>
  </div>
  <button type="submit" class="btn btn-gold" style="width: 100%;">Request Private Dossier</button>
</form>`
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderProperties();
  initMortgageCalculator();
  initSearchAndFilters();
  initModals();
  initUIKitTabs();
  initCopyButtons();
  updateFavCount();
});

// Theme Management
function initTheme() {
  const savedTheme = localStorage.getItem('aurelia_theme') || 'dark';
  setTheme(savedTheme);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-set-theme');
      setTheme(theme);
    });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('aurelia_theme', theme);

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-set-theme') === theme);
  });
}

// Currency Formatting
function formatPrice(usdAmount) {
  const { symbol, rate } = currencyRates[currentCurrency];
  const converted = Math.round(usdAmount * rate);

  if (currentCurrency === 'UZS') {
    return `${(converted / 1000000000).toFixed(1)} mlrd ${symbol}`;
  }
  return `${symbol}${converted.toLocaleString()}`;
}

// Render Properties
function renderProperties(list = null) {
  const grid = document.getElementById('propertiesGrid');
  if (!grid) return;

  const data = list || getFilteredProperties();
  grid.innerHTML = '';

  if (data.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 4rem 1rem; color: var(--text-secondary);">
        <p style="font-size: 1.2rem; font-family: var(--font-serif); margin-bottom: 0.5rem;">No estates found matching criteria</p>
        <p style="font-size: 0.9rem;">Try adjusting your filters or search keywords.</p>
      </div>
    `;
    return;
  }

  data.forEach(prop => {
    const isFav = favorites.has(prop.id);
    const sqftPrice = Math.round(prop.priceUSD / prop.sqft);

    const card = document.createElement('article');
    card.className = 'property-card';
    card.setAttribute('data-id', prop.id);

    card.innerHTML = `
      <div class="card-media">
        <img src="${prop.image}" alt="${prop.title}" loading="lazy">
        <div class="media-badges">
          <span class="badge-status ${prop.tagClass}">${prop.tag}</span>
        </div>
        <button class="btn-icon-round media-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${prop.id}" aria-label="Save to favorites">
          <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
        ${prop.virtualTour ? `
          <div class="media-virtual-badge">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
            3D Virtual Tour
          </div>` : ''
        }
      </div>
      <div class="card-body">
        <div class="card-price-row">
          <div class="card-price">${formatPrice(prop.priceUSD)}</div>
          <div class="card-price-sqft">${formatPrice(sqftPrice)} / sqft</div>
        </div>
        <h3 class="card-title">${prop.title}</h3>
        <div class="card-location">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          ${prop.location}
        </div>
        <div class="card-specs">
          <div class="spec-item">
            <span class="spec-label">Beds</span>
            <span class="spec-val">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"></path></svg>
              ${prop.beds}
            </span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Baths</span>
            <span class="spec-val">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 6h6m-3-3v6m-7 8v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"></path></svg>
              ${prop.baths}
            </span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Living Area</span>
            <span class="spec-val">${prop.sqft.toLocaleString()} sqft</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-outline-gold btn-sm schedule-tour-trigger" data-prop-title="${prop.title}">
            Schedule Tour
          </button>
          <button class="btn btn-glass btn-sm view-tour-trigger" data-prop-id="${prop.id}">
            3D Gallery
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-attach fav listener
  document.querySelectorAll('.media-fav-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.getAttribute('data-fav-id'), 10);
      if (favorites.has(id)) {
        favorites.delete(id);
        btn.classList.remove('active');
        showToast("Removed estate from your private collection");
      } else {
        favorites.add(id);
        btn.classList.add('active');
        showToast("Added estate to your private collection ★");
      }
      updateFavCount();
    });
  });

  // Re-attach modal triggers
  document.querySelectorAll('.schedule-tour-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-prop-title');
      openTourModal(title);
    });
  });

  document.querySelectorAll('.view-tour-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-prop-id'), 10);
      openGalleryModal(id);
    });
  });
}

function updateFavCount() {
  const badge = document.getElementById('favCountBadge');
  if (badge) {
    badge.textContent = favorites.size;
  }
}

function getFilteredProperties() {
  if (currentCategoryFilter === 'all') {
    return PROPERTIES;
  }
  return PROPERTIES.filter(p => p.category === currentCategoryFilter);
}

// Search and Filters
function initSearchAndFilters() {
  // Category Tabs
  document.querySelectorAll('.filter-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentCategoryFilter = pill.getAttribute('data-category');
      renderProperties();
    });
  });

  // Sort Dropdown
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      const val = e.target.value;
      let list = [...getFilteredProperties()];
      if (val === 'price-asc') {
        list.sort((a, b) => a.priceUSD - b.priceUSD);
      } else if (val === 'price-desc') {
        list.sort((a, b) => b.priceUSD - a.priceUSD);
      } else if (val === 'beds') {
        list.sort((a, b) => b.beds - a.beds);
      }
      renderProperties(list);
    });
  }

  // Hero Search Capsule Submit
  const heroSearchBtn = document.getElementById('heroSearchBtn');
  if (heroSearchBtn) {
    heroSearchBtn.addEventListener('click', () => {
      const loc = document.getElementById('searchLocation').value;
      const type = document.getElementById('searchType').value;
      const maxPrice = parseInt(document.getElementById('searchPrice').value, 10);

      const filtered = PROPERTIES.filter(p => {
        const matchLoc = loc === 'all' || p.location.toLowerCase().includes(loc.toLowerCase());
        const matchType = type === 'all' || p.category === type;
        const matchPrice = isNaN(maxPrice) || p.priceUSD <= maxPrice;
        return matchLoc && matchType && matchPrice;
      });

      renderProperties(filtered);
      showToast(`Found ${filtered.length} matching estates`);

      const target = document.getElementById('properties');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Currency Switcher
  const currencySelect = document.getElementById('currencySelect');
  if (currencySelect) {
    currencySelect.addEventListener('change', (e) => {
      currentCurrency = e.target.value;
      renderProperties();
      calculateMortgage();
      showToast(`Switched currency to ${currentCurrency}`);
    });
  }
}

// Interactive Mortgage Calculator
function initMortgageCalculator() {
  const homePriceInput = document.getElementById('calcHomePrice');
  const downPaymentInput = document.getElementById('calcDownPayment');
  const interestInput = document.getElementById('calcInterest');
  const termInput = document.getElementById('calcTerm');

  if (!homePriceInput) return;

  [homePriceInput, downPaymentInput, interestInput, termInput].forEach(elem => {
    elem.addEventListener('input', calculateMortgage);
  });

  calculateMortgage();
}

function calculateMortgage() {
  const price = parseFloat(document.getElementById('calcHomePrice').value) || 28500000;
  const downPercent = parseFloat(document.getElementById('calcDownPayment').value) || 20;
  const interestRate = (parseFloat(document.getElementById('calcInterest').value) || 6.2) / 100;
  const termYears = parseInt(document.getElementById('calcTerm').value, 10) || 30;

  // Labels update
  document.getElementById('valHomePrice').textContent = formatPrice(price);
  const downAmount = price * (downPercent / 100);
  document.getElementById('valDownPayment').textContent = `${downPercent}% (${formatPrice(downAmount)})`;
  document.getElementById('valInterest').textContent = `${(interestRate * 100).toFixed(2)}%`;
  document.getElementById('valTerm').textContent = `${termYears} Years`;

  // Loan calculation
  const loanPrincipal = price - downAmount;
  const monthlyRate = interestRate / 12;
  const numPayments = termYears * 12;

  let monthlyPrincipalInterest = 0;
  if (monthlyRate > 0) {
    monthlyPrincipalInterest = (loanPrincipal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
  } else {
    monthlyPrincipalInterest = loanPrincipal / numPayments;
  }

  // Estimated Property Tax (1.15% annual), Insurance (0.35% annual), HOA ($2,200/mo luxury standard)
  const monthlyTax = (price * 0.0115) / 12;
  const monthlyInsurance = (price * 0.0035) / 12;
  const monthlyHOA = 2200;

  const totalMonthly = monthlyPrincipalInterest + monthlyTax + monthlyInsurance + monthlyHOA;

  document.getElementById('calcMonthlyTotal').textContent = `${formatPrice(Math.round(totalMonthly))} / mo`;
  document.getElementById('legPrincipal').textContent = formatPrice(Math.round(monthlyPrincipalInterest));
  document.getElementById('legTax').textContent = formatPrice(Math.round(monthlyTax));
  document.getElementById('legInsurance').textContent = formatPrice(Math.round(monthlyInsurance));
  document.getElementById('legHOA').textContent = formatPrice(Math.round(monthlyHOA));

  // Dynamic bar widths
  const pPct = (monthlyPrincipalInterest / totalMonthly) * 100;
  const tPct = (monthlyTax / totalMonthly) * 100;
  const iPct = (monthlyInsurance / totalMonthly) * 100;
  const hPct = (monthlyHOA / totalMonthly) * 100;

  document.getElementById('barPrincipal').style.width = `${pPct}%`;
  document.getElementById('barTax').style.width = `${tPct}%`;
  document.getElementById('barInsurance').style.width = `${iPct}%`;
  document.getElementById('barHOA').style.width = `${hPct}%`;
}

// UI KIT Showcase Section Tabs & Interactivity
function initUIKitTabs() {
  document.querySelectorAll('.uikit-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.uikit-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.uikit-tab-pane').forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(btn.getAttribute('data-uikit-target'));
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // Toggle Code Viewers in UI Kit
  document.querySelectorAll('.toggle-code-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target-code');
      const box = document.getElementById(targetId);
      if (box) {
        box.classList.toggle('show');
        btn.textContent = box.classList.contains('show') ? 'Hide Code' : 'View Code';
      }
    });
  });
}

// Copy Buttons (Color Tokens & Component Snippets)
function initCopyButtons() {
  // Swatch copy
  document.querySelectorAll('.color-swatch-card').forEach(card => {
    card.addEventListener('click', () => {
      const hex = card.getAttribute('data-hex');
      navigator.clipboard.writeText(hex).then(() => {
        showToast(`Copied token: ${hex} to clipboard!`);
      }).catch(() => {
        showToast(`Token: ${hex}`);
      });
    });
  });

  // Component Code Copy
  document.querySelectorAll('.copy-snippet-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-snippet-key');
      const code = UI_SNIPPETS[key] || '';
      navigator.clipboard.writeText(code).then(() => {
        showToast(`UI Component code copied to clipboard! 📋`);
      });
    });
  });
}

// Modals Logic
function initModals() {
  // Tour Modal
  const tourModal = document.getElementById('tourModal');
  const galleryModal = document.getElementById('galleryModal');

  document.querySelectorAll('.modal-close-btn, .modal-backdrop').forEach(elem => {
    elem.addEventListener('click', (e) => {
      if (e.target === elem) {
        closeAllModals();
      }
    });
  });

  // Time Slot Selection
  document.querySelectorAll('.time-slot-btn').forEach(slot => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.time-slot-btn').forEach(s => s.classList.remove('active'));
      slot.classList.add('active');
    });
  });

  // Tour Booking Form Submit
  const tourForm = document.getElementById('tourBookingForm');
  if (tourForm) {
    tourForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeAllModals();
      showToast('Viewing request confirmed! Our executive concierge will reach out within 2 hours. ✨');
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input) input.value = '';
      showToast('Subscribed to Private Market Intelligence Dossier.');
    });
  }

  // Keydown Escape
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
    }
  });
}

function openTourModal(propTitle = '') {
  const modal = document.getElementById('tourModal');
  const titleElem = document.getElementById('tourModalPropTitle');
  if (titleElem && propTitle) {
    titleElem.textContent = propTitle;
  }
  if (modal) {
    modal.classList.add('open');
  }
}

function openGalleryModal(propId) {
  const prop = PROPERTIES.find(p => p.id === propId) || PROPERTIES[0];
  const modal = document.getElementById('galleryModal');
  if (!modal) return;

  document.getElementById('galleryModalTitle').textContent = prop.title;
  document.getElementById('galleryModalPrice').textContent = formatPrice(prop.priceUSD);
  document.getElementById('galleryModalLoc').textContent = prop.location;
  document.getElementById('galleryModalDesc').textContent = prop.description;
  document.getElementById('galleryModalImg').src = prop.image;

  modal.classList.add('open');
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop').forEach(m => m.classList.remove('open'));
}

// Toast Notifications
function showToast(message) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <span class="toast-icon">✨</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 20);

  // Auto remove
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}
