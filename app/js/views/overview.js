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
      <div class="front-header">
        <div>
          <h1>Norway National Statistics</h1>
          <p class="front-deck">Verified macroeconomic accounts, consumer price dynamics, labour participation, and regional statistics across all 11 counties (2015–2026).</p>
        </div>
        <div class="front-actions">
          <a class="btn btn-primary" href="#/indicator/mainland-gdp-growth">Open data explorer</a>
        </div>
      </div>

      <section class="kpi-ledger" aria-label="Headline national indicators">
        ${HEADLINE_KPIS.map((k) => `
          <a class="ledger-cell" href="#/indicator/${k.id}">
            <div>
              <div class="ledger-title">${k.title}</div>
              <div class="ledger-period">${k.period}</div>
            </div>
            <div class="ledger-mid">
              <span class="ledger-val num">${k.value}</span>
              ${renderSparkline(k.spark, k.trend === 'down' ? '#C94A29' : '#135D76', 'ledger-spark')}
            </div>
            <div class="ledger-foot">
              <span class="delta-${k.trend}">${k.delta}</span>
              <span style="color:var(--ink-muted)">${k.source.split('·')[0].trim()}</span>
            </div>
          </a>
        `).join('')}
      </section>

      <section class="flagship-stage" aria-label="Interactive macroeconomic stage and structural accounts">
        <div class="panel">
          <div class="panel-head">
            <div>
              <h2 id="overview-chart-title" class="panel-title"></h2>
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
            <a class="btn btn-outline" id="overview-explore-link" href="#/indicator/mainland-gdp-growth" style="min-height:32px;padding:4px 10px;">Inspect series &amp; CSV →</a>
          </div>
          <div id="overview-chart-box"></div>
        </div>

        <aside class="panel">
          <div class="panel-head" style="margin-bottom:6px;">
            <h2 class="panel-title">Structural Accounts</h2>
            <span class="panel-caption" style="margin:0;">2025–2026</span>
          </div>
          <dl class="kv-list">
            <div class="kv-row"><dt>Sovereign Fund</dt><dd class="num"><a href="#/indicator/sovereign-fund">19.4T NOK</a></dd></div>
            <div class="kv-row"><dt>Trade Surplus</dt><dd class="num"><a href="#/indicator/trade-balance">718B NOK</a></dd></div>
            <div class="kv-row"><dt>Employment (15–74)</dt><dd class="num"><a href="#/indicator/employment-rate">69.9%</a></dd></div>
            <div class="kv-row"><dt>Territorial GHG</dt><dd class="num"><a href="#/indicator/ghg-emissions">44.3 Mt CO2e</a></dd></div>
          </dl>

          <div class="rail-section-title">Latest Statistical Bulletins</div>
          <div class="bulletin-list">
            ${LATEST_RELEASES_PREVIEW.slice(0, 3).map((rel) => `
              <div class="bulletin-row">
                <div class="bulletin-row-meta">
                  <span class="num">${rel.date}</span>
                  <span class="${rel.status === 'Published' ? 'status-published' : 'status-upcoming'}">${rel.status}</span>
                </div>
                <a href="${rel.href}">${rel.title}</a>
              </div>
            `).join('')}
          </div>
          <div style="margin-top:10px;font-size:var(--text-sm);">
            <a href="#/releases">View all 10 scheduled releases →</a>
          </div>
        </aside>
      </section>

      <div class="section-head">
        <h2>Statistical Domains</h2>
        <a href="#/topics">Browse all 16 indicators →</a>
      </div>

      <section class="domain-matrix" aria-label="Statistical domains">
        ${DOMAINS.map((d) => `
          <a class="domain-cell" href="#/topics/${d.slug}">
            <div>
              <h3>${d.title}</h3>
              <p>${d.desc}</p>
            </div>
            <div class="domain-stat">${d.stat} →</div>
          </a>
        `).join('')}
      </section>

      <div class="section-head">
        <h2>Regional Output &amp; Labour Snapshot (2025)</h2>
        <a href="#/regions">Open 11-region choropleth &amp; population pyramid →</a>
      </div>

      <section class="panel-soft">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Region</th>
                <th class="num">Resident Population</th>
                <th class="num">GDP per Capita</th>
                <th class="num">Unemployment Rate</th>
                <th class="num">Profile</th>
              </tr>
            </thead>
            <tbody>
              ${TOP_REGIONS_PREVIEW.map((r) => `
                <tr>
                  <td><a href="#/regions/${r.code}"><strong>${r.name}</strong></a></td>
                  <td class="num">${r.pop}</td>
                  <td class="num">${r.gdpPerCap}</td>
                  <td class="num">${r.unemployment}</td>
                  <td class="num"><a href="#/regions/${r.code}">Inspect region →</a></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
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
    // Re-tint series to committed Nordic Cobalt + Vermilion palette
    if (series[0]) series[0].color = activeSeriesKey === 'energy' ? '#186A3B' : '#135D76';
    if (series[1]) series[1].color = '#C94A29';

    titleEl.textContent = cfg.title;
    subEl.textContent = cfg.subtitle;
    exploreLink.setAttribute('href', linkMap[activeSeriesKey]);

    const showReadout = (idx) => {
      const parts = series.map((s) => `${s.name}: <strong>${s.values[idx]}</strong>`);
      readoutEl.innerHTML = `<strong>${years[idx]}</strong> — ${parts.join(' · ')}`;
    };
    showReadout(years.length - 1);
    const refLine = activeSeriesKey === 'macro' ? { value: 2.0, label: '2.0% inflation target' } : null;
    renderLineChart(chartBox, { labels: years, series, unit: cfg.unit, height: 242, refLine, onHover: showReadout });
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
