// DataNusa — canvas chart helpers. All charts are drawn locally with the
// 2D canvas API; no library, no network. Every function is pure drawing:
// it takes a canvas element and plain data, and returns nothing.

const INK = '#14201f';
const MUTED = '#5b6b68';
const GRID = '#e3ded2';

function setupCanvas(canvas, heightCss) {
  const dpr = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 800;
  canvas.width = Math.round(widthCss * dpr);
  canvas.height = Math.round(heightCss * dpr);
  canvas.style.height = heightCss + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width: widthCss, height: heightCss };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.5; v += size) ticks.push(v);
  return ticks;
}

function fmtNum(v, decimals) {
  return v.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function drawLineChart(canvas, labels, series, opts) {
  const { height = 260, decimals = 2, colors, unit = '' } = opts || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const padL = 52, padR = 16, padT = 14, padB = 30;
  const plotW = width - padL - padR;
  const plotH = h - padT - padB;

  const all = series.flatMap((s) => s.values);
  let min = Math.min(...all);
  let max = Math.max(...all);
  if (min > 0) min = Math.min(0, min);
  const pad = (max - min) * 0.08 || 1;
  min -= pad;
  max += pad;

  const x = (i) => padL + (i / (labels.length - 1)) * plotW;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * plotH;

  const ticks = niceTicks(min, max, 4);
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ticks.forEach((t) => {
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(padL, y(t));
    ctx.lineTo(width - padR, y(t));
    ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.fillText(fmtNum(t, decimals) + unit, padL - 8, y(t));
  });

  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  labels.forEach((lab, i) => {
    ctx.fillStyle = MUTED;
    ctx.fillText(String(lab), x(i), h - padB + 8);
  });

  series.forEach((s, si) => {
    const color = (colors && colors[si]) || ['#0e6b5c', '#d95f43', '#3f7fa8'][si % 3];
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    s.values.forEach((v, i) => {
      if (i === 0) ctx.moveTo(x(i), y(v));
      else ctx.lineTo(x(i), y(v));
    });
    ctx.stroke();
    ctx.fillStyle = color;
    s.values.forEach((v, i) => {
      ctx.beginPath();
      ctx.arc(x(i), y(v), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = INK;
      ctx.textAlign = 'center';
      if (y(v) - 8 > padT + 12) {
        ctx.textBaseline = 'bottom';
        ctx.fillText(fmtNum(v, decimals), x(i), y(v) - 8);
      } else {
        ctx.textBaseline = 'top';
        ctx.fillText(fmtNum(v, decimals), x(i), y(v) + 8);
      }
      ctx.fillStyle = color;
    });
    ctx.lineWidth = 1;
  });
}

export function drawBarChart(canvas, labels, values, opts) {
  const { height = 280, decimals = 2, color = '#0e6b5c', unit = '', horizontal = false } = opts || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const padL = horizontal ? 150 : 56;
  const padR = 16;
  const padT = 24;
  const padB = horizontal ? 14 : 30;
  const plotW = width - padL - padR;
  const plotH = h - padT - padB;

  const max = Math.max(...values) * 1.12;
  const min = Math.min(0, ...values);
  ctx.font = '12px system-ui, sans-serif';

  if (!horizontal) {
    const ticks = niceTicks(min, max, 4);
    ticks.forEach((t) => {
      const yy = padT + (1 - (t - min) / (max - min)) * plotH;
      ctx.strokeStyle = GRID;
      ctx.beginPath();
      ctx.moveTo(padL, yy);
      ctx.lineTo(width - padR, yy);
      ctx.stroke();
      ctx.fillStyle = MUTED;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(fmtNum(t, decimals) + unit, padL - 8, yy);
    });
    const slot = plotW / labels.length;
    const barW = Math.min(52, slot * 0.62);
    labels.forEach((lab, i) => {
      const v = values[i];
      const bx = padL + i * slot + (slot - barW) / 2;
      const by = padT + (1 - (v - min) / (max - min)) * plotH;
      ctx.fillStyle = color;
      ctx.fillRect(bx, by, barW, padT + plotH - by);
      ctx.fillStyle = INK;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(fmtNum(v, decimals), bx + barW / 2, by - 4);
      ctx.fillStyle = MUTED;
      ctx.textBaseline = 'top';
      ctx.fillText(String(lab), bx + barW / 2, h - padB + 8);
    });
    return;
  }

  const slot = plotH / labels.length;
  const barH = Math.min(22, slot * 0.6);
  labels.forEach((lab, i) => {
    const v = values[i];
    const by = padT + i * slot + (slot - barH) / 2;
    const bw = ((v - min) / (max - min)) * plotW;
    ctx.fillStyle = color;
    ctx.fillRect(padL, by, bw, barH);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(fmtNum(v, decimals), padL + bw + 6, by + barH / 2);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.fillText(String(lab), padL - 8, by + barH / 2);
  });
}

export function drawGroupedBarChart(canvas, labels, series, opts) {
  const { height = 300, decimals = 0, colors = ['#0e6b5c', '#e8a13a'], unit = '' } = opts || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const padL = 56, padR = 16, padT = 24, padB = 30;
  const plotW = width - padL - padR;
  const plotH = h - padT - padB;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all) * 1.12;
  const min = 0;
  ctx.font = '12px system-ui, sans-serif';

  const ticks = niceTicks(min, max, 4);
  ticks.forEach((t) => {
    const yy = padT + (1 - (t - min) / (max - min)) * plotH;
    ctx.strokeStyle = GRID;
    ctx.beginPath();
    ctx.moveTo(padL, yy);
    ctx.lineTo(width - padR, yy);
    ctx.stroke();
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(fmtNum(t, decimals) + unit, padL - 8, yy);
  });

  const slot = plotW / labels.length;
  const barW = Math.min(30, slot / (series.length + 0.6));
  labels.forEach((lab, i) => {
    series.forEach((s, si) => {
      const v = s.values[i];
      const bx = padL + i * slot + (slot - barW * series.length) / 2 + si * barW;
      const by = padT + (1 - (v - min) / (max - min)) * plotH;
      ctx.fillStyle = colors[si % colors.length];
      ctx.fillRect(bx, by, barW, padT + plotH - by);
    });
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(String(lab), padL + i * slot + slot / 2, h - padB + 8);
  });
}

export function drawDonut(canvas, rows, opts) {
  const { height = 260, colors = ['#0e6b5c', '#e8a13a', '#3f7fa8', '#d95f43', '#7a9e7e', '#c9a227'] } = opts || {};
  const { ctx, width, height: h } = setupCanvas(canvas, height);
  const total = rows.reduce((a, r) => a + r.value, 0);
  const cx = width * 0.32;
  const cy = h / 2;
  const rOuter = Math.min(h / 2 - 16, 100);
  const rInner = rOuter * 0.58;
  let angle = -Math.PI / 2;
  rows.forEach((row, i) => {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, rOuter, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = colors[i % colors.length];
    ctx.fill();
    angle += sweep;
  });
  ctx.beginPath();
  ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fmtNum(total, 1) + ' jt', cx, cy - 8);
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText('total penduduk', cx, cy + 10);

  const lx = width * 0.62;
  ctx.font = '13px system-ui, sans-serif';
  rows.forEach((row, i) => {
    const yy = 24 + i * 30;
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(lx, yy, 12, 12);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.name + ' — ' + fmtNum(row.value, 1) + ' jt', lx + 20, yy + 6);
  });
}
