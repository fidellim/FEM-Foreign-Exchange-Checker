import { formatDateLabel, formatNumber } from '../lib/format';

type RateChartProps = {
  series: { date: string; value: number }[];
};

export function RateChart({ series }: RateChartProps) {
  if (series.length < 2) {
    return (
      <div className="chart-empty">
        <strong>No chart data available</strong>
        <span>We couldn't load rate history for this pair right now.</span>
      </div>
    );
  }

  const width = 948;
  const height = 276;
  const padding = { top: 18, right: 2, bottom: 28, left: 40 };
  const values = series.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min || 1;
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  const points = series.map((point, index) => {
    const x = padding.left + (index / (series.length - 1)) * chartWidth;
    const y = padding.top + (1 - (point.value - min) / spread) * chartHeight;
    return { ...point, x, y };
  });

  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ');
  const areaPath = `${linePath} L ${width - padding.right} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`;
  const ticks = [max, min + spread / 2, min];
  const xTicks = getXAxisTicks(points);
  const showXAxisYears = hasMultipleYears(xTicks);
  const animationKey = `${series[0].date}-${series.at(-1)?.date}-${series.length}`;

  return (
    <div className="chart-wrap">
      <svg
        key={animationKey}
        className="rate-chart"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Rate history line chart"
      >
        <defs>
          <linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#d5ff00" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#d5ff00" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((tick, index) => {
          const y = padding.top + index * (chartHeight / 2);
          return (
            <g key={tick}>
              <line x1={padding.left} x2={width - padding.right} y1={y} y2={y} />
              <text x="0" y={y + 4}>{formatNumber(tick, 4)}</text>
            </g>
          );
        })}
        <path className="chart-area" d={areaPath} />
        <path className="chart-line" d={linePath} pathLength={1} />
        {xTicks.map((point, index) => (
          <text key={`${point.date}-${index}`} x={point.x} y={height - 4} textAnchor={getXAxisAnchor(index, xTicks.length)}>
            {formatDateLabel(point.date, showXAxisYears)}
          </text>
        ))}
      </svg>
    </div>
  );
}

function getXAxisTicks(points: { date: string; x: number }[]) {
  const tickCount = points.length > 60 ? 5 : points.length > 14 ? 4 : 3;
  const indexes = Array.from({ length: Math.min(tickCount, points.length) }, (_, index) =>
    Math.round((index / (Math.min(tickCount, points.length) - 1 || 1)) * (points.length - 1)),
  );
  return Array.from(new Set(indexes)).map((index) => points[index]);
}

function getXAxisAnchor(index: number, count: number) {
  if (index === 0) return 'start';
  if (index === count - 1) return 'end';
  return 'middle';
}

function hasMultipleYears(points: { date: string }[]) {
  return new Set(points.map((point) => point.date.slice(0, 4))).size > 1;
}
