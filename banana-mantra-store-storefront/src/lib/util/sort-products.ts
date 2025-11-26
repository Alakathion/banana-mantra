import { HttpTypes } from "@medusajs/types"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

interface MinPricedProduct extends HttpTypes.StoreProduct {
  _minPrice?: number
}

/**
 * Helper function to sort products by price until the store API supports sorting by price
 * @param products
 * @param sortBy
 * @returns products sorted by price
 */
export function sortProducts(
  products: HttpTypes.StoreProduct[],
  sortBy: SortOptions
): HttpTypes.StoreProduct[] {
  let sortedProducts = products as MinPricedProduct[]
  if (sortBy === "accessoires") {
    sortedProducts = products.filter((product)=>{
      return product.categories?.map(c => c.name).includes("accessoires")
    })
  }
  if (sortBy === "banane_mures") {
    sortedProducts = products.filter((product)=>{
      return product.categories?.map(c => c.name).includes("banane_mures")
    })
  }
  if (sortBy === "banane_bay") {
    sortedProducts = products.filter((product)=>{
      return product.categories?.map(c => c.name).includes("banane_baby")
    })
  }
  if (sortBy === "personnalise") {
    sortedProducts = products.filter((product)=>{
      return product.categories?.map(c => c.name).includes("personnalise")
    })
  }

  return sortedProducts
}
