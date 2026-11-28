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
          <h1>${ind.title}</h1>
          <p>${ind.summary}</p>
        </div>
        <div class="field-group" style="min-width:260px;">
          <label for="ind-switcher">Switch indicator</label>
          <select id="ind-switcher">
            ${INDICATORS.map((item) => `<option value="${item.id}" ${item.id === ind.id ? 'selected' : ''}>${item.title}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="explorer-grid">
        <div style="display:flex;flex-direction:column;gap:16px;">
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
              <div class="field-group" style="min-width:210px;">
                <label for="compare-select" class="sr-only">Overlay comparison series</label>
                <select id="compare-select">
                  <option value="">Compare with: None</option>
                  ${comparable.map((c) => `<option value="${c.id}">${c.shortTitle} (${c.unit.trim() || 'idx'})</option>`).join('')}
                </select>
              </div>
            </div>

            <div id="ind-main-chart"></div>
          </section>

          <section class="panel-soft">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">${ind.breakdownTitle}</h2>
                <p class="panel-caption">Structural composition · ${ind.latestPeriod}</p>
              </div>
            </div>
            <div id="ind-breakdown-chart"></div>
          </section>
        </div>

        <aside style="display:flex;flex-direction:column;gap:16px;">
          <section class="panel">
            <div class="panel-head" style="margin-bottom:4px;">
              <h2 class="panel-title">Latest Figure</h2>
              <span class="status-published">${ind.latestPeriod}</span>
            </div>
            <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:10px;">
              <span class="kpi-value num" style="font-size:2.05rem;">${ind.latestValue}</span>
              <span class="${ind.yoyDelta.startsWith('-') ? 'delta-down' : 'delta-up'}" style="font-size:var(--text-sm);">${ind.yoyDelta}</span>
            </div>

            <dl class="kv-list">
              <div class="kv-row"><dt>Frequency</dt><dd>${ind.frequency}</dd></div>
              <div class="kv-row"><dt>Base / Unit</dt><dd>${ind.baseYear}</dd></div>
              <div class="kv-row"><dt>Next Release</dt><dd class="num">${ind.nextRelease}</dd></div>
              <div class="kv-row"><dt>Observations</dt><dd class="num">${ind.series.length} annual</dd></div>
            </dl>

            <p style="font-size:var(--text-sm);color:var(--ink-secondary);margin:10px 0;"><strong>Methodology:</strong> ${ind.methodology}</p>

            <div class="citation-box" id="citation-text">Varde Observatory (2026). "${ind.title}" [${ind.latestPeriod}: ${ind.latestValue}]. Source: ${ind.source}.</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
              <button type="button" class="btn btn-outline" id="copy-citation-btn">Copy citation</button>
              <button type="button" class="btn btn-primary" id="export-csv-btn">Download CSV</button>
              <button type="button" class="btn btn-outline" id="export-json-btn">Download JSON</button>
            </div>
          </section>

          <section class="panel-soft">
            <div class="panel-head">
              <h2 class="panel-title">Annual Data Table</h2>
              <button type="button" class="btn btn-outline" id="sort-table-btn" style="min-height:30px;padding:3px 9px;">Order: Newest ↓</button>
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
      readoutEl.textContent = `Period-over-period change (${unitStr || 'units'}) across ${labels.length} years`;
      renderBarChart(mainChartBox, { items, unit: unitStr === '%' ? ' pp' : '', color: '#135D76' });
      return;
    }

    if (chartMode === 'bar') {
      const items = slice.map((pt) => ({ label: pt.period, value: pt.value }));
      readoutEl.textContent = `Bar view · Latest (${labels[labels.length - 1]}): ${slice[slice.length - 1].value}${ind.unit}`;
      renderBarChart(mainChartBox, { items, unit: ind.unit, color: '#135D76' });
      return;
    }

    const series = [{ name: ind.shortTitle, color: '#135D76', values: slice.map((p) => p.value) }];
    const cmp = comparable.find((c) => c.id === compareId);
    if (cmp) {
      series.push({
        name: cmp.shortTitle,
        color: '#C94A29',
        values: cmp.series.slice(start).map((p) => p.value),
      });
    }

    const showHover = (idx) => {
      const parts = series.map((s) => `${s.name}: <strong>${s.values[idx]}</strong>`);
      readoutEl.innerHTML = `<strong>${labels[idx]}</strong> — ${parts.join(' · ')}`;
    };
    showHover(labels.length - 1);

    const refLine = !cmp && ind.id === 'cpi-inflation' ? { value: 2.0, label: '2.0% inflation target' } : null;
    renderLineChart(mainChartBox, { labels, series, unit: cmp ? '' : ind.unit, refLine, onHover: showHover });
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
    color: '#0B1B2B',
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
    sortBtn.textContent = sortAsc ? 'Order: Oldest ↑' : 'Order: Newest ↓';
    paintTable();
  });

  root.querySelector('#copy-citation-btn').addEventListener('click', async (e) => {
    const txt = root.querySelector('#citation-text').textContent;
    try {
      await navigator.clipboard.writeText(txt);
      e.target.textContent = 'Citation copied';
      setTimeout(() => { e.target.textContent = 'Copy citation'; }, 1600);
    } catch {
      e.target.textContent = 'Citation ready';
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
