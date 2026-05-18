import type { AnalyticsWidgetConfig } from "../types/analytics";

export const analyticsWidgets: AnalyticsWidgetConfig[] = [
  {
    id: "sales-total",
    type: "kpi",
    title: "Total Sales",
    value: 12000,
    label: "Today",
    layout: {
      colSpan: 3,
    },
    trend: {
      direction: "up",
      value: "+8.4%",
    },
  },
  {
    id: "active-retailers",
    type: "kpi",
    title: "Active Retailers",
    value: 348,
    label: "Reporting terminals",
    layout: {
      colSpan: 3,
    },
    trend: {
      direction: "flat",
      value: "0.3%",
    },
    brandOverrides: {
      summit: {
        title: "Retail Network",
        layout: {
          colSpan: 4,
        },
        hidden: false,
      },
    },
  },
  {
    id: "daily-sales",
    type: "line-chart",
    title: "Daily Sales Trend",
    featureFlag: "advancedAnalytics",
    layout: {
      colSpan: 9,
    },
    points: [
      { label: "Mon", value: 8200 },
      { label: "Tue", value: 9100 },
      { label: "Wed", value: 7600 },
      { label: "Thu", value: 10400 },
      { label: "Fri", value: 12000 },
      { label: "Sat", value: 14200 },
      { label: "Sun", value: 13200 },
    ],
  },
  {
    id: "draw-performance",
    type: "summary",
    title: "Draw Performance",
    layout: {
      colSpan: 6,
    },
    stats: [
      { label: "Draws completed", value: 18, detail: "This week" },
      {
        label: "Average ticket value",
        value: "$4.20",
        detail: "+$0.35 vs prior",
      },
      { label: "Payout ratio", value: "62%", detail: "Within target band" },
    ],
  },
  {
    id: "top-games",
    type: "table",
    title: "Top Games",
    layout: {
      colSpan: 6,
    },
    columns: [
      { key: "game", header: "Game" },
      { key: "sales", header: "Sales" },
      { key: "margin", header: "Margin" },
    ],
    rows: [
      { game: "Mega Pick", sales: "$4,920", margin: "18%" },
      { game: "Daily 4", sales: "$3,410", margin: "14%" },
      { game: "Lucky 7", sales: "$2,870", margin: "21%" },
      { game: "Fast Draw", sales: "$2,100", margin: "11%" },
    ],
  },
];
