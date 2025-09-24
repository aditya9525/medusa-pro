"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

type WishlistItem = {
  id: string
  title?: string
  name?: string
  handle: string
  thumbnail?: string
}

export default function WishlistPage() {
  const [items, setItems] = useState<WishlistItem[]>([])
  const pathname = usePathname()
  const countryCode = (pathname?.split("/")[1] || "dk").toLowerCase()

  useEffect(() => {
    try {
      const raw = localStorage.getItem("wishlist")
      const parsed: WishlistItem[] = raw ? JSON.parse(raw) : []
      setItems(parsed)
    } catch {
      setItems([])
    }
  }, [])

  const persist = (next: WishlistItem[]) => {
    try {
      localStorage.setItem("wishlist", JSON.stringify(next))
    } catch {}
    setItems(next)
  }

  const removeItem = (id: string) => {
    const next = items.filter((i) => i.id !== id)
    persist(next)
  }

  const clearAll = () => {
    persist([])
  }

  const products = items.map((p) => ({
    id: p.id,
    title: p.title,
    name: p.name || p.title,
    handle: p.handle,
    thumbnail: p.thumbnail,
  }))

  return (
    <div className="px-[10px] md:px-[100px] lg:px-[140px] py-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h1 className="text-3xl-regular leading-none wishlist_heading">Wishlist</h1>
          <p className="wishlist_heading_text">
            {products.length} {products.length === 1 ? "item" : "items"}
          </p>
        </div>
        {products.length > 0 && (
          <button
            onClick={clearAll}
            className="text-small text-ui-fg-subtle hover:text-ui-fg-base underline underline-offset-2"
            aria-label="Clear wishlist"
          >
            Clear all
          </button>
        )}
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="group rounded-md overflow-hidden bg-white border border-ui-border-base  "
            >
              <div className="relative">
                <Link href={`/${countryCode}/products/${product.handle}`}>
                  <div className="aspect-[3/4] w-full overflow-hidden bg-ui-bg-base">
                    <img
                      src={product.thumbnail || "/images/placeholder-image.svg"}
                      alt={product.title || product.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </Link>
                <button
                  onClick={() => removeItem(product.id)}
                  className="absolute top-2 right-2 inline-flex h-8 w-8 items-center justify-center rounded-full "
                  aria-label="Remove from wishlist"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path d="M8.89057 8L16.0003 15.1097L15.11 16L8.00028 8.89029L0.890571 16L0.000282594 15.1097L7.10999 8L-0.000976562 0.890288L0.889312 0L7.99902 7.10971L15.1087 0L15.999 0.890288L8.89057 8Z" fill="black"/>
</svg>
                </button>
              </div>
              <div className="px-4 pt-4 pb-4">
                <Link href={`/${countryCode}/products/${product.handle}`} className="block">
                    <h3 className="text-base-regular tracking-tight line-clamp-1 wishlist_title">
                        {product.title || product.name}
                    </h3>
                </Link>
              
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center">
          <p className="text-base-regular text-ui-fg-subtle">Your wishlist is empty.</p>
          <div className="mt-4">
            <Link
              href={`/${countryCode}/store`}
              className="text-ui-fg-interactive hover:text-ui-fg-interactive-hover underline"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}


