export function formatTime(date) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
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
