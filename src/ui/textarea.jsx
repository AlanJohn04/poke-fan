"use client"

import { forwardRef } from "react"

export const Textarea = forwardRef(
  (
    {
      className = "",
      error = false,
      rows = 4,
      placeholder = "",
      value,
      onChange,
      disabled = false,
      maxLength,
      showCount = false,
      resize = true,
      ...props
    },
    ref,
  ) => {
    const handleChange = (e) => {
      if (maxLength && e.target.value.length > maxLength) {
        return
      }
      onChange?.(e)
    }

    return (
      <div className="relative">
        <textarea
          ref={ref}
          rows={rows}
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`
          w-full px-4 py-3 bg-white border rounded-xl
          transition-all duration-200
          placeholder:text-gray-500
          ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-200"
              : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"
          }
          ${
            disabled
              ? "bg-gray-50 text-gray-400 cursor-not-allowed"
              : "hover:border-gray-300 focus:outline-none focus:ring-2"
          }
          ${!resize ? "resize-none" : "resize-y"}
          ${className}
        `}
          {...props}
        />

        {showCount && maxLength && (
          <div className="absolute bottom-2 right-3 text-xs text-gray-400">
            {value?.length || 0}/{maxLength}
          </div>
        )}
      </div>
    )
  },
)

Textarea.displayName = "Textarea"

export default Textarea
