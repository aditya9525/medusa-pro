import { Label } from "@medusajs/ui"
import React, { useEffect, useImperativeHandle, useState } from "react"
import clsx from "clsx"
import Eye from "@modules/common/icons/eye"
import EyeOff from "@modules/common/icons/eye-off"

type InputProps = Omit<
  Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
  "placeholder"
> & {
  label: string
  errors?: Record<string, unknown>
  touched?: Record<string, unknown>
  name: string
  topLabel?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ type, name, label, title, touched, required, topLabel, className, ...props }, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [inputType, setInputType] = useState(type)

    useEffect(() => {
      if (type === "password" && showPassword) {
        setInputType("text")
      }

      if (type === "password" && !showPassword) {
        setInputType("password")
      }
    }, [type, showPassword])

    useImperativeHandle(ref, () => inputRef.current!)

    return (
      <div className="globle-input flex flex-col w-full">

        <div className="flex flex-col gap-3 relative z-0 w-full txt-compact-medium">
          {/* <label className="input_lable" htmlFor={name}>{label}</label> */}
          <div className="input-container">
            <div className={clsx(type === "password" && "input-field")}>
              <input
                type={inputType}
                name={name}
                placeholder={title}
                required={required}
                {...props}
                ref={inputRef}
                className={clsx("w-full", className)}
              />
              {type === "password" && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-ui-fg-subtle px-4 focus:outline-none transition-all duration-150 outline-none focus:text-ui-fg-base"
                >
                  {showPassword ? <Eye /> : <EyeOff />}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }
)

Input.displayName = "Input"

export default Input