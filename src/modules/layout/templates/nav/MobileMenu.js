"use client";
import React from 'react';

const MobileMenu = ({ 
  isMobileMenuOpen, 
  mobileMenuRef, 
  overlayRef, 
  openAccordion, 
  handleCloseMenu, 
  handleOverlayClick, 
  handleAccordionClick 
}) => {
  return (
    <>
         <div
                            ref={overlayRef}
                            className={`menu_bar_show_overlay ${isMobileMenuOpen ? 'active_behind' : ''}`}
                            onClick={handleOverlayClick}
                        ></div>
                        <div
                            ref={mobileMenuRef}
                            className={`x_mobile_header_hide_menu_bg ${isMobileMenuOpen ? 'active_menu' : ''}`}
                        >
                            <div className="x_mobile_header_hide_menu">
                                <div className="x_mobile_header_logo">
                                    <div className="x_header_menu_close" onClick={handleCloseMenu}>
                                        <img src="/images/menu-close.svg" alt="Close Menu" />
                                    </div>
                                </div>
                            </div>

                            <div className="x_header_logo">
                                <p>Verdure Atelier<sup>™</sup></p>
                                {/* <img src="/images/side-logo.svg" alt="logo" /> */}
                            </div>

                            <div className="x_mobile_header_overflow_menu">
                                <div className="x_mobile_header_hide_menu_list">
                                    <ul>
                                       

                                        <li className='accordion_link accordion_link_width'><a href="/collection/men">Men</a></li>
                                    
                                                    <li className='accordion_link accordion_link_width'><a href="/collection/women">Women</a></li>

                                        <li className='accordion_link accordion_link_width'><a href="/collection/bags">Bags</a></li>


                                                    {/* <li>
                                            <div className="mobile_search_accordian" onClick={() => handleAccordionClick('newArrivals')}>
                                                <div className="accordion_link">Bags</div>
                                                <span className={`split_accordion_toggle${openAccordion === 'newArrivals' ? ' rotate' : ''}`}>

                                                    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" viewBox="0 0 33 32" fill="none">
                                                        <path d="M17.9534 15.9903L11.8201 9.857L12.7637 8.91333L19.8407 15.9903L12.7637 23.0673L11.8201 22.1237L17.9534 15.9903Z" fill="#1C1C1C" />
                                                    </svg>
                                                </span>
                                            </div>
                                            <div className={`split_accordion_text${openAccordion === 'newArrivals' ? ' open' : ''}`}>
                                                <ul>
                                                    <li><a href="/collection/men-bags">Men</a></li>
                                                    <li><a href="/collection/women-bags">Women</a></li>
                                                 
                                                </ul>
                                            </div>
                                        </li> */}

                                        <li>
                                            <div className="mobile_search_accordian" onClick={() => handleAccordionClick('newArrivals1')}>
                                                <div className="accordion_link">Footwear</div>
                                                <span className={`split_accordion_toggle${openAccordion === 'newArrivals1' ? ' rotate' : ''}`}>

                                                    <svg xmlns="http://www.w3.org/2000/svg" width="33" height="32" viewBox="0 0 33 32" fill="none">
                                                        <path d="M17.9534 15.9903L11.8201 9.857L12.7637 8.91333L19.8407 15.9903L12.7637 23.0673L11.8201 22.1237L17.9534 15.9903Z" fill="#1C1C1C" />
                                                    </svg>
                                                </span>
                                            </div>
                                            <div className={`split_accordion_text${openAccordion === 'newArrivals1' ? ' open' : ''}`}>
                                                <ul>
                                                    <li><a href="/collection/men-footwear">Men</a></li>
                                                    <li><a href="/collection/women-footwear">Women</a></li>
                                                </ul>
                                            </div>
                                        </li>
                                                   

                                    </ul>
                                </div>

                                <div className="header_line"></div>

                                <div className="x_mobile_header_hide_menu_list">
                                    <ul>
                                    <li className='accordion_link accordion_link_width'><a href="/in/sustainability">Sustainability</a></li>
                                    <li className='accordion_link accordion_link_width'><a href="/philosophy">Philosophy</a></li>
                                    <li className='accordion_link accordion_link_width'><a href="/membership">Membership</a></li>
                                    <li className='accordion_link accordion_link_width'><a href="/journal">Journal</a></li>


                                    </ul>
                                </div>

                                <div className="header_line"></div>

                                <div className="x_mobile_header_hide_menu_list">
                                    {/* <div className="x_mobile_header_hide_menu_list_content">
                                        <h5>Call us</h5>
                                        <a href="tel:+1 (212) 555-0127">+1 (212) 555-0127</a>
                                    </div> */}
                                    <div className="x_mobile_header_hide_menu_list_content">
                                        <h5>Email Us</h5>
                                        <a href="mailto:contact@verdureatelier.com">contact@verdureatelier.com</a>
                                    </div>
                                    {/* <div className="x_mobile_header_hide_menu_list_content">
                                        <h5>Address</h5>
                                        <a href="https://maps.app.goo.gl/1234567890">23 Artisan Lane, SoHo New York, NY 10013</a>
                                    </div> */}
                                </div>
                            </div>
                        </div>
    </>
  );
};

export default MobileMenu; 