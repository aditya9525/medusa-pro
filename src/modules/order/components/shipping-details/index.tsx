import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"
import { Heading, Text } from "@medusajs/ui"

import Divider from "@modules/common/components/divider"

type ShippingDetailsProps = {
  order: HttpTypes.StoreOrder
}

const ShippingDetails = ({ order }: ShippingDetailsProps) => {
  return (
    <div className="delivery-card">
      <Heading level="h2" className="delivery-heading flex flex-row">
        Delivery
      </Heading>
      <div className="flex items-start gap-x-8">
        <div
          className="delivery-info-cont flex flex-col w-1/3"
          data-testid="shipping-address-summary"
        >
          <Text className="delivery-info-heading">
            Shipping Address
          </Text>
          <div>
            <Text className="delivery-info-details">
              {order.shipping_address?.first_name}{" "}
              {order.shipping_address?.last_name}
            </Text>
            <Text className="delivery-info-details">
              {order.shipping_address?.address_1}{" "}
              {order.shipping_address?.address_2}
            </Text>
            <Text className="delivery-info-details">
              {order.shipping_address?.postal_code},{" "}
              {order.shipping_address?.city}
            </Text>
            <Text className="delivery-info-details">
              {order.shipping_address?.country_code?.toUpperCase()}
            </Text>
          </div>
        </div>

        <div
          className="delivery-info-cont flex flex-col w-1/3 "
          data-testid="shipping-contact-summary"
        >
          <Text className="delivery-info-heading">Contact</Text>
          <div>
            <Text className="delivery-info-details">
              {order.shipping_address?.phone}
            </Text>
            <Text className="delivery-info-details">{order.email}</Text>
          </div>
        </div>

        <div
          className="delivery-info-cont flex flex-col w-1/3"
          data-testid="shipping-method-summary"
        >
          <Text className="delivery-info-heading">Method</Text>
          <div>
            <Text className="delivery-info-details">
              {(order as any).shipping_methods[0]?.name} (
              {convertToLocale({
                amount: order.shipping_methods?.[0].total ?? 0,
                currency_code: order.currency_code,
              })
                .replace(/,/g, "")
                .replace(/\./g, ",")}
              )
            </Text>
          </div>
        </div>
      </div>
      <Divider className="mt-8" />
    </div>
  )
}

export default ShippingDetails
