import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { orionApi } from '@/api/orion.api'
import { useFinanceStore } from '@/stores/finance.store'

describe('finance store', () => {
  beforeEach(() => setActivePinia(createPinia()))

  it('sorts the categories and computes their share of the expenses', async () => {
    vi.spyOn(orionApi.finance, 'getWeeklySummary').mockResolvedValue({
      totalExpenses: 100,
      totalIncome: 0,
      byCategory: { transporte: 25, alimentación: 75 },
      currency: 'PEN',
    })

    const store = useFinanceStore()
    await store.loadSummary()

    expect(store.sortedCategories).toEqual([
      { name: 'alimentación', amount: 75, percentage: 75 },
      { name: 'transporte', amount: 25, percentage: 25 },
    ])
  })
})
