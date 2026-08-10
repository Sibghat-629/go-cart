import Link from 'next/link'

export default function Success(){
    return (
        <div className="min-h-screen mx-6 flex items-center justify-center">
            <div className="max-w-lg text-center">
                <h1 className="text-3xl font-semibold mb-4">Order Placed</h1>
                <p className="mb-6 text-slate-600">Thank you! Your order has been placed (mock).</p>
                <Link href="/" className="px-4 py-2 bg-slate-800 text-white rounded">Continue shopping</Link>
            </div>
        </div>
    )
}
