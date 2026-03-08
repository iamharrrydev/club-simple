/* ═══════════════════════════════════════════
   Community Sports Club — Main App JS
   ═══════════════════════════════════════════ */

let nextId = 100;
let pendingPhotos = [];

/* ── NAVIGATION ─────────────────────────────── */

function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));

  document.getElementById(id).classList.add('active');

  // Highlight correct nav link
  const navMap = { home: 0, about: 1, events: 2, photos: 3, contact: 4 };
  const links = document.querySelectorAll('nav ul li a:not(.nav-join):not(.nav-admin)');
  if (navMap[id] !== undefined) links[navMap[id]].classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-render dynamic pages on visit
  if (id === 'events') renderAllEvents();
  if (id === 'photos') renderPhotos();
}

/* ── RENDER: NEWS ────────────────────────────── */

function renderNews() {
  const grid = document.getElementById('newsGrid');
  const banners = [
    'linear-gradient(135deg,#0d3d1c,#1b6e35)',
    'linear-gradient(135deg,#1b6e35,#3db85a)',
    'linear-gradient(135deg,#a07c1a,#e8b84b)',
    'linear-gradient(135deg,#24923f,#5dc97a)'
  ];
  grid.innerHTML = ClubData.news.slice(0, 4).map((n, i) => `
    <div class="news-card">
      <div class="news-card-banner" style="background:${banners[i % 4]}">
        <span class="emoji-icon">${n.emoji}</span>
        <div class="news-date">${formatDate(n.date)}</div>
      </div>
      <div class="news-card-body">
        <div class="news-cat">${n.cat}</div>
        <h3>${n.title}</h3>
        <p>${n.desc}</p>
      </div>
    </div>
  `).join('');
}

/* ── RENDER: EVENTS PREVIEW (homepage) ──────── */

function renderEventsPreview() {
  const container = document.getElementById('eventsPreview');
  const sorted = [...ClubData.events]
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  container.innerHTML = sorted.map(e => buildEventHTML(e)).join('');
}

/* ── RENDER: ALL EVENTS ──────────────────────── */

function renderAllEvents() {
  const container = document.getElementById('allEvents');
  const sorted = [...ClubData.events].sort((a, b) => new Date(a.date) - new Date(b.date));

  if (!sorted.length) {
    container.innerHTML = '<p style="color:var(--muted);text-align:center;padding:40px;">No events yet. Add some from the Admin panel!</p>';
    return;
  }
  container.innerHTML = sorted.map(e => buildEventHTML(e)).join('');
}

function buildEventHTML(e) {
  const d = new Date(e.date);
  return `
    <div class="event-item">
      <div class="event-date-box">
        <div class="event-day">${d.getDate()}</div>
        <div class="event-month">${d.toLocaleString('en', { month: 'short' })}</div>
      </div>
      <div class="event-info">
        <h4>${e.title}</h4>
        <p>${e.location}</p>
      </div>
      <span class="event-badge ${e.type}">${e.typeLabel}</span>
    </div>`;
}

/* ── RENDER: PHOTOS ──────────────────────────── */

function renderPhotos() {
  const grid     = document.getElementById('photosGrid');
  const noPhotos = document.getElementById('noPhotos');

  if (!ClubData.photos.length) {
    grid.innerHTML = '';
    noPhotos.style.display = 'block';
    return;
  }
  noPhotos.style.display = 'none';
  grid.innerHTML = ClubData.photos.map(p => `
    <div class="photo-item">
      <img src="${p.src}" alt="${p.caption}">
      <div class="photo-caption">${p.caption}</div>
    </div>`).join('');
}

/* ── HELPER ──────────────────────────────────── */

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/* ── INIT ────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  renderNews();
  renderEventsPreview();
});
