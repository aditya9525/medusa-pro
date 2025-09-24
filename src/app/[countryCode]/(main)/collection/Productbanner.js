import React from 'react';
import { usePathname } from 'next/navigation';

const ProductBanner = ({ collection }) => {
  const categoryTitle = collection?.name || collection?.title || "Men";
  const pathname = usePathname();

  const getBannerImages = () => {
    if (pathname.includes('/bag')) {
      return {
        desktop: '/images/baglgr.jpeg',
        mobile: '/images/baglgrmob.jpeg'
      };
    } else if (pathname.includes('/men')) {
      return {
        desktop: '/images/men1.png',
        mobile: '/images/men1mob.png'
      };
    } else if (pathname.includes('/women')) {
      return {
        desktop: '/images/women1.png',
        mobile: '/images/women1mob.png'
      };
    }
    return {
      desktop: '/images/men1.png',
      mobile: '/images/men1mob.png'
    };
  };

  const { desktop, mobile } = getBannerImages();

  return (
    <section>
      <div className="banner_section Product_Page_banner_section">
        <div className="Va_banner_img Product_Page_banner_img">
          <img
            src={desktop}
            className="banner-desk"
            alt={`${categoryTitle} Desktop Banner`}
          />
          <img
            src={mobile}
            className="banner-mob"
            alt={`${categoryTitle} Mobile Banner`}
          />
        </div>
        <div className="banner_section_content Product_Page_banner_section_content">
          <h2>{categoryTitle}</h2>
        </div>
      </div>
      <style jsx>{`
        .banner-desk { display: block; }
        .banner-mob { display: none; }
        @media (max-width: 992px) {
          .banner-desk { display: none; }
          .banner-mob { display: block; }
        }
      `}</style>
    </section>
  );
};

export default ProductBanner;
