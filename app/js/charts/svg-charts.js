const SVG_NS = 'http://www.w3.org/2000/svg';

function esc(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

export function renderSparkline(values, color = '#146C78') {
  if (!values || values.length < 2) return '';
  const w = 112;
  const h = 36;
  const pad = 4;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => {
    const x = pad + (i / (values.length - 1)) * (w - pad * 2);
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0]},${p[1]}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0]},${h - 2} L${pts[0][0]},${h - 2} Z`;
  const last = pts[pts.length - 1];
  return `<svg class="kpi-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <path d="${area}" fill="${color}" fill-opacity="0.12"/>
    <path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="${color}"/>
  </svg>`;
}

export function renderLineChart(container, config) {
  const { labels, series, unit = '', height = 290, onHover } = config;
  const width = 760;
  const pad = { top: 20, right: 64, bottom: 34, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const allVals = series.flatMap((s) => s.values);
  let min = Math.min(...allVals);
  let max = Math.max(...allVals);
  if (min > 0 && min < max * 0.45) min = 0;
  const margin = (max - min || 1) * 0.12;
  min = min === 0 ? 0 : min - margin;
  max = max + margin;
  const span = max - min || 1;

  const xOf = (i) => pad.left + (labels.length === 1 ? plotW / 2 : (i / (labels.length - 1)) * plotW);
  const yOf = (v) => pad.top + (1 - (v - min) / span) * plotH;

  const ticks = 5;
  let gridSvg = '';
  for (let t = 0; t <= ticks; t++) {
    const val = min + (t / ticks) * span;
    const y = yOf(val);
    const labelVal = Math.abs(val) >= 1000 ? Math.round(val).toLocaleString('en-US') : Number(val.toFixed(1));
    gridSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="#E6E2D8" stroke-dasharray="3 3"/>`;
    gridSvg += `<text x="${pad.left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#647485">${labelVal}${esc(unit)}</text>`;
  }

  if (min < 0 && max > 0) {
    const y0 = yOf(0);
    gridSvg += `<line x1="${pad.left}" y1="${y0.toFixed(1)}" x2="${width - pad.right}" y2="${y0.toFixed(1)}" stroke="#9BA8B4" stroke-width="1.2"/>`;
  }

  const xStep = labels.length > 8 ? 2 : 1;
  let xAxisSvg = '';
  labels.forEach((lbl, i) => {
    if (i % xStep === 0 || i === labels.length - 1) {
      xAxisSvg += `<text x="${xOf(i).toFixed(1)}" y="${height - 10}" text-anchor="middle" font-size="11" fill="#647485">${esc(lbl)}</text>`;
    }
  });

  let pathsSvg = '';
  series.forEach((s, sIdx) => {
    const pts = s.values.map((v, i) => [xOf(i), yOf(v)]);
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    if (sIdx === 0 && series.length <= 2) {
      const baseLine = min < 0 && max > 0 ? yOf(0) : pad.top + plotH;
      const areaD = `${d} L${pts[pts.length - 1][0].toFixed(1)},${baseLine.toFixed(1)} L${pts[0][0].toFixed(1)},${baseLine.toFixed(1)} Z`;
      pathsSvg += `<path d="${areaD}" fill="${s.color}" fill-opacity="0.08"/>`;
    }
    pathsSvg += `<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
    pts.forEach((p) => {
      pathsSvg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.4" fill="#FFFFFF" stroke="${s.color}" stroke-width="2"/>`;
    });
    const lastPt = pts[pts.length - 1];
    const lastVal = s.values[s.values.length - 1];
    const formatted = Math.abs(lastVal) >= 1000 ? Math.round(lastVal).toLocaleString('en-US') : lastVal;
    pathsSvg += `<rect x="${(lastPt[0] + 7).toFixed(1)}" y="${(lastPt[1] - 10).toFixed(1)}" width="52" height="20" rx="4" fill="${s.color}"/>`;
    pathsSvg += `<text x="${(lastPt[0] + 33).toFixed(1)}" y="${(lastPt[1] + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">${formatted}${esc(unit)}</text>`;
  });

  let hitRects = '';
  const bandW = plotW / Math.max(labels.length - 1, 1);
  labels.forEach((_, i) => {
    const rx = Math.max(pad.left, xOf(i) - bandW / 2);
    hitRects += `<rect class="chart-hit" data-idx="${i}" x="${rx.toFixed(1)}" y="${pad.top}" width="${bandW.toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair"/>`;
  });

  container.innerHTML = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Statistical line chart">
        ${gridSvg}
        ${xAxisSvg}
        ${pathsSvg}
        <line id="hover-guide" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="#0D253F" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>
        ${hitRects}
      </svg>
    </div>
    <div class="chart-legend">
      ${series.map((s) => `<span class="legend-item"><span class="legend-swatch" style="background:${s.color}"></span>${esc(s.name)}</span>`).join('')}
    </div>
  `;

  if (onHover) {
    const guide = container.querySelector('#hover-guide');
    container.querySelectorAll('.chart-hit').forEach((rect) => {
      rect.addEventListener('mouseenter', () => {
        const idx = Number(rect.getAttribute('data-idx'));
        const gx = xOf(idx).toFixed(1);
        guide.setAttribute('x1', gx);
        guide.setAttribute('x2', gx);
        guide.setAttribute('visibility', 'visible');
        onHover(idx);
      });
    });
    container.addEventListener('mouseleave', () => {
      guide.setAttribute('visibility', 'hidden');
      onHover(labels.length - 1);
    });
  }
}

export function renderBarChart(container, config) {
  const { items, unit = '', horizontal = false, height = 270, color = '#146C78' } = config;
  const width = 720;

  if (horizontal) {
    const barH = Math.max(22, Math.min(34, Math.floor((height - 30) / items.length) - 8));
    const totalH = items.length * (barH + 10) + 24;
    const padL = 175;
    const padR = 72;
    const plotW = width - padL - padR;
    const maxVal = Math.max(...items.map((d) => Math.abs(d.value)), 1);

    let rows = '';
    items.forEach((d, i) => {
      const y = 14 + i * (barH + 10);
      const bw = (Math.abs(d.value) / maxVal) * plotW;
      const valText = Math.abs(d.value) >= 1000 ? Math.round(d.value).toLocaleString('en-US') : d.value;
      rows += `<text x="${padL - 10}" y="${y + barH * 0.68}" text-anchor="end" font-size="12" font-weight="600" fill="#102133">${esc(d.label)}</text>`;
      rows += `<rect x="${padL}" y="${y}" width="${plotW}" height="${barH}" rx="4" fill="#EFEDE6"/>`;
      rows += `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="${barH}" rx="4" fill="${d.color || color}"/>`;
      rows += `<text x="${(padL + bw + 8).toFixed(1)}" y="${y + barH * 0.68}" font-size="12" font-weight="700" fill="#0D253F">${valText}${esc(unit)}</text>`;
    });

    container.innerHTML = `<div class="svg-chart-wrap"><svg viewBox="0 0 ${width} ${totalH}" role="img" aria-label="Horizontal bar chart">${rows}</svg></div>`;
    return;
  }

  const pad = { top: 22, right: 20, bottom: 38, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const vals = items.map((d) => d.value);
  const min = Math.min(0, ...vals);
  const max = Math.max(0, ...vals) * 1.12 || 1;
  const span = max - min || 1;
  const yOf = (v) => pad.top + (1 - (v - min) / span) * plotH;
  const y0 = yOf(0);

  let bars = `<line x1="${pad.left}" y1="${y0.toFixed(1)}" x2="${width - pad.right}" y2="${y0.toFixed(1)}" stroke="#9BA8B4" stroke-width="1.2"/>`;
  const step = plotW / items.length;
  const bw = Math.min(44, step * 0.64);

  items.forEach((d, i) => {
    const x = pad.left + i * step + (step - bw) / 2;
    const yv = yOf(d.value);
    const rectY = d.value >= 0 ? yv : y0;
    const rectH = Math.max(2, Math.abs(yv - y0));
    const fill = d.value < 0 ? '#B4342B' : (d.color || color);
    const labelY = d.value >= 0 ? rectY - 5 : rectY + rectH + 13;
    const txt = Math.abs(d.value) >= 1000 ? Math.round(d.value).toLocaleString('en-US') : d.value;
    bars += `<rect x="${x.toFixed(1)}" y="${rectY.toFixed(1)}" width="${bw.toFixed(1)}" height="${rectH.toFixed(1)}" rx="3" fill="${fill}"/>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#102133">${txt}${esc(unit)}</text>`;
    bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${height - 12}" text-anchor="middle" font-size="11" fill="#647485">${esc(d.label)}</text>`;
  });

  container.innerHTML = `<div class="svg-chart-wrap"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart">${bars}</svg></div>`;
}

export function renderPopulationPyramid(container, cohorts) {
  const width = 720;
  const rowH = 18;
  const gap = 4;
  const padTop = 28;
  const height = padTop + cohorts.length * (rowH + gap) + 28;
  const center = width / 2;
  const halfW = 240;
  const maxCohort = Math.max(...cohorts.flatMap((c) => [c.male, c.female]), 1);

  let svg = `
    <text x="${center - 40}" y="16" text-anchor="end" font-size="12" font-weight="700" fill="#0D253F">Male (thousands)</text>
    <text x="${center + 40}" y="16" text-anchor="start" font-size="12" font-weight="700" fill="#C45A28">Female (thousands)</text>
  `;

  cohorts.forEach((c, idx) => {
    const i = cohorts.length - 1 - idx;
    const y = padTop + i * (rowH + gap);
    const mw = (c.male / maxCohort) * halfW;
    const fw = (c.female / maxCohort) * halfW;
    svg += `<text x="${center}" y="${y + 13}" text-anchor="middle" font-size="11" font-weight="700" fill="#425466">${esc(c.age)}</text>`;
    svg += `<rect x="${(center - 26 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH}" rx="2" fill="#146C78"/>`;
    svg += `<rect x="${(center + 26).toFixed(1)}" y="${y}" width="${fw.toFixed(1)}" height="${rowH}" rx="2" fill="#C45A28"/>`;
    if (idx % 3 === 0 || idx === cohorts.length - 1) {
      svg += `<text x="${(center - 32 - mw).toFixed(1)}" y="${y + 13}" text-anchor="end" font-size="10" fill="#647485">${c.male}k</text>`;
      svg += `<text x="${(center + 32 + fw).toFixed(1)}" y="${y + 13}" text-anchor="start" font-size="10" fill="#647485">${c.female}k</text>`;
    }
  });

  container.innerHTML = `<div class="svg-chart-wrap"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Norway 2025 population pyramid">${svg}</svg></div>`;
}

export function renderNorwayMap(container, regions, metricKey, selectedCode, onSelect) {
  const vals = regions.map((r) => r[metricKey]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const palette = ['#CFE6E8', '#8AC3C9', '#3D8F99', '#146C78', '#0D253F'];

  const colorFor = (v) => {
    const ratio = (v - min) / span;
    const idx = Math.min(palette.length - 1, Math.floor(ratio * palette.length));
    return palette[idx];
  };

  let paths = '';
  let labels = '';
  regions.forEach((r) => {
    const fill = colorFor(r[metricKey]);
    const isSel = r.code === selectedCode;
    paths += `<path class="region-path${isSel ? ' selected' : ''}" data-code="${esc(r.code)}" d="${r.path}" fill="${fill}"><title>${esc(r.name)}: ${r[metricKey]}</title></path>`;
    const textFill = (r[metricKey] - min) / span > 0.58 ? '#FFFFFF' : '#0D253F';
    labels += `<text x="${r.lx}" y="${r.ly}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${textFill}" pointer-events="none">${esc(r.short)}</text>`;
  });

  container.innerHTML = `
    <div class="map-box">
      <svg viewBox="0 0 420 500" role="img" aria-label="Interactive regional map of Norway">
        <rect width="420" height="500" rx="8" fill="#E6EEF2"/>
        <text x="16" y="24" font-size="11" font-weight="700" fill="#425466">NORWEGIAN SEA</text>
        <text x="20" y="478" font-size="11" font-weight="700" fill="#425466">NORTH SEA</text>
        ${paths}
        ${labels}
      </svg>
      <div class="map-legend">
        <span>Low (${min.toLocaleString('en-US')})</span>
        <div class="legend-gradient"></div>
        <span>High (${max.toLocaleString('en-US')})</span>
      </div>
    </div>
  `;

  container.querySelectorAll('.region-path').forEach((el) => {
    el.addEventListener('click', () => {
      onSelect(el.getAttribute('data-code'));
    });
  });
}
