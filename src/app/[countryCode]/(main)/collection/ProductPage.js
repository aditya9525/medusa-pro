"use client"

import React, { useState, useMemo, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Productbanner from "./Productbanner";
import ProductCollection from "./ProductCollection";
import { normalizeImageUrl } from "@lib/util/image-url";

const ProductPage = ({ category }) => {
  const [filterState, setFilterState] = useState({
    sortOption: 'Newly purveyed',
    filters: {
      categories: [],
      colors: [],
      sizes: [],
      availability: false,
    },
    allCategories: [],
    colorOptions: []
  });

  // Add favorite state management
  const [favorites, setFavorites] = useState({});

  // Favorite and wishlist functions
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

  // Truncate helper for subtitles and descriptions
  const truncate = (text, max = 40) => {
    if (!text) return "";
    return text.length > max ? text.slice(0, max) + "..." : text;
  };

  // HeartIcon component
  const HeartIcon = ({ is_favorited, onClick, preventNavigate }) => (
    <button
      type="button"
      className={`favorite_button ${is_favorited ? "favorited" : ""}`}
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
      style={{ 
        background: "none", 
        border: "none", 
        padding: 0, 
        cursor: "pointer",
        position: "absolute",
        top: "10px",
        right: "10px",
        zIndex: 10
      }}
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 19.6541L11.2423 18.9696C9.61025 17.4786 8.26025 16.2024 7.19225 15.1409C6.12442 14.0792 5.2815 13.143 4.6635 12.3321C4.0455 11.5213 3.61375 10.7876 3.36825 10.1311C3.12275 9.47481 3 8.81456 3 8.15039C3 6.87856 3.43208 5.81064 4.29625 4.94664C5.16025 4.08247 6.22817 3.65039 7.5 3.65039C8.3795 3.65039 9.2045 3.87539 9.975 4.32539C10.7455 4.77539 11.4205 5.42989 12 6.28889C12.5795 5.42989 13.2545 4.77539 14.025 4.32539C14.7955 3.87539 15.6205 3.65039 16.5 3.65039C17.7718 3.65039 18.8398 4.08247 19.7038 4.94664C20.5679 5.81064 21 6.87856 21 8.15039C21 8.81456 20.8773 9.47481 20.6318 10.1311C20.3863 10.7876 19.9545 11.5213 19.3365 12.3321C18.7185 13.143 17.8787 14.0792 16.8173 15.1409C15.7558 16.2024 14.4026 17.4786 12.7578 18.9696L12 19.6541Z" fill={is_favorited ? "#E63946" : "#1C1C1C"} />
        <path d="M12 18.3004C13.6 16.8542 14.9167 15.6155 15.95 14.5841C16.9833 13.5526 17.8 12.6577 18.4 11.8994C19 11.1411 19.4167 10.4693 19.65 9.88414C19.8833 9.29881 20 8.72089 20 8.15039C20 7.15039 19.6667 6.31706 19 5.65039C18.3333 4.98372 17.5 4.65039 16.5 4.65039C15.7038 4.65039 14.9692 4.87764 14.2962 5.33214C13.6231 5.78664 13.0205 6.47089 12.4885 7.38489H11.5115C10.9667 6.45806 10.3609 5.77056 9.69425 5.32239C9.02758 4.87439 8.29617 4.65039 7.5 4.65039C6.51283 4.65039 5.68267 4.98372 5.0095 5.65039C4.3365 6.31706 4 7.15039 4 8.15039C4 8.72089 4.11667 9.29881 4.35 9.88414C4.58333 10.4693 5 11.1411 5.6 11.8994C6.2 12.6577 7.01667 13.5494 8.05 14.5744C9.08333 15.5994 10.4 16.8414 12 18.3004Z" fill="white" />
      </svg>
    </button>
  );

  // Get the current pathname to determine which banner images to show
  const pathname = usePathname();
  
  // Determine which banner images to show based on URL
  const getBannerImages = () => {
    if (pathname.includes('/men')) {
      return {
        bannerImage: "/images/fmen1.png",
        bannerImage2: "/images/fmen2.png"
      };
    } else if (pathname.includes('/women')) {
      return {
        bannerImage: "/images/fwomen1.png",
        bannerImage2: "/images/fwomen2-new.png"
      };
    }
    // Default fallback
    return {
      bannerImage: "/images/fmen1.png",
      bannerImage2: "/images/fmen2.png"
    };
  };

    console.log('category data', category);


  const { bannerImage, bannerImage2 } = getBannerImages();

  // Handle filter changes from ProductCollection component
  const handleFiltersChange = useCallback((newFilterState) => {
    setFilterState(newFilterState);
  }, []);

  // Apply filters to products
  const filteredProducts = useMemo(() => {
    if (!category?.products) return [];

    let products = [...category.products];

    // Filter by categories
    if (filterState.filters.categories.length > 0) {
      products = products.filter(product => {
        return product.categories?.some(cat => 
          filterState.filters.categories.includes(cat.name)
        );
      });
    }

    // Filter by colors
    if (filterState.filters.colors.length > 0) {
      products = products.filter(product => {
        return product.variants?.some(variant => 
          variant.options?.some(option => {
            const isColorOption = (option.option && option.option.title === "Color") ||
                                option.option_title === "Color";
            return isColorOption && filterState.filters.colors.includes(option.value);
          })
        );
      });
    }

    // Filter by sizes
    if (filterState.filters.sizes.length > 0) {
      products = products.filter(product => {
        return product.variants?.some(variant => 
          variant.options?.some(option => {
            const isSizeOption = (option.option && option.option.title === "Size") ||
                               option.option_title === "Size";
            return isSizeOption && filterState.filters.sizes.includes(option.value);
          })
        );
      });
    }

    // Filter by availability
    if (filterState.filters.availability) {
      products = products.filter(product => 
        product.variants?.some(variant => variant.inventory_quantity > 0)
      );
    }

    // Sort products
    if (filterState.sortOption === 'Newly purveyed') {
      products.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    } else if (filterState.sortOption === 'Availability') {
      products.sort((a, b) => {
        const aAvailable = a.variants?.some(v => v.inventory_quantity > 0) ? 1 : 0;
        const bAvailable = b.variants?.some(v => v.inventory_quantity > 0) ? 1 : 0;
        return bAvailable - aAvailable;
      });
    }

    return products;
  }, [category?.products, filterState]);

  const content = [];
  let productIndex = 0;
  let isBannerLeft = true;
let bannerCount = 0;
  
  // Loop through filtered products with manual slicing (not chunkArray here)
  while (productIndex < filteredProducts.length) {
    // First: group of 3 products
    const chunk = filteredProducts.slice(productIndex, productIndex + 3);


    content.push(
      <div className="Product_Page_filter_section_one" key={`chunk-${productIndex}`}>
        {chunk.map((product) => {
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
              window.location.href = `/products/${product.handle}`;
            }
          };

          return (
            <div key={product.id} style={{ position: 'relative' }}>
              <div 
                className="crousel_item"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onTouchStart={handlePointerDown}
                onTouchEnd={handlePointerUp}
                style={{ cursor: 'pointer' }}
              >
                <div className="crousel_item_img">
                  <img
                    src={normalizeImageUrl(product.thumbnail) || "/images/jacket1.png"}
                    alt={product.title}
                    width={300}
                    height={400}
                  />
                </div>
                <h3>{product.metadata?.meta_title || product.title}</h3>
                <p>{truncate(product.metadata?.meta_subtitle || product.subtitle || `"Woven with echoes of Earth" Organic Hemp - 78% Recycled`, 40)}</p>
                <span className="wear-story-link">WEAR THIS STORY</span>
              </div>
              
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
            </div>
          );
        })}

        {/* Mobile banner after every Product_Page_filter_section_one */}
        <div className="Product_Page_crousel_item_img block md:hidden">
          <img
            src={bannerCount % 2 === 0 ? bannerImage : bannerImage2}
            alt="Product Banner"
            width={600}
            height={800}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
    );

    productIndex += 3;

    // Now check if there's another product to show next to banner
    if (productIndex < filteredProducts.length) {
      const nextProduct = filteredProducts[productIndex];

  // Alternate class name based on bannerCount
  const bannerSectionClass =
    bannerCount % 2 === 0
      ? "Product_Page_filter_section_two"
      : "Product_Page_filter_section_three";

  // Create product card component for banner sections
  const createProductCard = (product) => {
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
        window.location.href = `/products/${product.handle}`;
      }
    };

    return (
      <div style={{ position: 'relative' }}>
        <div 
          className="crousel_item"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchEnd={handlePointerUp}
          style={{ cursor: 'pointer' }}
        >
          <div className="crousel_item_img">
            <img
              src={normalizeImageUrl(product.thumbnail) || "/images/jacket1.png"}
              alt={product.title}
              width={300}
              height={400}
            />
          </div>
          <h3>{product.title}</h3>
          <p>{truncate(product.subtitle || `"Woven with echoes of Earth" Organic Hemp - 78% Recycled`, 40)}</p>
          <span className="wear-story-link">WEAR THIS STORY</span>
        </div>
        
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
      </div>
    );
  };

  content.push(

    <div className={bannerSectionClass} key={`banner-${productIndex}`}>
      {isBannerLeft ? (
        <>
          <div className="Product_Page_crousel_item_img">
            <img
              src={bannerImage}
              alt="Product Banner"
              width={600}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
          {createProductCard(nextProduct)}
        </>
      ) : (
        <>
          {createProductCard(nextProduct)}
          <div className="Product_Page_crousel_item_img">
            <img
                  src={bannerImage2}
              alt="Product Banner"
              width={600}
              height={800}
              className="w-full h-auto object-cover"
            />
          </div>
        </>
      )}
    </div>




  );

  productIndex++;
  bannerCount++; 
  isBannerLeft = !isBannerLeft;
}
  }
  
  return (
    <div>
      <Productbanner collection={category} />
      <ProductCollection 
        collection={category} 
        onFiltersChange={handleFiltersChange}
      />
      <div className="Product_Page_filter_section">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold mb-4">No products found</h2>
            <p className="text-gray-600">Try adjusting your filters to see more products.</p>
          </div>
        ) : (
          content
        )}
      </div>
    </div>
  );
};

export default ProductPage;
