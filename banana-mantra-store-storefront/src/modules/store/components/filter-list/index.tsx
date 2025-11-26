"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback } from "react"

import FilterProducts from "./filter-products"

type FilterListProps = {
  filterBy: string
  search?: boolean
  'data-testid'?: string
}

const FilterList = ({ filterBy, 'data-testid': dataTestId }: FilterListProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)

      return params.toString()
    },
    [searchParams]
  )

  const setQueryParams = (name: string, value: string) => {
    console.log(name)
    console.log(value)
    const query = createQueryString(name, value)
    router.push(`${pathname}?${query}`)
  }

  return (
    <div className="flex small:flex-row w-full">
      <FilterProducts filterBy={filterBy} setQueryParams={setQueryParams} data-testid={dataTestId} />
    </div>
  )
}

export default FilterList
