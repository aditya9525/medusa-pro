import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OrderSummaryProps = {
  order: HttpTypes.StoreOrder
}

const OrderSummary = ({ order }: OrderSummaryProps) => {
  const getAmount = (amount?: number | null) => {
    if (!amount) {
      return
    }

    return convertToLocale({
      amount,
      currency_code: order.currency_code,
    })
  }

  return (
    <div className="order-summary-card">
      <h2 className="order-summary-heading">Order Summary</h2>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="subtotal">Subtotal</span>
          <span className="summary-text">{getAmount(order.subtotal)}</span>
        </div>
        <div className="flex flex-col gap-y-2">
          {order.discount_total > 0 && (
            <div className="flex items-center justify-between">
              <span className="summary-text">Discount</span>
              <span className="summary-text">- {getAmount(order.discount_total)}</span>
            </div>
          )}
          {order.gift_card_total > 0 && (
            <div className="flex items-center justify-between">
              <span className="summary-text">Discount</span>
              <span className="summary-text">- {getAmount(order.gift_card_total)}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="summary-text">Shipping</span>
            <span className="summary-text">{getAmount(order.shipping_total)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="summary-text">Taxes</span>
            <span className="summary-text">{getAmount(order.tax_total)}</span>
          </div>
        </div>
        <div className="h-px w-full border-b border-gray-200 border-solid my-4" />
        <div className="flex items-center justify-between">
          <span className="total-summary">Total</span>
          <span className="summary-text">{getAmount(order.total)}</span>
        </div>
      </div>
    </div>
  )
}

export default OrderSummary
