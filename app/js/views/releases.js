import { METHODOLOGY_SECTIONS, RELEASES } from '../data/releases.js';

export function renderReleases(root, mode = 'releases') {
  let statusFilter = 'all';
  let domainFilter = 'all';

  root.innerHTML = `
    <div class="container">
      <div class="breadcrumb"><a href="#/">Overview</a> <span>/</span> <span>${mode === 'methodology' ? 'Methodology & Standards' : 'Release Calendar'}</span></div>
      <div class="page-header">
        <h1>${mode === 'methodology' ? 'Statistical Methodology &amp; Quality Standards' : 'Official Release Calendar &amp; Methodology'}</h1>
        <p>Track published statistical bulletins, upcoming release dates, and Varde’s documentation standards for national accounts, prices, and regional statistics.</p>
      </div>

      <section class="panel" style="margin-bottom:20px;">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Publication Schedule (2026)</h2>
            <p class="panel-caption">Filter by status or statistical domain</p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <div class="segmented" role="group" aria-label="Release status">
              <button class="seg-btn active" type="button" data-status="all">All</button>
              <button class="seg-btn" type="button" data-status="Published">Published</button>
              <button class="seg-btn" type="button" data-status="Upcoming">Upcoming</button>
            </div>
            <select id="rel-domain-filter" style="min-height:36px;padding:5px 10px;border:1px solid var(--border-strong);border-radius:4px;">
              <option value="all">All domains</option>
              <option value="economy">Economy &amp; Accounts</option>
              <option value="prices">Prices &amp; Inflation</option>
              <option value="labour">Labour Market</option>
              <option value="population">Population &amp; Society</option>
              <option value="energy">Energy &amp; Climate</option>
              <option value="trade">External Trade</option>
            </select>
          </div>
        </div>

        <div id="release-table-wrap" class="table-wrap"></div>
      </section>

      <div class="section-head">
        <h2>Methodology &amp; Statistical Definitions</h2>
        <span class="section-sub">Reference standards applied across Varde series</span>
      </div>

      <section class="split-grid" style="margin-top:0;">
        ${METHODOLOGY_SECTIONS.map((sec) => `
          <article class="panel-soft">
            <h3 style="margin:0 0 6px;font-family:var(--font-serif);font-size:1.05rem;color:var(--navy);">${sec.title}</h3>
            <p style="margin:0;font-size:var(--text-sm);color:var(--ink-secondary);">${sec.body}</p>
          </article>
        `).join('')}
      </section>
    </div>
  `;

  const wrap = root.querySelector('#release-table-wrap');

  function paint() {
    const items = RELEASES.filter((r) => {
      const sOk = statusFilter === 'all' || r.status === statusFilter;
      const dOk = domainFilter === 'all' || r.domain === domainFilter;
      return sOk && dOk;
    });
    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
            <th>Domain</th>
            <th>Bulletin &amp; Summary</th>
            <th>Series</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((r) => `
            <tr>
              <td class="num" style="white-space:nowrap;"><strong>${r.date}</strong></td>
              <td><span class="${r.status === 'Published' ? 'status-published' : 'status-upcoming'}">${r.status}</span></td>
              <td>${r.domainLabel}</td>
              <td>
                <strong>${r.title}</strong><br>
                <span style="font-size:var(--text-sm);color:var(--ink-secondary);">${r.summary}</span>
              </td>
              <td style="white-space:nowrap;"><a href="#/indicator/${r.indicatorId}">View data →</a></td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  root.querySelectorAll('[data-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      statusFilter = btn.getAttribute('data-status');
      root.querySelectorAll('[data-status]').forEach((b) => b.classList.toggle('active', b === btn));
      paint();
    });
  });

  root.querySelector('#rel-domain-filter').addEventListener('change', (e) => {
    domainFilter = e.target.value;
    paint();
  });

  paint();
}
