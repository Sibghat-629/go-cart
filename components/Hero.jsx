'use client'
import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'
const Hero = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    return (
        <div className='mx-6 fade-in'>
            <div className='flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-10'>
                <div className='relative flex-1 flex flex-col card-soft p-6 sm:p-10 bg-gradient-to-b from-white/3 to-transparent rounded-3xl xl:min-h-100 group'>
                    <div className='p-2 sm:p-8'>
                        <div className='inline-flex items-center gap-3 bg-green-300 text-green-600 pr-4 p-1 rounded-full text-xs sm:text-sm'>
                            <span className='bg-green-600 px-3 py-1 max-sm:ml-1 rounded-full text-white text-xs'>NEWS</span>
                            <span className='ml-1'>Free Shipping on Orders Above $50!</span>
                            <ChevronRightIcon className='group-hover:ml-2 transition-all' size={16} />
                        </div>
                        <h2 className='text-3xl sm:text-5xl leading-[1.1] my-3 font-semibold bg-clip-text text-transparent bg-gradient-to-r from-slate-700 to-[#10b981] max-w-xs sm:max-w-md'>
                            Gadgets you'll love. Prices you'll trust.
                        </h2>
                        <div className='text-slate-800 text-sm font-medium mt-4 sm:mt-6'>
                            <p className='text-xs text-muted-700'>Starts from</p>
                            <p className='text-3xl font-bold'>{currency}4.90</p>
                        </div>
                        <button aria-label="Learn more about our products" className='btn-cta mt-4 sm:mt-8'>
                            <span>LEARN MORE</span>
                            <ArrowRightIcon size={16} />
                        </button>
                    </div>
                    <Image className='sm:absolute bottom-0 right-0 md:right-10 w-full sm:max-w-sm' src={assets.hero_model_img} alt="Person holding product" />
                </div>
                <div className='flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-600'>
                    <div className='flex-1 flex items-center justify-between w-full bg-orange-200 rounded-3xl p-6 px-8 group card-soft'>
                        <div>
                            <p className='text-2xl sm:text-3xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-[#FFAD51]'>Best products</p>
                            <p className='flex items-center gap-1 mt-3'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                        </div>
                        <Image className='w-28 h-auto' src={assets.hero_product_img1} alt="Featured product" />
                    </div>
                    <div className='flex-1 flex items-center justify-between w-full bg-blue-200 rounded-3xl p-6 px-8 group card-soft'>
                        <div>
                            <p className='text-2xl sm:text-3xl font-medium bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-[#78B2FF]'>20% discounts</p>
                            <p className='flex items-center gap-1 mt-3'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                        </div>
                        <Image className='w-28 h-auto' src={assets.hero_product_img2} alt="Discounted product" />
                    </div>
                </div>
            </div>
            <CategoriesMarquee />
        </div>

    )
}

export default Hero