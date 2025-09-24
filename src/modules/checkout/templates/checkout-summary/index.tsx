import { Heading } from "@medusajs/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"

const CheckoutSummary = ({ cart }: { cart: any }) => {
  return (
    <div className="cart-order-summary">
      <Divider className="my-6 small:hidden" />
      <div className="card-order-top">
        <Heading
          level="h2"
          className="shipping-left-container-heading"
        >
          In your Cart
        </Heading>
        <Divider className="my-6" />
        <CartTotals totals={cart} />
      </div>
      <ItemsPreviewTemplate cart={cart} />
      <div className="my-6">
        <DiscountCode cart={cart} />
      </div>
    </div>
  )
}

export default CheckoutSummary
