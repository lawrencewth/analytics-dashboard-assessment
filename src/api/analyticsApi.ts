import { brandConfigs } from '../data/brands'
import { analyticsWidgets } from '../data/widgets'
import type { AnalyticsWidgetConfig, BrandConfig } from '../types/analytics'

const mockNetworkDelay = 450

let brandsCache: BrandConfig[] | undefined
let widgetsCache: AnalyticsWidgetConfig[] | undefined

export async function fetchBrands() {
  if (brandsCache) {
    return brandsCache
  }

  await delay(mockNetworkDelay)
  brandsCache = brandConfigs

  return brandsCache
}

export async function fetchWidgets() {
  if (widgetsCache) {
    return widgetsCache
  }

  await delay(mockNetworkDelay)
  widgetsCache = analyticsWidgets

  return widgetsCache
}

function delay(milliseconds: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds)
  })
}
