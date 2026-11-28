import {
  DOMAINS,
  HEADLINE_KPIS,
  LATEST_RELEASES_PREVIEW,
  OVERVIEW_CHARTS,
  TOP_REGIONS_PREVIEW,
} from '../data/summary.js';
import { renderLineChart, renderSparkline } from '../charts/svg-charts.js';

export function renderOverview(root) {
  let activeSeriesKey = 'macro';
  let horizon = 11;

  root.innerHTML = `
    <div class="container">
      <section class="hero-panel">
        <div>
          <span class="hero-eyebrow">Official Compendium · Norway 2015–2026</span>
          <h1>National Economic, Demographic &amp; Regional Intelligence</h1>
          <p class="hero-desc">Explore verified macroeconomic accounts, inflation drivers, labour market participation, regional disparities across all 11 counties, and citizen calculators — fully offline and source-cited.</p>
          <div class="hero-cta-row">
            <a class="btn btn-primary" href="#/indicator/mainland-gdp-growth">Open Data Explorer</a>
            <a class="btn btn-ghost-light" href="#/regions">Regional Atlas</a>
            <a class="btn btn-ghost-light" href="#/tools">Inflation Calculator</a>
          </div>
        </div>
        <div class="hero-fact-box" aria-label="National baseline snapshot">
          <div>
            <span class="hero-stat-label">Sovereign Fund</span>
            <strong class="hero-stat-val num">19.4T NOK</strong>
            <span class="hero-stat-sub">Year-end 2025</span>
          </div>
          <div>
            <span class="hero-stat-label">Trade Surplus</span>
            <strong class="hero-stat-val num">718B NOK</strong>
            <span class="hero-stat-sub">Goods &amp; Services</span>
          </div>
          <div>
            <span class="hero-stat-label">Employment (15–74)</span>
            <strong class="hero-stat-val num">69.9%</strong>
            <span class="hero-stat-sub">2.90M employed</span>
          </div>
          <div>
            <span class="hero-stat-label">Territorial GHG</span>
            <strong class="hero-stat-val num">44.3 Mt</strong>
            <span class="hero-stat-sub">-18.3% vs 2015</span>
          </div>
        </div>
      </section>

      <div class="section-head">
        <h2>Headline National Indicators</h2>
        <span class="section-sub">Click any card to inspect full 2015–2025 series, breakdown, and CSV export</span>
      </div>

      <section class="kpi-grid" aria-label="Headline indicators">
        ${HEADLINE_KPIS.map((k) => `
          <a class="kpi-card" href="#/indicator/${k.id}">
            <div>
              <div class="kpi-top">
                <span class="kpi-domain">${k.domain}</span>
                <span class="kpi-period">${k.period}</span>
              </div>
              <div class="kpi-title">${k.title}</div>
            </div>
            <div class="kpi-mid">
              <div>
                <div class="kpi-value num">${k.value}</div>
                <span class="kpi-delta delta-${k.trend}">${k.delta}</span>
              </div>
              ${renderSparkline(k.spark, k.trend === 'down' ? '#C45A28' : '#146C78')}
            </div>
            <div class="kpi-foot">
              <span>${k.source}</span>
              <span>Explore →</span>
            </div>
          </a>
        `).join('')}
      </section>

      <div class="section-head">
        <h2>Macroeconomic &amp; Structural Pulse</h2>
        <span class="section-sub">Interactive multi-series view across the last decade</span>
      </div>

      <section class="panel" aria-label="Flagship interactive chart">
        <div class="panel-head">
          <div>
            <h3 id="overview-chart-title" class="panel-title"></h3>
            <p id="overview-chart-sub" class="panel-caption"></p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <div class="segmented" role="group" aria-label="Dataset switch">
              <button class="seg-btn active" type="button" data-series="macro">GDP &amp; CPI</button>
              <button class="seg-btn" type="button" data-series="labour">Labour Market</button>
              <button class="seg-btn" type="button" data-series="energy">Energy &amp; Climate</button>
            </div>
            <div class="segmented" role="group" aria-label="Time horizon">
              <button class="seg-btn" type="button" data-horizon="5">5Y</button>
              <button class="seg-btn" type="button" data-horizon="8">8Y</button>
              <button class="seg-btn active" type="button" data-horizon="11">All</button>
            </div>
          </div>
        </div>
        <div class="chart-toolbar">
          <div id="overview-readout" class="hover-readout">Hover over any year to inspect values</div>
          <a class="btn btn-outline" id="overview-explore-link" href="#/indicator/mainland-gdp-growth">Inspect full table &amp; CSV →</a>
        </div>
        <div id="overview-chart-box"></div>
      </section>

      <div class="section-head">
        <h2>Statistical Domains</h2>
        <a href="#/topics">Browse all 16 indicators →</a>
      </div>

      <section class="domain-grid" aria-label="Statistical domains">
        ${DOMAINS.map((d) => `
          <a class="domain-card" href="#/topics/${d.slug}">
            <h3>${d.title}</h3>
            <p>${d.desc}</p>
            <div class="domain-stat">${d.stat} · View domain →</div>
          </a>
        `).join('')}
      </section>

      <div class="split-grid">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">Regional Snapshot (2025)</h3>
              <p class="panel-caption">Selected high-population regions · Source: Regional Accounts 2025</p>
            </div>
            <a href="#/regions">Full 11-region map →</a>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Region</th>
                  <th class="num">Population</th>
                  <th class="num">GDP / Capita</th>
                  <th class="num">Unemp.</th>
                </tr>
              </thead>
              <tbody>
                ${TOP_REGIONS_PREVIEW.map((r) => `
                  <tr>
                    <td><a href="#/regions/${r.code}"><strong>${r.name}</strong></a></td>
                    <td class="num">${r.pop}</td>
                    <td class="num">${r.gdpPerCap}</td>
                    <td class="num">${r.unemployment}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h3 class="panel-title">Latest Statistical Releases</h3>
              <p class="panel-caption">Published bulletins and upcoming schedule</p>
            </div>
            <a href="#/releases">All releases →</a>
          </div>
          <div class="release-list">
            ${LATEST_RELEASES_PREVIEW.map((rel) => `
              <div class="release-item">
                <div class="release-item-top">
                  <span class="num" style="color:var(--ink-muted);font-weight:600">${rel.date}</span>
                  <span class="pill ${rel.status === 'Published' ? 'pill-published' : 'pill-upcoming'}">${rel.status}</span>
                </div>
                <h3><a href="${rel.href}">${rel.title}</a></h3>
                <p>${rel.summary}</p>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    </div>
  `;

  const titleEl = root.querySelector('#overview-chart-title');
  const subEl = root.querySelector('#overview-chart-sub');
  const chartBox = root.querySelector('#overview-chart-box');
  const readoutEl = root.querySelector('#overview-readout');
  const exploreLink = root.querySelector('#overview-explore-link');

  const linkMap = {
    macro: '#/indicator/mainland-gdp-growth',
    labour: '#/indicator/employment-rate',
    energy: '#/indicator/renewable-electricity-share',
  };

  function paintChart() {
    const cfg = OVERVIEW_CHARTS[activeSeriesKey];
    const start = Math.max(0, cfg.years.length - horizon);
    const years = cfg.years.slice(start);
    const series = cfg.series.map((s) => ({ ...s, values: s.values.slice(start) }));
    titleEl.textContent = cfg.title;
    subEl.textContent = cfg.subtitle;
    exploreLink.setAttribute('href', linkMap[activeSeriesKey]);

    const showReadout = (idx) => {
      const parts = series.map((s) => `${s.name}: <strong>${s.values[idx]}</strong>`);
      readoutEl.innerHTML = `<strong>${years[idx]}</strong> — ${parts.join(' · ')}`;
    };
    showReadout(years.length - 1);
    renderLineChart(chartBox, { labels: years, series, unit: cfg.unit, onHover: showReadout });
  }

  root.querySelectorAll('[data-series]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSeriesKey = btn.getAttribute('data-series');
      root.querySelectorAll('[data-series]').forEach((b) => b.classList.toggle('active', b === btn));
      paintChart();
    });
  });

  root.querySelectorAll('[data-horizon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      horizon = Number(btn.getAttribute('data-horizon'));
      root.querySelectorAll('[data-horizon]').forEach((b) => b.classList.toggle('active', b === btn));
      paintChart();
    });
  });

  paintChart();
}
