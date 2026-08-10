'use client'
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2Icon } from 'lucide-react'
import { deleteItemFromCart } from '@/lib/features/cart/cartSlice'

import { useRef, useEffect } from 'react'

export default function MiniCart({ onClose }) {
  const { cartItems } = useSelector(s => s.cart)
  const products = useSelector(s => s.product.list)
  const dispatch = useDispatch()
  const ref = useRef()

  const items = Object.entries(cartItems).map(([id, qty]) => {
    const product = products.find(p => p.id === id)
    return product ? { ...product, quantity: qty } : null
  }).filter(Boolean)

  const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

  useEffect(()=>{
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) onClose()
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [onClose])

  return (
    <div ref={ref} role="dialog" aria-modal="true" aria-label="Mini shopping cart" className="fixed right-4 top-16 w-80 bg-white border rounded shadow-lg z-50 transform transition-transform duration-200 translate-y-0">
      <div className="p-3 border-b flex items-center justify-between">
        <h3 className="font-semibold">Cart</h3>
        <button type="button" onClick={onClose} className="text-slate-500">Close</button>
      </div>
      <div className="p-3 max-h-64 overflow-auto">
        {items.length === 0 && <p className="text-sm text-slate-500">Your cart is empty</p>}
        {items.map(item => (
          <div key={item.id} className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-slate-100 flex items-center justify-center rounded">
              <Image src={item.images[0]} alt={item.name} width={48} height={48} className="object-contain" />
            </div>
            <div className="flex-1 text-sm">
              <p className="font-medium truncate">{item.name}</p>
              <p className="text-xs text-slate-500">{currency}{item.price} x {item.quantity}</p>
            </div>
            <div>
              <button onClick={() => dispatch(deleteItemFromCart({ productId: item.id }))} className="text-red-500 p-1">
                <Trash2Icon size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t">
        <Link href="/cart" onClick={onClose} className="block text-center bg-slate-800 text-white px-3 py-2 rounded">View Cart</Link>
      </div>
    </div>
  )
}
