import { Label, RadioGroup, Text, clx } from "@medusajs/ui"

type FilterRadioGroupProps = {
  title: string
  items: {
    value: string
    label: string
  }[]
  value: any
  handleChange: (...args: any[]) => void
  "data-testid"?: string
}

const FilterRadioGroup = ({
  title,
  items,
  value,
  handleChange,
  "data-testid": dataTestId,
}: FilterRadioGroupProps) => {
  return (
    <div className="flex gap-x-3 flex-row gap-y-3 w-full">
      <RadioGroup data-testid={dataTestId} onValueChange={handleChange} className="flex flex-row justify-center w-full">
        {items?.map((i) => (
          <div
            key={i.value}
            className="flex gap-x-2 items-center"
          >
            <RadioGroup.Item
              checked={i.value === value}
              className="hidden peer"
              id={i.value}
              value={i.value}
            />
            <Label
              htmlFor={i.value}
              className={clx(
                "!text-compact-small !transform-none text-ui-fg-subtle hover:cursor-pointer bg-red-500 p-5 mb-10 rounded-full text-white shadow-md shadow-black/100 !font-Fredoka !font-semibold",
                { "bg-blue-500": i.value === "all"},
                { "bg-pink-500": i.value === "banane_mures"},
                { "bg-green-500": i.value === "banane_bay"},
                { "bg-orange-500": i.value === "accessoires"},
                { "bg-violet-500": i.value === "personnalise"},
                {
                  "ring-4 ring-white shadow-none": i.value === value,
                }
              )}
              data-testid="radio-label"
              data-active={i.value === value}
            >
              {i.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}

export default FilterRadioGroup
