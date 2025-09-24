"use client";
import Link from 'next/link';
import React, { useEffect, useState } from 'react';

const SearchOverlay = ({
  isSearchOverlayOpen,
  searchOverlayRef,
  handleCloseSearch,
  handlePanelClick
}) => {
  useEffect(() => {
    if (isSearchOverlayOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isSearchOverlayOpen]);

  const [bgImage, setBgImage] = useState('');
  const [menbgImage, setMenBgImage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const backendUrl = process.env.MEDUSA_BACKEND_URL || 'http://localhost:9000';

  useEffect(() => {
    setBgImage("/images/women-search.png");
    setMenBgImage("/images/men-search.png");
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        // First try category search
        fetch(
          `${backendUrl}/store/product-categories?fields=*category_children,*products&handle=${searchQuery.toLowerCase()}`,
          {
            headers: {
              "x-publishable-api-key":
                process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
            },
          }
        )
          .then((res) => res.json())
          .then((data) => {
            // console.log("Category search:", data);

            if (data.product_categories && data.product_categories.length > 0) {
              // Found a category → show its products
              setSearchResults(data.product_categories[0].products || []);
              setIsSearching(false);
            } else {
              // No category → fallback to product search
              fetch(
                `${backendUrl}/store/products?q=${searchQuery.toLowerCase()}`,
                {
                  headers: {
                    "x-publishable-api-key":
                      process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
                  },
                }
              )
                .then((res) => res.json())
                .then((prodData) => {
                  console.log("Product search:", prodData);
                  setSearchResults(prodData.products || []);
                  setIsSearching(false);
                })
                .catch((err) => {
                  console.error("Product search error:", err);
                  setSearchResults([]);
                  setIsSearching(false);
                });
            }
          })
          .catch((err) => {
            console.error("Category search error:", err);
            setSearchResults([]);
            setIsSearching(false);
          });
      } else {
        setSearchResults([]);
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, backendUrl]);


  return (
    <div
      ref={searchOverlayRef}
      className={`search_overlay ${isSearchOverlayOpen ? 'active' : ''}`}
      onClick={handleCloseSearch}
    >
      <div className="search_overlay_bg"></div>
      <div className="search_overlay_panel" onClick={handlePanelClick}>
        <button className="search_overlay_close" onClick={() => { handleCloseSearch(); setSearchQuery(''); }} aria-label="Close">
          <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 42 42" fill="none">
            <path d="M11.1995 32.0386L9.96094 30.8L19.7609 21L9.96094 11.2L11.1995 9.96143L20.9995 19.7614L30.7995 9.96143L32.0381 11.2L22.2381 21L32.0381 30.8L30.7995 32.0386L20.9995 22.2386L11.1995 32.0386Z" fill="#1C1C1C" />
          </svg>
        </button>
        <div className="search_overlay_content" onClick={(e) => {
          let el = e.target;
          while (el && el !== e.currentTarget) {
            if (el.tagName === 'A') {
              handleCloseSearch();
              break;
            }
            el = el.parentElement;
          }
        }}>
          <div className="search_overlay_input_row">
            <input
              type="text"
              className="search_overlay_input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="search_overlay_input_icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M10.6667 20C13.2444 20 15.4444 19.0902 17.2667 17.2707C19.0889 15.4509 20 13.2496 20 10.6667C20 8.08889 19.0889 5.88889 17.2667 4.06667C15.4444 2.24444 13.2444 1.33333 10.6667 1.33333C8.08378 1.33333 5.88244 2.24444 4.06267 4.06667C2.24311 5.88889 1.33333 8.08889 1.33333 10.6667C1.33333 13.2496 2.24311 15.4509 4.06267 17.2707C5.88244 19.0902 8.08378 20 10.6667 20ZM10.6667 21.3333C9.188 21.3333 7.80211 21.0551 6.509 20.4987C5.21589 19.9422 4.086 19.1807 3.11933 18.214C2.15267 17.2473 1.39111 16.1174 0.834666 14.8243C0.278222 13.5312 0 12.1453 0 10.6667C0 9.19311 0.278222 7.80978 0.834666 6.51667C1.39111 5.22356 2.15267 4.09233 3.11933 3.123C4.086 2.15389 5.21589 1.39111 6.509 0.834666C7.80211 0.278221 9.188 0 10.6667 0C12.1402 0 13.5236 0.278221 14.8167 0.834666C16.1098 1.39111 17.241 2.15389 18.2103 3.123C19.1794 4.09233 19.9422 5.22356 20.4987 6.51667C21.0551 7.80978 21.3333 9.19311 21.3333 10.6667C21.3333 12.0204 21.0958 13.2966 20.6207 14.495C20.1453 15.6932 19.488 16.7718 18.6487 17.7307L24 23.082L23.0743 24L17.723 18.6563C16.7641 19.4957 15.6856 20.1517 14.4873 20.6243C13.2889 21.097 12.0153 21.3333 10.6667 21.3333Z" fill="#1C1C1C" />
              </svg>
            </div>
          </div>

          {/* Popular searches and collections - always visible as background */}
          <div className="search_overlay_popular">
            <div className="search_overlay_popular_title">Popular Searches</div>
            <div className="search_overlay_tags">
              <button className="search_overlay_tag" onClick={() => setSearchQuery('Woman')}>Woman</button>
              <button className="search_overlay_tag" onClick={() => setSearchQuery('Men')}>Men</button>
              <button className="search_overlay_tag" onClick={() => setSearchQuery('Woman Footwear')}>Woman Footwear</button>
              <button className="search_overlay_tag" onClick={() => setSearchQuery('Men Footwear')}>Men Footwear</button>
              <button className="search_overlay_tag" onClick={() => setSearchQuery('Bags')}>Bags</button>
            </div>
          </div>

          <div className="search_overlay_collections">
            <div className="search_overlay_collections_row">
              <Link href="/collection/women" onClick={handleCloseSearch}>
                <div className="search_overlay_collection" style={{ backgroundImage: `url(${bgImage})` }}>
                  <div className="search_overlay_collection_content">
                    <div className="search_overlay_collection_title">Women</div>
                  </div>
                </div>
              </Link>
              <Link href="/collection/men" onClick={handleCloseSearch}>
                <div className="search_overlay_collection" style={{ backgroundImage: `url(${menbgImage})` }}>
                  <div className="search_overlay_collection_content">
                    <div className="search_overlay_collection_title">Men</div>
                  </div>
                </div>
              </Link>
            </div>
            <div className="search_overlay_collections_row">
              <Link href="/collection/men-footwear" onClick={handleCloseSearch}>
                <div className="search_overlay_collection" style={{ backgroundImage: "url('/images/footwear1.png')" }}>
                  <div className="search_overlay_collection_content">
                    <div className="search_overlay_collection_title">Men Footwear</div>
                  </div>
                </div>
              </Link>
              <Link href="/collection/women-footwear" onClick={handleCloseSearch}>
                <div className="search_overlay_collection" style={{ backgroundImage: "url('/images/footwear2.png')" }}>
                  <div className="search_overlay_collection_content">
                    <div className="search_overlay_collection_title">Women Footwear</div>
                  </div>
                </div>
              </Link>
            </div>
            <div className="search_overlay_collections_row">
              <Link href="/collection/bags" onClick={handleCloseSearch}>
                <div className="search_overlay_collection" style={{ backgroundImage: "url('/images/baglgr.jpeg')" }}>
                  <div className="search_overlay_collection_content">
                    <div className="search_overlay_collection_title">Bags</div>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Search results overlay - appears over the collections */}
          {/* Search results overlay - appears over the collections */}
          {searchQuery.trim() && (
            <div className="search_results_overlay">
              {isSearching ? (
                <div className="search_loading">
                  <div className="search_loading_spinner"></div>
                  <p>Searching...</p>
                </div>
              ) : searchResults.length > 0 ? (
                <div className="search_results">
                  <div className="search_results_header">
                    <h3>Search Results ({searchResults.length})</h3>
                  </div>
                  <div className="search_results_grid">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.handle || product.id}`}
                        onClick={handleCloseSearch}
                      >
                        <div className="search_result_card">
                          <div
                            className="search_result_thumbnail"
                            style={{
                              backgroundImage: `url(${product.thumbnail || '/images/placeholder.jpg'})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              width: '100%',
                              height: '200px',
                            }}
                          ></div>
                          <div className="search_result_info">
                            <div className="search_result_title">
                              {product.title || "Product Name"}
                            </div>
                            <div className="search_result_price">
                              $
                              {product.variants?.[0]?.price != null
                                ? product.variants[0].price
                                : 0}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="search_no_results">
                  <div className="search_no_results_icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="64"
                      height="64"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.35-4.35" />
                      <line x1="11" y1="8" x2="11" y2="14" />
                      <line x1="8" y1="11" x2="14" y2="11" />
                    </svg>
                  </div>
                  <h3>No products found</h3>
                  <div className="search_suggestions">
                    <p>Try searching for:</p>
                    <div className="search_suggestion_tags">
                      <button
                        className="search_suggestion_tag"
                        onClick={() => setSearchQuery("shirts")}
                      >
                        Shirts
                      </button>
                      <button
                        className="search_suggestion_tag"
                        onClick={() => setSearchQuery("shoes")}
                      >
                        Shoes
                      </button>
                      <button
                        className="search_suggestion_tag"
                        onClick={() => setSearchQuery("bags")}
                      >
                        Bags
                      </button>
                      <button
                        className="search_suggestion_tag"
                        onClick={() => setSearchQuery("accessories")}
                      >
                        Accessories
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;