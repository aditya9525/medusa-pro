"use client"
import React, { useState, useEffect } from 'react';
import { sdk } from "@lib/config"

const ProductCollection = ({ collection, onFiltersChange }) => {
  // State to manage the visibility of the filter sidebar
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // useEffect to handle body overflow when filter is open/closed
  useEffect(() => {
    if (isFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    // Cleanup function to reset overflow when component unmounts or isFilterOpen changes
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isFilterOpen]); // Re-run effect when isFilterOpen changes

  // Function to open the filter sidebar
  const openFilter = () => {
    setIsFilterOpen(true);
  };

  // Function to close the filter sidebar
  const closeFilter = () => {
    setIsFilterOpen(false);
  };

  // State to manage the active sorting option
  const [selectedSortOption, setSelectedSortOption] = useState('Newly purveyed');

  // State to manage selected filter options (e.g., categories, colors, sizes)
  // For simplicity, we'll use a single state for all selected options,
  // but in a larger app, you might want more granular state management.
  const [selectedFilters, setSelectedFilters] = useState({
    categories: [],
    colors: [],
    sizes: [],
    availability: false, // For a single "Availability" toggle
  });

  // State for categories from backend
  const [categories, setCategories] = useState([]);
  const [colorOptions, setColorOptions] = useState([]);

  // Fetch all categories for filter options
  useEffect(() => {
    sdk.store.category.list()
      .then(({ product_categories }) => setCategories(product_categories))
      .catch(() => setCategories([]))
  }, []);

  // Extract unique colors from collection products
  useEffect(() => {
    if (collection?.products) {
      const colorSet = new Set();
      collection.products.forEach(product => {
        product.variants?.forEach(variant => {
          variant.options?.forEach(option => {
            // Try both 'option?.title' and 'option_title' for compatibility
            if (
              (option.option && option.option.title === "Color") ||
              option.option_title === "Color"
            ) {
              colorSet.add(option.value);
            }
          });
        });
      });
      setColorOptions(Array.from(colorSet));
    }
  }, [collection]);

  // Notify parent component when filters change
  useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange({
        sortOption: selectedSortOption,
        filters: selectedFilters,
        allCategories: categories,
        colorOptions
      });
    }
  }, [selectedFilters, selectedSortOption, categories, colorOptions]);

  // Function to toggle accordion sections (e.g., Sort By, Collections)
  const toggleAccordion = (event) => {
    const header = event.currentTarget;
    const options = header.nextElementSibling;
    const chevronIcon = header.querySelector('.chevron-icon');

    // Toggle a class to handle the slide effect and chevron rotation via CSS
    if (options.classList.contains('active')) {
      options.classList.remove('active');
      chevronIcon.classList.remove('rotated');
      options.style.maxHeight = null; // Collapse
    } else {
      options.classList.add('active');
      chevronIcon.classList.add('rotated');
      options.style.maxHeight = options.scrollHeight + 'px'; // Expand to content height
    }
  };

  // Function to handle filter option selection/deselection
  const handleFilterOptionClick = (type, value, isSingleSelect = false) => {
    setSelectedFilters(prevFilters => {
      const newFilters = { ...prevFilters };

      if (type === 'availability') {
        newFilters.availability = !prevFilters.availability;
      } else {
        if (isSingleSelect) {
          // For single-select options like "Sort By"
          newFilters[type] = value;
          setSelectedSortOption(value); // Update dedicated sort option state
        } else {
          // For multi-select options like collections, colors, sizes
          const currentOptions = prevFilters[type];
          if (currentOptions.includes(value)) {
            newFilters[type] = currentOptions.filter(item => item !== value);
          } else {
            newFilters[type] = [...currentOptions, value];
          }
        }
      }
      return newFilters;
    });
  };

  // Responsive adjustment for filter panel (using CSS and isFilterOpen state)
  // No direct DOM manipulation needed here, CSS will handle `right` property based on a class
  // We can add an effect to check window size for initial render or on resize if needed for very specific scenarios,
  // but generally, CSS media queries are preferred for responsive layouts.

  // Use collection data for breadcrumb and count
  const collectionTitle = collection?.name || collection?.title || "Men"; // fallback for safety
  const productCount = collection?.products?.length || 20; // fallback for safety

  return (
    <div>
      <section>
        <div className="crousel_section">
          <div className="row justify-content-between align-items-center ProductPageBreadcrumb_padding">
            <div className="col-md-6">
              <div className="ProductPageBreadcrumb ">
                <div className="breadcrumb_item">
                  <p>{collectionTitle}</p>
                  <div className="breadcrumb_line"></div>
                </div>
                <span>/</span>
                <p className="breadcrumb_item_count">Ready to wear: {collectionTitle} ({productCount} items)</p>
                {/*
                <div className="breadcrumb_item">
                  <p>Men</p>
                  <div className="breadcrumb_line"></div>
                </div>
                <span>/</span>
                <p className="breadcrumb_item_count">Ready to wear: Men (20 items)</p>
                */}
              </div>
            </div>
            <div className="col-md-6 ">
              <div className="ProductPageFilterToggle " id="filterToggle" onClick={openFilter}>
                <p>Sort & Filters</p>
                <button>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M8.58824 23V20.6364H2V19.4545H8.58824V17.0909H10.2353V23H8.58824ZM15.1765 20.6364V19.4545H30V20.6364H15.1765ZM21.7647 15.9091V10H23.4118V12.3636H30V13.5455H23.4118V15.9091H21.7647ZM2 13.5455V12.3636H16.8235V13.5455H2Z" fill="#1C1C1C" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Filters Overlay - conditionally rendered with classes */}
          <div className={`ProductPageFilter ${isFilterOpen ? 'open' : ''}`} id="filterOverlay">
            <div className="filter_content">
              <div className="filter_header d-flex justify-content-between align-items-center mb-4">
                <h2>Filters</h2>
                <div className="close_filter" id="closeFilter" onClick={closeFilter}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M6.4 18.6538L5.34625 17.6L10.9463 12L5.34625 6.4L6.4 5.34625L12 10.9462L17.6 5.34625L18.6538 6.4L13.0538 12L18.6538 17.6L17.6 18.6538L12 13.0537L6.4 18.6538Z" fill="#111111" />
                  </svg>
                </div>
              </div>

              <hr className="filter_divider" />

              <div className="filter_section mb-4">
                <div className="filter_section_header d-flex justify-content-between align-items-center" onClick={toggleAccordion}>
                  <h3>Sort By</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="chevron-icon">
                    <path d="M12.9462 12L8.34625 7.4L9.4 6.34625L15.0538 12L9.4 17.6537L8.34625 16.6L12.9462 12Z" fill="#111111" />
                  </svg>
                </div>

                <div className="filter_options">
                  <div
                    className={`filter_option d-flex justify-content-between align-items-center ${selectedSortOption === 'Newly purveyed' ? 'selected' : ''}`}
                    onClick={() => handleFilterOptionClick('sort', 'Newly purveyed', true)}
                  >
                    <p>Newly purveyed</p>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      {selectedSortOption === 'Newly purveyed' ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M12.0061 16.3004C13.201 16.3004 14.2154 15.8815 15.0494 15.0436C15.8834 14.206 16.3004 13.1896 16.3004 11.9946C16.3004 10.7998 15.8815 9.78539 15.0436 8.95139C14.206 8.11739 13.1896 7.70039 11.9946 7.70039C10.7998 7.70039 9.78539 8.11931 8.95139 8.95714C8.11739 9.79481 7.70039 10.8111 7.70039 12.0061C7.70039 13.201 8.11931 14.2154 8.95714 15.0494C9.79481 15.8834 10.8111 16.3004 12.0061 16.3004ZM12.0089 21.1004C10.7571 21.1004 9.57806 20.8636 8.47189 20.3899C7.36572 19.9162 6.39756 19.2645 5.56739 18.4346C4.73722 17.6048 4.08514 16.6374 3.61114 15.5324C3.13731 14.4276 2.90039 13.247 2.90039 11.9906C2.90039 10.7343 3.13722 9.55722 3.61089 8.45939C4.08456 7.36156 4.73631 6.39756 5.56614 5.56739C6.39597 4.73722 7.36339 4.08514 8.46839 3.61114C9.57322 3.13731 10.7538 2.90039 12.0101 2.90039C13.2665 2.90039 14.4436 3.13722 15.5414 3.61089C16.6392 4.08456 17.6032 4.73631 18.4334 5.56614C19.2636 6.39597 19.9156 7.36139 20.3896 8.46239C20.8635 9.56356 21.1004 10.7401 21.1004 11.9919C21.1004 13.2437 20.8636 14.4227 20.3899 15.5289C19.9162 16.6351 19.2645 17.6032 18.4346 18.4334C17.6048 19.2636 16.6394 19.9156 15.5384 20.3896C14.4372 20.8635 13.2607 21.1004 12.0089 21.1004ZM12.0004 19.8004C14.1671 19.8004 16.0087 19.0421 17.5254 17.5254C19.0421 16.0087 19.8004 14.1671 19.8004 12.0004C19.8004 9.83372 19.0421 7.99206 17.5254 6.47539C16.0087 4.95872 14.1671 4.20039 12.0004 4.20039C9.83372 4.20039 7.99206 4.95872 6.47539 6.47539C4.95872 7.99206 4.20039 9.83372 4.20039 12.0004C4.20039 14.1671 4.95872 16.0087 6.47539 17.5254C7.99206 19.0421 9.83372 19.8004 12.0004 19.8004Z" fill="#3A4F41"/>
                      </svg>
                       ) : (
                         <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                         <g opacity="0.4">
                           <path d="M12.0018 21.5C10.6878 21.5 9.45267 21.2507 8.2965 20.752C7.14033 20.2533 6.13467 19.5766 5.2795 18.7218C4.42433 17.8669 3.74725 16.8617 3.24825 15.706C2.74942 14.5503 2.5 13.3156 2.5 12.0018C2.5 10.6878 2.74933 9.45267 3.248 8.2965C3.74667 7.14033 4.42342 6.13467 5.27825 5.2795C6.13308 4.42433 7.13833 3.74725 8.294 3.24825C9.44967 2.74942 10.6844 2.5 11.9983 2.5C13.3123 2.5 14.5473 2.74933 15.7035 3.248C16.8597 3.74667 17.8653 4.42342 18.7205 5.27825C19.5757 6.13308 20.2528 7.13833 20.7518 8.294C21.2506 9.44967 21.5 10.6844 21.5 11.9983C21.5 13.3123 21.2507 14.5473 20.752 15.7035C20.2533 16.8597 19.5766 17.8653 18.7218 18.7205C17.8669 19.5757 16.8617 20.2528 15.706 20.7518C14.5503 21.2506 13.3156 21.5 12.0018 21.5ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z" fill="#111111"/>
                         </g>
                       </svg>
                       )}
                    </svg>
                  </div>
                  <div
                    className={`filter_option d-flex justify-content-between align-items-center ${selectedSortOption === 'Availability' ? 'selected' : ''}`}
                    onClick={() => handleFilterOptionClick('sort', 'Availability', true)}
                  >
                    <p>Availability</p>
                    {/* <svg width="24" height="24" viewBox="0 0 24 24" fill="none"> */}
                      {selectedSortOption === 'Availability' ? (
                      
                       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                       <path d="M12.0061 16.3004C13.201 16.3004 14.2154 15.8815 15.0494 15.0436C15.8834 14.206 16.3004 13.1896 16.3004 11.9946C16.3004 10.7998 15.8815 9.78539 15.0436 8.95139C14.206 8.11739 13.1896 7.70039 11.9946 7.70039C10.7998 7.70039 9.78539 8.11931 8.95139 8.95714C8.11739 9.79481 7.70039 10.8111 7.70039 12.0061C7.70039 13.201 8.11931 14.2154 8.95714 15.0494C9.79481 15.8834 10.8111 16.3004 12.0061 16.3004ZM12.0089 21.1004C10.7571 21.1004 9.57806 20.8636 8.47189 20.3899C7.36572 19.9162 6.39756 19.2645 5.56739 18.4346C4.73722 17.6048 4.08514 16.6374 3.61114 15.5324C3.13731 14.4276 2.90039 13.247 2.90039 11.9906C2.90039 10.7343 3.13722 9.55722 3.61089 8.45939C4.08456 7.36156 4.73631 6.39756 5.56614 5.56739C6.39597 4.73722 7.36339 4.08514 8.46839 3.61114C9.57322 3.13731 10.7538 2.90039 12.0101 2.90039C13.2665 2.90039 14.4436 3.13722 15.5414 3.61089C16.6392 4.08456 17.6032 4.73631 18.4334 5.56614C19.2636 6.39597 19.9156 7.36139 20.3896 8.46239C20.8635 9.56356 21.1004 10.7401 21.1004 11.9919C21.1004 13.2437 20.8636 14.4227 20.3899 15.5289C19.9162 16.6351 19.2645 17.6032 18.4346 18.4334C17.6048 19.2636 16.6394 19.9156 15.5384 20.3896C14.4372 20.8635 13.2607 21.1004 12.0089 21.1004ZM12.0004 19.8004C14.1671 19.8004 16.0087 19.0421 17.5254 17.5254C19.0421 16.0087 19.8004 14.1671 19.8004 12.0004C19.8004 9.83372 19.0421 7.99206 17.5254 6.47539C16.0087 4.95872 14.1671 4.20039 12.0004 4.20039C9.83372 4.20039 7.99206 4.95872 6.47539 6.47539C4.95872 7.99206 4.20039 9.83372 4.20039 12.0004C4.20039 14.1671 4.95872 16.0087 6.47539 17.5254C7.99206 19.0421 9.83372 19.8004 12.0004 19.8004Z" fill="#3A4F41"/>
                     </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <g opacity="0.4">
                          <path d="M12.0018 21.5C10.6878 21.5 9.45267 21.2507 8.2965 20.752C7.14033 20.2533 6.13467 19.5766 5.2795 18.7218C4.42433 17.8669 3.74725 16.8617 3.24825 15.706C2.74942 14.5503 2.5 13.3156 2.5 12.0018C2.5 10.6878 2.74933 9.45267 3.248 8.2965C3.74667 7.14033 4.42342 6.13467 5.27825 5.2795C6.13308 4.42433 7.13833 3.74725 8.294 3.24825C9.44967 2.74942 10.6844 2.5 11.9983 2.5C13.3123 2.5 14.5473 2.74933 15.7035 3.248C16.8597 3.74667 17.8653 4.42342 18.7205 5.27825C19.5757 6.13308 20.2528 7.13833 20.7518 8.294C21.2506 9.44967 21.5 10.6844 21.5 11.9983C21.5 13.3123 21.2507 14.5473 20.752 15.7035C20.2533 16.8597 19.5766 17.8653 18.7218 18.7205C17.8669 19.5757 16.8617 20.2528 15.706 20.7518C14.5503 21.2506 13.3156 21.5 12.0018 21.5ZM12 20C14.2333 20 16.125 19.225 17.675 17.675C19.225 16.125 20 14.2333 20 12C20 9.76667 19.225 7.875 17.675 6.325C16.125 4.775 14.2333 4 12 4C9.76667 4 7.875 4.775 6.325 6.325C4.775 7.875 4 9.76667 4 12C4 14.2333 4.775 16.125 6.325 17.675C7.875 19.225 9.76667 20 12 20Z" fill="#111111"/>
                        </g>
                      </svg>
                      )}
                    {/* </svg> */}
                  </div>
                </div>
              </div>

              <hr className="filter_divider" />

              <div className="filter_section mb-4">
                <div className="filter_section_header d-flex justify-content-between align-items-center" onClick={toggleAccordion}>
                  <h3>Categories</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="chevron-icon">
                    <path d="M12.9462 12L8.34625 7.4L9.4 6.34625L15.0538 12L9.4 17.6537L8.34625 16.6L12.9462 12Z" fill="#111111" />
                  </svg>
                </div>

                <div className="filter_options">
                  {categories.map(cat => (
                    <div
                      key={cat.id}
                      className={`filter_option d-flex justify-content-between align-items-center ${selectedFilters.categories.includes(cat.name) ? 'selected' : ''}`}
                      onClick={() => handleFilterOptionClick('categories', cat.name)}
                    >
                      <p>{cat.name}</p>
                      {selectedFilters.categories.includes(cat.name) ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                        <rect x="0.5" y="0.5" width="16" height="16" stroke="#3A4F41"/>
                        <path d="M8.30575 12.6C9.50058 12.6 10.515 12.1811 11.349 11.3433C12.183 10.5056 12.6 9.48925 12.6 8.29425C12.6 7.09942 12.1811 6.085 11.3432 5.251C10.5056 4.417 9.48925 4 8.29425 4C7.09942 4 6.085 4.41892 5.251 5.25675C4.417 6.09442 4 7.11075 4 8.30575C4 9.50058 4.41892 10.515 5.25675 11.349C6.09442 12.183 7.11075 12.6 8.30575 12.6Z" fill="#3A4F41"/>
                        <path d="M8.30575 12.6C9.50058 12.6 10.515 12.1811 11.349 11.3433C12.183 10.5056 12.6 9.48925 12.6 8.29425C12.6 7.09942 12.1811 6.085 11.3432 5.251C10.5056 4.417 9.48925 4 8.29425 4C7.09942 4 6.085 4.41892 5.251 5.25675C4.417 6.09442 4 7.11075 4 8.30575C4 9.50058 4.41892 10.515 5.25675 11.349C6.09442 12.183 7.11075 12.6 8.30575 12.6Z" fill="#3A4F41"/>
                      </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <path d="M0.5 17.5V0.5H17.5V17.5H0.5ZM2 16H16V2H2V16Z" fill="#111111" fillOpacity="0.2"/>
                      </svg>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <hr className="filter_divider" />

              <div className="filter_section mb-4">
                <div className="filter_section_header d-flex justify-content-between align-items-center" onClick={toggleAccordion}>
                  <h3>Colour</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="chevron-icon">
                    <path d="M12.9462 12L8.34625 7.4L9.4 6.34625L15.0538 12L9.4 17.6537L8.34625 16.6L12.9462 12Z" fill="#111111" />
                  </svg>
                </div>

                <div className="filter_options">
                  {/*
                  {['Black', 'White', 'Beige', 'Grey', 'Blue'].map(color => (
                    <div
                      key={color}
                      className={`filter_option d-flex justify-content-between align-items-center ${selectedFilters.colors.includes(color) ? 'selected' : ''}`}
                      onClick={() => handleFilterOptionClick('colors', color)}
                    >
                      <p>{color}</p>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        {selectedFilters.colors.includes(color) ? (
                          <path d="M3.5 20.5V3.5H20.5V20.5H3.5ZM5 19H19V5H5V19ZM8 16L12 12L16 16L14.6 17.4L12 14.8L9.4 17.4L8 16ZM14.6 8.6L16 10L12 14L8 10L9.4 8.6L12 11.2L14.6 8.6Z" fill="#3A4F41" />
                        ) : (
                          <path d="M3.5 20.5V3.5H20.5V20.5H3.5ZM5 19H19V5H5V19Z" fill="#111111" opacity="0.2" />
                        )}
                      </svg>
                    </div>
                  ))}
                  */}
                  {colorOptions.map(color => (
                    <div
                      key={color}
                      className={`filter_option d-flex justify-content-between align-items-center ${selectedFilters.colors.includes(color) ? 'selected' : ''}`}
                      onClick={() => handleFilterOptionClick('colors', color)}
                    >
                      <p>{color}</p>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        {selectedFilters.colors.includes(color) ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                          <rect x="0.5" y="0.5" width="16" height="16" stroke="#3A4F41"/>
                          <path d="M8.30575 12.6C9.50058 12.6 10.515 12.1811 11.349 11.3433C12.183 10.5056 12.6 9.48925 12.6 8.29425C12.6 7.09942 12.1811 6.085 11.3432 5.251C10.5056 4.417 9.48925 4 8.29425 4C7.09942 4 6.085 4.41892 5.251 5.25675C4.417 6.09442 4 7.11075 4 8.30575C4 9.50058 4.41892 10.515 5.25675 11.349C6.09442 12.183 7.11075 12.6 8.30575 12.6Z" fill="#3A4F41"/>
                          <path d="M8.30575 12.6C9.50058 12.6 10.515 12.1811 11.349 11.3433C12.183 10.5056 12.6 9.48925 12.6 8.29425C12.6 7.09942 12.1811 6.085 11.3432 5.251C10.5056 4.417 9.48925 4 8.29425 4C7.09942 4 6.085 4.41892 5.251 5.25675C4.417 6.09442 4 7.11075 4 8.30575C4 9.50058 4.41892 10.515 5.25675 11.349C6.09442 12.183 7.11075 12.6 8.30575 12.6Z" fill="#3A4F41"/>
                        </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M0.5 17.5V0.5H17.5V17.5H0.5ZM2 16H16V2H2V16Z" fill="#111111" fillOpacity="0.2"/>
                        </svg>
                        )}
                      </svg>
                    </div>
                  ))}
                </div>
              </div>

              <hr className="filter_divider" />

              <div className="filter_section mb-4">
                <div className="filter_section_header d-flex justify-content-between align-items-center" onClick={toggleAccordion}>
                  <h3>Size</h3>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="chevron-icon">
                    <path d="M12.9462 12L8.34625 7.4L9.4 6.34625L15.0538 12L9.4 17.6537L8.34625 16.6L12.9462 12Z" fill="#111111" />
                  </svg>
                </div>

                <div className="filter_options">
                  {['XS', 'S', 'M', 'L'].map(size => (
                    <div
                      key={size}
                      className={`filter_option d-flex justify-content-between align-items-center ${selectedFilters.sizes.includes(size) ? 'selected' : ''}`}
                      onClick={() => handleFilterOptionClick('sizes', size)}
                    >
                      <p>{size}</p>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        {selectedFilters.sizes.includes(size) ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                          <rect x="0.5" y="0.5" width="16" height="16" stroke="#3A4F41"/>
                          <path d="M8.30575 12.6C9.50058 12.6 10.515 12.1811 11.349 11.3433C12.183 10.5056 12.6 9.48925 12.6 8.29425C12.6 7.09942 12.1811 6.085 11.3432 5.251C10.5056 4.417 9.48925 4 8.29425 4C7.09942 4 6.085 4.41892 5.251 5.25675C4.417 6.09442 4 7.11075 4 8.30575C4 9.50058 4.41892 10.515 5.25675 11.349C6.09442 12.183 7.11075 12.6 8.30575 12.6Z" fill="#3A4F41"/>
                          <path d="M8.30575 12.6C9.50058 12.6 10.515 12.1811 11.349 11.3433C12.183 10.5056 12.6 9.48925 12.6 8.29425C12.6 7.09942 12.1811 6.085 11.3432 5.251C10.5056 4.417 9.48925 4 8.29425 4C7.09942 4 6.085 4.41892 5.251 5.25675C4.417 6.09442 4 7.11075 4 8.30575C4 9.50058 4.41892 10.515 5.25675 11.349C6.09442 12.183 7.11075 12.6 8.30575 12.6Z" fill="#3A4F41"/>
                        </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none">
                          <path d="M0.5 17.5V0.5H17.5V17.5H0.5ZM2 16H16V2H2V16Z" fill="#111111" fillOpacity="0.2"/>
                        </svg>
                        )}
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Overlay background for filters - conditionally rendered */}
          {isFilterOpen && <div className={`ProductPageFilterOverlay ${isFilterOpen ? 'active' : ''}`} id="filterBackdrop" onClick={closeFilter}></div>}
        </div>
      </section>

      {/* Add your product grid or collection display here */}
      <style jsx>{`
        /* Add these styles to your global CSS or a CSS module for this component */
        .ProductPageFilter {
          position: fixed;
          top: 0;
          right: -500px; /* Hidden by default */
          width: 500px; /* Or a percentage like 80% */
          height: 100%;
          background-color: white;
          z-index: 1000;
          box-shadow: -2px 0 5px rgba(0, 0, 0, 0.1);
          transition: right 0.3s ease-in-out;
          overflow-y: auto; /* Enable scrolling for filter content */
        }

        .ProductPageFilter.open {
          right: 0;
        }

        .ProductPageFilterOverlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: 999;
        }

        /* Responsive adjustment for filter panel */
        @media (max-width: 767px) {
          .ProductPageFilter {
            width: 100%; /* Full width on smaller screens */
            right: -100%;
          }
          .ProductPageFilter.open {
            right: 0;
          }
        }

        .chevron-icon {
          transition: transform 0.3s ease;
        }
        .chevron-icon.rotated {
          transform: rotate(90deg);
        }

        .filter_options {
          display: none; /* Hidden by default for accordion */
          overflow: hidden; /* For slideToggle effect */
          transition: max-height 0.3s ease-out; /* For smooth accordion transition */
          max-height: 0; /* Initial collapsed state */
        }

        .filter_options.active {
          display: block; /* Show when active */
        }

        .filter-option.selected {
          color: var(--primary-green, #3A4F41);
          font-weight: 500;
        }
      `}</style>
    </div>
  );
};

export default ProductCollection;