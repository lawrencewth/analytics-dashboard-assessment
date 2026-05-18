import { memo } from "react";
import type { KpiWidgetConfig } from "../../types/analytics";
import { WidgetShell } from "./WidgetShell";

interface KpiCardProps {
  config: KpiWidgetConfig;
}

export const KpiCard = memo(function KpiCard({ config }: KpiCardProps) {
  return (
    <WidgetShell
      title={config.title}
      action={
        config.trend ? (
          <span className={`trend trend-${config.trend.direction}`}>
            {config.trend.value}
          </span>
        ) : null
      }
    >
      <div className="kpi-value">{formatKpiValue(config.value)}</div>
      {config.label ? <p className="muted">{config.label}</p> : null}
    </WidgetShell>
  );
});

function formatKpiValue(value: number | string) {
  if (typeof value === "string") {
    return value;
  }

  return new Intl.NumberFormat("en-US").format(value);
}
