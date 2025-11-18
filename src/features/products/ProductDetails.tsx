import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import type { Product } from '../../types'

export function ProductDetails() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      if (!id) return
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(`/products/${id}`)
        if (!res.ok) throw new Error(`Not found (${res.status})`)
        const body = await res.json()
        if (mounted) setProduct(body)
      } catch (err: any) {
        if (mounted) setError(err?.message || String(err))
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [id])

  return (
    <article aria-labelledby="product-heading">
      <Link
        to="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.875rem',
          fontWeight: 500,
          color: 'var(--color-text-secondary)',
          marginBottom: 'var(--spacing-lg)',
          textDecoration: 'none'
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Back to Products
      </Link>

      {loading && (
        <div style={{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-2xl)',
          boxShadow: 'var(--shadow-sm)',
          border: '1px solid var(--color-border-light)'
        }}>
          <div className="skeleton" style={{ height: '300px', marginBottom: 'var(--spacing-xl)' }} />
          <div className="skeleton" style={{ height: '32px', width: '60%', marginBottom: 'var(--spacing-md)' }} />
          <div className="skeleton" style={{ height: '20px', width: '30%', marginBottom: 'var(--spacing-lg)' }} />
          <div className="skeleton" style={{ height: '100px', width: '100%' }} />
        </div>
      )}

      {error && (
        <div style={{
          backgroundColor: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-xl)',
          textAlign: 'center'
        }} role="alert">
          <svg width="48" height="48" viewBox="0 0 20 20" fill="#dc2626" style={{ margin: '0 auto var(--spacing-md)' }}>
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
          </svg>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#991b1b', marginBottom: 'var(--spacing-xs)' }}>
            Product Not Found
          </h2>
          <p style={{ color: '#dc2626', margin: 0 }}>{error}</p>
        </div>
      )}

      {!loading && !error && product && (
        <div style={{
          backgroundColor: 'var(--color-surface)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-md)',
          border: '1px solid var(--color-border-light)',
          overflow: 'hidden'
        }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--spacing-2xl)',
            padding: 'var(--spacing-2xl)'
          }}>
            <div style={{
              width: '100%',
              height: '400px',
              backgroundColor: 'var(--color-bg-tertiary)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-tertiary)" strokeWidth="1">
                <rect x="2" y="7" width="20" height="15" rx="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>

            <div>
              <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                <h1 id="product-heading" style={{
                  fontSize: '2rem',
                  fontWeight: 700,
                  marginBottom: 'var(--spacing-sm)',
                  color: 'var(--color-text-primary)'
                }}>
                  {product.name}
                </h1>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--spacing-md)',
                  marginBottom: 'var(--spacing-md)'
                }}>
                  <span style={{
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--color-primary)'
                  }}>
                    ${(product.price / 100).toFixed(2)}
                  </span>
                  <span className={`badge ${product.inStock ? 'success' : 'error'}`} style={{ fontSize: '0.875rem' }}>
                    {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                  </span>
                </div>
              </div>

              <div style={{
                display: 'grid',
                gap: 'var(--spacing-md)',
                padding: 'var(--spacing-lg)',
                backgroundColor: 'var(--color-bg-secondary)',
                borderRadius: 'var(--radius-md)',
                marginBottom: 'var(--spacing-lg)'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                    Category
                  </span>
                  <span style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    padding: '0.25rem 0.75rem',
                    backgroundColor: 'var(--color-surface)',
                    borderRadius: 'var(--radius-sm)'
                  }}>
                    {product.category}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--color-text-secondary)' }}>
                    Product ID
                  </span>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    color: 'var(--color-text-tertiary)',
                    fontFamily: 'monospace'
                  }}>
                    {product.id}
                  </span>
                </div>
              </div>

              {product.description && (
                <div>
                  <h3 style={{
                    fontSize: '1rem',
                    fontWeight: 600,
                    marginBottom: 'var(--spacing-sm)',
                    color: 'var(--color-text-primary)'
                  }}>
                    Description
                  </h3>
                  <p style={{
                    fontSize: '0.9375rem',
                    lineHeight: 1.6,
                    color: 'var(--color-text-secondary)',
                    margin: 0
                  }}>
                    {product.description}
                  </p>
                </div>
              )}

              <div style={{ marginTop: 'var(--spacing-xl)', display: 'flex', gap: 'var(--spacing-md)' }}>
                <button
                  className="primary"
                  disabled={!product.inStock}
                  style={{ flex: 1, fontSize: '1rem', padding: '0.875rem' }}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                <button className="secondary" style={{ padding: '0.875rem' }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}

export default ProductDetails

