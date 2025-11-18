import React from 'react'

type Props = {
  query: string
  category: string
  categories: string[]
  sort: string
  onChange: (changes: { query?: string; category?: string; sort?: string }) => void
}

export function Toolbar({ query, category, categories, sort, onChange }: Props) {
  return (
    <div style={{
      backgroundColor: 'var(--color-surface)',
      padding: 'var(--spacing-lg)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--color-border-light)',
      marginBottom: 'var(--spacing-xl)'
    }}>
      <form
        onSubmit={(e) => e.preventDefault()}
        aria-label="Products toolbar"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--spacing-md)',
          alignItems: 'end'
        }}
      >
        <div>
          <label htmlFor="search" style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: 500,
            marginBottom: 'var(--spacing-xs)',
            color: 'var(--color-text-secondary)'
          }}>
            Search
          </label>
          <input
            id="search"
            name="search"
            type="search"
            placeholder="Search products..."
            aria-label="Search products by name"
            value={query}
            onChange={(e) => onChange({ query: e.target.value })}
          />
        </div>

        <div>
          <label htmlFor="category" style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: 500,
            marginBottom: 'var(--spacing-xs)',
            color: 'var(--color-text-secondary)'
          }}>
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => onChange({ category: e.target.value })}
          >
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sort" style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: 500,
            marginBottom: 'var(--spacing-xs)',
            color: 'var(--color-text-secondary)'
          }}>
            Sort By
          </label>
          <select id="sort" value={sort} onChange={(e) => onChange({ sort: e.target.value })}>
            <option value="">Default</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
          <button
            type="button"
            className="secondary"
            onClick={() => onChange({ query: '', category: '', sort: '' })}
            style={{ width: '100%' }}
          >
            Clear Filters
          </button>
        </div>
      </form>
    </div>
  )
}

export default Toolbar
