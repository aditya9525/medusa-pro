// "use client"
import React, { Suspense } from "react"
import Link from "next/link"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductOnboardingCta from "@modules/products/components/product-onboarding-cta"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"
import { notFound } from "next/navigation"
import ProductActionsWrapper from "./product-actions-wrapper"
import ProductDetails from "./product-details/ProductDetails"
import { HttpTypes } from "@medusajs/types"
import { normalizeImageObjects } from "@lib/util/image-url"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
}) => {
  if (!product || !product.id) {
    return notFound()
  }

  // Prevent scrolling when overlay is active
  // useEffect(() => {
  //   document.body.style.overflow = 'hidden';

  //   return () => {
  //     document.body.style.overflow = 'auto';
  //   };
  // }, []);

  return (
    <>
      {/* Full Screen Overlay */}
      <div
      // style={{
      //   position: 'fixed',
      //   top: 0,
      //   left: 0,
      //   width: '100%',
      //   height: '100%',
      //   backgroundColor: 'rgba(0, 0, 0, 0.8)',
      //   zIndex: 9999,
      //   display: 'flex',
      //   alignItems: 'center',
      //   justifyContent: 'center',
      //   color: 'white',
      //   fontSize: '24px',
      //   fontWeight: 'bold'
      // }}
      >
        <div style={{ textAlign: 'center' }}>
          {/* <h1 style={{ fontFamily: "Canela Trial",fontSize: '100px', marginBottom: '20px' }}>Coming Soon</h1> */}
          {/* <Link href="/" style={{ 
            fontSize: '32px', 
            opacity: 0.8, 
            color: 'white', 
            textDecoration: 'none',
            cursor: 'pointer',
            transition: 'opacity 0.3s ease'
          }}
          onMouseEnter={(e) => (e.target as HTMLElement).style.opacity = '1'}
          onMouseLeave={(e) => (e.target as HTMLElement).style.opacity = '0.8'}
          >
            back to home
          </Link> */}
        </div>
      </div>

      <div
        className="pd_inventry"
        data-testid="product-container"
      >

        <div className="block w-full relative max-w-[1258px]">
          <ImageGallery images={normalizeImageObjects(product?.images || [])} />
        </div>
        <div className="pd_inventry_right">

          {/* <h2 className="coming_soon">Coming Soon</h2> */}

          <ProductInfo product={product} />

          <ProductOnboardingCta />
          <Suspense
            fallback={
              <ProductActions
                disabled={true}
                product={product}
                region={region}
              />
            }
          >
            <ProductActionsWrapper id={product.id} region={region} />
          </Suspense>

          <div className="flex flex-col small:sticky small:top-48 small:py-0  w-full py-8 gap-y-6">
            <ProductTabs product={product} />
          </div>
        </div>
      </div>
      {/* <div
        className="content-container my-16 small:my-32"
        data-testid="related-products-container"
      >
        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts product={product} countryCode={countryCode} />
        </Suspense>
      </div> */}
      <div>
        {/* <ProductDetails/> */}
      </div>
    </>
  )
}

export default ProductTemplate
