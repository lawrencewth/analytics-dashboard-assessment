import { useEffect, useState } from 'react'
import { fetchBrands, fetchWidgets } from '../api/analyticsApi'
import type { AnalyticsWidgetConfig, BrandConfig } from '../types/analytics'

interface AnalyticsDashboardData {
  brands: BrandConfig[]
  widgets: AnalyticsWidgetConfig[]
}

interface AnalyticsDashboardDataState {
  data?: AnalyticsDashboardData
  error?: Error
  isLoading: boolean
}

export function useAnalyticsDashboardData(): AnalyticsDashboardDataState {
  const [state, setState] = useState<AnalyticsDashboardDataState>({
    isLoading: true,
  })

  useEffect(() => {
    let isMounted = true

    async function loadDashboardData() {
      setState({ isLoading: true })

      try {
        const [brands, widgets] = await Promise.all([
          fetchBrands(),
          fetchWidgets(),
        ])

        if (isMounted) {
          setState({
            data: { brands, widgets },
            isLoading: false,
          })
        }
      } catch (error) {
        if (isMounted) {
          setState({
            error:
              error instanceof Error
                ? error
                : new Error('Unable to load analytics data'),
            isLoading: false,
          })
        }
      }
    }

    void loadDashboardData()

    return () => {
      isMounted = false
    }
  }, [])

  return state
}
