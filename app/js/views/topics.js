import { INDICATORS } from '../data/indicators.js';
import { DOMAINS } from '../data/summary.js';
import { renderSparkline } from '../charts/svg-charts.js';

export function renderTopics(root, initialDomain = 'all') {
  let activeDomain = DOMAINS.some((d) => d.slug === initialDomain) ? initialDomain : 'all';
  let query = '';

  root.innerHTML = `
    <div class="container">
      <div class="breadcrumb"><a href="#/">Overview</a> <span>/</span> <span>Statistical Topics</span></div>
      <div class="page-header">
        <h1>Statistical Topics &amp; Indicator Directory</h1>
        <p>Browse all 16 official series across 6 domains. Every series links directly to interactive charts, breakdowns, and CSV downloads.</p>
      </div>

      <div class="panel-soft" style="margin-bottom:16px;">
        <div class="control-row" style="justify-content:space-between;">
          <div class="filter-pills" id="topic-pills" style="margin-bottom:0;">
            <button type="button" class="filter-pill ${activeDomain === 'all' ? 'active' : ''}" data-domain="all">All domains (${INDICATORS.length})</button>
            ${DOMAINS.map((d) => `
              <button type="button" class="filter-pill ${activeDomain === d.slug ? 'active' : ''}" data-domain="${d.slug}">${d.title}</button>
            `).join('')}
          </div>
          <div class="field-group" style="min-width:220px;">
            <label for="topic-filter-input">Filter indicators</label>
            <input id="topic-filter-input" type="search" placeholder="Filter by keyword…">
          </div>
        </div>
      </div>

      <div id="topic-cards" class="kpi-grid"></div>
    </div>
  `;

  const cardsEl = root.querySelector('#topic-cards');
  const filterInput = root.querySelector('#topic-filter-input');

  function paint() {
    const q = query.trim().toLowerCase();
    const list = INDICATORS.filter((ind) => {
      const domainOk = activeDomain === 'all' || ind.domain === activeDomain;
      const queryOk = !q || ind.title.toLowerCase().includes(q) || ind.summary.toLowerCase().includes(q) || ind.domainLabel.toLowerCase().includes(q);
      return domainOk && queryOk;
    });

    if (list.length === 0) {
      cardsEl.innerHTML = `<div class="panel-soft" style="grid-column:1/-1;"><p style="margin:0;">No indicators matched "${query}". Try clearing the filter.</p></div>`;
      return;
    }

    cardsEl.innerHTML = list.map((ind) => {
      const vals = ind.series.map((p) => p.value);
      const trendClass = ind.yoyDelta.startsWith('-') ? 'down' : 'up';
      return `
        <a class="kpi-card" href="#/indicator/${ind.id}">
          <div>
            <div class="kpi-top">
              <span class="kpi-domain">${ind.domainLabel}</span>
              <span class="kpi-period">${ind.latestPeriod}</span>
            </div>
            <div class="kpi-title">${ind.title}</div>
            <p style="margin:0 0 10px;font-size:var(--text-sm);color:var(--ink-secondary);">${ind.summary}</p>
          </div>
          <div class="kpi-mid">
            <div>
              <div class="kpi-value num">${ind.latestValue}</div>
              <span class="delta-${trendClass}" style="font-size:0.76rem;">${ind.yoyDelta}</span>
            </div>
            ${renderSparkline(vals, trendClass === 'down' ? '#C94A29' : '#135D76')}
          </div>
          <div class="kpi-foot">
            <span>${ind.source}</span>
            <span>Open explorer →</span>
          </div>
        </a>
      `;
    }).join('');
  }

  root.querySelectorAll('#topic-pills [data-domain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeDomain = btn.getAttribute('data-domain');
      root.querySelectorAll('#topic-pills [data-domain]').forEach((b) => b.classList.toggle('active', b === btn));
      paint();
    });
  });

  filterInput.addEventListener('input', (e) => {
    query = e.target.value;
    paint();
  });

  paint();
}
