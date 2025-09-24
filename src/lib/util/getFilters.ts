import { getBaseURL } from "@lib/util/env"

export async function fetchFiltersFromMedusa(collectionId?: string) {
  const API_URL = getBaseURL()
  const query = collectionId ? `?collection_id=${collectionId}&limit=100` : `?limit=100`
  const endpoint = `${API_URL}/store/products${query}`

  try {
    const response = await fetch(endpoint, {
      headers: {
        "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
      },
    })

    if (!response.ok) {
      console.error(`❌ Failed to fetch products: ${response.statusText}`)
      return { sizes: [], colors: [], tags: [] }
    }

    const data = await response.json()
    const products = data.products || []

    const sizes = new Set<string>()
    const colors = new Set<string>()
    const tags = new Set<string>()

    products.forEach((product: any) => {
      product.tags?.forEach((tag: any) => tag?.value && tags.add(tag.value))

      product.variants?.forEach((variant: any) => {
        variant.options?.forEach((option: any) => {
          const name = option.option_display?.toLowerCase() || option.title?.toLowerCase()
          const value = option?.value
          if (!name || !value) return

          if (name === "size") sizes.add(value)
          if (["color", "colour"].includes(name)) colors.add(value)
        })
      })
    })

    return {
      sizes: Array.from(sizes).sort(),
      colors: Array.from(colors).sort(),
      tags: Array.from(tags).sort(),
    }
  } catch (err) {
    console.error("Error fetching filters:", err)
    return { sizes: [], colors: [], tags: [] }
  }
}
