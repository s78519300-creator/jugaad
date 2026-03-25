import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'green' | 'blue' | 'amber' | 'red' | 'saffron' | 'gray'
}

export default function Badge({
  children,
  className,
  variant = 'gray',
  ...props
}: BadgeProps) {
  const variants = {
    green: 'bg-india-green-light text-india-green',
    blue: 'bg-blue-50 text-blue-700',
    amber: 'bg-amber-50 text-amber-800',
    red: 'bg-red-50 text-red-600',
    saffron: 'bg-saffron-light text-saffron-700',
    gray: 'bg-stone-100 text-stone-600',
  }

  return (
    <span
      className={cn(
        'inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold font-baloo',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
