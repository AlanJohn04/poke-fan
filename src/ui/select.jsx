"use client"

import React, { useState, useRef, useEffect } from "react"
import { ChevronDown, Check } from "lucide-react"

// Context to share state between subcomponents
const SelectContext = React.createContext(null)

export const Select = ({ value, onValueChange, children, disabled = false }) => {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (triggerRef.current && !triggerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <SelectContext.Provider value={{ value, onValueChange, isOpen, setIsOpen, triggerRef, disabled }}>
      <div className="relative w-full">{children}</div>
    </SelectContext.Provider>
  )
}

export const SelectTrigger = ({ children, className = "" }) => {
  const { isOpen, setIsOpen, disabled, triggerRef } = React.useContext(SelectContext)

  return (
    <button
      type="button"
      ref={triggerRef}
      onClick={() => !disabled && setIsOpen(!isOpen)}
      disabled={disabled}
      className={`
        w-full px-4 py-3 text-left bg-white border rounded-xl
        flex items-center justify-between
        transition-all duration-200
        ${disabled ? "bg-gray-50 text-gray-400 cursor-not-allowed" : "hover:border-gray-300 focus:outline-none focus:ring-2"}
        ${isOpen ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-200 focus:border-blue-500 focus:ring-blue-200"}
        ${className}
      `}
    >
      {children}
      <ChevronDown
        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
      />
    </button>
  )
}

export const SelectValue = ({ placeholder }) => {
  const { value } = React.useContext(SelectContext)

  return (
    <span className={value ? "text-gray-900" : "text-gray-500"}>
      {value || placeholder || "Select an option..."}
    </span>
  )
}

export const SelectContent = ({ children }) => {
  const { isOpen } = React.useContext(SelectContext)

  if (!isOpen) return null
  return (
    <div className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-auto">
      {children}
    </div>
  )
}

export const SelectItem = ({ value, children }) => {
  const { value: selected, onValueChange, setIsOpen } = React.useContext(SelectContext)

  const handleClick = () => {
    onValueChange?.(value)
    setIsOpen(false)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`
        w-full px-4 py-3 text-left hover:bg-gray-50 
        flex items-center justify-between
        transition-colors duration-150
        ${selected === value ? "bg-blue-50 text-blue-600" : "text-gray-900"}
        first:rounded-t-xl last:rounded-b-xl
      `}
    >
      <span>{children}</span>
      {selected === value && <Check className="w-4 h-4 text-blue-600" />}
    </button>
  )
}
