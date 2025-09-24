import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ProductPage from '../ProductPage'
import { getCategoryByHandle } from "@lib/data/categories"

export async function generateMetadata({ params }) {
  const decodedSlug = decodeURIComponent(params.slug || '')
    .normalize('NFD') // normalize Unicode
    .replace(/[\u0300-\u036f]/g, ''); // strip accents

  if (decodedSlug === "men") {
    return {
      title: "Men’s Wardrobe | Verdure Atelier",
      description:
        "Tailored for stillness and strength. The Verdure men’s collection is shaped by minimalism, crafted for legacy, and worn in dialogue with the world.",
    };
  }

  if (decodedSlug === "women") {
    return {
      title: "Women’s Silhouettes | Verdure Atelier",
      description:
        "Draped in ease, rooted in reverence. Explore enduring silhouettes designed to return — to soil, to soul, to the self.",
    };
  }

  if (decodedSlug === "the-horizon-blazer") {
    return {
      title: "The Horizon Blazer | Verdure Atelier",
      description:
        "Where edge meets ethos. Sculpted from earth-first textiles, The Horizon Blazer embodies timeless strength — cut for those who walk gently, yet boldly.",
    };
  }

  if (decodedSlug === "arbor-lane-sneakers") {
    return {
      title: "Arbor Lane Sneakers | Verdure Atelier",
      description:
        "A soft revolution underfoot. The Arbor Lane Sneakers tread lightly — marrying sculptural design with grounded intention.",
    };
  }

  if (decodedSlug === "celeste-atelier-heels") {
    return {
      title: "Céleste Heels | Verdure Atelier",
      description:
        "Elegance, redefined. The Céleste Heels rise with grace, crafted consciously for those who ascend with purpose and leave no harm behind.",
    };
  }

  if (decodedSlug === "salt-hem-tunic") {
    return {
      title: "Salt Hem Tunic | Verdure Atelier",
      description:
        "A garment born from tides and stillness. The Salt Hem Tunic moves like water — fluid, forgiving, and forever tied to the Earth.",
    };
  }

  if (decodedSlug === "altan-vegan-series") {
    return {
      title: "Altan Series | Verdure Atelier",
      description:
        "Purity in every thread. The Altan Vegan Series is a quiet rebellion — fashion without cruelty, crafted with compassion, designed to return.",
    };
  }
}

export default async function Page({ params }) {
  try {
    const category = await getCategoryByHandle([params.slug])

    // Fallback for when category isn't found
    if (!category) {
      return (
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold">Category not found</h1>
          <p className="mt-2 text-gray-600">Please check back later.</p>
        </div>
      )
    }

    return <ProductPage category={category} />
  } catch (error) {
    console.error('Error fetching category:', error)
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold">Category not found</h1>
        <p className="mt-2 text-gray-600">Please check back later.</p>
      </div>
    )
  }
}