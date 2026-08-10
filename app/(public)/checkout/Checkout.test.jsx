import { render, screen } from '@testing-library/react'
import Checkout from './page'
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

describe('Checkout page', () => {
  it('renders form fields for name and address', () => {
    renderWithStore(<Checkout />)

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/address/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /place order/i })).toBeInTheDocument()
  })
})
