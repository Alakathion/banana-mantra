import { Suspense } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import FilterList from "@modules/store/components/filter-list"

import PaginatedProducts from "./paginated-products"

const StoreTemplate = ({
  sortBy,
  filterBy,
  page,
  countryCode,
}: {
  sortBy?: SortOptions
  filterBy?:string
  page?: string
  countryCode: string
}) => {
  const pageNumber = page ? parseInt(page) : 1
  const sort = sortBy || "all"
  const filter = filterBy || "all"
  let sortTitle = 'Toute la';
  if(sort === 'accessoires') {
    sortTitle = 'Accessoires'
  } else if (sort == 'banane_bay') {
    sortTitle = 'Babies Bananes'
  } else if (sort === 'banane_mures') {
    sortTitle = 'Bananes Mûres'
  } else if (sort === 'personnalise') {
    sortTitle = 'Sur Mesure'
  }

  console.log(filter)
  console.log(sort)

  return (
    <div
      className="small:flex-row small:items-start py-6 content-container bg-gradient-to-r from-yellow-100 to-pink-100 max-w-none pl-10 pr-10 "
      data-testid="category-container"
    >
      <RefinementList sortBy={sort} />
      <div className="bg-white p-10 rounded-xl ml-20 mr-20 shadow-md shadow-black/100">
        <div className="mb-8 text-2xl-semi text-center font-Fredoka !font-semibold">
          <h1 data-testid="store-page-title ">{sortTitle} Collection</h1>
        </div>

       <FilterList filterBy={filter} />
        
        <Suspense fallback={<SkeletonProductGrid />}>
          <PaginatedProducts
            sortBy={sort}
            page={pageNumber}
            countryCode={countryCode}
          />
        </Suspense>
      </div>
    </div>
  )
}

export default StoreTemplate
