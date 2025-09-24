// import { listProducts } from "@lib/data/products"
// import { HttpTypes } from "@medusajs/types"
// import { Text } from "@medusajs/ui"

// import InteractiveLink from "@modules/common/components/interactive-link"
// import ProductPreview from "@modules/products/components/product-preview"

// export default async function ProductRail({
//   collection,
//   region,
// }: {
//   collection: HttpTypes.StoreCollection
//   region: HttpTypes.StoreRegion
// }) {
//   const {
//     response: { products: pricedProducts },
//   } = await listProducts({
//     regionId: region.id,
//     queryParams: {
//       //collection_id: collection.id,
//       fields: "*variants.calculated_price",
//       limit: 3, 
//     },
//   })

//   if (!pricedProducts) {
//     return null
//   }

//   return (
//     <div className="content-container py-12 small:py-24">
//       <div className="flex justify-between mb-8">
//         <Text className="txt-xlarge">{collection.title}</Text>
//         <InteractiveLink href={`/collections/${collection.handle}`}>
//           View all
//         </InteractiveLink>
//       </div>
//       <ul className="grid grid-cols-2 small:grid-cols-3 gap-x-6 gap-y-24 small:gap-y-36">
//         {pricedProducts &&
//           pricedProducts.map((product) => (
//             <li key={product.id}>
//               <ProductPreview product={product} region={region} isFeatured />
//             </li>
//           ))}
//       </ul>
//     </div>
//   )
// }


import QuietCollection from "./QuietCollection"
import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
//import InteractiveLink from "@modules/common/components/interactive-link"
//import ProductPreview from "@modules/products/components/product-preview"

export default async function QuietCollectionWrapper({
  region,
}: {
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      fields: "*variants.calculated_price",
      //fields: "*variants.calculated_price,variants.original_price",
      limit: 6,
    },
  })

  if (!products || products.length === 0) return null
  return <QuietCollection products={products} />
}
