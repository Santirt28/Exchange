export function getSeriesStats(points) {
  if (points.length === 0) return null;

  const first = points[0];
  const last = points[points.length - 1];
  const high = points.reduce((best, point) => (point.value > best.value ? point : best));
  const low = points.reduce((best, point) => (point.value < best.value ? point : best));
  const changePercent = ((last.value - first.value) / first.value) * 100;

  return { first, last, high, low, changePercent };
}
