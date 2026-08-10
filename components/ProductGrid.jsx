"use client"
import React from 'react'
import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  if (!products || products.length === 0) return <p className="text-center text-slate-500 py-8">No products found</p>

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 xl:gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
