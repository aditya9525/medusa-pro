import { Heading, Text, Button } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"

const EmptyCartMessage = () => {
  return (
    <div className="py-32 px-4 w-full flex flex-col items-center text-center" data-testid="empty-cart-message">
      <Heading level="h1" className="text-3xl-regular">Your cart is empty</Heading>
      <Text className="text-base-regular mt-3 max-w-[36rem]">
        Looks like you haven&apos;t added anything yet. Discover our latest products and find something you love.
      </Text>
      <div className="mt-6 explore-btn">
        <InteractiveLink href="/store">Explore products</InteractiveLink>
      </div>
    </div>
  )
}

export default EmptyCartMessage
