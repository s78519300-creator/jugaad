'use client'

import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-')

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-stone-700 font-noto"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-xl border border-stone-200 bg-white px-4 py-3',
              'font-noto text-base text-stone-900 placeholder:text-stone-400',
              'outline-none transition-all duration-150',
              'focus:border-saffron-500 focus:ring-2 focus:ring-saffron-500/20',
              'disabled:cursor-not-allowed disabled:opacity-50',
              error && 'border-red-400 focus:border-red-400 focus:ring-red-400/20',
              leftIcon && 'pl-10',
              className
            )}
            {...props}
          />
        </div>

        {error && (
          <p className="text-xs text-red-500 font-noto">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs text-stone-400 font-noto">{hint}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'

export default Input
