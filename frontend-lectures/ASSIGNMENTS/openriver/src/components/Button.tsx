import React from 'react'

type ButtonProps = {
  label: string
  onClick: () => void
  disabled?: boolean
  variant?: 'primary' | 'secondary'
}

const variantClasses: Record<NonNullable<ButtonProps['variant']>, string> = {
  primary:
    'bg-gradient-to-r from-river-500 to-river-700 text-white shadow-lg shadow-river-500/25 hover:from-river-400 hover:to-river-600',
  secondary:
    'border border-river-200 bg-white text-river-700 hover:bg-river-50 dark:border-slate-700 dark:bg-slate-800 dark:text-river-300 dark:hover:bg-slate-700',
}

const Button = ({ label, onClick, disabled, variant = 'primary' }: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none ${variantClasses[variant]}`}
    >
      {label}
    </button>
  )
}

export default Button
