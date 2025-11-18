import React from 'react'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import ProductList from './ProductList'

describe('ProductList', () => {
  test('renders products from the mock server', async () => {
    render(
      <MemoryRouter>
        <ProductList />
      </MemoryRouter>
    )

    // Wait for products to load
    await waitFor(() => {
      expect(screen.getByText(/Noise-Canceling Headphones/)).toBeInTheDocument()
    }, { timeout: 3000 })

    // Check that products are displayed
    expect(screen.getByText(/Noise-Canceling Headphones/)).toBeInTheDocument()
  })

  test('filters by search term', async () => {
    render(
      <MemoryRouter>
        <ProductList />
      </MemoryRouter>
    )

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByRole('region', { name: /Products/ })).toBeInTheDocument()
    })

    const input = screen.getByRole('searchbox', { name: /Search products by name/i })
    fireEvent.change(input, { target: { value: 'mouse' } })

    await waitFor(() => {
      expect(screen.getByText(/Wireless Mouse/)).toBeInTheDocument()
    })
  })
})
