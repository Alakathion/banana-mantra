"use client"

import FilterRadioGroup from "@modules/common/components/filter-radio-group"

export type SortOptions = "banane_mures" | "banane_bay" | "accessoires" | "personnalise" | "all"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: SortOptions) => void
  "data-testid"?: string
}

const sortOptions = [
  {
    value:"all",
    label: "Toutes nos Bananes"
  },
  {
    value: "banane_mures",
    label: "Bananes Mûres"
  },
  {
    value: "banane_bay",
    label: "Babies bananes"
  },
  {
    value: "accessoires",
    label: "Accessoires"
  },
  {
    value: "personnalise",
    label:"Sur Mesure"
  }
];

const SortProducts = ({
  "data-testid": dataTestId,
  sortBy,
  setQueryParams,
}: SortProductsProps) => {

  const handleChange = (value: SortOptions) => {
    setQueryParams("sortBy", value)
  }

  return (
    <FilterRadioGroup 
      title=""
      items={sortOptions}
      value={sortBy}
      handleChange={handleChange}
      data-testid={dataTestId}
    />
  )
}

export default SortProducts
