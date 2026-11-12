/* ==========================================================================
   NDL ESPORTS — APPLICATION LOGIC & CONTROLLERS (AESTHETIC A)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderFixtures();
  renderRosters('all');
  renderTournaments();
  renderScrims();
  renderMerch();
  initFaqAccordion();
  initModals();
});

/* ==========================================================================
   RENDER FIXTURES & MATCH RESULTS (HLTV / VLR STYLE)
   ========================================================================== */
function renderFixtures() {
  const container = document.getElementById('fixtures-table-body');
  if (!container) return;

  container.innerHTML = NDL_DATA.fixtures.map(f => {
    const isLive = f.statusClass === 'live';
    const isWon = f.statusClass === 'completed';

    return `
      <div class="fixture-row">
        <div class="fixture-teams-col">
          <span class="status-badge ${isLive ? 'badge-live-red' : ''}" style="${isWon ? 'background:rgba(255,255,255,0.1); color:#fff;' : ''}">
            ${f.status}
          </span>
          <span class="fixture-team-name">${f.teamA.name}</span>
          <span class="fixture-vs">VS</span>
          <span class="fixture-team-name" style="color:var(--text-secondary);">${f.teamB.name}</span>
        </div>

        <div class="fixture-event-col">
          <span class="fixture-tourney-name">${f.tournament}</span>
          <span class="fixture-format-maps">${f.format} • ${f.mapInfo}</span>
        </div>

        <div class="fixture-time-col">
          <span>${f.date}</span>
          <div style="color:var(--text-dim); font-size:0.75rem;">${f.time}</div>
        </div>

        <div style="text-align: right;">
          <a href="${f.streamUrl}" target="_blank" rel="noopener noreferrer" class="btn-pill btn-outline" style="padding: 6px 12px; font-size: 0.75rem;">
            ${isLive ? 'Watch 🔴' : 'VOD / Info ↗'}
          </a>
        </div>
      </div>
    `;
  }).join('');
}

/* ==========================================================================
   RENDER ATHLETE ROSTERS
   ========================================================================== */
function renderRosters(division) {
  const container = document.getElementById('rosters-container');
  if (!container) return;

  const filtered = division === 'all'
    ? NDL_DATA.rosters
    : NDL_DATA.rosters.filter(p => p.game === division);

  container.innerHTML = filtered.map(player => `
    <article class="athlete-card" data-player-id="${player.id}">
      <div>
        <div class="athlete-header-top">
          <span class="athlete-role-pill">${player.role}</span>
          <span class="athlete-game-tag">${player.gameTitle}</span>
        </div>

        <h3 class="athlete-ign">${player.ign}</h3>
        <div class="athlete-real-name">${player.realName} • ${player.country}</div>

        <div class="athlete-metrics-row">
          <div class="a-metric-col">
            <span class="a-metric-val">${player.stats.rating || player.stats.kd}</span>
            <span class="a-metric-lbl">${player.stats.rating ? 'HLTV / VLR RATING' : 'K/D RATIO'}</span>
          </div>
          <div class="a-metric-col">
            <span class="a-metric-val">${player.stats.acs || player.stats.headshotRate || player.stats.winRate}</span>
            <span class="a-metric-lbl">${player.stats.acs ? 'ACS' : player.stats.headshotRate ? 'HEADSHOT' : 'WIN RATE'}</span>
          </div>
          <div class="a-metric-col">
            <span class="a-metric-val">${player.stats.mvps || player.stats.kd}</span>
            <span class="a-metric-lbl">${player.stats.mvps ? 'OFFICIAL MVPS' : 'K/D'}</span>
          </div>
        </div>

        <div class="athlete-gear-summary">
          ${player.gear.device ? `<div><strong>Hardware:</strong> ${player.gear.device}</div>` : ''}
          ${player.gear.mouse ? `<div><strong>Mouse:</strong> ${player.gear.mouse}</div>` : ''}
          ${player.gear.dpi ? `<div><strong>Sens:</strong> ${player.gear.dpi}</div>` : ''}
        </div>
      </div>

      <div class="athlete-footer-row">
        <span style="font-size:0.75rem; color:var(--text-dim); font-family:var(--font-mono);">${player.age} Years Old</span>
        <button class="btn-dossier-link view-dossier-btn" data-player-id="${player.id}">
          Full Profile & Gear →
        </button>
      </div>
    </article>
  `).join('');

  // Event handlers
  container.querySelectorAll('.view-dossier-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const pid = e.currentTarget.getAttribute('data-player-id');
      const player = NDL_DATA.rosters.find(p => p.id === pid);
      openAthleteDossier(player);
    });
  });

  // Division Filter Tab handlers
  document.querySelectorAll('.div-tab-btn').forEach(tab => {
    tab.addEventListener('click', (e) => {
      document.querySelectorAll('.div-tab-btn').forEach(t => t.classList.remove('active'));
      e.currentTarget.classList.add('active');
      const cat = e.currentTarget.getAttribute('data-division');
      renderRosters(cat);
    });
  });
}

function openAthleteDossier(player) {
  if (!player) return;
  const modal = document.getElementById('modal-athlete-dossier');
  if (!modal) return;

  document.getElementById('dossier-modal-ign').textContent = player.ign;
  document.getElementById('dossier-modal-realname').textContent = `${player.realName} (${player.age} yrs) • ${player.country}`;
  document.getElementById('dossier-modal-bio').textContent = player.bio;
  document.getElementById('dossier-modal-role').textContent = player.role;

  const table = document.getElementById('dossier-gear-specs');
  table.innerHTML = Object.entries(player.gear).map(([k, v]) => `
    <div class="gear-item">
      <label>${k}</label>
      <span>${v}</span>
    </div>
  `).join('');

  modal.showModal();
}

/* ==========================================================================
   RENDER TOURNAMENTS & SCRIMS
   ========================================================================== */
function renderTournaments() {
  const container = document.getElementById('tournaments-container');
  if (!container) return;

  container.innerHTML = NDL_DATA.tournaments.map(t => `
    <div class="tourney-featured-card">
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <span style="font-family:var(--font-mono); font-size:0.75rem; color:var(--accent-crimson); font-weight:700;">
            ● ${t.status}
          </span>
          <span style="font-size:0.85rem; color:var(--text-muted); font-family:var(--font-mono);">
            ${t.dates}
          </span>
        </div>

        <h3 style="font-family:var(--font-display); font-size:1.6rem; font-weight:800; color:#fff; line-height:1.2;">
          ${t.title}
        </h3>
        <div style="font-size:0.9rem; color:var(--text-secondary); margin-top:0.25rem;">
          Division: <strong>${t.game}</strong>
        </div>

        <div class="tourney-prizepool-large">
          ${t.prizePool}
        </div>

        <div class="prizepool-breakdown">
          <div>1st Place: <strong>${t.firstPlace}</strong></div>
          <div>2nd Place: <strong>${t.secondPlace}</strong></div>
          <div>MVP Award: <strong>${t.mvpPrize}</strong></div>
        </div>

        <div style="font-size:0.85rem; color:var(--text-muted); margin-bottom:1.5rem;">
          Slots: <strong>${t.slotsBooked} / ${t.slotsTotal} Squads Confirmed</strong>
        </div>
      </div>

      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button class="btn-pill btn-crimson register-squad-btn" data-tourney-title="${t.title}" data-tourney-game="${t.game}">
          Register Squad (Free Entry)
        </button>
        <button class="btn-pill btn-outline view-rules-btn" data-tourney-id="${t.id}">
          Rules &amp; Guidelines
        </button>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.register-squad-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const title = e.currentTarget.getAttribute('data-tourney-title');
      const game = e.currentTarget.getAttribute('data-tourney-game');
      openRegistrationModal(title, game);
    });
  });

  container.querySelectorAll('.view-rules-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const tid = e.currentTarget.getAttribute('data-tourney-id');
      const tourney = NDL_DATA.tournaments.find(t => t.id === tid);
      openRulesModal(tourney);
    });
  });
}

function openRegistrationModal(title, game) {
  const modal = document.getElementById('modal-registration');
  if (!modal) return;

  document.getElementById('modal-reg-event-title').textContent = title;
  document.getElementById('modal-reg-event-game').textContent = game;

  document.getElementById('reg-form-body').style.display = 'block';
  document.getElementById('reg-confirmation-view').style.display = 'none';

  modal.showModal();
}

function openRulesModal(tourney) {
  if (!tourney) return;
  const modal = document.getElementById('modal-rules');
  if (!modal) return;

  document.getElementById('rules-modal-title').textContent = tourney.title;
  const list = document.getElementById('rules-modal-list');
  list.innerHTML = tourney.rules.map(r => `<li>${r}</li>`).join('');

  modal.showModal();
}

function renderScrims() {
  const container = document.getElementById('scrims-list-container');
  if (!container) return;

  container.innerHTML = NDL_DATA.scrims.map(s => `
    <div class="scrim-list-row">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span style="font-weight:700; color:#fff; font-size:1rem;">${s.name}</span>
        <span class="status-badge" style="background:rgba(255,255,255,0.08); color:var(--text-secondary);">${s.status}</span>
      </div>
      <div style="font-size:0.85rem; color:var(--text-muted);">
        ${s.game} • ${s.maps}
      </div>
      <div style="font-family:var(--font-mono); font-size:0.8rem; color:var(--accent-crimson); margin-top:2px;">
        🕒 ${s.time} • Eligibility: ${s.entry}
      </div>
    </div>
  `).join('');
}

/* ==========================================================================
   RENDER MERCHANDISE DROPS
   ========================================================================== */
function renderMerch() {
  const container = document.getElementById('merch-grid');
  if (!container) return;

  container.innerHTML = NDL_DATA.merch.map(m => `
    <div class="merch-item-card">
      <div>
        <div class="merch-visual-placeholder">
          <img src="assets/images/ndl-logo.svg" alt="NDL Logo" style="width: 80px; opacity: 0.8;">
        </div>
        <div style="font-family:var(--font-mono); font-size:0.75rem; color:var(--accent-crimson); font-weight:700; text-transform:uppercase; margin-bottom:0.25rem;">
          ${m.category}
        </div>
        <h4 class="merch-title">${m.title}</h4>
        <div class="merch-price-tag">${m.price}</div>
        <p class="merch-specs-text">${m.specs}</p>
      </div>

      <button class="btn-pill btn-outline order-merch-btn" data-merch-title="${m.title}" style="width: 100%;">
        Pre-Order Official Kit
      </button>
    </div>
  `).join('');

  container.querySelectorAll('.order-merch-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const title = e.currentTarget.getAttribute('data-merch-title');
      showNotification(`Reservation recorded for ${title}. Confirmation sent to Discord.`, 'crimson');
    });
  });
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const container = document.getElementById('faq-accordion-container');
  if (!container) return;

  container.innerHTML = NDL_DATA.faqs.map((f, i) => `
    <div class="faq-row-item ${i === 0 ? 'active' : ''}">
      <button class="faq-trigger-btn">
        <span>${f.q}</span>
        <span class="faq-arrow-icon" style="font-family:var(--font-mono);">${i === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-answer-body">
        <p>${f.a}</p>
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.faq-trigger-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const item = e.currentTarget.closest('.faq-row-item');
      const wasActive = item.classList.contains('active');

      container.querySelectorAll('.faq-row-item').forEach(i => {
        i.classList.remove('active');
        const icon = i.querySelector('.faq-arrow-icon');
        if (icon) icon.textContent = '+';
      });

      if (!wasActive) {
        item.classList.add('active');
        const icon = item.querySelector('.faq-arrow-icon');
        if (icon) icon.textContent = '−';
      }
    });
  });
}

/* ==========================================================================
   MODAL CONTROLLERS & FORM SUBMIT
   ========================================================================== */
function initModals() {
  // Registration Form Submit
  const regForm = document.getElementById('squad-reg-form');
  regForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const team = document.getElementById('reg-team').value.trim();
    const captain = document.getElementById('reg-captain').value.trim();
    const discord = document.getElementById('reg-discord').value.trim();
    const eventTitle = document.getElementById('modal-reg-event-title').textContent;

    document.getElementById('conf-team').textContent = team;
    document.getElementById('conf-captain').textContent = `${captain} (${discord})`;
    document.getElementById('conf-event').textContent = eventTitle;

    document.getElementById('reg-form-body').style.display = 'none';
    document.getElementById('reg-confirmation-view').style.display = 'block';

    showNotification(`Squad registration confirmed for ${team}`, 'crimson');
  });

  // Partner Contact Form Submit
  const contactForm = document.getElementById('partner-inquiry-form');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('partner-name').value;
    showNotification(`Thank you, ${name}. NDL management will respond via email.`, 'crimson');
    contactForm.reset();
  });

  // Modal dismiss buttons
  document.querySelectorAll('.modal-dismiss-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.target.closest('dialog')?.close();
    });
  });

  // Light dismiss on backdrop click
  document.querySelectorAll('dialog.editorial-modal').forEach(dialog => {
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
function showNotification(msg, type = 'crimson') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `studio-toast ${type}`;
  toast.textContent = msg;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOutToast 0.25s forwards ease-in';
    setTimeout(() => toast.remove(), 250);
  }, 3500);
}
