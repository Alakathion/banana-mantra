import { Text,clx } from "@medusajs/ui"
import { listProducts } from "@lib/data/products"
import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default async function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  // const pricedProduct = await listProducts({
  //   regionId: region.id,
  //   queryParams: { id: [product.id!] },
  // }).then(({ response }) => response.products[0])

  // if (!pricedProduct) {
  //   return null
  // }

  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink href={`/products/${product.handle}`} className="group"
    >
      <div data-testid="product-wrapper">
        <Thumbnail
          thumbnail={product.thumbnail}
          images={product.images}
          size="square"
          isFeatured={isFeatured}
        />
        <div className={clx(
                    "flex text-compact-medium justify-between hover:cursor-pointer rounded-b-xl p-5 text-white shadow-md shadow-black/100 !font-Fredoka !font-semibold",
                    { "bg-pink-500/40": product.categories?.map(c => c.name).includes("banane_mures")},
                    { "bg-green-500/40": product.categories?.map(c => c.name).includes("banane_baby")},
                    { "bg-orange-500/40": product.categories?.map(c => c.name).includes("accessoires")},
                    { "bg-violet-500/40":product.categories?.map(c => c.name).includes("personnalise")}
                  )}
        >
          <Text className="!font-Fredoka !font-semibold" data-testid="product-title">
            {product.title}
          </Text>
          <div className="flex items-center gap-x-2">
            {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
