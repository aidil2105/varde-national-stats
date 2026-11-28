import { SEARCH_INDEX } from './data/summary.js';
import { renderOverview } from './views/overview.js';

const appEl = document.getElementById('app');
const searchInput = document.getElementById('global-search');
const searchResults = document.getElementById('search-results');
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');

function parseRoute() {
  const raw = (window.location.hash || '#/').replace(/^#/, '');
  const parts = raw.split('/').filter(Boolean);
  if (parts.length === 0) return { name: 'overview', param: null };
  if (parts[0] === 'topics') return { name: 'topics', param: parts[1] || 'all' };
  if (parts[0] === 'indicator') return { name: 'indicator', param: parts[1] || 'mainland-gdp-growth' };
  if (parts[0] === 'regions') return { name: 'regions', param: parts[1] || 'oslo' };
  if (parts[0] === 'tools') return { name: 'tools', param: null };
  if (parts[0] === 'releases') return { name: 'releases', param: 'calendar' };
  if (parts[0] === 'methodology') return { name: 'methodology', param: 'methods' };
  return { name: 'overview', param: null };
}

function updateActiveNav(routeName) {
  const navKey = routeName === 'methodology' ? 'releases' : routeName;
  document.querySelectorAll('[data-route]').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-route') === navKey || el.getAttribute('data-route') === routeName);
  });
}

async function navigate() {
  const route = parseRoute();
  updateActiveNav(route.name);
  mobileDrawer.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');

  if (route.name === 'overview') {
    renderOverview(appEl);
  } else if (route.name === 'topics') {
    const mod = await import('./views/topics.js');
    mod.renderTopics(appEl, route.param);
  } else if (route.name === 'indicator') {
    const mod = await import('./views/indicator.js');
    mod.renderIndicator(appEl, route.param);
  } else if (route.name === 'regions') {
    const mod = await import('./views/regions.js');
    mod.renderRegions(appEl, route.param);
  } else if (route.name === 'tools') {
    const mod = await import('./views/tools.js');
    mod.renderTools(appEl);
  } else if (route.name === 'releases' || route.name === 'methodology') {
    const mod = await import('./views/releases.js');
    mod.renderReleases(appEl, route.name);
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function renderSearchDropdown(query) {
  const q = query.trim().toLowerCase();
  if (!q) {
    searchResults.hidden = true;
    searchResults.innerHTML = '';
    return;
  }
  const matches = SEARCH_INDEX.filter(
    (item) => item.label.toLowerCase().includes(q) || item.category.toLowerCase().includes(q),
  ).slice(0, 8);

  if (matches.length === 0) {
    searchResults.innerHTML = '<div class="search-item"><span>No matching series found</span></div>';
  } else {
    searchResults.innerHTML = matches
      .map((m) => `<a class="search-item" href="${m.href}" role="option"><span>${m.label}</span><small>${m.category}</small></a>`)
      .join('');
  }
  searchResults.hidden = false;
}

searchInput.addEventListener('input', (e) => renderSearchDropdown(e.target.value));
searchInput.addEventListener('focus', (e) => {
  if (e.target.value.trim()) renderSearchDropdown(e.target.value);
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrap')) {
    searchResults.hidden = true;
  }
});

searchResults.addEventListener('click', () => {
  searchResults.hidden = true;
  searchInput.value = '';
});

menuToggle.addEventListener('click', () => {
  const next = mobileDrawer.hidden;
  mobileDrawer.hidden = !next;
  menuToggle.setAttribute('aria-expanded', String(next));
});

window.addEventListener('hashchange', navigate);
navigate();
