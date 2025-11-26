"use client"

import { listCollections } from "@lib/data/collections"
import { StoreCollection } from "@medusajs/types"
import FilterRadioGroup from "@modules/common/components/filter-radio-group"
import { useEffect, useState } from "react"

type FilterProductsProps = {
  filterBy: string
  setQueryParams: (name: string, value: string) => void
  "data-testid"?: string
}
const FilterProducts = ({
  "data-testid": dataTestId,
  filterBy,
  setQueryParams,
}: FilterProductsProps) => {


  const [filterOptions, setFilterOptions] = useState<StoreCollection[]>([])

  useEffect(() => {
    const fetchOptions = async () => {
        const { collections } = await listCollections()
        setFilterOptions(collections)
    }
    fetchOptions()
  }, [])


  const handleChange = (value: string) => {
    console.log(value)
    setQueryParams("filterBy", value)
  }

  return (
    <FilterRadioGroup 
      title=""
      items={filterOptions.map(c => ({
        label: c.title,
        value: c.title
        }))}
      value={filterBy}
      handleChange={handleChange}
      data-testid={dataTestId}
    />
  )
}

export default FilterProducts
