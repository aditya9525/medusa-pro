import { Suspense } from "react"
import HeaderClient from './HeaderClient';
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import Image from "next/image"
const HeaderFile = () => {
  return (
    <div>
      <header>
     {/* <div className="sticky top-0 inset-x-0 z-50 group">
      <header className="relative h-16 mx-auto border-b duration-200 bg-white border-ui-border-base"> */}
        <HeaderClient>
          {/* <div className="x_mobile_header"> */}
            <div className="container-fluid">
              <div className="x_mobile_header_menu">
                <div className="x_mobile_header_menu_left">
                  {/* Search, Cart, Like, User icons */}
                  <div className="x_header_search xhs_search bottom_cart">
                    <img src="/images/search.svg" alt="search" />
                  </div>
                  <div className="x_header_search bottom_cart">
                  <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/account"
                data-testid="nav-account-link"
              >
                    <img src="/images/user.svg" alt="user" />
                    </LocalizedClientLink>
                  </div>
                  <div className="x_header_search">
                    {/* <img src="./images/shoping-cart.svg" alt="shopping cart" /> */}
                    <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-ui-fg-base flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
                  </div>
                  <div className="x_header_search">
                    <img src="/images/like-heart.svg" alt="like" /> 
                  </div>
                  

                  <div className="x_header_menu_open">
                    <Image src="/images/menu.svg" alt="Menu" width={48} height={12} />
                  </div>
                </div>

                <div className="x_mobile_header_img">
                <a href="/">
  <span>Verdure Atelier<sup>™</sup></span>
</a>

                </div>
                

                <div className="x_mobile_header_logos">
                  <div className="x_header_search xhs_search">
                    <Image src="/images//search.svg" alt="search" width={32} height={32} />
                  </div>
                  <div className="x_header_search" style={{ position: 'relative' }}>
                    
                    <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-ui-fg-base flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                 <img src="/images/shoping-cart.svg" alt="shopping cart" />
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
                  </div>
                  <div className="x_header_search">
                    <a href="/wishlist">
                    <Image src="/images/like-heart.svg" alt="like" width={32} height={32} />
                    </a>
                  </div>
               
                 
                 
                  <div className="x_header_search">
                  <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/account"
                data-testid="nav-account-link"
              >
                    <img src="/images/user.svg" alt="user" />
                    </LocalizedClientLink>
                  </div>
                  
                </div>
              </div>

              <div className="x_mobile_header_menu_mob">
              <div className="x_mobile_header_menu_left">
                  {/* Search, Cart, Like, User icons */}
                  <div className="x_header_search xhs_search ">
                    <img src="/images/search-mob.svg" alt="search" />
                  </div>
               
                  <div className="x_header_search top_cart">
                    {/* <img src="./images/shoping-cart.svg" alt="shopping cart" /> */}
                    <Suspense
              fallback={
                <LocalizedClientLink
                  className="hover:text-ui-fg-base flex gap-2"
                  href="/cart"
                  data-testid="nav-cart-link"
                >
                  Cart (0)
                </LocalizedClientLink>
              }
            >
              <CartButton />
            </Suspense>
                  </div>

                  <div className="x_header_search ">
                  <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/account"
                data-testid="nav-account-link"
              >
                    <img src="/images/user.svg" alt="user" />
                    </LocalizedClientLink>
                  </div>
                  
               
                </div>

                <div className="x_mobile_header_img ">
                <a href="/">
  <span>Verdure Atelier<sup>™</sup></span>
</a>

                </div>

                <div className="x_mobile_header_menu_left">
                  {/* Search, Cart, Like, User icons */}

                  <div className="x_header_menu_open">
                    <Image src="/images/menu-mob.svg" alt="Menu" width={48} height={12} />
                  </div>
               
                 
                
                  
                  

                </div>
              </div>
            </div>
          {/* </div> */}
        </HeaderClient>
      </header>
    </div>
  );
};

export default HeaderFile;
