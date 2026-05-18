import type {
  AnalyticsWidgetConfig,
  BrandConfig,
  ResolvedWidget,
  WidgetLayoutConfig,
} from '../types/analytics'

const defaultLayoutByType: Record<AnalyticsWidgetConfig['type'], WidgetLayoutConfig> = {
  kpi: { colSpan: 3 },
  'line-chart': { colSpan: 9 },
  table: { colSpan: 6 },
  summary: { colSpan: 6 },
}

export function resolveWidgetsForBrand(
  widgets: AnalyticsWidgetConfig[],
  brand: BrandConfig,
): ResolvedWidget[] {
  const orderIndex = new Map(brand.widgetOrder.map((id, index) => [id, index]))
  const enabledFeatureFlags = new Set(brand.enabledFeatureFlags ?? [])

  return widgets
    .filter((widget) => brand.enabledWidgetTypes.includes(widget.type))
    .filter(
      (widget) =>
        !widget.featureFlag || enabledFeatureFlags.has(widget.featureFlag),
    )
    .map((widget) => {
      const override = widget.brandOverrides?.[brand.id]
      const baseLayout = widget.layout ?? defaultLayoutByType[widget.type]

      return {
        config: {
          ...widget,
          title: override?.title ?? widget.title,
        },
        layout: {
          ...baseLayout,
          ...override?.layout,
        },
        hidden: override?.hidden ?? false,
      }
    })
    .filter((widget) => !widget.hidden)
    .sort((left, right) => {
      const leftIndex = orderIndex.get(left.config.id) ?? Number.MAX_SAFE_INTEGER
      const rightIndex = orderIndex.get(right.config.id) ?? Number.MAX_SAFE_INTEGER

      return leftIndex - rightIndex
    })
    .map(({ config, layout }) => ({ config, layout }))
}
