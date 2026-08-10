'use client'
import React from 'react'
import ProductCard from './ProductCard'

export default function RelatedProducts({ product, products }) {
  if (!products || products.length === 0) return null
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0,4)
  if (related.length === 0) return null

  return (
    <div className="mt-12">
      <h3 className="text-lg font-semibold mb-4">Related products</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {related.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}
