/**
 * Koʻshk — Toshkentdagi koʻchmas mulk agentligi
 * Uy-joylar roʻyxati, ipoteka kalkulyatori va UI komponentlar
 */

// Property Database
const PROPERTIES = [
  {
    id: 1,
    title: "Yunusoboddagi hovli uy",
    category: "villa",
    categoryLabel: "Hovli uy",
    priceUSD: 420000,
    location: "Yunusobod, 13-mavze",
    beds: 5,
    baths: 3,
    sqft: 320,
    garage: 2,
    tag: "Eksklyuziv",
    tagClass: "badge-exclusive",
    image: "./assets/images/hero-villa.jpg",
    featured: true,
    virtualTour: true,
    description: "Ikki qavatli gʻisht uy, 6 sotix hovli, uzum soʻrisi va yozgi oshxona. Maktab va bozor 5 daqiqalik yoʻlda."
  },
  {
    id: 2,
    title: "Qibraydagi dala hovli",
    category: "waterfront",
    categoryLabel: "Shahar tashqarisida",
    priceUSD: 260000,
    location: "Toshkent viloyati, Qibray tumani",
    beds: 4,
    baths: 2,
    sqft: 240,
    garage: 2,
    tag: "Tavsiya",
    tagClass: "badge-featured",
    image: "./assets/images/coastal-villa.jpg",
    featured: true,
    virtualTour: true,
    description: "12 sotix bogʻ, mevali daraxtlar va basseyn. Toshkent halqa yoʻlidan 15 daqiqa."
  },
  {
    id: 3,
    title: "Mirobodda 3 xonali kvartira",
    category: "penthouse",
    categoryLabel: "Kvartira",
    priceUSD: 185000,
    location: "Mirobod tumani, Nukus koʻchasi",
    beds: 3,
    baths: 2,
    sqft: 96,
    garage: 1,
    tag: "Yangi",
    tagClass: "badge-new",
    image: "./assets/images/interior-penthouse.jpg",
    featured: true,
    virtualTour: true,
    description: "2024-yilda topshirilgan uy, 7-qavat, taʼmirlangan, mebel bilan. Yer osti avtoturargohi bor."
  },
  {
    id: 4,
    title: "Mirzo Ulugʻbekdagi zamonaviy uy",
    category: "villa",
    categoryLabel: "Hovli uy",
    priceUSD: 560000,
    location: "Mirzo Ulugʻbek tumani, Qorasuv",
    beds: 6,
    baths: 4,
    sqft: 410,
    garage: 3,
    tag: "Faqat bizda",
    tagClass: "badge-exclusive",
    image: "./assets/images/modern-estate.jpg",
    featured: false,
    virtualTour: true,
    description: "Uch qavatli uy, issiq pol, quyosh panellari, 8 sotix hovli. Hujjatlari tayyor, darhol koʻchib kirish mumkin."
  },
  {
    id: 5,
    title: "Chorvoq yaqinidagi dacha",
    category: "waterfront",
    categoryLabel: "Shahar tashqarisida",
    priceUSD: 310000,
    location: "Toshkent viloyati, Boʻstonliq tumani",
    beds: 4,
    baths: 3,
    sqft: 280,
    garage: 2,
    tag: "Eksklyuziv",
    tagClass: "badge-exclusive",
    image: "./assets/images/coastal-villa.jpg",
    featured: true,
    virtualTour: true,
    description: "Togʻ manzarali dacha, 15 sotix yer, oʻz quduq suvi. Chorvoq suv omboriga 10 daqiqa."
  },
  {
    id: 6,
    title: "Toshkent City yonida 4 xonali",
    category: "penthouse",
    categoryLabel: "Kvartira",
    priceUSD: 340000,
    location: "Shayxontohur tumani, Furqat koʻchasi",
    beds: 4,
    baths: 2,
    sqft: 140,
    garage: 1,
    tag: "Tavsiya",
    tagClass: "badge-featured",
    image: "./assets/images/interior-penthouse.jpg",
    featured: false,
    virtualTour: true,
    description: "15-qavat, shaharga qaragan katta deraza, ikki sanuzel. Uyda konserj va bolalar maydonchasi."
  }
];

// State
let currentCurrency = 'UZS';
let currencyRates = {
  USD: { symbol: '$', rate: 1 },
  UZS: { symbol: 'soʻm', rate: 12850 }
};

let favorites = new Set([1, 3]);
let currentCategoryFilter = 'all';

// Component Code Snippets for UI KIT
const UI_SNIPPETS = {
  propertyCard: `<!-- Koʻshk UI: uy-joy kartasi -->
<div class="property-card">
  <div class="card-media">
    <img src="assets/images/property.jpg" alt="Uy-joy">
    <div class="media-badges">
      <span class="badge-status badge-exclusive">Eksklyuziv</span>
    </div>
    <button class="btn-icon-round media-fav-btn" aria-label="Saqlash">
      <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
    </button>
  </div>
  <div class="card-body">
    <div class="card-price-row">
      <div class="card-price">$420 000</div>
      <div class="card-price-sqft">$1 312 / m²</div>
    </div>
    <h3 class="card-title">Yunusoboddagi hovli uy</h3>
    <div class="card-location">Yunusobod, 13-mavze</div>
    <div class="card-specs">
      <div class="spec-item"><span class="spec-label">Xona</span><span class="spec-val">5</span></div>
      <div class="spec-item"><span class="spec-label">Sanuzel</span><span class="spec-val">3</span></div>
      <div class="spec-item"><span class="spec-label">Maydon</span><span class="spec-val">320 m²</span></div>
    </div>
    <div class="card-footer">
      <button class="btn btn-outline-gold btn-sm">Koʻrishga yozilish</button>
      <button class="btn btn-glass btn-sm">Video</button>
    </div>
  </div>
</div>`,

  searchCapsule: `<!-- Koʻshk UI: qidiruv paneli -->
<div class="search-capsule">
  <div class="search-field">
    <label>Hudud</label>
    <select><option>Yunusobod</option><option>Mirobod</option><option>Toshkent viloyati</option></select>
  </div>
  <div class="search-field">
    <label>Turi</label>
    <select><option>Hammasi</option><option>Kvartira</option><option>Hovli uy</option></select>
  </div>
  <div class="search-field">
    <label>Narx</label>
    <select><option>$200 000 gacha</option><option>$200 000 – $600 000</option></select>
  </div>
  <div class="search-field">
    <label>Xonalar</label>
    <select><option>3 xonadan</option><option>5 xonadan</option></select>
  </div>
  <button class="btn btn-gold">Qidirish</button>
</div>`,

  agentTrustCard: `<!-- Koʻshk UI: agent kartasi -->
<div class="agent-floating-card">
  <div class="agent-star-box">★</div>
  <div class="agent-floating-meta">
    <h4>Top 0.1% Producer</h4>
    <p>640 dan ortiq bitim</p>
  </div>
</div>`,

  leadForm: `<!-- Koʻshk UI: soʻrov formasi -->
<form class="lead-form-widget">
  <div class="form-group">
    <label>Ism va familiya</label>
    <input type="text" class="form-input" placeholder="Ismingiz" required>
  </div>
  <div class="form-group">
    <label>Telefon raqam</label>
    <input type="tel" class="form-input" placeholder="+998 90 123 45 67" required>
  </div>
  <div class="form-group">
    <label>Qaysi uy-joy</label>
    <select class="form-input">
      <option>Yunusoboddagi hovli uy ($420 000)</option>
      <option>Qibraydagi dala hovli ($260 000)</option>
    </select>
  </div>
  <button type="submit" class="btn btn-gold" style="width: 100%;">Soʻrov yuborish</button>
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
    return converted >= 1e9 ? `${(converted / 1e9).toFixed(2).replace('.', ',')} mlrd ${symbol}` : converted >= 1e6 ? `${(converted / 1e6).toFixed(1).replace('.', ',')} mln ${symbol}` : `${converted.toLocaleString('ru-RU').replace(/\u00a0/g, ' ')} ${symbol}`;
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
        <button class="btn-icon-round media-fav-btn ${isFav ? 'active' : ''}" data-fav-id="${prop.id}" aria-label="Saqlash">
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
          <div class="card-price-sqft">${formatPrice(sqftPrice)} / m²</div>
        </div>
        <h3 class="card-title">${prop.title}</h3>
        <div class="card-location">
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          ${prop.location}
        </div>
        <div class="card-specs">
          <div class="spec-item">
            <span class="spec-label">Xona</span>
            <span class="spec-val">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"></path></svg>
              ${prop.beds}
            </span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Sanuzel</span>
            <span class="spec-val">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 6h6m-3-3v6m-7 8v2a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-2"></path></svg>
              ${prop.baths}
            </span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Living Area</span>
            <span class="spec-val">${prop.sqft} m²</span>
          </div>
        </div>
        <div class="card-footer">
          <button class="btn btn-outline-gold btn-sm schedule-tour-trigger" data-prop-title="${prop.title}">
            Koʻrishga yozilish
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
        showToast("Saqlanganlardan olib tashlandi");
      } else {
        favorites.add(id);
        btn.classList.add('active');
        showToast("Saqlandi");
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
      showToast(`${filtered.length} ta uy-joy topildi`);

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
      showToast(`Valyuta: ${currentCurrency}`);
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
  const price = parseFloat(document.getElementById('calcHomePrice').value) || 185000;
  const downPercent = parseFloat(document.getElementById('calcDownPayment').value) || 20;
  const interestRate = (parseFloat(document.getElementById('calcInterest').value) || 20) / 100;
  const termYears = parseInt(document.getElementById('calcTerm').value, 10) || 15;

  // Labels update
  document.getElementById('valHomePrice').textContent = formatPrice(price);
  const downAmount = price * (downPercent / 100);
  document.getElementById('valDownPayment').textContent = `${downPercent}% (${formatPrice(downAmount)})`;
  document.getElementById('valInterest').textContent = `${(interestRate * 100).toFixed(2)}%`;
  document.getElementById('valTerm').textContent = `${termYears} yil`;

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

  // Taxmin: mol-mulk soligʻi (yiliga 0,2%), sugʻurta (yiliga 0,3%), kommunal xizmatlar (oyiga ~$60)
  const monthlyTax = (price * 0.002) / 12;
  const monthlyInsurance = (price * 0.003) / 12;
  const monthlyHOA = 60;

  const totalMonthly = monthlyPrincipalInterest + monthlyTax + monthlyInsurance + monthlyHOA;

  document.getElementById('calcMonthlyTotal').textContent = `${formatPrice(Math.round(totalMonthly))} / oy`;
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
        btn.textContent = box.classList.contains('show') ? 'Hide Code' : 'Kodni koʻrish';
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
        showToast(`Nusxalandi: ${hex}`);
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
        showToast(`Komponent kodi nusxalandi`);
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
      showToast('Soʻrov qabul qilindi. Agent 2 soat ichida qoʻngʻiroq qiladi.');
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input) input.value = '';
      showToast('Obuna boʻldingiz. Yangi eʼlonlar har dushanba keladi.');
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
    <span class="toast-icon"></span>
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
