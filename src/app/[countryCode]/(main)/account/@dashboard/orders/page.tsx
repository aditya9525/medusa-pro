import { Metadata } from "next"

import OrderOverview from "@modules/account/components/order-overview"
import { notFound } from "next/navigation"
import { listOrders } from "@lib/data/orders"
import Divider from "@modules/common/components/divider"
import TransferRequestForm from "@modules/account/components/transfer-request-form"

export const metadata: Metadata = {
  title: "Orders",
  description: "Overview of your previous orders.",
}

export default async function Orders() {
  const orders = await listOrders()

  if (!orders) {
    notFound()
  }

  return (
    <div className="order-container w-full flex flex-col" data-testid="orders-page-wrapper">
      <div className="order-header flex flex-col gap-y-4">
        <h1 className="order-heading mt-0">Orders</h1>
        <p className="order-heading-dec">
          View your previous orders and their status. You can also create
          returns or exchanges for your orders if needed.
        </p>
      </div>
        <OrderOverview orders={orders} />
        <TransferRequestForm />
    </div>
  )
}