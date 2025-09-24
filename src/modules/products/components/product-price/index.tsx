import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

type Props = {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}

export default function ProductPrice({ product, variant }: Props) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    // return <div className="block w-32 h-9 bg-gray-100 animate-pulse" />
    return <div>
      <h3 className="price_type">Coming Soon</h3>
    </div>
  }

  return (
    <div className="membership_price">
      {/* <h3 className="price_type">Coming Soon</h3> */}

      <div className="price_details">
        <p
          className="price"
          data-testid="product_price"
          data-value={selectedPrice.calculated_price_number}
        >
           {selectedPrice.calculated_price}
        </p>

        <p className="price_note">(M.R.P. incl. of all taxes)</p>
      </div>

      {selectedPrice.price_type === "sale" && (
        <>
          <p>
            <span className="price-note">Original: </span>
            <span
              className="price"
              style={{ textDecoration: "line-through" }}
              data-testid="original-product-price"
              data-value={selectedPrice.original_price_number}
            >
              {selectedPrice.original_price}
            </span>
          </p>
          <p className="price-note">-{selectedPrice.percentage_diff}%</p>
        </>
      )}

      {/* <button className="btn_member">Be a member</button> */}
    </div>
  )
}
