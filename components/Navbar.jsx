'use client'
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import dynamic from 'next/dynamic'
const MiniCart = dynamic(() => import('@/components/MiniCart'), { ssr: false })

const Navbar = () => {

    const router = useRouter();

    const [search, setSearch] = useState('')
    const [open, setOpen] = useState(false)
    const [miniOpen, setMiniOpen] = useState(false)
    const cartCount = useSelector(state => state.cart.total)

    const handleSearch = (e) => {
        e.preventDefault()
        router.push(`/shop?search=${search}`)
    }

    return (
        <nav className="relative bg-white">
            <div className="mx-6">
                <div className="flex items-center justify-between max-w-7xl mx-auto py-4  transition-all">

                    <Link href="/" className="relative text-4xl font-semibold text-slate-700">
                        <span className="text-green-600">go</span>cart<span className="text-green-600 text-5xl leading-0">.</span>
                        <p className="absolute text-xs font-semibold -top-1 -right-8 px-3 p-0.5 rounded-full flex items-center gap-2 text-white bg-green-500">
                            plus
                        </p>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
                        <Link href="/">Home</Link>
                        <Link href="/shop">Shop</Link>
                        <Link href="/">About</Link>
                        <Link href="/">Contact</Link>

                        <form onSubmit={handleSearch} className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full">
                            <Search size={18} className="text-slate-600" />
                            <input className="w-full bg-transparent outline-none placeholder-slate-600" type="text" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} required />
                        </form>

                        <button type="button" onClick={() => setMiniOpen(true)} aria-label="Open mini cart" className="relative flex items-center gap-2 text-slate-600">
                            <ShoppingCart size={18} aria-hidden="true" />
                            <span>Cart</span>
                            <span className="absolute -top-1 left-3 text-[10px] text-white bg-slate-600 w-5 h-5 grid place-items-center rounded-full">{cartCount}</span>
                        </button>

                        <button type="button" className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full">
                            Login
                        </button>

                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="sm:hidden flex items-center gap-2">
                        <button type="button" aria-label="Toggle navigation menu" aria-expanded={open} onClick={() => setOpen(!open)} className="p-2 rounded-md bg-slate-100">
                            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
                        </button>
                    </div>
                </div>
            </div>
            <hr className="border-gray-300" />
            {/* Mobile menu */}
            {open && (
                <div className="sm:hidden bg-white border-t">
                    <div className="px-6 py-4 flex flex-col gap-3">
                        <Link href="/" onClick={() => setOpen(false)} className="block">Home</Link>
                        <Link href="/shop" onClick={() => setOpen(false)} className="block">Shop</Link>
                        <Link href="/" onClick={() => setOpen(false)} className="block">About</Link>
                        <Link href="/" onClick={() => setOpen(false)} className="block">Contact</Link>
                        <form onSubmit={handleSearch} className="flex items-center text-sm gap-2 bg-slate-100 px-3 py-2 rounded-full">
                            <Search size={16} className="text-slate-600" />
                            <input className="w-full bg-transparent outline-none placeholder-slate-600 text-sm" type="text" placeholder="Search products" value={search} onChange={(e) => setSearch(e.target.value)} />
                        </form>
                        <Link href="/cart" onClick={() => setOpen(false)} className="flex items-center gap-2">
                                <ShoppingCart size={16} /> Cart <span className="ml-2 text-sm text-slate-600">{cartCount}</span>
                        </Link>
                        <Link href="/login" onClick={() => setOpen(false)} className="px-4 py-2 bg-indigo-500 text-white rounded-full text-center">Login</Link>
                    </div>
                </div>
            )}
            {miniOpen && <MiniCart onClose={() => setMiniOpen(false)} />}
        </nav>
    )
}

export default Navbar