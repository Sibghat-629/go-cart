'use client'
import { StarIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const ProductCard = ({ product }) => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    // calculate the average rating of the product
    const rating = product.rating && product.rating.length ? Math.round(product.rating.reduce((acc, curr) => acc + (curr.rating || 0), 0) / product.rating.length) : 0;

    return (
        <Link href={`/product/${product.id}`} className='group block max-w-xs mx-auto'>
            <div className='bg-[#F5F5F5] aspect-[4/3] w-full rounded-lg flex items-center justify-center overflow-hidden'>
                <Image width={500} height={500} className='max-w-full max-h-full object-contain group-hover:scale-105 transition-transform duration-300' src={product.images[0]} alt={product.name} />
            </div>
            <div className='flex items-start justify-between gap-3 text-sm text-slate-800 pt-3'>
                <div className='min-w-0'>
                    <p className='font-medium truncate'>{product.name}</p>
                    <div className='flex mt-1'>
                        {Array.from({ length: 5 }).map((_, index) => (
                            <StarIcon key={index} size={14} className='mt-0.5' fill={rating >= index + 1 ? "#00C950" : "#D1D5DB"} />
                        ))}
                    </div>
                </div>
                <p className='font-semibold whitespace-nowrap'>{currency}{product.price}</p>
            </div>
        </Link>
    )
}

export default ProductCard