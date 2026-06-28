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

  const width = 760;
  const height = 276;
  const padding = { top: 18, right: 14, bottom: 28, left: 40 };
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
  const areaPath = `${linePath} L ${points.at(-1)?.x} ${height - padding.bottom} L ${points[0].x} ${height - padding.bottom} Z`;
  const ticks = [max, min + spread / 2, min];

  return (
    <div className="chart-wrap">
      <svg className="rate-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Rate history line chart">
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
        <path className="chart-line" d={linePath} />
        <text x={padding.left} y={height - 4}>{formatDateLabel(points[0].date)}</text>
        <text x={width - 92} y={height - 4}>{formatDateLabel(points.at(-1)?.date ?? points[0].date)}</text>
      </svg>
    </div>
  );
}
