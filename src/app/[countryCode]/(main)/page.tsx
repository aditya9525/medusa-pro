import { Metadata } from "next"

//import FeaturedProducts from "@modules/home/components/featured-products"
import QuietCollectionWrapper from "@modules/home/components/featured-products/product-rail"
// import Hero from "@modules/home/components/hero"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"
// import TextContent from "@modules/home/components/innersections/TextContent"
import FashionCategories from "@modules/home/components/innersections/FashionCategories"
import FashionFootwear from "@modules/home/components/innersections/FashionFootwear"
import LuxuryShowcase from "@modules/home/components/innersections/LuxuryShowcase"
import LuxuryBag from "@modules/home/components/innersections/LuxuryBag"
import MembershipSection from "@modules/home/components/innersections/MembershipSection"
// import DiorScrollEffect from "@modules/home/components/innersections/DiorScrollEffect"
import VideoSection from "@modules/home/components/innersections/VideoSection"
// import QuietCollection from "@modules/home/components/featured-products/ssssQuietCollection"
export const metadata: Metadata = {
  title: "Verdure Atelier | Seasonless Elegance in Sustainable Form",
  description:
    "Verdure Atelier crafts quiet luxury for those who dream in generations. Each piece is an ode to restraint, reverence, and refined consciousness — where fashion meets philosophy.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params

  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <>
      {/* <Hero /> */}
      {/* <TextContent /> */}
      {/* <DiorScrollEffect /> */}
      <VideoSection/>
      {/* <div className="categories_mobile_show">

      <FashionCategories />
      </div> */}

      
      {/* <div className="py-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div> */}
      {/* <QuietCollection /> */}
      <QuietCollectionWrapper region={region} />
      <LuxuryBag/>
      {/* <LuxuryShowcase /> */}
      {/* <FashionFootwear /> */}
      <MembershipSection />
    </>
  )
}
