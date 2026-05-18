import { useMemo, useState } from 'react'
import './App.css'
import { AnalyticsDashboard } from './components/AnalyticsDashboard'
import { DashboardSkeleton } from './components/DashboardSkeleton'
import { useAnalyticsDashboardData } from './hooks/useAnalyticsDashboardData'
import type { BrandId } from './types/analytics'

const App = () => {
  const [selectedBrandId, setSelectedBrandId] = useState<BrandId>()
  const { data, error, isLoading } = useAnalyticsDashboardData()
  const brands = data?.brands

  const selectedBrand = useMemo(() => {
    if (!brands?.length) {
      return undefined
    }

    return (
      brands.find((brand) => brand.id === selectedBrandId) ?? brands[0]
    )
  }, [brands, selectedBrandId])

  if (isLoading) {
    return <DashboardSkeleton />
  }

  if (error || !data || !selectedBrand) {
    return (
      <main className="dashboard">
        <section className="app-error" role="alert">
          <h1>Analytics unavailable</h1>
          <p>
            {error?.message ??
              'Brand and widget configuration could not be loaded.'}
          </p>
        </section>
      </main>
    )
  }

  return (
    <>
      <nav className="brand-switcher" aria-label="Brand selection">
        {data.brands.map((brand) => (
          <button
            className={brand.id === selectedBrand.id ? 'active' : ''}
            key={brand.id}
            type="button"
            onClick={() => setSelectedBrandId(brand.id)}
          >
            {brand.theme.name}
          </button>
        ))}
      </nav>

      <AnalyticsDashboard brand={selectedBrand} widgets={data.widgets} />
    </>
  )
}

export default App
