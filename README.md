# Analytics Dashboard System

Small React + TypeScript analytics rendering system for multiple lottery brands.

## Running the Project

```bash
npm install
npm run dev
```

Validation:

```bash
npm run lint
npm run build
```

## What Is Implemented

- Dynamic dashboard rendering from widget configuration.
- Four supported widget types: KPI card, line chart, table, and statistic summary.
- Two brand configurations with different widget ordering, enabled widgets, styling, feature flags, and layout.
- Lazy registry-based widget rendering so future widgets can be added without changing the dashboard component.
- Config-driven brand IDs, so new brands do not require shared type changes.
- Skeleton loading, dashboard-level load errors, and per-widget error boundaries.

## Architecture

The system separates widget data, brand behavior, rendering, and presentation:

- `src/types/analytics.ts` defines the typed widget contracts and brand contracts.
- `src/data/widgets.ts` contains example analytics payloads.
- `src/data/brands.ts` contains brand-specific rules: enabled widget types, feature flags, ordering, and theme metadata.
- `src/api/analyticsApi.ts` simulates an async API boundary over local configuration data.
- `src/hooks/useAnalyticsDashboardData.ts` owns the local async loading and error state.
- `src/utils/resolveWidgets.ts` combines raw widgets with brand config and returns the final render list.
- `src/components/AnalyticsDashboard.tsx` renders the resolved list and delegates widget rendering to the registry.
- `src/components/widgets/registry.tsx` maps each widget `type` to a lazy-loaded component.
- `src/components/widgets/*` contains isolated widget implementations.

The most important decision is the widget registry pattern. `AnalyticsDashboard` does not know how a KPI, chart, table, or future widget works. It only knows how to resolve a brand's widget list and ask the registry for the correct component.

Brand IDs are intentionally open-ended strings because brands are business configuration. Widget types are intentionally closed and registered because each widget type needs a known renderer.

Widget layout is explicit on each widget through `layout: { colSpan }`. Brand-specific layout changes use `brandOverrides`, so a brand can adjust presentation without changing the widget renderer.

## Adding a New Widget Type

1. Add a new discriminated config type in `src/types/analytics.ts`.
2. Create the widget component in `src/components/widgets`.
3. Register it in `src/components/widgets/registry.tsx`.
4. Enable it per brand in `src/data/brands.ts`.

The dashboard renderer itself should not need to change.

## Adding a New Brand

Add a new entry to `brandConfigs` with:

- brand id and display theme
- enabled widget types
- enabled feature flags, if needed
- desired widget order

No shared TypeScript union needs to be updated when adding a brand. For example:

```ts
{
  id: 'nova',
  theme: {
    name: 'Nova Lottery',
    className: 'brand-nova',
    accentLabel: 'Regional performance view',
  },
  enabledWidgetTypes: ['kpi', 'summary', 'table'],
  enabledFeatureFlags: ['advancedAnalytics'],
  widgetOrder: ['sales-total', 'draw-performance', 'top-games'],
}
```

Brand-specific title, sizing, or visibility can also be added through `brandOverrides` on individual widgets. Overrides are partial, so a brand can override only the values it needs:

```ts
brandOverrides: {
  nova: {
    title: 'Nova Sales',
    layout: { colSpan: 4 },
  },
}
```

## Scalability And Performance

For large widget counts, the dashboard resolves widgets in one memoized pass with `useMemo`, so ordering, feature-flag filtering, and brand overrides are recalculated only when the brand or widget data changes. Individual widget frames and widget components are memoized to avoid unnecessary rerenders when unrelated parent state changes.

Widgets are lazy-loaded per registry entry with `React.lazy` and `Suspense`, which splits each widget type into its own build chunk. Skeleton loaders provide a better perceived loading state while data or widget chunks are loading.

For 50+ widgets, the next step would be list or grid virtualization with a library such as `react-window` or `@tanstack/react-virtual`, especially if widgets contain expensive charts or tables.

Each widget is wrapped in an error boundary, so one broken widget displays an inline fallback instead of crashing the entire dashboard. Data-heavy widgets should receive already-shaped data from a query or adapter layer. Large tables should paginate or virtualize rows, and chart components should memoize derived scales/paths. In production, runtime validation with a schema library such as Zod would protect the renderer from invalid provider payloads.

## Tradeoffs

The current chart is a simple SVG implementation to keep the assessment focused and dependency-light. A production dashboard would likely use a charting library for accessibility, legends, tooltips, responsive axes, and richer interactions.

The sample data is local configuration exposed through a small async mock API. React Query was intentionally not added because the current data is local and static; if the same contracts become HTTP-backed, the mock API layer can be replaced by React Query hooks for server caching, stale data handling, retries, and request deduplication.

The registry is explicit rather than auto-discovered. That adds one registration step for new widgets, but it keeps bundle composition, ownership, and review boundaries clear.
