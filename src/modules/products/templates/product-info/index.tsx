"use client"

import { HttpTypes } from "@medusajs/types"
import { useState } from "react"
import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const [expanded, setExpanded] = useState(false)
  const [saved, setSaved] = useState<boolean>(false)

  const loadWishlist = () => {
    if (typeof window === "undefined") return [] as any[]
    try {
      const raw = localStorage.getItem("wishlist")
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  }

  const persistWishlist = (items: any[]) => {
    try {
      localStorage.setItem("wishlist", JSON.stringify(items))
      // broadcast change for other tabs/components
      window.dispatchEvent(new StorageEvent("storage", { key: "wishlist", newValue: JSON.stringify(items) }))
    } catch {}
  }

  const syncSaved = () => {
    const items = loadWishlist()
    const exists = items.find((p: any) => p.id === product.id)
    setSaved(!!exists)
  }

  // initialize saved state on mount
  if (typeof window !== "undefined" && !saved) {
    // run once after hydration
    Promise.resolve().then(syncSaved)
  }

  const toggleSave = () => {
    const items = loadWishlist()
    const exists = items.find((p: any) => p.id === product.id)
    let next
    if (exists) {
      next = items.filter((p: any) => p.id !== product.id)
    } else {
      next = [
        {
          id: product.id,
          title: product.title,
          name: product.title,
          handle: product.handle,
          thumbnail: product.thumbnail || product.images?.[0]?.url || "",
        },
        ...items,
      ]
    }
    persistWishlist(next)
    setSaved(!exists)
  }
  return (
    <div id="product-info">
      {/* <div className="flex flex-col gap-y-4 ">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-medium text-ui-fg-muted hover:text-ui-fg-subtle"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        <Heading
          level="h2"
          className="text-3xl leading-10 text-ui-fg-base"
          data-testid="product-title"
        >
          {product.title}
        </Heading>

        <Text
          className="text-medium text-ui-fg-subtle whitespace-pre-line"
          data-testid="product-description"
        >
          {product.description}
        </Text>
      </div> */}
      <div className="pd_inventry_right_heading">
        <h2 data-testid="product-title">{product.title}</h2>
        <div className="pd_inventry_right_heading_icon">
          <button
            type="button"
            aria-pressed={saved}
            onClick={toggleSave}
            title={saved ? "Remove from wishlist" : "Save to wishlist"}
            className="inline-flex items-center justify-center"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="22"
              viewBox="0 0 24 22"
              fill="none"
            >
              <path
                d="M12 21.3383L10.9897 20.4257C8.81367 18.4377 7.01367 16.736 5.58967 15.3207C4.16589 13.9051 3.042 12.6568 2.218 11.5757C1.394 10.4946 0.818333 9.51633 0.491 8.641C0.163667 7.76589 0 6.88556 0 6C0 4.30422 0.576111 2.88033 1.72833 1.72833C2.88033 0.57611 4.30422 0 6 0C7.17267 0 8.27267 0.3 9.3 0.9C10.3273 1.5 11.2273 2.37267 12 3.518C12.7727 2.37267 13.6727 1.5 14.7 0.9C15.7273 0.3 16.8273 0 18 0C19.6958 0 21.1197 0.57611 22.2717 1.72833C23.4239 2.88033 24 4.30422 24 6C24 6.88556 23.8363 7.76589 23.509 8.641C23.1817 9.51633 22.606 10.4946 21.782 11.5757C20.958 12.6568 19.8383 13.9051 18.423 15.3207C17.0077 16.736 15.2034 18.4377 13.0103 20.4257L12 21.3383ZM12 19.5333C14.1333 17.6051 15.8889 15.9534 17.2667 14.5783C18.6444 13.203 19.7333 12.0098 20.5333 10.9987C21.3333 9.98756 21.8889 9.09189 22.2 8.31167C22.5111 7.53122 22.6667 6.76067 22.6667 6C22.6667 4.66667 22.2222 3.55556 21.3333 2.66667C20.4444 1.77778 19.3333 1.33333 18 1.33333C16.9384 1.33333 15.959 1.63633 15.0617 2.24233C14.1641 2.84833 13.3607 3.76067 12.6513 4.97933H11.3487C10.6222 3.74356 9.81456 2.82689 8.92567 2.22933C8.03678 1.632 7.06156 1.33333 6 1.33333C4.68378 1.33333 3.57689 1.77778 2.67933 2.66667C1.782 3.55556 1.33333 4.66667 1.33333 6C1.33333 6.76067 1.48889 7.53122 1.8 8.31167C2.11111 9.09189 2.66667 9.98756 3.46667 10.9987C4.26667 12.0098 5.35556 13.1987 6.73333 14.5653C8.11111 15.932 9.86667 17.588 12 19.5333Z"
                fill={saved ? "#E63946" : "#1C1C1C"}
              />
            </svg>
          </button>
        </div>
      </div>
      {/* <p
        className="pd_inventry_right_textParagraph"
        data-testid="product-description"
      >
        {product.description}
      </p> */}

      {/** Collapsible product description with Read more/less **/}
      {/* eslint-disable react/no-danger */}
      <div className="relative w-full mb-4">
        <div
          className="pd_inventry_right_textParagraph overflow-hidden transition-all"
          style={{ maxHeight: (expanded as boolean) ? "none" : "200px" }}
          data-testid="product-description"
          dangerouslySetInnerHTML={{ __html: product.description as string }}
        />
        {!(expanded as boolean) && (
          <div className="pointer-events-none absolute bottom-10 left-0 right-0 h-10 bg-gradient-to-b from-transparent to-white" />
        )}
        <button
          type="button"
          aria-expanded={expanded}
          className="mt-3 text-[##3A4F41] hover:text-[#2E3C34] underline underline-offset-2 font-medium text-small"
          onClick={() => setExpanded((v: boolean) => !v)}
        >
          {(expanded as boolean) ? "Read less" : "Read more"}
        </button>
      </div>
      
    </div>
  )
}

export default ProductInfo
