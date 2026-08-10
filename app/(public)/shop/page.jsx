'use client'
import { Suspense, useMemo, useState, useEffect } from "react"
import ProductGrid from "@/components/ProductGrid"
import { MoveLeftIcon } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { useSelector } from "react-redux"

function ShopContent() {

    const searchParams = useSearchParams()
    const router = useRouter()
    const q = searchParams.get('search') || ''

    const products = useSelector(state => state.product.list)

    const [category, setCategory] = useState(searchParams.get('category') || 'All')
    const [sort, setSort] = useState(searchParams.get('sort') || 'new')
    const [page, setPage] = useState(Number(searchParams.get('page') || 1))
    const perPage = 12

    const filtered = useMemo(() => {
        let list = products.slice()
        if (q) list = list.filter(p => p.name.toLowerCase().includes(q.toLowerCase()))
        if (category !== 'All') list = list.filter(p => p.category === category)
        if (sort === 'price_asc') list.sort((a,b) => a.price - b.price)
        if (sort === 'price_desc') list.sort((a,b) => b.price - a.price)
        if (sort === 'popular') list.sort((a,b) => (b.rating?.length||0) - (a.rating?.length||0))
        if (sort === 'new') list.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))
        return list
    }, [products, q, category, sort])

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
    const paged = filtered.slice((page - 1) * perPage, page * perPage)

    const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products])

    useEffect(() => {
        const params = new URLSearchParams()
        if (q) params.set('search', q)
        if (category && category !== 'All') params.set('category', category)
        if (sort) params.set('sort', sort)
        if (page) params.set('page', String(page))
        const url = '/shop?' + params.toString()
        router.replace(url, { shallow: true })
    }, [category, sort, page, q])

    return (
        <div className="min-h-[70vh] mx-6">
            <div className=" max-w-7xl mx-auto">
                <div className="flex items-center justify-between gap-4 my-6">
                    <h1 onClick={() => router.push('/shop')} className="text-2xl text-slate-500 flex items-center gap-2 cursor-pointer"> {q && <MoveLeftIcon size={20} />}  <span className="text-slate-700 font-medium">Products</span></h1>

                    <div className="flex items-center gap-3">
                        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1) }} className="border px-3 py-2 rounded-md">
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border px-3 py-2 rounded-md">
                            <option value="new">Newest</option>
                            <option value="popular">Popular</option>
                            <option value="price_asc">Price: Low to High</option>
                            <option value="price_desc">Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <ProductGrid products={paged} />

                <div className="flex items-center justify-center gap-3 mt-8">
                    <button onClick={() => setPage(p => Math.max(1, p - 1))} className="px-3 py-2 bg-slate-100 rounded-md">Prev</button>
                    <span className="text-sm">Page {page} / {totalPages}</span>
                    <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} className="px-3 py-2 bg-slate-100 rounded-md">Next</button>
                </div>
            </div>
        </div>
    )
}

export default function Shop() {
  return (
    <Suspense fallback={<div>Loading shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}