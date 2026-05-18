import type { CSSProperties } from 'react'

export function DashboardSkeleton() {
  return (
    <main className="dashboard" aria-label="Loading analytics dashboard">
      <header className="dashboard-header">
        <div>
          <div className="skeleton skeleton-eyebrow" />
          <div className="skeleton skeleton-title" />
        </div>
        <div className="skeleton skeleton-pill" />
      </header>

      <section className="widget-grid" aria-label="Loading widgets">
        <WidgetSkeleton colSpan={3} />
        <WidgetSkeleton colSpan={9} />
        <WidgetSkeleton colSpan={6} />
        <WidgetSkeleton colSpan={6} />
      </section>
    </main>
  )
}

export function WidgetSkeleton({ colSpan = 4 }: { colSpan?: number }) {
  return (
    <article
      className="widget-frame"
      style={{ '--widget-col-span': colSpan } as CSSProperties}
    >
      <WidgetSkeletonShell />
    </article>
  )
}

export function WidgetSkeletonShell() {
  return (
    <section className="widget-shell widget-skeleton" aria-label="Loading widget">
      <div className="skeleton skeleton-heading" />
      <div className="skeleton skeleton-metric" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
    </section>
  )
}
