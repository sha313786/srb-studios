/* ==========================================================================
   GAMEVAULT - CORE APPLICATION CONTROLLER & CATALOG ENGINE
   ========================================================================== */

let currentPlatform = 'all';
let currentGenre = 'all';
let currentSort = 'popular';
let searchQuery = '';
let showWishlistOnly = false;

let shooterInstance = null;
let aimTrainerInstance = null;
let snakeInstance = null;

document.addEventListener('DOMContentLoaded', () => {
  initWishlistState();
  renderCatalog();
  renderUpcomingRadar();
  initSearchAndFilters();
  initSpecChecker();
  initRandomizer();
  initArcadeSection();
  initModals();
});

/* ==========================================================================
   WISHLIST STATE (LOCALSTORAGE)
   ========================================================================== */
function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem('gv_saved_wishlist') || '[]');
  } catch (_) {
    return [];
  }
}

function toggleWishlist(gameId) {
  let list = getWishlist();
  if (list.includes(gameId)) {
    list = list.filter(id => id !== gameId);
    showNotification('Removed from Saved Vault', 'info');
  } else {
    list.push(gameId);
    showNotification('⭐ Added to your Saved Vault!', 'success');
  }
  localStorage.setItem('gv_saved_wishlist', JSON.stringify(list));
  initWishlistState();
  renderCatalog();
}

function initWishlistState() {
  const count = getWishlist().length;
  const countBadge = document.getElementById('wishlist-badge-count');
  if (countBadge) countBadge.textContent = count;
}

/* ==========================================================================
   RENDER GAMES CATALOG
   ========================================================================== */
function renderCatalog() {
  const container = document.getElementById('games-grid-container');
  if (!container) return;

  const wishlist = getWishlist();

  let filtered = ALL_GAMES_DATABASE.filter(game => {
    // Platform match
    if (currentPlatform !== 'all' && !game.platforms.includes(currentPlatform)) {
      return false;
    }
    // Genre match
    if (currentGenre !== 'all' && !game.genres.some(g => g.toLowerCase() === currentGenre.toLowerCase())) {
      return false;
    }
    // Search match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = game.title.toLowerCase().includes(q);
      const matchGenre = game.genres.some(g => g.toLowerCase().includes(q));
      const matchDev = game.developer.toLowerCase().includes(q);
      if (!matchTitle && !matchGenre && !matchDev) return false;
    }
    // Wishlist only filter
    if (showWishlistOnly && !wishlist.includes(game.id)) {
      return false;
    }
    return true;
  });

  // Sort logic
  if (currentSort === 'popular') {
    filtered.sort((a, b) => b.upvotes - a.upvotes);
  } else if (currentSort === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (currentSort === 'free') {
    filtered.sort((a, b) => (b.isFree === a.isFree ? 0 : b.isFree ? 1 : -1));
  } else if (currentSort === 'title') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  // Update counter
  const counterEl = document.getElementById('catalog-results-count');
  if (counterEl) counterEl.textContent = `Showing ${filtered.length} games`;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="empty-catalog-box">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🎮</div>
        <h3 style="font-family: 'Orbitron', sans-serif; color: #fff; margin-bottom: 0.5rem;">No Games Found</h3>
        <p style="color: var(--text-muted); font-size: 0.95rem;">Try adjusting your search terms, platform filters, or genre selection.</p>
        <button class="cyber-action-btn" onclick="resetAllFilters()" style="margin-top: 1.5rem;">Reset All Filters</button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(game => {
    const isSaved = wishlist.includes(game.id);

    return `
      <article class="game-card" data-game-id="${game.id}">
        <!-- Visual Banner Art Box -->
        <div class="card-visual-header" style="background: linear-gradient(135deg, ${game.accentColor}33 0%, #0d1222 100%); border-bottom: 2px solid ${game.accentColor};">
          <span class="card-hero-tag">${game.coverTag}</span>
          <button class="wishlist-heart-btn ${isSaved ? 'active' : ''}" data-game-id="${game.id}" title="${isSaved ? 'Remove from Vault' : 'Save to Vault'}" aria-label="Toggle favorite">
            ${isSaved ? '★' : '☆'}
          </button>
          <div class="card-title-overlay">
            <span class="card-badge-pill">${game.badge}</span>
            <h3 class="card-game-title">${game.title}</h3>
          </div>
        </div>

        <!-- Card Content Body -->
        <div class="card-content-body">
          <div class="card-meta-strip">
            <span class="card-rating">★ ${game.rating}</span>
            <span class="card-price ${game.isFree ? 'free' : ''}">${game.price}</span>
            <span class="card-players">${game.playerCount}</span>
          </div>

          <p class="card-desc">${game.shortDesc}</p>

          <!-- Genre Tags -->
          <div class="card-genre-tags">
            ${game.genres.slice(0, 3).map(g => `<span class="c-genre-tag">${g}</span>`).join('')}
          </div>

          <!-- Platforms List -->
          <div class="card-platforms-strip">
            <span>Platforms:</span>
            <div class="platform-icons">
              ${game.platforms.map(p => `<span class="plat-tag">${p}</span>`).join('')}
            </div>
          </div>
        </div>

        <!-- Card Action Footer -->
        <div class="card-footer-actions">
          <button class="view-game-btn" data-game-id="${game.id}">
            Game Dossier & Specs →
          </button>
          <button class="upvote-pill-btn" data-game-id="${game.id}">
            ▲ <span class="vote-num">${game.upvotes.toLocaleString()}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Attach card event handlers
  container.querySelectorAll('.view-game-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const gid = e.currentTarget.getAttribute('data-game-id');
      const game = ALL_GAMES_DATABASE.find(g => g.id === gid);
      openGameDetailsModal(game);
    });
  });

  container.querySelectorAll('.wishlist-heart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const gid = e.currentTarget.getAttribute('data-game-id');
      toggleWishlist(gid);
    });
  });

  container.querySelectorAll('.upvote-pill-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const gid = e.currentTarget.getAttribute('data-game-id');
      const game = ALL_GAMES_DATABASE.find(g => g.id === gid);
      if (game) {
        game.upvotes++;
        const numSpan = e.currentTarget.querySelector('.vote-num');
        if (numSpan) numSpan.textContent = game.upvotes.toLocaleString();
        showNotification(`▲ Upvoted ${game.title}!`, 'success');
      }
    });
  });
}

function resetAllFilters() {
  currentPlatform = 'all';
  currentGenre = 'all';
  searchQuery = '';
  showWishlistOnly = false;

  document.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelector('.filter-tab-btn[data-platform="all"]')?.classList.add('active');

  const searchInput = document.getElementById('master-search-input');
  if (searchInput) searchInput.value = '';

  const genreSelect = document.getElementById('genre-select-dropdown');
  if (genreSelect) genreSelect.value = 'all';

  renderCatalog();
}

/* ==========================================================================
   SEARCH, SORT, AND FILTER LISTENERS
   ========================================================================== */
function initSearchAndFilters() {
  // Search input with debounce
  const searchInput = document.getElementById('master-search-input');
  let timeout = null;
  searchInput?.addEventListener('input', (e) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      searchQuery = e.target.value.trim();
      renderCatalog();
    }, 200);
  });

  // Clear search
  document.getElementById('clear-search-btn')?.addEventListener('click', () => {
    if (searchInput) searchInput.value = '';
    searchQuery = '';
    renderCatalog();
  });

  // Platform tabs
  document.querySelectorAll('.filter-tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
      e.currentTarget.classList.add('active');
      currentPlatform = e.currentTarget.getAttribute('data-platform');
      renderCatalog();
    });
  });

  // Genre select
  const genreSelect = document.getElementById('genre-select-dropdown');
  genreSelect?.addEventListener('change', (e) => {
    currentGenre = e.target.value;
    renderCatalog();
  });

  // Sort select
  const sortSelect = document.getElementById('sort-select-dropdown');
  sortSelect?.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderCatalog();
  });

  // Wishlist toggle button
  const wishlistToggle = document.getElementById('wishlist-filter-toggle');
  wishlistToggle?.addEventListener('click', () => {
    showWishlistOnly = !showWishlistOnly;
    wishlistToggle.classList.toggle('active', showWishlistOnly);
    renderCatalog();
  });
}

/* ==========================================================================
   GAME DETAILS MODAL
   ========================================================================== */
function openGameDetailsModal(game) {
  if (!game) return;
  const modal = document.getElementById('modal-game-dossier');
  if (!modal) return;

  document.getElementById('modal-title').textContent = game.title;
  document.getElementById('modal-tagline').textContent = `${game.developer} • ${game.releaseDate}`;
  document.getElementById('modal-synopsis').textContent = game.synopsis;
  document.getElementById('modal-rating-badge').textContent = `★ ${game.rating} / 10`;
  document.getElementById('modal-metacritic').textContent = `Metacritic: ${game.metacritic}`;
  document.getElementById('modal-price').textContent = game.price;
  document.getElementById('modal-modes').textContent = game.modes;

  // Render Platform Tags
  const platBox = document.getElementById('modal-platforms-box');
  if (platBox) {
    platBox.innerHTML = game.platforms.map(p => `<span class="plat-tag">${p}</span>`).join('');
  }

  // Render Specs
  document.getElementById('spec-min-cpu').textContent = game.minSpecs.cpu;
  document.getElementById('spec-min-gpu').textContent = game.minSpecs.gpu;
  document.getElementById('spec-min-ram').textContent = game.minSpecs.ram;
  document.getElementById('spec-min-storage').textContent = game.minSpecs.storage;

  document.getElementById('spec-rec-cpu').textContent = game.recSpecs.cpu;
  document.getElementById('spec-rec-gpu').textContent = game.recSpecs.gpu;
  document.getElementById('spec-rec-ram').textContent = game.recSpecs.ram;

  // Official link
  const linkBtn = document.getElementById('modal-official-link');
  if (linkBtn) {
    linkBtn.href = game.officialUrl;
  }

  modal.showModal();
}

/* ==========================================================================
   CAN I RUN IT? PC SYSTEM CHECKER TOOL
   ========================================================================== */
function initSpecChecker() {
  const selectGame = document.getElementById('checker-game-select');
  if (!selectGame) return;

  // Populate games
  selectGame.innerHTML = ALL_GAMES_DATABASE.map(g => `<option value="${g.id}">${g.title}</option>`).join('');

  const form = document.getElementById('pc-checker-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const selectedId = selectGame.value;
    const game = ALL_GAMES_DATABASE.find(g => g.id === selectedId);
    const userGpuTier = document.getElementById('checker-gpu-tier').value;
    const userRam = parseInt(document.getElementById('checker-ram-tier').value, 10);

    const resultBox = document.getElementById('checker-result-box');
    resultBox.style.display = 'block';

    let verdict = '';
    let badgeClass = '';
    let verdictDesc = '';

    if (userGpuTier === 'ultra' && userRam >= 16) {
      verdict = '🟢 4K / 1440p ULTRA 60-120+ FPS READY';
      badgeClass = 'verdict-ultra';
      verdictDesc = `Your rig crushes the recommended specs for <strong>${game.title}</strong>! Enjoy ray tracing and max fidelity.`;
    } else if (['high', 'ultra'].includes(userGpuTier) && userRam >= 16) {
      verdict = '🟢 1080p / 1440p HIGH 60+ FPS OPTIMAL';
      badgeClass = 'verdict-good';
      verdictDesc = `Your PC meets or exceeds recommended specifications for <strong>${game.title}</strong>. Expect fluid gameplay.`;
    } else if (['mid', 'high', 'ultra'].includes(userGpuTier) && userRam >= 8) {
      verdict = '🟡 1080p MEDIUM 60 FPS PLAYABLE';
      badgeClass = 'verdict-mid';
      verdictDesc = `Meets the minimum hardware threshold for <strong>${game.title}</strong>. Lowering shadows and reflections will ensure solid frame rates.`;
    } else {
      verdict = '🔴 HARDWARE BOTTLENECK DETECTED';
      badgeClass = 'verdict-low';
      verdictDesc = `Your GPU or RAM is below optimal thresholds for <strong>${game.title}</strong>. Recommended to upgrade RAM or switch to cloud gaming.`;
    }

    document.getElementById('verdict-badge').className = `verdict-badge ${badgeClass}`;
    document.getElementById('verdict-badge').textContent = verdict;
    document.getElementById('verdict-desc').innerHTML = verdictDesc;

    resultBox.scrollIntoView({ behavior: 'smooth' });
  });
}

/* ==========================================================================
   RANDOM GAME PICKER ("WHAT SHOULD I PLAY TODAY?")
   ========================================================================== */
function initRandomizer() {
  const spinBtn = document.getElementById('spin-randomizer-btn');
  const resultCard = document.getElementById('randomizer-result-card');

  spinBtn?.addEventListener('click', () => {
    spinBtn.disabled = true;
    spinBtn.textContent = '🎲 ROLLING THE VAULT...';

    let rollCount = 0;
    const interval = setInterval(() => {
      const tempGame = ALL_GAMES_DATABASE[Math.floor(Math.random() * ALL_GAMES_DATABASE.length)];
      resultCard.innerHTML = `<h3 style="font-family:'Orbitron', sans-serif; color:var(--neon-cyan);">${tempGame.title}</h3>`;
      rollCount++;

      if (rollCount > 10) {
        clearInterval(interval);
        const finalGame = ALL_GAMES_DATABASE[Math.floor(Math.random() * ALL_GAMES_DATABASE.length)];
        resultCard.innerHTML = `
          <div style="background: rgba(14,20,36,0.9); border: 2px solid var(--neon-gold); padding: 1.5rem; border-radius: 6px;">
            <span style="font-family:'Chakra Petch', sans-serif; color:var(--neon-gold); font-size:0.8rem; font-weight:800; letter-spacing:2px;">
              🎯 YOUR DESTINED GAME TO PLAY TODAY
            </span>
            <h3 style="font-family:'Orbitron', sans-serif; font-size:1.8rem; color:#fff; margin:0.5rem 0;">${finalGame.title}</h3>
            <p style="color:var(--text-secondary); font-size:0.95rem; margin-bottom:1rem;">${finalGame.shortDesc}</p>
            <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
              <button class="cyber-action-btn" onclick="openGameDetailsById('${finalGame.id}')">View Full Dossier</button>
              <a href="${finalGame.officialUrl}" target="_blank" rel="noopener" class="cyber-action-btn outline">Launch Official Game Store ↗</a>
            </div>
          </div>
        `;
        spinBtn.disabled = false;
        spinBtn.textContent = '🎲 SPIN AGAIN';
      }
    }, 100);
  });
}

function openGameDetailsById(id) {
  const game = ALL_GAMES_DATABASE.find(g => g.id === id);
  if (game) openGameDetailsModal(game);
}

/* ==========================================================================
   UPCOMING RELEASE RADAR
   ========================================================================== */
function renderUpcomingRadar() {
  const container = document.getElementById('upcoming-radar-container');
  if (!container) return;

  container.innerHTML = UPCOMING_RADAR.map(item => `
    <div class="radar-card">
      <div class="radar-header">
        <span class="radar-tag">${item.tag}</span>
        <span class="radar-hype">${item.hypeIndex}</span>
      </div>
      <h3 class="radar-title">${item.title}</h3>
      <div class="radar-dev">${item.developer}</div>
      <div class="radar-plats">${item.platforms}</div>
    </div>
  `).join('');
}

/* ==========================================================================
   PLAYABLE IN-BROWSER ARCADE CONTROLLERS
   ========================================================================== */
function initArcadeSection() {
  shooterInstance = new CyberShooterGame('shooter-canvas');
  aimTrainerInstance = new AimTrainerGame('aim-box-arena');
  snakeInstance = new NeonSnakeGame('snake-canvas');

  // Arcade game switcher tabs
  document.querySelectorAll('.arcade-game-tab').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.arcade-game-tab').forEach(t => t.classList.remove('active'));
      e.currentTarget.classList.add('active');

      const targetGame = e.currentTarget.getAttribute('data-arcade');
      document.querySelectorAll('.arcade-game-view').forEach(v => v.classList.remove('active'));
      document.getElementById(`arcade-view-${targetGame}`)?.classList.add('active');

      // Stop previous loops
      shooterInstance.stop();
      if (snakeInstance.intervalId) clearInterval(snakeInstance.intervalId);
    });
  });

  // Start Shooter button
  document.getElementById('start-shooter-btn')?.addEventListener('click', () => {
    shooterInstance.start();
  });

  // Start Aim Trainer button
  document.getElementById('start-aim-btn')?.addEventListener('click', () => {
    aimTrainerInstance.start();
  });

  // Start Snake button
  document.getElementById('start-snake-btn')?.addEventListener('click', () => {
    snakeInstance.start();
  });
}

/* ==========================================================================
   MODAL BACKDROP LIGHT DISMISS
   ========================================================================== */
function initModals() {
  document.querySelectorAll('.modal-close-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('dialog')?.close();
    });
  });

  document.querySelectorAll('dialog.game-modal').forEach(dialog => {
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      const inDialog = (rect.top <= e.clientY && e.clientY <= rect.top + rect.height &&
        rect.left <= e.clientX && e.clientX <= rect.left + rect.width);
      if (!inDialog) dialog.close();
    });
  });
}

/* ==========================================================================
   NOTIFICATION TOAST
   ========================================================================== */
function showNotification(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `cyber-toast ${type}`;
  toast.innerHTML = `<span>${msg}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOutToast 0.3s forwards ease-in';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
