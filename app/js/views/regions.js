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
        <p>Click any of Norway’s 11 regions on the map or table to inspect output, household income, housing prices, and compare two regions side by side.</p>
      </div>

      <div class="regions-layout">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Interactive County Choropleth</h2>
              <p class="panel-caption">Source: Regional Accounts &amp; Register 2025</p>
            </div>
            <div class="field-group" style="min-width:190px;">
              <label for="map-metric-select">Map Metric</label>
              <select id="map-metric-select">
                ${Object.entries(METRICS).map(([k, m]) => `<option value="${k}" ${k === activeMetric ? 'selected' : ''}>${m.label}</option>`).join('')}
              </select>
            </div>
          </div>
          <div id="norway-map-container"></div>
          <div id="region-quick-pills" class="filter-pills" style="margin-top:12px;margin-bottom:0;"></div>
        </section>

        <div style="display:flex;flex-direction:column;gap:18px;">
          <section class="panel" id="region-detail-panel"></section>

          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Side-by-Side Region Comparator</h2>
                <p class="panel-caption">Compare selected region against any peer</p>
              </div>
              <div class="field-group" style="min-width:190px;">
                <label for="region-compare-select">Compare With</label>
                <select id="region-compare-select">
                  ${REGIONS.map((r) => `<option value="${r.code}" ${r.code === compareCode ? 'selected' : ''}>${r.name}</option>`).join('')}
                </select>
              </div>
            </div>
            <div id="region-compare-table"></div>
          </section>
        </div>
      </div>

      <section class="panel" style="margin-top:20px;">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">National Population Pyramid by 5-Year Age Group (2025)</h2>
            <p class="panel-caption">Resident headcount in thousands · Median age: 40.2 years · Old-age dependency ratio: 28.4 per 100 working-age</p>
          </div>
          <span class="pill pill-domain">5.59M Total Residents</span>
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
      <button type="button" class="filter-pill ${r.code === selectedCode ? 'active' : ''}" data-rcode="${r.code}" style="padding:4px 9px;font-size:0.76rem;">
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
      <div class="panel-head" style="margin-bottom:8px;">
        <div>
          <span class="pill pill-domain">${reg.short}</span>
          <h2 class="panel-title" style="margin-top:4px;">${reg.name}</h2>
        </div>
        <span class="pill pill-published">2025 Profile</span>
      </div>
      <p style="margin:0 0 12px;font-size:0.88rem;color:var(--ink-secondary);">${reg.summary}</p>
      <div class="meta-list">
        <div class="meta-item"><span>Population</span><strong class="num">${reg.population.toLocaleString('en-US')}</strong></div>
        <div class="meta-item"><span>GDP / Capita</span><strong class="num">${Math.round(reg.gdpPerCapita / 1000).toLocaleString('en-US')}k NOK</strong></div>
        <div class="meta-item"><span>Median Income</span><strong class="num">${reg.medianIncome.toLocaleString('en-US')} NOK</strong></div>
        <div class="meta-item"><span>House Price / m²</span><strong class="num">${reg.housePriceSqm.toLocaleString('en-US')} NOK</strong></div>
        <div class="meta-item"><span>Unemployment</span><strong class="num">${reg.unemployment}%</strong></div>
        <div class="meta-item"><span>Higher Education</span><strong class="num">${reg.higherEduPct}%</strong></div>
      </div>
      <p style="margin:8px 0 0;font-size:0.82rem;color:var(--ink-secondary);"><strong>Key Industries:</strong> ${reg.industries}</p>
    `;

    const rows = [
      ['Population', reg.population.toLocaleString('en-US'), cmp.population.toLocaleString('en-US')],
      ['GDP per Capita', `${Math.round(reg.gdpPerCapita / 1000).toLocaleString('en-US')}k NOK`, `${Math.round(cmp.gdpPerCapita / 1000).toLocaleString('en-US')}k NOK`],
      ['Median Household Income', `${reg.medianIncome.toLocaleString('en-US')} NOK`, `${cmp.medianIncome.toLocaleString('en-US')} NOK`],
      ['Housing Price / m²', `${reg.housePriceSqm.toLocaleString('en-US')} NOK`, `${cmp.housePriceSqm.toLocaleString('en-US')} NOK`],
      ['Unemployment Rate', `${reg.unemployment}%`, `${cmp.unemployment}%`],
      ['Renewable Power Share', `${reg.renewableShare}%`, `${cmp.renewableShare}%`],
    ];

    compareBox.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Metric (2025)</th>
              <th class="num">${reg.name}</th>
              <th class="num">${cmp.name}</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(([label, a, b]) => `
              <tr>
                <td>${label}</td>
                <td class="num"><strong>${a}</strong></td>
                <td class="num">${b}</td>
              </tr>
            `).join('')}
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
