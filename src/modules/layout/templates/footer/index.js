// import { listCategories } from "@lib/data/categories"
// import { listCollections } from "@lib/data/collections"
// import { Text, clx } from "@medusajs/ui"

// import LocalizedClientLink from "@modules/common/components/localized-client-link"
// import MedusaCTA from "@modules/layout/components/medusa-cta"

// export default async function Footer() {
//   const { collections } = await listCollections({
//     fields: "*products",
//   })
//   const productCategories = await listCategories()

//   return (
//     <footer className="border-t border-ui-border-base w-full">
//       <div className="content-container flex flex-col w-full">
//         <div className="flex flex-col gap-y-6 xsmall:flex-row items-start justify-between py-40">
//           <div>
//             <LocalizedClientLink
//               href="/"
//               className="txt-compact-xlarge-plus text-ui-fg-subtle hover:text-ui-fg-base uppercase"
//             >
//               Medusa Store
//             </LocalizedClientLink>
//           </div>
//           <div className="text-small-regular gap-10 md:gap-x-16 grid grid-cols-2 sm:grid-cols-3">
//             {productCategories && productCategories?.length > 0 && (
//               <div className="flex flex-col gap-y-2">
//                 <span className="txt-small-plus txt-ui-fg-base">
//                   Categories
//                 </span>
//                 <ul
//                   className="grid grid-cols-1 gap-2"
//                   data-testid="footer-categories"
//                 >
//                   {productCategories?.slice(0, 6).map((c) => {
//                     if (c.parent_category) {
//                       return
//                     }

//                     const children =
//                       c.category_children?.map((child) => ({
//                         name: child.name,
//                         handle: child.handle,
//                         id: child.id,
//                       })) || null

//                     return (
//                       <li
//                         className="flex flex-col gap-2 text-ui-fg-subtle txt-small"
//                         key={c.id}
//                       >
//                         <LocalizedClientLink
//                           className={clx(
//                             "hover:text-ui-fg-base",
//                             children && "txt-small-plus"
//                           )}
//                           href={`/categories/${c.handle}`}
//                           data-testid="category-link"
//                         >
//                           {c.name}
//                         </LocalizedClientLink>
//                         {children && (
//                           <ul className="grid grid-cols-1 ml-3 gap-2">
//                             {children &&
//                               children.map((child) => (
//                                 <li key={child.id}>
//                                   <LocalizedClientLink
//                                     className="hover:text-ui-fg-base"
//                                     href={`/categories/${child.handle}`}
//                                     data-testid="category-link"
//                                   >
//                                     {child.name}
//                                   </LocalizedClientLink>
//                                 </li>
//                               ))}
//                           </ul>
//                         )}
//                       </li>
//                     )
//                   })}
//                 </ul>
//               </div>
//             )}
//             {collections && collections.length > 0 && (
//               <div className="flex flex-col gap-y-2">
//                 <span className="txt-small-plus txt-ui-fg-base">
//                   Collections
//                 </span>
//                 <ul
//                   className={clx(
//                     "grid grid-cols-1 gap-2 text-ui-fg-subtle txt-small",
//                     {
//                       "grid-cols-2": (collections?.length || 0) > 3,
//                     }
//                   )}
//                 >
//                   {collections?.slice(0, 6).map((c) => (
//                     <li key={c.id}>
//                       <LocalizedClientLink
//                         className="hover:text-ui-fg-base"
//                         href={`/collections/${c.handle}`}
//                       >
//                         {c.title}
//                       </LocalizedClientLink>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
//             )}
//             <div className="flex flex-col gap-y-2">
//               <span className="txt-small-plus txt-ui-fg-base">Medusa</span>
//               <ul className="grid grid-cols-1 gap-y-2 text-ui-fg-subtle txt-small">
//                 <li>
//                   <a
//                     href="https://github.com/medusajs"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-ui-fg-base"
//                   >
//                     GitHub
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="https://docs.medusajs.com"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-ui-fg-base"
//                   >
//                     Documentation
//                   </a>
//                 </li>
//                 <li>
//                   <a
//                     href="https://github.com/medusajs/nextjs-starter-medusa"
//                     target="_blank"
//                     rel="noreferrer"
//                     className="hover:text-ui-fg-base"
//                   >
//                     Source code
//                   </a>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//         <div className="flex w-full mb-16 justify-between text-ui-fg-muted">
//           <Text className="txt-compact-small">
//             © {new Date().getFullYear()} Medusa Store. All rights reserved.
//           </Text>
//           <MedusaCTA />
//         </div>
//       </div>
//     </footer>
//   )
// }

"use client"
import React, { useState, useEffect } from 'react';
import styles from './Footer.module.css';
// import svgPathsDesktop from '../imports/svg-rem2zhim4a';
// import svgPathsMobile from '../imports/svg-6swyda5olx';
import Link from "next/link";

function VALogo({ isMobile = false }) {
//   const svgPaths = isMobile ? svgPathsMobile : svgPathsDesktop;
  const size = isMobile ? { width: 43.764, height: 34.002 } : { width: 57.918, height: 45 };
  
  return (
    <div 
      className={`${styles.logo} ${isMobile ? styles.logoMobile : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      role="button"
      tabIndex={0}
      aria-label="Verdure Atelier - Back to top"
    >
      <div className='logo_text'>
      {/* <svg xmlns="http://www.w3.org/2000/svg" width="45" height="34" viewBox="0 0 45 34" fill="none">
  <path d="M15.2266 34.0022H14.1542L4.19295 6.60936C2.98646 3.30256 2.18213 1.91727 0.618164 0.576679V0.487305H8.438V0.576679C7.63367 1.64916 7.09746 4.06223 8.08052 6.74342L16.0791 28.6398L23.4521 8.62026C25.1054 4.19629 23.8989 1.8279 22.9606 0.576679V0.487305H28.9036V0.576679C26.8481 2.45351 26.1332 4.06223 24.882 7.54778L15.2266 34.0022Z" fill="#F4F1EC"/>
  <path d="M40.8486 27.8047C42.2251 31.4753 42.8219 32.5308 44.3818 33.9072V33.999H37.0859L38.0088 33.7646C38.7591 33.6396 38.7598 33.5147 36.9033 27.6211L34.9424 22.25H34.9473L34.7617 21.7559L34.6084 21.335H34.6045L34.2607 20.418H34.2881L28.7256 5.05371L30.5576 0H30.5713L40.8486 27.8047Z" fill="#F4F1EC"/>
  <path d="M17.7178 31.7471L17.7811 31.7812C19.112 32.5622 19.8726 32.7042 21.6471 32.7042L36.9844 32.7042C40.0464 32.7042 39.5195 32.5385 40.8504 31.7575L40.9138 31.7575L40.9772 33.8454H40.9138C39.5829 33.0644 39.7822 33.9981 37.976 33.9981L21.6471 33.9822C19.8409 33.9822 19.6639 33.9902 17.7178 33.9981L17.7177 33.9822L17.7178 31.7471Z" fill="#F4F1EC"/>
</svg> */}
<h4>Verdure Atelier<sup>™</sup></h4>
      </div>
    </div>
  );
}

function NavigationLinks({ isMobile = false }) {
  const [hoveredLink, setHoveredLink] = useState(null);
  
  const links = [
    'About', 
    'Membership',
    'Sustainability',
    'My Account',
    'Contact Us',
    'Press & Release',
    'Privacy Policy',
    isMobile ? 'Terms of service' : 'Terms & Conditions'
  ];

  const handleLinkClick = (link) => {
    // Handle navigation - replace with actual routing logic
    console.log(`Navigating to ${link}`);
  };

  return (
    <nav className={`${styles.navigation} ${isMobile ? styles.navigationMobile : ''}`}>
      {links.map((link, index) => {
        if (link === 'Membership') {
          return (
            <Link
              key={index}
              href="/membership"
              className={`${styles.navLink} ${isMobile ? styles.navLinkMobile : ''}`}
              onMouseEnter={() => setHoveredLink(index)}
              onMouseLeave={() => setHoveredLink(null)}
              aria-label={`Navigate to ${link}`}
            >
              {link}
            </Link>
          );
        }
        if (link === 'Sustainability') {
          return (
            <Link
              key={index}
              href="/in/sustainability"
              className={`${styles.navLink} ${isMobile ? styles.navLinkMobile : ''}`}
              onMouseEnter={() => setHoveredLink(index)}
              onMouseLeave={() => setHoveredLink(null)}
              aria-label={`Navigate to ${link}`}
            >
              {link}
            </Link>
          );
        }
        if (link === 'My Account') {
          return (
            <Link
              key={index}
              href="/account"
              className={`${styles.navLink} ${isMobile ? styles.navLinkMobile : ''}`}
              onMouseEnter={() => setHoveredLink(index)}
              onMouseLeave={() => setHoveredLink(null)}
              aria-label={`Navigate to ${link}`}
            >
              {link}
            </Link>
          );
        }
        return (
          <a
            key={index}
            className={`${styles.navLink} ${isMobile ? styles.navLinkMobile : ''}`}
            onClick={() => handleLinkClick(link)}
            onMouseEnter={() => setHoveredLink(index)}
            onMouseLeave={() => setHoveredLink(null)}
            role="button"
            tabIndex={0}
            aria-label={`Navigate to ${link}`}
          >
            {link}
          </a>
        );
      })}
    </nav>
  );
}

function SocialIcon({ type, isMobile = false, svgPaths }) {
  const [isHovered, setIsHovered] = useState(false);
  
  const handleSocialClick = (platform) => {
    // Handle social media navigation - replace with actual links
    const urls = {
      facebook: 'https://www.facebook.com/share/16hFnBK56y/?mibextid=wwXIfr',
      instagram: 'https://instagram.com/verdureatelier', 
      twitter: 'https://x.com/verdureatelier?s=11'
    };
    window.open(urls[platform], '_blank');
  };

  const renderSocialSVG = () => {
    const size = isMobile ? 24 : 32;
    
    switch(type) {
      case 'facebook':
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="33" viewBox="0 0 32 33" fill="none">
            <path d="M9.3335 17.388V12.8048H12.7691V10.5C12.7691 8.83575 13.2703 7.4205 14.274 6.252C15.2777 5.08425 16.494 4.5 17.9209 4.5H21.3335V9.084H17.9209C17.6985 9.084 17.4978 9.216 17.3193 9.48C17.1409 9.744 17.0517 10.068 17.0517 10.452V12.804H21.3335V17.3873H17.051V28.5H12.7684V17.388H9.3335Z" fill="white"/>
          </svg>
        );
      case 'instagram':
        return (
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="33" viewBox="0 0 32 33" fill="none">
            <path d="M15.8169 21.496C18.6295 21.496 20.9096 19.2159 20.9096 16.4033C20.9096 13.5906 18.6295 11.3105 15.8169 11.3105C13.0042 11.3105 10.7241 13.5906 10.7241 16.4033C10.7241 19.2159 13.0042 21.496 15.8169 21.496Z" fill="#FEFEFE"/>
            <path d="M10.9099 4.5C6.97473 4.5 3.77051 7.70422 3.77051 11.6394V21.3561C3.77051 25.2912 6.97473 28.4953 10.9099 28.4953H20.725C24.6602 28.4953 27.8642 25.2914 27.8642 21.3561V11.6394C27.8642 7.70422 24.6604 4.5 20.725 4.5H10.9099ZM10.9099 6.80881H20.725C23.4211 6.80881 25.5554 8.94347 25.5554 11.6394V21.3561C25.5554 24.0522 23.4211 26.1864 20.725 26.1864H10.9099C8.21379 26.1864 6.07931 24.0522 6.07931 21.3561V11.6394C6.07931 8.94328 8.21398 6.80881 10.9099 6.80881Z" fill="#FEFEFE"/>
            <path d="M22.298 11.5959C23.0971 11.5959 23.7449 10.9481 23.7449 10.149C23.7449 9.34994 23.0971 8.70215 22.298 8.70215C21.4989 8.70215 20.8511 9.34994 20.8511 10.149C20.8511 10.9481 21.4989 11.5959 22.298 11.5959Z" fill="#FEFEFE"/>
          </svg>
        );
      case 'twitter':
        return (
          <svg style={{width: '20px', margin: '0 auto'}} xmlns="http://www.w3.org/2000/svg" width="6" height="6" viewBox="0 0 6 6" fill="none">
          <g clipPath="url(#clip0_44_3)">
            <path d="M4.58121 0.475586H5.42457L3.58206 2.58146L5.74963 5.44708H4.05244L2.72314 3.7091L1.20212 5.44708H0.358242L2.32899 3.19461L0.249634 0.475586H1.98991L3.19148 2.06417L4.58121 0.475586ZM4.28521 4.94228H4.75253L1.73598 0.953869H1.2345L4.28521 4.94228Z" fill="white"/>
          </g>
          <defs>
            <clipPath id="clip0_44_3">
              <rect width="6" height="6" fill="white"/>
            </clipPath>
          </defs>
        </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div
      className={`${styles.socialIcon} ${isMobile ? styles.socialIconMobile : ''}`}
      onClick={() => handleSocialClick(type)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      aria-label={`Visit our ${type} page`}
    >
      {renderSocialSVG()}
    </div>
  );
}

function SocialMediaIcons({ isMobile = false }) {
  // const svgPaths = isMobile ? svgPathsMobile : svgPathsDesktop;
  
  if (isMobile) {
    return (
      <div className={styles.mobileSocialSection}>
        <div className={styles.socialDivider}></div>
        <div className={styles.socialContainer}>
          <SocialIcon type="facebook" isMobile={isMobile} />
          <SocialIcon type="instagram" isMobile={isMobile} />
          <SocialIcon type="twitter" isMobile={isMobile} />
        </div>
        <div className={styles.socialDivider}></div>
      </div>
    );
  }

  return (
    <div className={styles.socialContainer}>
      <SocialIcon type="facebook" isMobile={isMobile} />
      <SocialIcon type="instagram" isMobile={isMobile} />
      <SocialIcon type="twitter" isMobile={isMobile} />
    </div>
  );
}

function BackToTopButton() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      onClick={handleBackToTop}
      role="button"
      tabIndex={0}
      aria-label="Back to top"
    >
   <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
  <path d="M12 8.90041L1.52258 19L-6.26513e-08 17.5667L12 6L24 17.5667L22.4774 19L12 8.90041Z" fill="white"/>
</svg>
    </div>
  );
}

function CopyrightText({ isMobile = false }) {
  return (
    <div className={`${styles.copyright} ${isMobile ? styles.copyrightMobile : ''}`}>
      <p>©2025 Verdure Atelier. All rights reserved.</p>
    </div>
  );
}

export default function Footer() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return (
      <footer className={`${styles.footer} ${styles.footerMobile}`}>
        <div className={`${styles.footerContainer} ${styles.footerContainerMobile}`}>
          <VALogo isMobile={true} />
          
          <div className={styles.mainContentMobile}>
            <NavigationLinks isMobile={true} />
            <SocialMediaIcons isMobile={true} />
            <CopyrightText isMobile={true} />
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.mainContent}>
          <VALogo />
          <NavigationLinks />
          <SocialMediaIcons />
        </div>
        
        <div className={styles.bottomSection}>
          <div className={styles.dividerLine}></div>
          <div className={styles.bottomContent}>
            <CopyrightText />
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}