import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"
import React from "react"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
  "data-testid"?: string
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = (option.values ?? []).map((v) => v.value)

  return (
    <>




    <div className={`size-selection`}>
  <div className="d-flex justify-content-between align-items-center mb-4">
    <div className="size_options_text">
      <h3 className="size-title">Select {title}</h3>

      <div className="size-options">
        {(option.values ?? []).map((v) => {
          const isSelected = v.value === current
          return (
            <div
              key={v.value}
              className={clx("size-option", {
                selected: isSelected,
                disabled: disabled,
              })}
              onClick={() => !disabled && updateOption(option.id, v.value)}
              style={{ cursor: disabled ? "not-allowed" : "pointer" }}
            >
              {v.value}
            </div>
          )
        })}
      </div>
    </div>

    {/* <div className="size-guide">
      <span>{title} Guide</span>
      <div className="guide-line"></div>
    </div> */}
  </div>
</div>

</>
  )
}

export default OptionSelect
