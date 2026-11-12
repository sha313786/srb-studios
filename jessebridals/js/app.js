/**
 * JESSE BRIDALS — Interactive Web Application
 * Bridal Estimator, WhatsApp Booking Engine, Gallery Filter, FAQ Accordion
 */

document.addEventListener('DOMContentLoaded', () => {
  initEstimator();
  initGalleryFilter();
  initFaqAccordion();
  initMobileMenu();
  initSmoothScroll();
});

/* ==========================================================================
   1. Interactive Bridal Package & Pre-Pleating Estimator
   ========================================================================== */
function initEstimator() {
  const sareeCountEl = document.getElementById('saree-count');
  const btnMinus = document.getElementById('btn-saree-minus');
  const btnPlus = document.getElementById('btn-saree-plus');
  
  // Checkbox add-ons
  const chkBridalMakeup = document.getElementById('chk-bridal-makeup');
  const chkOnSpotDraping = document.getElementById('chk-onspot-draping');
  const chkGuestDraping = document.getElementById('chk-guest-draping');
  const chkLuxuryBox = document.getElementById('chk-luxury-box');
  const chkDoorstepPickup = document.getElementById('chk-doorstep-pickup');

  // Input Fields
  const inputEventDate = document.getElementById('event-date');
  const inputLocation = document.getElementById('event-location');
  const inputClientName = document.getElementById('client-name');

  // Summary Elements
  const sumSareeCount = document.getElementById('sum-saree-count');
  const sumSareeCost = document.getElementById('sum-saree-cost');
  const sumAddonsList = document.getElementById('sum-addons-list');
  const sumTotalAmount = document.getElementById('sum-total-amount');
  const btnBookWhatsApp = document.getElementById('btn-book-whatsapp');

  if (!sareeCountEl || !btnBookWhatsApp) return;

  let sareeCount = 3; // Default 3 sarees

  const PRICING = {
    sareeBase: 400,          // ₹400 per saree pre-pleating & steam iron
    sareeBulkDiscount: 350,  // ₹350 per saree if 5 or more
    bridalMakeup: 8500,     // Signature Bridal HD Makeup, Hair & Styling
    onSpotDraping: 1500,     // On-spot bride draping at venue
    guestDraping: 1200,      // Guest draping (2 people)
    luxuryBox: 300,          // Heavy magnetic preservation box
    doorstepPickup: 250      // Express 2-way pickup/drop in Chennai
  };

  function updateCalculation() {
    // Saree Cost calculation
    const unitPrice = sareeCount >= 5 ? PRICING.sareeBulkDiscount : PRICING.sareeBase;
    const sareeTotal = sareeCount * unitPrice;

    if (sumSareeCount) {
      sumSareeCount.textContent = `${sareeCount} Saree${sareeCount > 1 ? 's' : ''} (₹${unitPrice}/ea)`;
    }
    if (sumSareeCost) {
      sumSareeCost.textContent = `₹${sareeTotal.toLocaleString('en-IN')}`;
    }

    let addOnsTotal = 0;
    const activeAddons = [];

    if (chkBridalMakeup && chkBridalMakeup.checked) {
      addOnsTotal += PRICING.bridalMakeup;
      activeAddons.push({ name: 'Signature Bridal HD Makeup & Hair', cost: PRICING.bridalMakeup });
    }
    if (chkOnSpotDraping && chkOnSpotDraping.checked) {
      addOnsTotal += PRICING.onSpotDraping;
      activeAddons.push({ name: 'On-Spot Bridal Draping (Venue)', cost: PRICING.onSpotDraping });
    }
    if (chkGuestDraping && chkGuestDraping.checked) {
      addOnsTotal += PRICING.guestDraping;
      activeAddons.push({ name: 'Bridesmaids / Guest Draping', cost: PRICING.guestDraping });
    }
    if (chkLuxuryBox && chkLuxuryBox.checked) {
      addOnsTotal += PRICING.luxuryBox;
      activeAddons.push({ name: 'Luxury Preservation Gift Box', cost: PRICING.luxuryBox });
    }
    if (chkDoorstepPickup && chkDoorstepPickup.checked) {
      addOnsTotal += PRICING.doorstepPickup;
      activeAddons.push({ name: 'Doorstep Chennai Courier / Pickup', cost: PRICING.doorstepPickup });
    }

    // Render Add-ons in summary
    if (sumAddonsList) {
      if (activeAddons.length === 0) {
        sumAddonsList.innerHTML = `<li class="no-addons"><span>No add-ons selected</span><span>₹0</span></li>`;
      } else {
        sumAddonsList.innerHTML = activeAddons.map(item => `
          <li>
            <span>${item.name}</span>
            <span>+₹${item.cost.toLocaleString('en-IN')}</span>
          </li>
        `).join('');
      }
    }

    const grandTotal = sareeTotal + addOnsTotal;
    if (sumTotalAmount) {
      sumTotalAmount.textContent = `₹${grandTotal.toLocaleString('en-IN')}`;
    }

    // Update WhatsApp Link
    const clientName = (inputClientName && inputClientName.value.trim()) || 'A Bride';
    const eventDate = (inputEventDate && inputEventDate.value) || 'Upcoming Wedding/Event';
    const location = (inputLocation && inputLocation.value.trim()) || 'Chennai';

    const addonText = activeAddons.length > 0 
      ? activeAddons.map(a => `• ${a.name} (₹${a.cost})`).join('\n')
      : '• Saree Pre-Pleating & Box Folding Only';

    const message = 
`🌸 *JESSE BRIDALS BOOKING INQUIRY* 🌸
Hello Sumaiya! I would like to book your bridal and saree draping services:

👤 *Client:* ${clientName}
📅 *Event Date:* ${eventDate}
📍 *Location / Venue:* ${location}

🥻 *Services Selected:*
• ${sareeCount} Saree(s) Pre-Pleating & Box Folding (₹${sareeTotal})
${addonText}

💎 *Estimated Total:* ₹${grandTotal.toLocaleString('en-IN')}

Could you please confirm your date availability and slot timings? Thank you! ✨`;

    // Jesse Bridals WhatsApp endpoint (formatted phone link)
    // 91 prefix for India
    const waPhone = '919840000000'; // Default placeholder clean international format
    btnBookWhatsApp.href = `https://wa.me/${waPhone}?text=${encodeURIComponent(message)}`;
  }

  // Event Listeners for Counter
  btnMinus.addEventListener('click', () => {
    if (sareeCount > 1) {
      sareeCount--;
      sareeCountEl.textContent = sareeCount;
      updateCalculation();
    }
  });

  btnPlus.addEventListener('click', () => {
    if (sareeCount < 25) {
      sareeCount++;
      sareeCountEl.textContent = sareeCount;
      updateCalculation();
    }
  });

  // Checkbox Card Toggles
  const checkboxCards = document.querySelectorAll('.custom-checkbox-card');
  checkboxCards.forEach(card => {
    const input = card.querySelector('input[type="checkbox"]');
    if (input) {
      input.addEventListener('change', () => {
        if (input.checked) {
          card.classList.add('selected');
        } else {
          card.classList.remove('selected');
        }
        updateCalculation();
      });
    }
  });

  // Input Changes
  [inputEventDate, inputLocation, inputClientName].forEach(field => {
    if (field) {
      field.addEventListener('input', updateCalculation);
    }
  });

  // Initial Calculation
  updateCalculation();
}

/* ==========================================================================
   2. Curated Gallery / Lookbook Filter
   ========================================================================== */
function initGalleryFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = document.querySelectorAll('.gallery-card');

  if (!filterBtns.length || !galleryCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ==========================================================================
   3. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
        }
      });

      // Toggle current
      if (isOpen) {
        item.classList.remove('active');
      } else {
        item.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   4. Mobile Navigation Toggle
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      if (isVisible) {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = '#FAF7F2';
        navLinks.style.padding = '24px';
        navLinks.style.borderBottom = '1px solid #E8E0D8';
        navLinks.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
      }
    });
  }
}

/* ==========================================================================
   5. Smooth Scroll Navigation
   ========================================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
