import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import type {
  AnalyticsWidgetConfig,
  KpiWidgetConfig,
  LineChartWidgetConfig,
  StatisticSummaryWidgetConfig,
  TableWidgetConfig,
  WidgetType,
} from '../../types/analytics'

type LazyWidgetComponent<TWidget extends AnalyticsWidgetConfig> =
  LazyExoticComponent<ComponentType<{ config: TWidget }>>

type WidgetRegistry = {
  kpi: LazyWidgetComponent<KpiWidgetConfig>
  'line-chart': LazyWidgetComponent<LineChartWidgetConfig>
  table: LazyWidgetComponent<TableWidgetConfig>
  summary: LazyWidgetComponent<StatisticSummaryWidgetConfig>
}

export const widgetRegistry: WidgetRegistry = {
  kpi: lazy(() =>
    import('./KpiCard').then((module) => ({ default: module.KpiCard })),
  ),
  'line-chart': lazy(() =>
    import('./LineChartWidget').then((module) => ({
      default: module.LineChartWidget,
    })),
  ),
  table: lazy(() =>
    import('./DataTableWidget').then((module) => ({
      default: module.DataTableWidget,
    })),
  ),
  summary: lazy(() =>
    import('./StatisticSummaryWidget').then((module) => ({
      default: module.StatisticSummaryWidget,
    })),
  ),
}

export const isRegisteredWidget = (type: WidgetType) => {
  return type in widgetRegistry
}
