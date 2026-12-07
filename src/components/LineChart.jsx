import { formatRate, formatShortDate } from '../utils/format';

const WIDTH = 1000;
const HEIGHT = 300;
const PAD = { top: 20, right: 20, bottom: 40, left: 90 };
const TICKS = 4;

export default function LineChart({ points, label }) {
  const values = points.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || max * 0.01 || 1;

  const innerWidth = WIDTH - PAD.left - PAD.right;
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;
  const x = (index) => PAD.left + (index * innerWidth) / Math.max(points.length - 1, 1);
  const y = (value) => PAD.top + ((max - value) / span) * innerHeight;

  const line = points.map((point, index) => `${x(index)},${y(point.value)}`).join(' ');
  const ticks = Array.from({ length: TICKS }, (_, i) => min + (span * i) / (TICKS - 1));
  const dateLabels = [0, Math.floor((points.length - 1) / 2), points.length - 1];

  return (
    <svg className="chart" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={label}>
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            className="chart-grid"
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={y(tick)}
            y2={y(tick)}
          />
          <text className="chart-label" x={PAD.left - 12} y={y(tick) + 4} textAnchor="end">
            {formatRate(tick)}
          </text>
        </g>
      ))}

      {dateLabels.map((index) => (
        <text
          key={index}
          className="chart-label"
          x={x(index)}
          y={HEIGHT - 12}
          textAnchor={index === 0 ? 'start' : index === points.length - 1 ? 'end' : 'middle'}
        >
          {formatShortDate(points[index].date)}
        </text>
      ))}

      <polyline className="chart-line" points={line} />
    </svg>
  );
}
