export function formatTime(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours() % 12 || 12)}:${pad(date.getMinutes())}`;
}

// Font size that makes text (measured as textW x textH at refSize) fill `fill` of the stage.
export function fitFontSize(stageW, stageH, textW, textH, refSize, fill = 0.92) {
  if (textW <= 0 || textH <= 0) return refSize;
  const size = Math.min((stageW * fill * refSize) / textW, (stageH * fill * refSize) / textH);
  return Math.round(size * 10) / 10;
}

export function randomPosition(viewW, viewH, boxW, boxH, rng = Math.random) {
  const maxX = Math.max(0, viewW - boxW);
  const maxY = Math.max(0, viewH - boxH);
  return { x: Math.floor(rng() * maxX), y: Math.floor(rng() * maxY) };
}

export function parseInterval(value) {
  const n = Math.floor(Number(value));
  if (!Number.isFinite(n)) return 1;
  return Math.min(60, Math.max(1, n));
}
