import { memo } from "react";
import type { LineChartWidgetConfig } from "../../types/analytics";
import { WidgetShell } from "./WidgetShell";

interface LineChartWidgetProps {
  config: LineChartWidgetConfig;
}

const chartWidth = 640;
const chartHeight = 220;
const chartPadding = 28;

export const LineChartWidget = memo(function LineChartWidget({
  config,
}: LineChartWidgetProps) {
  if (config.points.length === 0) {
    return (
      <WidgetShell title={config.title}>
        <p className="empty-state">No chart data available.</p>
      </WidgetShell>
    );
  }

  const values = config.points.map((point) => point.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const coordinates = config.points.map((point, index) => {
    const x =
      chartPadding +
      (index / Math.max(config.points.length - 1, 1)) *
        (chartWidth - chartPadding * 2);
    const y =
      chartPadding +
      (1 - (point.value - min) / range) * (chartHeight - chartPadding * 2);

    return { ...point, x, y };
  });

  const path = coordinates
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  return (
    <WidgetShell title={config.title}>
      <svg
        className="line-chart"
        viewBox={`0 0 ${chartWidth} ${chartHeight}`}
        role="img"
        aria-label={`${config.title} line chart`}
      >
        <path
          className="chart-grid"
          d="M 28 44 H 612 M 28 110 H 612 M 28 176 H 612"
        />
        <path className="chart-line" d={path} />
        {coordinates.map((point) => (
          <g key={point.label}>
            <circle className="chart-point" cx={point.x} cy={point.y} r="5" />
            <text
              className="chart-label"
              x={point.x}
              y="212"
              textAnchor="middle"
            >
              {point.label}
            </text>
          </g>
        ))}
      </svg>
    </WidgetShell>
  );
});
