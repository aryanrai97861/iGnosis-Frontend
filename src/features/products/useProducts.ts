import { useEffect, useState } from 'react'
import type { Product, ListResponse } from '../../types'

type Params = {
  query?: string
  category?: string
  page?: number
  limit?: number
  sort?: 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | ''
}

export function useProducts({ query = '', category = '', page = 1, limit = 8, sort = '' }: Params) {
  const [items, setItems] = useState<Product[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      setError(null)
      try {
        // request a large limit so we can handle sorting + pagination client-side
        const url = new URL('/products', window.location.origin)
        url.searchParams.set('query', query)
        if (category) url.searchParams.set('category', category)
        url.searchParams.set('page', '1')
        url.searchParams.set('limit', String(10000))

        const res = await fetch(url.toString())
        if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
        const body = (await res.json()) as ListResponse<Product>
        let list = body.items || []

        // client-side sort
        if (sort === 'price-asc') list = list.slice().sort((a, b) => a.price - b.price)
        if (sort === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price)
        if (sort === 'name-asc') list = list.slice().sort((a, b) => a.name.localeCompare(b.name))
        if (sort === 'name-desc') list = list.slice().sort((a, b) => b.name.localeCompare(a.name))

        const start = (page - 1) * limit
        const paged = list.slice(start, start + limit)

        if (!mounted) return
        setItems(paged)
        setTotal(list.length)
      } catch (err: any) {
        if (!mounted) return
        setError(err?.message || String(err))
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }
    load()
    return () => {
      mounted = false
    }
  }, [query, category, page, limit, sort])

  return { items, total, page, limit, loading, error }
}
