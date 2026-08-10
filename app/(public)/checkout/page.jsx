'use client'
import { useSelector } from 'react-redux'
import PageTitle from '@/components/PageTitle'
import OrderSummary from '@/components/OrderSummary'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function Checkout() {
  const { cartItems } = useSelector(s => s.cart)
  const products = useSelector(s => s.product.list)
  const router = useRouter()

  const [name, setName] = useState('')
  const [address, setAddress] = useState('')

  const items = Object.entries(cartItems).map(([id, qty]) => {
    const p = products.find(x => x.id === id)
    return p ? { ...p, quantity: qty } : null
  }).filter(Boolean)

  const total = items.reduce((s,i)=>s + i.price * i.quantity, 0)

  const handleSubmit = (e) => {
    e.preventDefault()
    // mock checkout: navigate to success
    router.push('/checkout/success')
  }

  return (
    <div className="min-h-screen mx-6">
      <div className="max-w-4xl mx-auto">
        <PageTitle heading="Checkout" text="Complete your order" />
        <div className="flex gap-6 max-lg:flex-col">
          <form onSubmit={handleSubmit} className="flex-1">
            <label htmlFor="checkout-name" className="block mb-2 font-medium">Full name</label>
            <input id="checkout-name" value={name} onChange={(e)=>setName(e.target.value)} className="w-full border px-3 py-2 rounded mb-4" required />
            <label htmlFor="checkout-address" className="block mb-2 font-medium">Address</label>
            <textarea id="checkout-address" value={address} onChange={(e)=>setAddress(e.target.value)} className="w-full border px-3 py-2 rounded mb-4" required />
            <button type="submit" className="bg-slate-800 text-white px-6 py-2 rounded">Place order</button>
          </form>
          <div className="w-80">
            <OrderSummary totalPrice={total} items={items} />
          </div>
        </div>
      </div>
    </div>
  )
}
