import { render, screen } from '@testing-library/react'
import Navbar from './Navbar'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '@/lib/features/cart/cartSlice'
import productReducer from '@/lib/features/product/productSlice'

const renderWithStore = (ui) => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
      product: productReducer,
    },
  })

  return render(<Provider store={store}>{ui}</Provider>)
}

describe('Navbar', () => {
  it('renders the main navigation and cart button', () => {
    renderWithStore(<Navbar />)

    expect(screen.getByRole('link', { name: /gocart/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /open mini cart/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /toggle navigation menu/i })).toBeInTheDocument()
  })
})
