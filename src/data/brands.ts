import type { BrandConfig } from "../types/analytics";

export const brandConfigs: BrandConfig[] = [
  {
    id: "aurora",
    theme: {
      name: "Aurora Lotto",
      className: "brand-aurora",
      accentLabel: "Consumer growth view",
    },
    enabledWidgetTypes: ["kpi", "line-chart", "summary", "table"],
    enabledFeatureFlags: ["advancedAnalytics"],
    widgetOrder: [
      "sales-total",
      "daily-sales",
      "draw-performance",
      "active-retailers",
      "top-games",
    ],
  },
  {
    id: "summit",
    theme: {
      name: "Summit Gaming",
      className: "brand-summit",
      accentLabel: "Operations control view",
    },
    enabledWidgetTypes: ["kpi", "summary", "table"],
    widgetOrder: [
      "draw-performance",
      "sales-total",
      "active-retailers",
      "top-games",
      "daily-sales",
    ],
  },
];
