import { POPULATION_PYRAMID_2025, REGIONS } from '../data/regions.js';
import { renderNorwayMap, renderPopulationPyramid } from '../charts/svg-charts.js';

const METRICS = {
  gdpPerCapita: { label: 'GDP per Capita (NOK)', fmt: (v) => `${Math.round(v / 1000).toLocaleString('en-US')}k NOK` },
  population: { label: 'Population (Residents)', fmt: (v) => v.toLocaleString('en-US') },
  medianIncome: { label: 'Median Household Income (NOK)', fmt: (v) => `${v.toLocaleString('en-US')} NOK` },
  housePriceSqm: { label: 'Dwelling Price per m² (NOK)', fmt: (v) => `${v.toLocaleString('en-US')} NOK/m²` },
  unemployment: { label: 'Unemployment Rate (%)', fmt: (v) => `${v}%` },
};

export function renderRegions(root, initialCode = 'oslo') {
  let selectedCode = REGIONS.some((r) => r.code === initialCode) ? initialCode : 'oslo';
  let activeMetric = 'gdpPerCapita';
  let compareCode = 'rogaland';

  root.innerHTML = `
    <div class="container">
      <div class="breadcrumb"><a href="#/">Overview</a> <span>/</span> <span>Regional Atlas &amp; Demographics</span></div>
      <div class="page-header">
        <h1>Regional Atlas &amp; Demographic Structure (2025–2026)</h1>
        <p>Select any of Norway’s 11 regions on the choropleth map or region bar to inspect output, median income, dwelling prices, and compare two regions.</p>
      </div>

      <div class="regions-layout">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Interactive County Choropleth</h2>
              <p class="panel-caption">Source: Regional Accounts &amp; Register 2025</p>
            </div>
            <div class="field-group" style="min-width:190px;">
              <label for="map-metric-select">Map metric</label>
              <select id="map-metric-select">
                ${Object.entries(METRICS).map(([k, m]) => `<option value="${k}" ${k === activeMetric ? 'selected' : ''}>${m.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div id="norway-map-container"></div>
          <div id="region-quick-pills" class="filter-pills" style="margin-top:10px;margin-bottom:0;"></div>
        </section>

        <div style="display:flex;flex-direction:column;gap:16px;">
          <section class="panel" id="region-detail-panel"></section>

          <section class="panel-soft">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Side-by-Side Region Comparator</h2>
                <p class="panel-caption">Relative scale bars against selected peer</p>
              </div>
              <div class="field-group" style="min-width:190px;">
                <label for="region-compare-select">Compare with</label>
                <select id="region-compare-select">
                  ${REGIONS.map((r) => `<option value="${r.code}" ${r.code === compareCode ? 'selected' : ''}>${r.name}</option>`).join('')}
                </select>
              </div>
            </div>
            <div id="region-compare-table"></div>
          </section>
        </div>
      </div>

      <section class="panel" style="margin-top:18px;">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">National Population Pyramid by 5-Year Age Group (2025)</h2>
            <p class="panel-caption">Resident headcount in thousands · Median age: 40.2 years · Old-age dependency ratio: 28.4 per 100 working-age</p>
          </div>
          <span class="status-published">5.59M Total Residents</span>
        </div>
        <div id="pop-pyramid-container"></div>
      </section>
    </div>
  `;

  const mapContainer = root.querySelector('#norway-map-container');
  const pillsBox = root.querySelector('#region-quick-pills');
  const detailPanel = root.querySelector('#region-detail-panel');
  const compareBox = root.querySelector('#region-compare-table');
  const pyramidBox = root.querySelector('#pop-pyramid-container');

  function paintSelected() {
    const reg = REGIONS.find((r) => r.code === selectedCode) || REGIONS[0];
    if (compareCode === selectedCode) {
      compareCode = selectedCode === 'oslo' ? 'rogaland' : 'oslo';
      const cmpSel = root.querySelector('#region-compare-select');
      if (cmpSel) cmpSel.value = compareCode;
    }
    const cmp = REGIONS.find((r) => r.code === compareCode) || REGIONS[5];

    renderNorwayMap(mapContainer, REGIONS, activeMetric, selectedCode, (code) => {
      selectedCode = code;
      paintSelected();
    });

    pillsBox.innerHTML = REGIONS.map((r) => `
      <button type="button" class="filter-pill ${r.code === selectedCode ? 'active' : ''}" data-rcode="${r.code}" style="padding:4px 8px;font-size:0.75rem;">
        ${r.short} · ${r.name}
      </button>
    `).join('');

    pillsBox.querySelectorAll('[data-rcode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedCode = btn.getAttribute('data-rcode');
        paintSelected();
      });
    });

    detailPanel.innerHTML = `
      <div class="panel-head" style="margin-bottom:6px;">
        <div>
          <h2 class="panel-title">${reg.name} <span style="font-family:var(--font-sans);font-size:0.82rem;color:var(--cobalt);font-weight:700;">(${reg.short})</span></h2>
        </div>
        <span class="status-published">2025 Profile</span>
      </div>
      <p style="margin:0 0 10px;font-size:var(--text-sm);color:var(--ink-secondary);">${reg.summary}</p>
      <dl class="kv-list">
        <div class="kv-row"><dt>Resident population</dt><dd class="num">${reg.population.toLocaleString('en-US')}</dd></div>
        <div class="kv-row"><dt>GDP per capita</dt><dd class="num">${Math.round(reg.gdpPerCapita / 1000).toLocaleString('en-US')}k NOK</dd></div>
        <div class="kv-row"><dt>Median household income</dt><dd class="num">${reg.medianIncome.toLocaleString('en-US')} NOK</dd></div>
        <div class="kv-row"><dt>Dwelling price per m²</dt><dd class="num">${reg.housePriceSqm.toLocaleString('en-US')} NOK</dd></div>
        <div class="kv-row"><dt>AKU unemployment</dt><dd class="num">${reg.unemployment}%</dd></div>
        <div class="kv-row"><dt>Higher education share</dt><dd class="num">${reg.higherEduPct}%</dd></div>
      </dl>
      <p style="margin:10px 0 0;font-size:var(--text-sm);color:var(--ink-secondary);"><strong>Key industries:</strong> ${reg.industries}</p>
    `;

    const rows = [
      ['Population', reg.population, cmp.population, (v) => v.toLocaleString('en-US')],
      ['GDP per capita', reg.gdpPerCapita, cmp.gdpPerCapita, (v) => `${Math.round(v / 1000).toLocaleString('en-US')}k NOK`],
      ['Median income', reg.medianIncome, cmp.medianIncome, (v) => `${v.toLocaleString('en-US')} NOK`],
      ['Price / m²', reg.housePriceSqm, cmp.housePriceSqm, (v) => `${v.toLocaleString('en-US')} NOK`],
      ['Unemployment', reg.unemployment, cmp.unemployment, (v) => `${v}%`],
      ['Renewable power', reg.renewableShare, cmp.renewableShare, (v) => `${v}%`],
    ];

    compareBox.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Metric (2025)</th>
              <th class="num" style="color:var(--cobalt);">${reg.name}</th>
              <th class="num" style="color:var(--vermilion);">${cmp.name}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(([label, a, b, fmt]) => {
              const total = (a + b) || 1;
              const pctA = Math.round((a / total) * 100);
              const pctB = 100 - pctA;
              return `
                <tr>
                  <td>
                    ${label}
                    <div class="cmp-bar-track" aria-hidden="true">
                      <span class="cmp-bar-a" style="width:${pctA}%"></span>
                      <span class="cmp-bar-b" style="width:${pctB}%"></span>
                    </div>
                  </td>
                  <td class="num"><strong>${fmt(a)}</strong></td>
                  <td class="num">${fmt(b)}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  root.querySelector('#map-metric-select').addEventListener('change', (e) => {
    activeMetric = e.target.value;
    paintSelected();
  });

  root.querySelector('#region-compare-select').addEventListener('change', (e) => {
    compareCode = e.target.value;
    paintSelected();
  });

  renderPopulationPyramid(pyramidBox, POPULATION_PYRAMID_2025);
  paintSelected();
}
