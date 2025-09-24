import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { Heading, Table, Text } from "@medusajs/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items
  const itemCount = items?.length || 0
  
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex items-center justify-between border-b border-ui-border-base pb-4">
        <div>
          <Heading className="text-2xl font-semibold text-ui-fg-base">Shopping Cart</Heading>
          <Text className="text-sm text-ui-fg-muted mt-1">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
          </Text>
        </div>
        {itemCount > 0 && (
          <div className="text-right">
            <Text className="text-sm text-ui-fg-muted">Total Items</Text>
            <Text className="text-lg font-semibold text-ui-fg-base">{itemCount}</Text>
          </div>
        )}
      </div>

      {/* Cart Items Table */}
      <div className="bg-white rounded-lg border border-ui-border-base overflow-auto">
        <Table className="w-full">
          <Table.Header className="bg-ui-bg-subtle">
            <Table.Row className="border-b border-ui-border-base">
              <Table.HeaderCell className="px-6 py-4 text-left w-1/2">
                <Text className="text-sm font-semibold text-ui-fg-base uppercase tracking-wide">
                  Product
                </Text>
              </Table.HeaderCell>
              <Table.HeaderCell className="px-6 py-4 text-center w-1/6">
                <Text className="text-sm font-semibold text-ui-fg-base uppercase tracking-wide">
                  Quantity
                </Text>
              </Table.HeaderCell>
              <Table.HeaderCell className="px-6 py-4 text-right w-1/6">
                <Text className="text-sm font-semibold text-ui-fg-base uppercase tracking-wide">
                  Price
                </Text>
              </Table.HeaderCell>
              <Table.HeaderCell className="px-6 py-4 text-right w-1/6">
                <Text className="text-sm font-semibold text-ui-fg-base uppercase tracking-wide">
                  Total
                </Text>
              </Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body className="divide-y divide-ui-border-base">
            {items
              ? items
                  .sort((a, b) => {
                    return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
                  })
                  .map((item) => {
                    return (
                      <Item
                        key={item.id}
                        item={item}
                        currencyCode={cart?.currency_code}
                      />
                    )
                  })
              : repeat(5).map((i) => {
                  return <SkeletonLineItem key={i} />
                })}
          </Table.Body>
        </Table>
      </div>

      {/* Empty State */}
      {itemCount === 0 && (
        <div className="text-center  ">
          <div className="w-16 h-16 mx-auto mb-4 bg-ui-bg-subtle rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-ui-fg-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
            </svg>
          </div>
          <Heading className="text-xl font-semibold text-ui-fg-base mb-2">Your cart is empty</Heading>
          <Text className="text-ui-fg-muted mb-6">Add some items to get started</Text>
        </div>
      )}
    </div>
  )
}

export default ItemsTemplate
