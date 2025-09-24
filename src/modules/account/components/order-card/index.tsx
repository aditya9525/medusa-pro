import { Button } from "@medusajs/ui"
import { useMemo } from "react"

import Thumbnail from "@modules/products/components/thumbnail"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderCardProps = {
  order: HttpTypes.StoreOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const numberOfLines = useMemo(() => {
    return (
      order.items?.reduce((acc, item) => {
        return acc + item.quantity
      }, 0) ?? 0
    )
  }, [order])

  return (
    <div
      className="order-details-card flex items-center w-full justify-between"
      data-testid="order-card"
    >
      <div className="sub-order-details-card flex ">
        {/* Thumbnail */}
        <div className="images-cont flex items-center justify-center">
          <img
            src={order.items?.[0]?.thumbnail || "/placeholder.png"}
            alt={order.items?.[0]?.title || "Product Image"}
            className=""
          />
        </div>
        {/* Order Info */}
        <div className="items-details flex-1 flex flex-col">
          <div className="order-item-number">#{order.display_id}</div>
          <div className="order-time-price-items">
            {new Date(order.created_at).toDateString()} &nbsp;|&nbsp;{" "}
            {convertToLocale({
              amount: order.total,
              currency_code: order.currency_code,
            })}{" "}
            &nbsp;|&nbsp; {numberOfLines} {numberOfLines > 1 ? "items" : "item"}
          </div>
          <div className="flex items-center justify-between">
            <span className="user-name">{order.items?.[0]?.title}</span>
            <span className="product-quantity">x{order.items?.[0]?.quantity}</span>
          </div>
        </div>
      </div>
      {/* Button */}
      <div>
        <LocalizedClientLink href={`/account/orders/details/${order.id}`}>
          <Button
            data-testid="order-details-link"
            variant="secondary"
            className="see-details animated-button"
          >
            SEE DETAILS
          </Button>
        </LocalizedClientLink>
      </div>
    </div>
  )
}

export default OrderCard