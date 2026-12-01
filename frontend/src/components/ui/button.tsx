
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger'
}

export default function Button({
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-primary text-white hover:bg-primary-hover',
    secondary: 'border border-border bg-white text-heading hover:bg-slate-50',
    danger: 'bg-danger text-white hover:bg-red-700',
  }

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2
        rounded-lg px-4 py-2.5 text-sm font-medium
        transition-colors focus-visible:outline-2
        focus-visible:outline-offset-2 focus-visible:outline-primary
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
