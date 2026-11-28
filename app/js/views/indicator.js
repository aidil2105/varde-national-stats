import { INDICATORS } from '../data/indicators.js';
import { renderBarChart, renderLineChart } from '../charts/svg-charts.js';

function downloadBlob(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function renderIndicator(root, indicatorId) {
  const ind = INDICATORS.find((x) => x.id === indicatorId) || INDICATORS[0];
  let chartMode = 'line';
  let horizon = 11;
  let compareId = '';
  let sortAsc = false;

  const comparable = INDICATORS.filter((x) => x.id !== ind.id);

  root.innerHTML = `
    <div class="container">
      <div class="breadcrumb">
        <a href="#/">Overview</a> <span>/</span>
        <a href="#/topics/${ind.domain}">${ind.domainLabel}</a> <span>/</span>
        <span>${ind.shortTitle}</span>
      </div>

      <div class="page-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;">
        <div>
          <span class="pill pill-domain" style="margin-bottom:6px;">${ind.domainLabel}</span>
          <h1>${ind.title}</h1>
          <p>${ind.summary}</p>
        </div>
        <div class="field-group" style="min-width:250px;">
          <label for="ind-switcher">Switch Indicator</label>
          <select id="ind-switcher">
            ${INDICATORS.map((item) => `<option value="${item.id}" ${item.id === ind.id ? 'selected' : ''}>${item.title}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="explorer-grid">
        <div style="display:flex;flex-direction:column;gap:18px;">
          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Historical Series (2015–2025)</h2>
                <p class="panel-caption">${ind.source} · Base: ${ind.baseYear}</p>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <div class="segmented" role="group" aria-label="Chart mode">
                  <button class="seg-btn active" type="button" data-mode="line">Line</button>
                  <button class="seg-btn" type="button" data-mode="bar">Bar</button>
                  <button class="seg-btn" type="button" data-mode="delta">YoY Change</button>
                </div>
                <div class="segmented" role="group" aria-label="Time horizon">
                  <button class="seg-btn" type="button" data-horizon="5">5Y</button>
                  <button class="seg-btn" type="button" data-horizon="8">8Y</button>
                  <button class="seg-btn active" type="button" data-horizon="11">All</button>
                </div>
              </div>
            </div>

            <div class="chart-toolbar">
              <div id="ind-readout" class="hover-readout">Hover over a point to inspect value</div>
              <div class="field-group" style="min-width:200px;">
                <label for="compare-select" class="sr-only">Overlay comparison series</label>
                <select id="compare-select">
                  <option value="">Overlay comparison series: None</option>
                  ${comparable.map((c) => `<option value="${c.id}">${c.shortTitle} (${c.unit.trim() || 'idx'})</option>`).join('')}
                </select>
              </div>
            </div>

            <div id="ind-main-chart"></div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">${ind.breakdownTitle}</h2>
                <p class="panel-caption">Structural composition · ${ind.latestPeriod}</p>
              </div>
            </div>
            <div id="ind-breakdown-chart"></div>
          </section>
        </div>

        <aside style="display:flex;flex-direction:column;gap:18px;">
          <section class="panel">
            <div class="panel-head" style="margin-bottom:8px;">
              <h2 class="panel-title">Latest Figure</h2>
              <span class="pill pill-published">${ind.latestPeriod}</span>
            </div>
            <div class="kpi-value num" style="font-size:2.1rem;">${ind.latestValue}</div>
            <span class="kpi-delta ${ind.yoyDelta.startsWith('-') ? 'delta-down' : 'delta-up'}" style="margin-top:6px;">${ind.yoyDelta}</span>

            <div class="meta-list">
              <div class="meta-item"><span>Frequency</span><strong>${ind.frequency}</strong></div>
              <div class="meta-item"><span>Base / Unit</span><strong>${ind.baseYear}</strong></div>
              <div class="meta-item"><span>Next Release</span><strong class="num">${ind.nextRelease}</strong></div>
              <div class="meta-item"><span>Observations</span><strong class="num">${ind.series.length} annual</strong></div>
            </div>

            <p style="font-size:0.84rem;color:var(--ink-secondary);margin:8px 0 10px;"><strong>Methodology:</strong> ${ind.methodology}</p>

            <div class="citation-box" id="citation-text">Varde Observatory (2026). "${ind.title}" [${ind.latestPeriod}: ${ind.latestValue}]. Source: ${ind.source}.</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
              <button type="button" class="btn btn-outline" id="copy-citation-btn">Copy Citation</button>
              <button type="button" class="btn btn-primary" id="export-csv-btn">Export CSV</button>
              <button type="button" class="btn btn-outline" id="export-json-btn">Export JSON</button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">Annual Data Table</h2>
              <button type="button" class="btn btn-outline" id="sort-table-btn" style="padding:4px 9px;font-size:0.78rem;">Sort: Newest ↓</button>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Year</th>
                    <th class="num">Value</th>
                    <th class="num">YoY Diff</th>
                  </tr>
                </thead>
                <tbody id="ind-table-body"></tbody>
              </table>
            </div>
          </section>
        </aside>
      </div>
    </div>
  `;

  const mainChartBox = root.querySelector('#ind-main-chart');
  const breakdownBox = root.querySelector('#ind-breakdown-chart');
  const readoutEl = root.querySelector('#ind-readout');
  const tableBody = root.querySelector('#ind-table-body');
  const sortBtn = root.querySelector('#sort-table-btn');

  function paintMainChart() {
    const start = Math.max(0, ind.series.length - horizon);
    const slice = ind.series.slice(start);
    const labels = slice.map((p) => p.period);
    const unitStr = ind.unit.trim();

    if (chartMode === 'delta') {
      const items = slice.map((pt, i) => {
        const globalIdx = start + i;
        const prev = globalIdx > 0 ? ind.series[globalIdx - 1].value : pt.value;
        const diff = globalIdx > 0 ? Number((pt.value - prev).toFixed(2)) : 0;
        return { label: pt.period, value: diff };
      });
      readoutEl.textContent = `Showing period-over-period change (${unitStr || 'units'}) across ${labels.length} years`;
      renderBarChart(mainChartBox, { items, unit: unitStr === '%' ? ' pp' : '', color: '#146C78' });
      return;
    }

    if (chartMode === 'bar') {
      const items = slice.map((pt) => ({ label: pt.period, value: pt.value }));
      readoutEl.textContent = `Bar view · Latest (${labels[labels.length - 1]}): ${slice[slice.length - 1].value}${ind.unit}`;
      renderBarChart(mainChartBox, { items, unit: ind.unit, color: '#146C78' });
      return;
    }

    const series = [{ name: ind.shortTitle, color: '#146C78', values: slice.map((p) => p.value) }];
    const cmp = comparable.find((c) => c.id === compareId);
    if (cmp) {
      series.push({
        name: cmp.shortTitle,
        color: '#C45A28',
        values: cmp.series.slice(start).map((p) => p.value),
      });
    }

    const showHover = (idx) => {
      const parts = series.map((s) => `${s.name}: <strong>${s.values[idx]}</strong>`);
      readoutEl.innerHTML = `<strong>${labels[idx]}</strong> — ${parts.join(' · ')}`;
    };
    showHover(labels.length - 1);
    renderLineChart(mainChartBox, { labels, series, unit: cmp ? '' : ind.unit, onHover: showHover });
  }

  function paintTable() {
    const rows = ind.series.map((pt, idx) => {
      const prev = idx > 0 ? ind.series[idx - 1].value : null;
      const diff = prev === null ? '—' : `${pt.value - prev >= 0 ? '+' : ''}${Number((pt.value - prev).toFixed(2))}`;
      return { period: pt.period, value: pt.value, diff };
    });
    if (!sortAsc) rows.reverse();
    tableBody.innerHTML = rows.map((r) => `
      <tr>
        <td class="num"><strong>${r.period}</strong></td>
        <td class="num">${r.value}${ind.unit}</td>
        <td class="num">${r.diff}</td>
      </tr>
    `).join('');
  }

  renderBarChart(breakdownBox, {
    items: ind.breakdown,
    unit: ind.breakdownUnit,
    horizontal: true,
    color: '#0D253F',
  });

  root.querySelector('#ind-switcher').addEventListener('change', (e) => {
    window.location.hash = `#/indicator/${e.target.value}`;
  });

  root.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      chartMode = btn.getAttribute('data-mode');
      root.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('active', b === btn));
      paintMainChart();
    });
  });

  root.querySelectorAll('[data-horizon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      horizon = Number(btn.getAttribute('data-horizon'));
      root.querySelectorAll('[data-horizon]').forEach((b) => b.classList.toggle('active', b === btn));
      paintMainChart();
    });
  });

  root.querySelector('#compare-select').addEventListener('change', (e) => {
    compareId = e.target.value;
    if (compareId && chartMode !== 'line') {
      chartMode = 'line';
      root.querySelectorAll('[data-mode]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-mode') === 'line'));
    }
    paintMainChart();
  });

  sortBtn.addEventListener('click', () => {
    sortAsc = !sortAsc;
    sortBtn.textContent = sortAsc ? 'Sort: Oldest ↑' : 'Sort: Newest ↓';
    paintTable();
  });

  root.querySelector('#copy-citation-btn').addEventListener('click', async (e) => {
    const txt = root.querySelector('#citation-text').textContent;
    try {
      await navigator.clipboard.writeText(txt);
      e.target.textContent = 'Copied ✓';
      setTimeout(() => { e.target.textContent = 'Copy Citation'; }, 1600);
    } catch {
      e.target.textContent = 'Citation Ready';
    }
  });

  root.querySelector('#export-csv-btn').addEventListener('click', () => {
    const lines = ['period,value,unit,source'];
    ind.series.forEach((p) => {
      lines.push(`${p.period},${p.value},"${ind.unit.trim() || 'index'}","${ind.source}"`);
    });
    downloadBlob(`${ind.id}.csv`, lines.join('\n'), 'text/csv;charset=utf-8');
  });

  root.querySelector('#export-json-btn').addEventListener('click', () => {
    downloadBlob(`${ind.id}.json`, JSON.stringify(ind, null, 2), 'application/json;charset=utf-8');
  });

  paintMainChart();
  paintTable();
}
