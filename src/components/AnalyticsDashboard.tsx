import {
  memo,
  Suspense,
  useMemo,
  type ComponentType,
  type CSSProperties,
} from "react";
import type {
  AnalyticsWidgetConfig,
  BrandConfig,
  ResolvedWidget,
} from "../types/analytics";
import { resolveWidgetsForBrand } from "../utils/resolveWidgets";
import { WidgetSkeletonShell } from "./DashboardSkeleton";
import { WidgetErrorBoundary } from "./WidgetErrorBoundary";
import { isRegisteredWidget, widgetRegistry } from "./widgets/registry";

interface AnalyticsDashboardProps {
  brand: BrandConfig;
  widgets: AnalyticsWidgetConfig[];
}

export const AnalyticsDashboard = ({
  brand,
  widgets,
}: AnalyticsDashboardProps) => {
  const resolvedWidgets = useMemo(
    () => resolveWidgetsForBrand(widgets, brand),
    [brand, widgets],
  );

  console.log(resolvedWidgets);

  return (
    <main className={`dashboard ${brand.theme.className}`}>
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">{brand.theme.accentLabel}</p>
          <h1>{brand.theme.name} Analytics</h1>
        </div>
        <span className="widget-count">
          {resolvedWidgets.length} widgets enabled
        </span>
      </header>

      <section
        className="widget-grid"
        aria-label={`${brand.theme.name} widgets`}
      >
        {resolvedWidgets.map((widget) => (
          <WidgetRenderer key={widget.config.id} resolvedWidget={widget} />
        ))}
      </section>
    </main>
  );
};

const WidgetRenderer = memo(function WidgetRenderer({
  resolvedWidget,
}: {
  resolvedWidget: ResolvedWidget;
}) {
  const { config, layout } = resolvedWidget;
  const frameStyle = {
    "--widget-col-span": layout.colSpan,
  } as CSSProperties;

  if (!isRegisteredWidget(config.type)) {
    return (
      <article className="widget-frame" style={frameStyle}>
        <section className="widget-shell widget-error">
          Unsupported widget type: {config.type}
        </section>
      </article>
    );
  }

  const Widget = widgetRegistry[config.type] as ComponentType<{
    config: AnalyticsWidgetConfig;
  }>;

  return (
    <article className="widget-frame" style={frameStyle}>
      <WidgetErrorBoundary title={config.title}>
        <Suspense fallback={<WidgetSkeletonShell />}>
          <Widget config={config} />
        </Suspense>
      </WidgetErrorBoundary>
    </article>
  );
});
