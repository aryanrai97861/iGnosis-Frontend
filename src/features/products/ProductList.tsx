import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from './useProducts'
import Toolbar from './Toolbar'
import type { Product } from '../../types'

export function ProductList() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('')
  const [page, setPage] = useState(1)
  const limit = 8

  const { items, total, loading, error } = useProducts({ query, category, page, limit, sort: sort as any })
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    let mounted = true
    async function loadCategories() {
      try {
        const res = await fetch('/products?page=1&limit=10000')
        if (!res.ok) return
        const body = await res.json()
        const cats = Array.from(new Set((body.items || []).map((p: Product) => p.category))).filter(Boolean)
        if (mounted) setCategories(cats)
      } catch (e) {
        // ignore
      }
    }
    loadCategories()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    // reset to first page when filters change
    setPage(1)
  }, [query, category, sort])

  const pages = Math.max(1, Math.ceil(total / limit))

  return (
    <section aria-labelledby="products-heading">
      <div style={{ marginBottom: 'var(--spacing-xl)' }}>
        <h1 id="products-heading" style={{
          fontSize: '2rem',
          fontWeight: 700,
          marginBottom: 'var(--spacing-sm)',
          color: 'var(--color-text-primary)'
        }}>
          Products
        </h1>
        <p style={{
          fontSize: '1rem',
          color: 'var(--color-text-secondary)',
          margin: 0
        }}>
          Browse and manage your product catalog
        </p>
      </div>

      <Toolbar
        query={query}
        category={category}
        categories={categories}
        sort={sort}
        onChange={(changes) => {
          if (changes.query !== undefined) setQuery(changes.query)
          if (changes.category !== undefined) setCategory(changes.category)
          if (changes.sort !== undefined) setSort(changes.sort)
        }}
      />

      <div aria-live="polite">
        {loading && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: 'var(--spacing-lg)'
          }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="card" style={{ padding: 'var(--spacing-lg)' }}>
                <div className="skeleton" style={{ height: '120px', marginBottom: 'var(--spacing-md)' }} />
                <div className="skeleton" style={{ height: '20px', width: '70%', marginBottom: 'var(--spacing-sm)' }} />
                <div className="skeleton" style={{ height: '16px', width: '40%' }} />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div style={{
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: 'var(--radius-lg)',
            padding: 'var(--spacing-lg)',
            display: 'flex',
            alignItems: 'start',
            gap: 'var(--spacing-md)'
          }} role="alert">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="#dc2626">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
            </svg>
            <div>
              <h3 style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600, color: '#991b1b' }}>Error loading products</h3>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: '#dc2626' }}>{error}</p>
            </div>
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: 'var(--spacing-2xl)',
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-lg)',
            border: '2px dashed var(--color-border)'
          }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-tertiary)" strokeWidth="1" style={{ margin: '0 auto var(--spacing-md)' }}>
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--spacing-xs)', color: 'var(--color-text-primary)' }}>
              No products found
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', margin: 0 }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}

        {!loading && !error && items.length > 0 && (
          <>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'var(--spacing-md)'
            }}>
              <p style={{
                fontSize: '0.875rem',
                color: 'var(--color-text-secondary)',
                margin: 0
              }}>
                Showing {items.length} of {total} products
              </p>
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: 'var(--spacing-lg)',
              marginBottom: 'var(--spacing-xl)'
            }}>
              {items.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.id}`}
                  className="card"
                  style={{
                    padding: 'var(--spacing-lg)',
                    display: 'block',
                    textDecoration: 'none',
                    color: 'inherit'
                  }}
                >
                  <div style={{
                    width: '100%',
                    height: '160px',
                    backgroundColor: 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-md)',
                    marginBottom: 'var(--spacing-md)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden'
                  }}>
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-tertiary)" strokeWidth="1.5">
                      <rect x="2" y="7" width="20" height="15" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>

                  <h2 style={{
                    margin: '0 0 var(--spacing-sm)',
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {p.name}
                  </h2>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 'var(--spacing-sm)'
                  }}>
                    <span style={{
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: 'var(--color-primary)'
                    }}>
                      ${(p.price / 100).toFixed(2)}
                    </span>
                    <span className={`badge ${p.inStock ? 'success' : 'error'}`}>
                      {p.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  <div style={{
                    fontSize: '0.875rem',
                    color: 'var(--color-text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.25rem'
                  }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <path d="M22 6l-10 7L2 6" />
                    </svg>
                    {p.category}
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>

      {!loading && !error && total > 0 && (
        <nav
          aria-label="Pagination"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-md)',
            marginTop: 'var(--spacing-xl)'
          }}
        >
          <button
            className="secondary"
            onClick={() => setPage((s) => Math.max(1, s - 1))}
            disabled={page <= 1}
            aria-disabled={page <= 1}
            aria-label="Previous page"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            Previous
          </button>
          <span style={{
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
            padding: '0 var(--spacing-md)'
          }}>
            Page {page} of {pages}
          </span>
          <button
            className="secondary"
            onClick={() => setPage((s) => Math.min(pages, s + 1))}
            disabled={page >= pages}
            aria-disabled={page >= pages}
            aria-label="Next page"
          >
            Next
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </nav>
      )}
    </section>
  )
}

export default ProductList

