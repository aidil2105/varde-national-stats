import { INDICATORS } from '../data/indicators.js';
import { REGIONS } from '../data/regions.js';
import { renderLineChart } from '../charts/svg-charts.js';

export function renderTools(root) {
  const cpiSeries = INDICATORS.find((i) => i.id === 'cpi-index').series;

  root.innerHTML = `
    <div class="container">
      <div class="breadcrumb"><a href="#/">Overview</a> <span>/</span> <span>Citizen Calculators &amp; Tools</span></div>
      <div class="page-header">
        <h1>Purchasing Power &amp; Housing Affordability Tools</h1>
        <p>Run client-side calculations directly against Norway’s official 2015–2025 Consumer Price Index and regional housing transaction figures.</p>
      </div>

      <div class="split-grid" style="margin-top:0;">
        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">NOK Purchasing Power &amp; Inflation Calculator</h2>
              <p class="panel-caption">Based on Headline CPI (2015 = 100, Consumer Price Survey 2025)</p>
            </div>
          </div>

          <div class="control-row">
            <div class="field-group" style="flex:1;">
              <label for="inf-amount">Amount (NOK)</label>
              <input id="inf-amount" type="number" min="1" step="100" value="100000">
            </div>
            <div class="field-group">
              <label for="inf-from">From Year</label>
              <select id="inf-from">
                ${cpiSeries.map((p) => `<option value="${p.period}" ${p.period === '2015' ? 'selected' : ''}>${p.period}</option>`).join('')}
              </select>
            </div>
            <div class="field-group">
              <label for="inf-to">To Year</label>
              <select id="inf-to">
                ${cpiSeries.map((p) => `<option value="${p.period}" ${p.period === '2025' ? 'selected' : ''}>${p.period}</option>`).join('')}
              </select>
            </div>
          </div>

          <div id="inf-output" class="result-banner"></div>
          <div id="inf-chart"></div>
        </section>

        <section class="panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Regional Housing Affordability Estimator</h2>
              <p class="panel-caption">Compare regional square-metre purchasing capacity using 2025 dwelling prices</p>
            </div>
          </div>

          <div class="control-row">
            <div class="field-group" style="flex:1;">
              <label for="house-income">Household Annual Income (NOK)</label>
              <input id="house-income" type="number" min="100000" step="10000" value="650000">
            </div>
            <div class="field-group">
              <label for="house-mult">Borrowing Multiple</label>
              <select id="house-mult">
                <option value="3.5">3.5× Income</option>
                <option value="4.5" selected>4.5× Income (Standard)</option>
                <option value="5.0">5.0× Income (Cap)</option>
              </select>
            </div>
          </div>

          <div class="control-row" style="margin-top:10px;">
            <div class="field-group" style="flex:1;">
              <label for="house-reg-a">Region A</label>
              <select id="house-reg-a">
                ${REGIONS.map((r) => `<option value="${r.code}" ${r.code === 'oslo' ? 'selected' : ''}>${r.name}</option>`).join('')}
              </select>
            </div>
            <div class="field-group" style="flex:1;">
              <label for="house-reg-b">Region B</label>
              <select id="house-reg-b">
                ${REGIONS.map((r) => `<option value="${r.code}" ${r.code === 'trondelag' ? 'selected' : ''}>${r.name}</option>`).join('')}
              </select>
            </div>
          </div>

          <div id="house-output" class="result-banner"></div>
          <div id="house-table"></div>
        </section>
      </div>
    </div>
  `;

  const amountEl = root.querySelector('#inf-amount');
  const fromEl = root.querySelector('#inf-from');
  const toEl = root.querySelector('#inf-to');
  const infOut = root.querySelector('#inf-output');
  const infChart = root.querySelector('#inf-chart');

  function calcInflation() {
    const amt = Math.max(0, Number(amountEl.value) || 0);
    const y1 = fromEl.value;
    const y2 = toEl.value;
    const p1 = cpiSeries.find((p) => p.period === y1);
    const p2 = cpiSeries.find((p) => p.period === y2);
    const ratio = p2.value / p1.value;
    const adjusted = Math.round(amt * ratio);
    const pct = ((ratio - 1) * 100).toFixed(1);
    const yearsDiff = Math.abs(Number(y2) - Number(y1));
    const cagr = yearsDiff > 0 ? ((Math.pow(p2.value / p1.value, 1 / (Number(y2) - Number(y1))) - 1) * 100).toFixed(2) : '0.00';

    infOut.innerHTML = `
      <div style="font-size:0.82rem;color:var(--ink-secondary);">${amt.toLocaleString('en-US')} NOK in ${y1} has the same purchasing power as:</div>
      <div class="result-big num">${adjusted.toLocaleString('en-US')} NOK <span style="font-size:0.95rem;font-weight:600;">in ${y2}</span></div>
      <div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:4px;">Cumulative price change: <strong>${Number(pct) >= 0 ? '+' : ''}${pct}%</strong> · Annualized: <strong>${cagr}%/yr</strong> (CPI ${p1.value} → ${p2.value})</div>
    `;

    const minY = Math.min(Number(y1), Number(y2));
    const maxY = Math.max(Number(y1), Number(y2));
    const spanPts = cpiSeries.filter((p) => Number(p.period) >= minY && Number(p.period) <= maxY);
    const chartPts = spanPts.length >= 2 ? spanPts : cpiSeries;
    renderLineChart(infChart, {
      labels: chartPts.map((p) => p.period),
      series: [{ name: 'Headline CPI Index (2015=100)', color: '#146C78', values: chartPts.map((p) => p.value) }],
      height: 220,
    });
  }

  const incomeEl = root.querySelector('#house-income');
  const multEl = root.querySelector('#house-mult');
  const regAEl = root.querySelector('#house-reg-a');
  const regBEl = root.querySelector('#house-reg-b');
  const houseOut = root.querySelector('#house-output');
  const houseTable = root.querySelector('#house-table');

  function calcHousing() {
    const inc = Math.max(50000, Number(incomeEl.value) || 0);
    const mult = Number(multEl.value) || 4.5;
    const budget = inc * mult;
    const rA = REGIONS.find((r) => r.code === regAEl.value);
    const rB = REGIONS.find((r) => r.code === regBEl.value);
    const sqmA = Math.round(budget / rA.housePriceSqm);
    const sqmB = Math.round(budget / rB.housePriceSqm);

    houseOut.innerHTML = `
      <div style="font-size:0.82rem;color:var(--ink-secondary);">Indicative borrowing budget (${mult}× annual income): <strong class="num">${Math.round(budget).toLocaleString('en-US')} NOK</strong></div>
      <div class="result-big num">${sqmA} m² <span style="font-size:0.9rem;font-weight:600;">in ${rA.name}</span> vs ${sqmB} m² <span style="font-size:0.9rem;font-weight:600;">in ${rB.name}</span></div>
      <div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:4px;">Regional median prices: ${rA.housePriceSqm.toLocaleString('en-US')} vs ${rB.housePriceSqm.toLocaleString('en-US')} NOK/m²</div>
    `;

    const ranked = [...REGIONS].sort((a, b) => a.housePriceSqm - b.housePriceSqm);
    houseTable.innerHTML = `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Region</th>
              <th class="num">Price / m²</th>
              <th class="num">Est. Floor Area</th>
            </tr>
          </thead>
          <tbody>
            ${ranked.slice(0, 6).map((r) => `
              <tr>
                <td><a href="#/regions/${r.code}">${r.name}</a></td>
                <td class="num">${r.housePriceSqm.toLocaleString('en-US')} NOK</td>
                <td class="num"><strong>${Math.round(budget / r.housePriceSqm)} m²</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  [amountEl, fromEl, toEl].forEach((el) => el.addEventListener('input', calcInflation));
  [incomeEl, multEl, regAEl, regBEl].forEach((el) => el.addEventListener('input', calcHousing));

  calcInflation();
  calcHousing();
}
