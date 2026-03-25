import { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'saffron' | 'green' | 'amber'
}

export default function Card({
  children,
  className,
  variant = 'default',
  ...props
}: CardProps) {
  const variants = {
    default: 'bg-white border border-stone-200',
    saffron: 'bg-saffron-light border border-orange-200',
    green: 'bg-india-green-light border border-green-200',
    amber: 'bg-amber-50 border border-amber-200',
  }

  return (
    <div
      className={cn(
        'rounded-2xl p-4',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
