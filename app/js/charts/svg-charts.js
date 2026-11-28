function esc(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function isCompactWidth(container, threshold = 520) {
  const rectW = container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 760);
  return rectW > 0 && rectW <= threshold;
}

function attachResponsiveRerender(container, threshold, currentCompact, renderFn) {
  if (container._ro) {
    container._ro.disconnect();
    container._ro = null;
  }
  if (typeof ResizeObserver === 'undefined') return;
  let lastCompact = currentCompact;
  const ro = new ResizeObserver(() => {
    if (!container.isConnected) {
      ro.disconnect();
      return;
    }
    const nextCompact = isCompactWidth(container, threshold);
    if (nextCompact !== lastCompact) {
      lastCompact = nextCompact;
      requestAnimationFrame(() => {
        if (container.isConnected) renderFn();
      });
    }
  });
  ro.observe(container);
  container._ro = ro;
}

function badgeColorFor(seriesColor, override) {
  if (override) return override;
  return String(seriesColor).toUpperCase() === '#D94E28' ? '#B93F1E' : seriesColor;
}

export function renderSparkline(values, color = '#126B82', cls = 'kpi-spark') {
  if (!values || values.length < 2) return '';
  const w = 104;
  const h = 32;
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
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <path d="${area}" fill="${color}" fill-opacity="0.12"/>
    <path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="2.5" fill="${color}"/>
  </svg>`;
}

export function renderLineChart(container, config) {
  const { labels, series, unit = '', height = 270, refLine = null, shockLabel = '2020', onHover } = config;
  const compact = isCompactWidth(container, 520);
  const width = compact ? 366 : 760;
  const svgH = compact ? 210 : height;
  const pad = compact
    ? { top: 18, right: 48, bottom: 24, left: 38 }
    : { top: 20, right: 66, bottom: 32, left: 54 };
  const plotW = width - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const allVals = series.flatMap((s) => s.values);
  if (refLine !== null) allVals.push(refLine.value);
  let min = Math.min(...allVals);
  let max = Math.max(...allVals);
  if (min > 0 && min < max * 0.45) min = 0;
  const margin = (max - min || 1) * 0.12;
  min = min === 0 ? 0 : min - margin;
  max = max + margin;
  const span = max - min || 1;

  const xOf = (i) => pad.left + (labels.length === 1 ? plotW / 2 : (i / (labels.length - 1)) * plotW);
  const yOf = (v) => pad.top + (1 - (v - min) / span) * plotH;

  let bandSvg = '';
  let shockCenterX = null;
  const shockIdx = labels.findIndex((l) => String(l) === shockLabel);
  if (shockIdx >= 0 && labels.length > 4) {
    const bw = Math.max(24, (plotW / (labels.length - 1)) * 0.72);
    const bx = Math.max(pad.left, xOf(shockIdx) - bw / 2);
    shockCenterX = bx + bw / 2;
    bandSvg += `<rect x="${bx.toFixed(1)}" y="${pad.top}" width="${bw.toFixed(1)}" height="${plotH}" fill="#081B2C" fill-opacity="0.045"/>`;
    bandSvg += `<text x="${shockCenterX.toFixed(1)}" y="${pad.top + 13}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#506678">2020</text>`;
  }

  const ticks = compact ? 4 : 5;
  let gridSvg = '';
  for (let t = 0; t <= ticks; t++) {
    const val = min + (t / ticks) * span;
    const y = yOf(val);
    const labelVal = Math.abs(val) >= 1000 ? Math.round(val).toLocaleString('en-US') : Number(val.toFixed(1));
    gridSvg += `<line x1="${pad.left}" y1="${y.toFixed(1)}" x2="${width - pad.right}" y2="${y.toFixed(1)}" stroke="#E1E9F0" stroke-dasharray="3 3"/>`;
    gridSvg += `<text x="${pad.left - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#506678">${labelVal}${esc(unit)}</text>`;
  }

  if (min < 0 && max > 0) {
    const y0 = yOf(0);
    gridSvg += `<line x1="${pad.left}" y1="${y0.toFixed(1)}" x2="${width - pad.right}" y2="${y0.toFixed(1)}" stroke="#8496A6" stroke-width="1.2"/>`;
  }

  if (refLine !== null) {
    const yr = yOf(refLine.value);
    gridSvg += `<line x1="${pad.left}" y1="${yr.toFixed(1)}" x2="${width - pad.right}" y2="${yr.toFixed(1)}" stroke="#D94E28" stroke-width="1.2" stroke-dasharray="5 4" stroke-opacity="0.82"/>`;
  }

  const xStep = compact ? (labels.length > 6 ? 3 : 2) : (labels.length > 8 ? 2 : 1);
  let xAxisSvg = '';
  labels.forEach((lbl, i) => {
    const isLast = i === labels.length - 1;
    const nearLast = !isLast && compact && labels.length - 1 - i < 2;
    if ((i % xStep === 0 && !nearLast) || isLast) {
      xAxisSvg += `<text x="${xOf(i).toFixed(1)}" y="${svgH - 8}" text-anchor="middle" font-size="11" fill="#506678">${esc(lbl)}</text>`;
    }
  });

  const seriesPts = [];
  let pathsSvg = '';
  series.forEach((s, sIdx) => {
    const pts = s.values.map((v, i) => [xOf(i), yOf(v)]);
    seriesPts.push(pts);
    const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    if (sIdx === 0 && series.length <= 2) {
      const baseLine = min < 0 && max > 0 ? yOf(0) : pad.top + plotH;
      const areaD = `${d} L${pts[pts.length - 1][0].toFixed(1)},${baseLine.toFixed(1)} L${pts[0][0].toFixed(1)},${baseLine.toFixed(1)} Z`;
      pathsSvg += `<path d="${areaD}" fill="${s.color}" fill-opacity="0.08"/>`;
    }
    pathsSvg += `<path class="series-stroke" data-sidx="${sIdx}" d="${d}" fill="none" stroke="${s.color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    pts.forEach((p) => {
      pathsSvg += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2" fill="#FFFFFF" stroke="${s.color}" stroke-width="2"/>`;
    });
    const lastPt = pts[pts.length - 1];
    const lastVal = s.values[s.values.length - 1];
    const formatted = Math.abs(lastVal) >= 1000 ? Math.round(lastVal).toLocaleString('en-US') : lastVal;
    const badgeY = Math.max(pad.top + 2, Math.min(pad.top + plotH - 18, lastPt[1] - 10));
    const badgeW = compact ? 48 : 56;
    const badgeFill = badgeColorFor(s.color, s.badgeColor);
    pathsSvg += `<rect x="${(lastPt[0] + 5).toFixed(1)}" y="${badgeY.toFixed(1)}" width="${badgeW}" height="20" rx="3" fill="${badgeFill}"/>`;
    pathsSvg += `<text x="${(lastPt[0] + 5 + badgeW / 2).toFixed(1)}" y="${(badgeY + 13.5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">${formatted}${esc(unit)}</text>`;
  });

  // Render reference threshold pill AFTER paths in the horizontal/vertical slot furthest from plotted segments
  let refOverlaySvg = '';
  if (refLine !== null) {
    const yr = yOf(refLine.value);
    let refLines = [refLine.label];
    if (compact && refLine.label.length > 14 && refLine.label.includes(' ')) {
      const words = refLine.label.split(' ');
      const mid = Math.ceil(words.length / 2);
      refLines = [words.slice(0, mid).join(' '), words.slice(mid).join(' ')];
    }
    const maxChars = Math.max(...refLines.map((l) => l.length));
    const fontSz = compact ? 9.5 : 10.5;
    const lblW = compact ? Math.min(plotW - 12, maxChars * 4.6 + 10) : Math.min(plotW - 12, maxChars * 5.7 + 12);
    const lblH = refLines.length === 2 ? 21 : 14;
    const minX = pad.left + 6;
    const maxX = Math.max(minX, width - pad.right - lblW - 2);
    const xCandidates = [];
    for (let s = 0; s <= 24; s++) {
      xCandidates.push(minX + ((maxX - minX) * s) / 24);
    }
    const yCandidates = [
      Math.max(pad.top + 2, yr - lblH - 1.5),
      Math.min(pad.top + plotH - lblH - 2, yr + 2.5),
    ];

    const segs = [];
    seriesPts.forEach((pts) => {
      for (let i = 0; i < pts.length; i++) {
        if (i + 1 < pts.length) {
          segs.push([pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]]);
        }
      }
    });

    const segDistToBox = (x1, y1, x2, y2, bx, by, bw, bh) => {
      let minD = Infinity;
      let hits = 0;
      const steps = 20;
      for (let k = 0; k <= steps; k++) {
        const f = k / steps;
        const px = x1 + (x2 - x1) * f;
        const py = y1 + (y2 - y1) * f;
        const dx = Math.max(bx - px, 0, px - (bx + bw));
        const dy = Math.max(by - py, 0, py - (by + bh));
        if (dx === 0 && dy === 0) {
          hits += 1;
          const pen = Math.min(px - bx, bx + bw - px, py - by, by + bh - py);
          if (-pen < minD) minD = -pen;
        } else {
          const d = Math.hypot(dx, dy);
          if (d < minD) minD = d;
        }
      }
      return { minD, hits };
    };

    let bestX = minX;
    let bestY = yCandidates[0];
    let bestScore = -Infinity;
    for (const cy of yCandidates) {
      for (const cx of xCandidates) {
        let minDist = Infinity;
        let totalHits = 0;
        for (const [x1, y1, x2, y2] of segs) {
          const { minD, hits } = segDistToBox(x1, y1, x2, y2, cx, cy, lblW, lblH);
          if (minD < minDist) minDist = minD;
          totalHits += hits;
        }
        if (shockCenterX !== null) {
          const sdx = Math.max(cx - (shockCenterX + 16), 0, (shockCenterX - 16) - (cx + lblW));
          const sdy = Math.max(cy - (pad.top + 15), 0, pad.top - (cy + lblH));
          minDist = Math.min(minDist, Math.hypot(sdx, sdy));
        }
        const score = totalHits > 0 ? -100 * totalHits + minDist : minDist;
        if (score > bestScore) {
          bestScore = score;
          bestX = cx;
          bestY = cy;
        }
      }
    }

    refOverlaySvg += `<rect x="${bestX.toFixed(1)}" y="${bestY.toFixed(1)}" width="${lblW.toFixed(1)}" height="${lblH}" rx="2" fill="#FFFFFF" fill-opacity="0.96" stroke="#E5C4BA" stroke-width="1"/>`;
    refLines.forEach((ln, idx) => {
      refOverlaySvg += `<text x="${(bestX + (compact ? 5 : 6)).toFixed(1)}" y="${(bestY + (compact ? 9.5 : 10.5) + idx * 9.5).toFixed(1)}" font-size="${fontSz}" font-weight="700" fill="#B93F1E">${esc(ln)}</text>`;
    });
  }

  let hitRects = '';
  const bandW = plotW / Math.max(labels.length - 1, 1);
  labels.forEach((lbl, i) => {
    const rx = Math.max(pad.left, xOf(i) - bandW / 2);
    const rw = Math.min(width - pad.right - rx, bandW);
    const ariaSummary = `${lbl}: ${series.map((s) => `${s.name} ${s.values[i]}${unit}`).join(', ')}`;
    hitRects += `<rect class="chart-hit" data-idx="${i}" tabindex="0" role="button" aria-label="${esc(ariaSummary)}" x="${rx.toFixed(1)}" y="${pad.top}" width="${Math.max(8, rw).toFixed(1)}" height="${plotH}" fill="transparent" style="cursor:crosshair"/>`;
  });

  container.innerHTML = `
    <div class="svg-chart-wrap">
      <svg viewBox="0 0 ${width} ${svgH}" role="img" aria-label="Statistical line chart">
        ${bandSvg}
        ${gridSvg}
        ${xAxisSvg}
        ${pathsSvg}
        ${refOverlaySvg}
        <line id="hover-guide" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="#081B2C" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>
        ${hitRects}
      </svg>
    </div>
    <div class="chart-legend">
      ${series.map((s, sIdx) => `<span class="legend-item" data-sidx="${sIdx}"><span class="legend-swatch" style="background:${s.color}"></span>${esc(s.name)}</span>`).join('')}
    </div>
  `;

  // Raised series-lift interaction: hovering a legend item doubles that series stroke without duplicating labels
  const strokes = container.querySelectorAll('.series-stroke');
  container.querySelectorAll('.legend-item').forEach((item) => {
    item.addEventListener('mouseenter', () => {
      const idx = item.getAttribute('data-sidx');
      strokes.forEach((st) => {
        const match = st.getAttribute('data-sidx') === idx;
        st.setAttribute('stroke-width', match ? '4.5' : '1.6');
        st.setAttribute('stroke-opacity', match ? '1' : '0.45');
      });
    });
    item.addEventListener('mouseleave', () => {
      strokes.forEach((st) => {
        st.setAttribute('stroke-width', '2.5');
        st.setAttribute('stroke-opacity', '1');
      });
    });
  });

  if (onHover) {
    const guide = container.querySelector('#hover-guide');
    const hits = Array.from(container.querySelectorAll('.chart-hit'));
    const activate = (idx) => {
      const gx = xOf(idx).toFixed(1);
      guide.setAttribute('x1', gx);
      guide.setAttribute('x2', gx);
      guide.setAttribute('visibility', 'visible');
      onHover(idx);
    };
    const resetGuide = () => {
      guide.setAttribute('visibility', 'hidden');
      onHover(labels.length - 1);
    };

    hits.forEach((rect, hitPos) => {
      const idx = Number(rect.getAttribute('data-idx'));
      rect.addEventListener('mouseenter', () => activate(idx));
      rect.addEventListener('focus', () => activate(idx));
      rect.addEventListener('click', () => activate(idx));
      rect.addEventListener('blur', () => {
        requestAnimationFrame(() => {
          if (!container.contains(document.activeElement)) resetGuide();
        });
      });
      rect.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' && hitPos + 1 < hits.length) {
          e.preventDefault();
          hits[hitPos + 1].focus();
        } else if (e.key === 'ArrowLeft' && hitPos - 1 >= 0) {
          e.preventDefault();
          hits[hitPos - 1].focus();
        } else if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(idx);
        }
      });
    });

    container.addEventListener('mouseleave', () => {
      if (!container.contains(document.activeElement)) resetGuide();
    });
  }

  attachResponsiveRerender(container, 520, compact, () => renderLineChart(container, config));
}

export function renderBarChart(container, config) {
  const { items, unit = '', horizontal = false, height = 260, color = '#126B82' } = config;
  const compact = isCompactWidth(container, 520);
  const width = compact ? 360 : 720;

  if (horizontal) {
    const barH = Math.max(22, Math.min(32, Math.floor((height - 28) / items.length) - 8));
    const totalH = items.length * (barH + 10) + 20;
    const padL = compact ? 132 : 180;
    const padR = compact ? 64 : 76;
    const plotW = width - padL - padR;
    const maxVal = Math.max(...items.map((d) => Math.abs(d.value)), 1);

    let rows = '';
    items.forEach((d, i) => {
      const y = 12 + i * (barH + 10);
      const bw = (Math.abs(d.value) / maxVal) * plotW;
      const valText = Math.abs(d.value) >= 1000 ? Math.round(d.value).toLocaleString('en-US') : d.value;
      const fill = d.value < 0 ? '#B22D25' : (d.color || color);
      const label = compact && d.label.length > 20 ? `${d.label.slice(0, 18)}…` : d.label;
      rows += `<text x="${padL - 8}" y="${y + barH * 0.68}" text-anchor="end" font-size="${compact ? 11 : 12}" font-weight="600" fill="#081B2C">${esc(label)}</text>`;
      rows += `<rect x="${padL}" y="${y}" width="${plotW}" height="${barH}" rx="3" fill="#E7EFF4"/>`;
      rows += `<rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="${barH}" rx="3" fill="${fill}"/>`;
      rows += `<text x="${(padL + bw + 6).toFixed(1)}" y="${y + barH * 0.68}" font-size="${compact ? 11 : 12}" font-weight="700" fill="#081B2C">${valText}${esc(unit)}</text>`;
    });

    container.innerHTML = `<div class="svg-chart-wrap"><svg viewBox="0 0 ${width} ${totalH}" role="img" aria-label="Horizontal bar chart">${rows}</svg></div>`;
    attachResponsiveRerender(container, 520, compact, () => renderBarChart(container, config));
    return;
  }

  const svgH = compact ? 225 : height;
  const pad = compact ? { top: 22, right: 12, bottom: 32, left: 36 } : { top: 22, right: 20, bottom: 36, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;
  const vals = items.map((d) => d.value);
  const min = Math.min(0, ...vals);
  const max = Math.max(0, ...vals) * 1.12 || 1;
  const span = max - min || 1;
  const yOf = (v) => pad.top + (1 - (v - min) / span) * plotH;
  const y0 = yOf(0);

  let bars = `<line x1="${pad.left}" y1="${y0.toFixed(1)}" x2="${width - pad.right}" y2="${y0.toFixed(1)}" stroke="#8496A6" stroke-width="1.2"/>`;
  const step = plotW / items.length;
  const bw = Math.min(42, step * 0.62);

  items.forEach((d, i) => {
    const x = pad.left + i * step + (step - bw) / 2;
    const yv = yOf(d.value);
    const rectY = d.value >= 0 ? yv : y0;
    const rectH = Math.max(2, Math.abs(yv - y0));
    const fill = d.value < 0 ? '#B22D25' : (d.color || color);
    const labelY = d.value >= 0 ? rectY - 5 : rectY + rectH + 13;
    const txt = Math.abs(d.value) >= 1000 ? Math.round(d.value).toLocaleString('en-US') : d.value;
    const showLabel = !compact || items.length <= 7 || i % 2 === 0 || i === items.length - 1;
    bars += `<rect x="${x.toFixed(1)}" y="${rectY.toFixed(1)}" width="${bw.toFixed(1)}" height="${rectH.toFixed(1)}" rx="2" fill="${fill}"/>`;
    if (showLabel) {
      bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#081B2C">${txt}${esc(unit)}</text>`;
      bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${svgH - 10}" text-anchor="middle" font-size="11" fill="#506678">${esc(d.label)}</text>`;
    }
  });

  container.innerHTML = `<div class="svg-chart-wrap"><svg viewBox="0 0 ${width} ${svgH}" role="img" aria-label="Bar chart">${bars}</svg></div>`;
  attachResponsiveRerender(container, 520, compact, () => renderBarChart(container, config));
}

export function renderPopulationPyramid(container, cohorts) {
  const compact = isCompactWidth(container, 520);
  const width = compact ? 380 : 720;
  const rowH = compact ? 16 : 18;
  const gap = 4;
  const padTop = 28;
  const height = padTop + cohorts.length * (rowH + gap) + 24;
  const center = width / 2;
  const halfW = compact ? 112 : 240;
  const maxCohort = Math.max(...cohorts.flatMap((c) => [c.male, c.female]), 1);

  let svg = `
    <text x="${center - 36}" y="16" text-anchor="end" font-size="${compact ? 11 : 12}" font-weight="700" fill="#081B2C">Male (k)</text>
    <text x="${center + 36}" y="16" text-anchor="start" font-size="${compact ? 11 : 12}" font-weight="700" fill="#B93F1E">Female (k)</text>
  `;

  cohorts.forEach((c, idx) => {
    const i = cohorts.length - 1 - idx;
    const y = padTop + i * (rowH + gap);
    const mw = (c.male / maxCohort) * halfW;
    const fw = (c.female / maxCohort) * halfW;
    svg += `<text x="${center}" y="${y + 12}" text-anchor="middle" font-size="${compact ? 10 : 11}" font-weight="700" fill="#324A5E">${esc(c.age)}</text>`;
    svg += `<rect x="${(center - 24 - mw).toFixed(1)}" y="${y}" width="${mw.toFixed(1)}" height="${rowH}" rx="2" fill="#126B82"/>`;
    svg += `<rect x="${(center + 24).toFixed(1)}" y="${y}" width="${fw.toFixed(1)}" height="${rowH}" rx="2" fill="#D94E28"/>`;
    if (idx % 3 === 0 || idx === cohorts.length - 1) {
      svg += `<text x="${(center - 29 - mw).toFixed(1)}" y="${y + 12}" text-anchor="end" font-size="10" fill="#506678">${c.male}k</text>`;
      svg += `<text x="${(center + 29 + fw).toFixed(1)}" y="${y + 12}" text-anchor="start" font-size="10" fill="#506678">${c.female}k</text>`;
    }
  });

  container.innerHTML = `<div class="svg-chart-wrap"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Norway 2025 population pyramid">${svg}</svg></div>`;
  attachResponsiveRerender(container, 520, compact, () => renderPopulationPyramid(container, cohorts));
}

export function renderNorwayMap(container, regions, metricKey, selectedCode, onSelect) {
  const vals = regions.map((r) => r[metricKey]);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  const span = max - min || 1;
  const palette = ['#CFE3EA', '#88BFCE', '#3E8FA8', '#126B82', '#081B2C'];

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
    if (r.code === 'oslo') {
      labels += `<circle cx="204" cy="408" r="2.6" fill="#D94E28" stroke="#FFFFFF" stroke-width="1" pointer-events="none"/>`;
      labels += `<line x1="206.5" y1="408" x2="264" y2="408" stroke="#081B2C" stroke-width="1.3" pointer-events="none"/>`;
      labels += `<rect x="264" y="399" width="38" height="18" rx="3" fill="#081B2C" pointer-events="none"/>`;
      labels += `<text x="283" y="411.5" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF" pointer-events="none">OSL</text>`;
    } else {
      const textFill = (r[metricKey] - min) / span > 0.56 ? '#FFFFFF' : '#081B2C';
      labels += `<text x="${r.lx}" y="${r.ly}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${textFill}" pointer-events="none">${esc(r.short)}</text>`;
    }
  });

  container.innerHTML = `
    <div class="map-box">
      <svg viewBox="0 0 420 495" role="img" aria-label="Interactive regional map of Norway">
        <rect width="420" height="495" rx="4" fill="#DEE9F0"/>
        <line x1="0" y1="125" x2="420" y2="125" stroke="#CBD9E4" stroke-dasharray="4 4"/>
        <line x1="0" y1="250" x2="420" y2="250" stroke="#CBD9E4" stroke-dasharray="4 4"/>
        <line x1="0" y1="375" x2="420" y2="375" stroke="#CBD9E4" stroke-dasharray="4 4"/>
        <text x="16" y="24" font-size="10.5" font-weight="700" fill="#435B6E">Norwegian Sea</text>
        <text x="16" y="476" font-size="10.5" font-weight="700" fill="#435B6E">North Sea</text>
        ${paths}
        ${labels}
      </svg>
      <div class="map-legend">
        <span class="num">Low (${min.toLocaleString('en-US')})</span>
        <div class="legend-steps" aria-label="Five discrete choropleth intensity steps">
          ${palette.map((c) => `<span class="legend-step" style="background:${c}"></span>`).join('')}
        </div>
        <span class="num">High (${max.toLocaleString('en-US')})</span>
      </div>
    </div>
  `;

  container.querySelectorAll('.region-path').forEach((el) => {
    el.addEventListener('click', () => {
      onSelect(el.getAttribute('data-code'));
    });
  });
}
