// import ProductPage from './ProductPage'

// const page = () => {

//   return (
//     <div>
//         <ProductPage />
//     </div>
//   )
// }

// export default page

// import ProductCollection from "./ProductCollection"
// import Productbanner from "./Productbanner"
// import Image from "next/image"
// import Link from "next/link"
// import { getCollectionByHandle, listCollections } from "@lib/data/collections"
// export default async function CollectionPage(props: Props) {
//   const searchParams = await props.searchParams
//   const params = await props.params
//   const { sortBy, page } = searchParams

//   const collection = await getCollectionByHandle(params.handle).then(
//     (collection: StoreCollection) => collection
//   )

//   if (!collection) {
//     notFound()
//   }

//   return (
//     <div>
//       <Productbanner />
//       <ProductCollection />

//       <div className="Product_Page_filter_section">
//         <div className="Product_Page_filter_section_one">
//           {collection.products?.map((product) => (
//             <div key={product.id} className="crousel_item">
//               <div className="crousel_item_img">
//                 <Image
//                   src={product.thumbnail || "/images/placeholder.png"}
//                   alt={product.title}
//                   width={300}
//                   height={400}
//                 />
//                 <div className="crousel_item_img_svg"></div>
//               </div>
//               <h3>{product.title}</h3>
//               <p>{product.subtitle || 'Organic Hemp - 78% Recycled'}</p>
//               <Link href={`/valogo/product/${product.handle}`}>
//                 WEAR THIS STORY
//               </Link>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ProductPage from "./ProductPage" // Adjust path if needed
import { getCollectionByHandle } from "@lib/data/collections"
import { getCategoryByHandle } from '@lib/data/categories'

export default async function Page({ params }: { params?: { slug?: string } }) {
  try {
    const category = await getCategoryByHandle([params?.slug || "new-products"])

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

// import Productbanner from './Productbanner'
// import ProductCollection from './ProductCollection'
// import { StoreCollection } from '@medusajs/medusa'
// import { getCollectionByHandle, listCollections } from "@lib/data/collections"
// type ProductPageProps = {
//   collection: StoreCollection
// }

// const ProductPage = ({ collection }: ProductPageProps) => {
//   const hasProducts = collection?.products && collection.products.length > 0
// console.log("Collection:", collection)
//   return (
//     <div>
//       <Productbanner />
//       <ProductCollection />

//       <div className="Product_Page_filter_section grid grid-cols-3 gap-8 px-8">
//         {hasProducts &&
//           collection.products.map((product, index) => (
//             <React.Fragment key={product.id}>
//               {/* Insert banner after every 6 products */}
//               {index !== 0 && index % 6 === 0 && (
//                 <div className="col-span-3 flex justify-center">
//                   <Image
//                     src="/images/product-filter-men.png"
//                     alt="Banner"
//                     width={1000}
//                     height={600}
//                     className="rounded-md object-cover"
//                   />
//                 </div>
//               )}

//               {/* Product Card */}
//               <div className="crousel_item">
//                 <div className="crousel_item_img">
//                   <Image
//                     src={product.thumbnail || '/images/placeholder.png'}
//                     alt={product.title}
//                     width={300}
//                     height={400}
//                   />
//                   <div className="crousel_item_img_svg"></div>
//                 </div>
//                 <h3>{product.title}</h3>
//                 <p>{product.subtitle || 'Organic Hemp - 78% Recycled'}</p>
//                 <Link href={`/valogo/product/${product.handle}`}>
//                   WEAR THIS STORY
//                 </Link>
//               </div>
//             </React.Fragment>
//           ))}
//       </div>
//     </div>
//   )
// }

// export default ProductPage

