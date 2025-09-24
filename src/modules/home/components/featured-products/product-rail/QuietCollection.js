"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import styles from "./QuietCollection.module.css"; // your existing CSS

export default function QuietCollection({ products = [] }) {
  const router = useRouter();
  const pathname = usePathname();
  const countryCode = (pathname?.split("/")[1] || "dk").toLowerCase();
  const [favorites, setFavorites] = useState({});
  const [is_mobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check_mobile = () => setIsMobile(window.innerWidth <= 768);
    check_mobile();
    window.addEventListener("resize", check_mobile);
    return () => window.removeEventListener("resize", check_mobile);
  }, []);

  const toggle_favorite = (id) =>
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));

  const loadWishlist = () => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem("wishlist");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveWishlist = (items) => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("wishlist", JSON.stringify(items));
    } catch {}
  };

  const toggleWishlistItem = (product) => {
    const items = loadWishlist();
    const exists = items.find((p) => p.id === product.id);
    let next;
    if (exists) {
      next = items.filter((p) => p.id !== product.id);
    } else {
      next = [
        {
          id: product.id,
          title: product.title || product.name,
          handle: product.handle,
          thumbnail: product.thumbnail || product.image?.src || "",
        },
        ...items,
      ];
    }
    saveWishlist(next);
  };

  const staticProducts = [
    {
      id: 1,
      title: "Salt Hem Tunic",
      description: "Where artistry meets ease. The Olive Muse Dress by Verdure Atelier drapes the body in a whisper of elegance, with a sculpted one-shoulder silhouette and sunlit olive hue. Thoughtfully tailored from sustainable fabric, it celebrates the modern muse effortlessly poised, endlessly inspired",
      handle: "salt-hem-tunic",
      image: {
        src: "/images/saltvase.webp",
      },
    },
    {
      id: 2,
      title: "Arbor Lane Sneakers",
      description: "Move effortlessly. Arbor Lane Sneakers by Verdure Atelier fuse eco-luxe comfort with grounded style—crafted from plant-based vegan leather and organic canvas. For the man who goes his own way, sustainably.",
      handle: "arbor-lane-sneakers",
      image: {
        src: "/images/saltvase1.webp",
      },
    },
    {
      id: 3,
      title: "Céleste Atelier Heels",
      description: "Elevate your presence. The Céleste Atelier Heels by Verdure Atelier blend architectural grace with cruelty-free innovation—sculpted in embossed vegan leather and crowned with our signature leaf motif. For women who walk in art and purpose.",
      handle: "celeste-atelier-heels",
      image: {
        src: "/images/saltvase3.webp",
      },
    },
    {
      id: 4,
      title: "Altan Vegan Series",
      description: "A golden dawn for luxury. The Altan Vegan Series by Verdure Atelier elevates timeless silhouettes with next-generation bioleather—cruelty-free, feather-light, and quietly sophisticated. Crafted for those who carry their values as beautifully as their essentials.",
      handle: "altan-vegan-series",
      image: {
        src: "/images/saltvase4.jpg",
      },
    },
    {
      id: 5,
      title: "The Elysian Blazer",
      description: "Redefine your silhouette with poise and purpose. The Horizon Blazer by Verdure Atelier is a testament to modern luxury—crafted from the finest sustainable fabrics, detailed with artisan gold braiding, and tailored for the woman who commands every room she enters. Wear your ambition. Embrace timeless sophistication.",
      handle: "the-elysian-blazer",
      image: {
        src: "/images/saltvase5.jpg",
      },
    },
    {
      id: 6,
      title: "The Horizon Blazer",
      description: "Redefine your silhouette with poise and purpose. The Horizon Blazer by Verdure Atelier is a testament to modern luxury—crafted from the finest sustainable fabrics, detailed with artisan gold braiding, and tailored for the woman who commands every room she enters. Wear your ambition. Embrace timeless sophistication.",
      handle: "the-horizon-blazer",
      image: {
        src: "/images/saltvase6.webp",
      },
    },
  ];

  const HeartIcon = ({ is_favorited, onClick, preventNavigate }) => (
    <button
      type="button"
      className={`${styles.favorite_button} ${is_favorited ? styles.favorited : ""}`}
      onClick={e => {
        preventNavigate?.()
        e.preventDefault()
        e.stopPropagation()
        onClick()
      }}
      onPointerDown={e => {
        preventNavigate?.()
        e.preventDefault()
        e.stopPropagation()
      }}
      onTouchStart={e => {
        preventNavigate?.()
        e.preventDefault()
        e.stopPropagation()
      }}
      aria-label={is_favorited ? "Remove from favorites" : "Add to favorites"}
      tabIndex={0}
      style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 19.6541L11.2423 18.9696C9.61025 17.4786 8.26025 16.2024 7.19225 15.1409C6.12442 14.0792 5.2815 13.143 4.6635 12.3321C4.0455 11.5213 3.61375 10.7876 3.36825 10.1311C3.12275 9.47481 3 8.81456 3 8.15039C3 6.87856 3.43208 5.81064 4.29625 4.94664C5.16025 4.08247 6.22817 3.65039 7.5 3.65039C8.3795 3.65039 9.2045 3.87539 9.975 4.32539C10.7455 4.77539 11.4205 5.42989 12 6.28889C12.5795 5.42989 13.2545 4.77539 14.025 4.32539C14.7955 3.87539 15.6205 3.65039 16.5 3.65039C17.7718 3.65039 18.8398 4.08247 19.7038 4.94664C20.5679 5.81064 21 6.87856 21 8.15039C21 8.81456 20.8773 9.47481 20.6318 10.1311C20.3863 10.7876 19.9545 11.5213 19.3365 12.3321C18.7185 13.143 17.8787 14.0792 16.8173 15.1409C15.7558 16.2024 14.4026 17.4786 12.7578 18.9696L12 19.6541Z" fill={is_favorited ? "#E63946" : "#1C1C1C"} />
        <path d="M12 18.3004C13.6 16.8542 14.9167 15.6155 15.95 14.5841C16.9833 13.5526 17.8 12.6577 18.4 11.8994C19 11.1411 19.4167 10.4693 19.65 9.88414C19.8833 9.29881 20 8.72089 20 8.15039C20 7.15039 19.6667 6.31706 19 5.65039C18.3333 4.98372 17.5 4.65039 16.5 4.65039C15.7038 4.65039 14.9692 4.87764 14.2962 5.33214C13.6231 5.78664 13.0205 6.47089 12.4885 7.38489H11.5115C10.9667 6.45806 10.3609 5.77056 9.69425 5.32239C9.02758 4.87439 8.29617 4.65039 7.5 4.65039C6.51283 4.65039 5.68267 4.98372 5.0095 5.65039C4.3365 6.31706 4 7.15039 4 8.15039C4 8.72089 4.11667 9.29881 4.35 9.88414C4.58333 10.4693 5 11.1411 5.6 11.8994C6.2 12.6577 7.01667 13.5494 8.05 14.5744C9.08333 15.5994 10.4 16.8414 12 18.3004Z" fill="white" />
      </svg>
    </button>
  )

  const ProductCard = ({ product }) => {
    const startX = useRef(0);
    const startY = useRef(0);
    const wasClickOnHeart = useRef(false);

    const handlePointerDown = (e) => {
      const point = e.touches ? e.touches[0] : e;
      startX.current = point.clientX;
      startY.current = point.clientY;
      wasClickOnHeart.current = false;
    };

    const handlePointerUp = (e) => {
      const point = e.changedTouches ? e.changedTouches[0] : e;
      const dx = Math.abs(point.clientX - startX.current);
      const dy = Math.abs(point.clientY - startY.current);
      if (!wasClickOnHeart.current && dx < 10 && dy < 10) {
        router.push(`/${countryCode}/products/${product.handle}`);
      }
    };

    return (
      <div
        className={styles.product_card}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchEnd={handlePointerUp}
      >
        <img
          src={product.thumbnail || product.image?.src || "/images/placeholder-image.svg"}
          alt={product.title || product.name}
          className={styles.product_image}
          style={{ objectFit: "cover", width: "100%", height: "auto" }}
        />

        <div className={styles.product_overlay} />

        <HeartIcon
          is_favorited={favorites[product.id]}
          onClick={() => {
            toggle_favorite(product.id);
            toggleWishlistItem(product);
          }}
          preventNavigate={() => {
            wasClickOnHeart.current = true;
          }}
        />

        <div className={styles.product_content}>
          <div className={styles.product_info}>
            <h3 className={styles.product_name}>{product.title || product.name}</h3>
            <p className={styles.product_description}>
              {(product.subtitle || "").length > 40
                ? product.subtitle.slice(0, 40) + "..."
                : product.subtitle || ""}
            </p>

            <div className={styles.price_section}>
              <div className={styles.wear_story_link}>
                <p className={styles.wear_story_text}>wear this story</p>
                <div className={styles.wear_story_line} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={styles.mobile_enter_ritual_textPadding}>
      <div className={styles.quiet_collection_container}>
        <div className={styles.collection_header}>
          <h1 className={styles.collection_title}>
            {is_mobile ? "The Quite Collection" : "The Quiet Collection"}
          </h1>
          <div className={styles.enter_ritual_section}>
            <a className={styles.enter_ritual_text}>Enter the ritual</a>
          </div>
        </div>

        <div className={styles.carousel_wrapper}>
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 10
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 15
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20
              }
            }}
            speed={500}
            loop={true}
            navigation={{
              nextEl: '.swiper-button-nex',
              prevEl: '.swiper-button-pre',
            }}
            className={styles.carousel_container}
          >
            {(products && products.length ? products : staticProducts).map((product) => (
              <SwiperSlide key={product.id} className={styles.carousel_item}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}


          </Swiper>
          {/* Custom Navigation Buttons */}
          <div className={styles.carousel_navigation}>

            <div className={`${styles.nav_arrow} ${styles.nav_arrow_left} swiper-button-pre`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <g clipPath="url(#clip0_3942_64)">
                  <path d="M14.2768 24.9989L20.4102 18.8655L19.4665 17.9219L12.3895 24.9989L19.4665 32.0759L20.4102 31.1322L14.2768 24.9989Z" fill="#1C1C1C" />
                </g>
                <defs>
                  <clipPath id="clip0_3942_64">
                    <rect width="32" height="32" fill="white" transform="matrix(-1 0 0 1 32 0)" />
                  </clipPath>
                </defs>
              </svg>
            </div>
            <div className={`${styles.nav_arrow} swiper-button-nex`}>
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <g clipPath="url(#clip0_3942_66)">
                  <path d="M17.7232 24.9989L11.5898 18.8655L12.5335 17.9219L19.6105 24.9989L12.5335 32.0759L11.5898 31.1322L17.7232 24.9989Z" fill="#1C1C1C" />
                </g>
                <defs>
                  <clipPath id="clip0_3942_66">
                    <rect width="32" height="32" fill="white" />
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.enter_ritual_section}>
        <a className={`${styles.enter_ritual_text} ${styles.mobile_enter_ritual_text}`}>
          Enter the ritual
        </a>
      </div>
    </div>
  );
}


