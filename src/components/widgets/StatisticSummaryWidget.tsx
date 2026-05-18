import { memo } from "react";
import type { StatisticSummaryWidgetConfig } from "../../types/analytics";
import { WidgetShell } from "./WidgetShell";

interface StatisticSummaryWidgetProps {
  config: StatisticSummaryWidgetConfig;
}

export const StatisticSummaryWidget = memo(function StatisticSummaryWidget({
  config,
}: StatisticSummaryWidgetProps) {
  return (
    <WidgetShell title={config.title}>
      <dl className="summary-list">
        {config.stats.map((stat) => (
          <div className="summary-item" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>{stat.value}</dd>
            {stat.detail ? <p>{stat.detail}</p> : null}
          </div>
        ))}
      </dl>
    </WidgetShell>
  );
});
