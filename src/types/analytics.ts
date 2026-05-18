export type BrandId = string;

export type WidgetType = "kpi" | "line-chart" | "table" | "summary";

export interface WidgetLayoutConfig {
  colSpan: number;
}

export interface BaseWidgetConfig {
  id: string;
  type: WidgetType;
  title: string;
  featureFlag?: string;
  layout?: WidgetLayoutConfig;
  brandOverrides?: Partial<Record<BrandId, WidgetPresentationOverride>>;
}

export interface WidgetPresentationOverride {
  title?: string;
  layout?: Partial<WidgetLayoutConfig>;
  hidden?: boolean;
}

export interface KpiWidgetConfig extends BaseWidgetConfig {
  type: "kpi";
  value: number | string;
  label?: string;
  trend?: {
    direction: "up" | "down" | "flat";
    value: string;
  };
}

export interface LineChartWidgetConfig extends BaseWidgetConfig {
  type: "line-chart";
  points: Array<{
    label: string;
    value: number;
  }>;
}

export interface TableWidgetConfig extends BaseWidgetConfig {
  type: "table";
  columns: Array<{
    key: string;
    header: string;
  }>;
  rows: Array<Record<string, string | number>>;
}

export interface StatisticSummaryItem {
  label: string;
  value: string | number;
  detail?: string;
}

export interface StatisticSummaryWidgetConfig extends BaseWidgetConfig {
  type: "summary";
  stats: StatisticSummaryItem[];
}

export type AnalyticsWidgetConfig =
  | KpiWidgetConfig
  | LineChartWidgetConfig
  | TableWidgetConfig
  | StatisticSummaryWidgetConfig;

export interface BrandTheme {
  name: string;
  className: string;
  accentLabel: string;
}

export interface BrandConfig {
  id: BrandId;
  theme: BrandTheme;
  enabledWidgetTypes: WidgetType[];
  enabledFeatureFlags?: string[];
  widgetOrder: string[];
}

export interface ResolvedWidget<
  TWidget extends AnalyticsWidgetConfig = AnalyticsWidgetConfig,
> {
  config: TWidget;
  layout: WidgetLayoutConfig;
}
