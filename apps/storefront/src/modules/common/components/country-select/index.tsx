import { forwardRef, useImperativeHandle, useMemo, useRef } from "react"
import { HttpTypes } from "@medusajs/types"

type CountrySelectProps = Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "placeholder"
> & {
  region?: HttpTypes.StoreRegion
  "data-testid"?: string
}

const CountrySelect = forwardRef<HTMLSelectElement, CountrySelectProps>(
  ({ placeholder = "Country", region, defaultValue, ...props }, ref) => {
    const innerRef = useRef<HTMLSelectElement>(null)

    useImperativeHandle(ref, () => innerRef.current!)

    const countryOptions = useMemo(() => {
      if (!region) {
        return []
      }

      return region.countries?.map((country) => ({
        value: country.iso_2,
        label: country.display_name,
      }))
    }, [region])

    return (
      <div className="flex flex-col w-full">
        <div className="flex relative z-0 w-full txt-compact-medium">
          <select
            ref={innerRef}
            defaultValue={defaultValue}
            className="pt-4 pb-1 block w-full h-11 px-4 mt-0 bg-paper border-2 rounded-none appearance-none focus:outline-none focus:ring-2 focus:ring-brandred border-ink"
            {...props}
          >
            <option value="" disabled hidden></option>
            {countryOptions?.map(({ value, label }, index) => (
              <option key={index} value={value}>
                {label}
              </option>
            ))}
          </select>
          <label
            htmlFor={props.name}
            className="flex items-center justify-center mx-3 px-1 transition-all absolute duration-300 top-3 -z-1 origin-0 text-ink/70"
          >
            {placeholder}
            {props.required && <span className="text-brandred">*</span>}
          </label>
        </div>
      </div>
    )
  }
)

CountrySelect.displayName = "CountrySelect"

export default CountrySelect
