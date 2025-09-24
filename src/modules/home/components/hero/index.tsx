// import { Github } from "@medusajs/icons"
// import { Button, Heading } from "@medusajs/ui"

// const Hero = () => {
//   return (
//     <div className="h-[75vh] w-full border-b border-ui-border-base relative bg-ui-bg-subtle">
//       <div className="absolute inset-0 z-10 flex flex-col justify-center items-center text-center small:p-32 gap-6">
//         <span>
//           <Heading
//             level="h1"
//             className="text-3xl leading-10 text-ui-fg-base font-normal"
//           >
//             Ecommerce Starter Template
//           </Heading>
//           <Heading
//             level="h2"
//             className="text-3xl leading-10 text-ui-fg-subtle font-normal"
//           >
//             Powered by Medusa and Next.js
//           </Heading>
//         </span>
//         <a
//           href="https://github.com/medusajs/nextjs-starter-medusa"
//           target="_blank"
//         >
//           <Button variant="secondary">
//             View on GitHub
//             <Github />
//           </Button>
//         </a>
//       </div>
//     </div>
//   )
// }

// export default Hero

import Image from "next/image";
async function getHeroSection() {
  try {
    const res = await fetch("https://http://localhost:8000/api/hero-sections?populate=*", {
      cache: "no-store", 
    });

    if (!res.ok) {
      throw new Error("Failed to fetch hero section");
    }

    const data = await res.json();
    console.log("Fetched Hero Data:", data);
    return data;
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

export default async function HomePage() {
  //const heroData = await getHeroSection();
  const [heroData] = await Promise.all([
    getHeroSection(),
  ]);

  if (!heroData || !heroData.data || heroData.data.length === 0) {
    return <main><p>No hero data found</p></main>;
  }

  const hero = heroData.data[0];
  const bannerImage = hero?.BannerImage;
  const bannerImageUrl = bannerImage?.formats?.large?.url || bannerImage?.url;

  return (
    <main>
       <section>
        <h1>Text New Data</h1>
    <div className="banner_section banner_section_landing">
    {bannerImageUrl && (
       <div className="Va_banner_img Va_banner_img_landing">
          <Image
            src={`https://http://localhost:8000${bannerImageUrl}`}
            alt={bannerImage?.alternativeText || "Hero banner"}
            width={bannerImage?.width || 1200}
            height={bannerImage?.height || 600}
          />
          </div>
        )}
        {/* <div className="Va_banner_img Va_banner_img_landing">
            <img src={`https://http://localhost:8000${bannerImageUrl}`} alt="" />
        </div> */}
        <div className="banner_section_content">
            <h2>Verdure  <span>Atelier</span></h2>
        </div>
    </div>
</section>
      
    </main>
  );
}
