import React from 'react'
import { cn } from '@/lib/cn'

export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps {
  id?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  loading?: boolean
  variant?: InputVariant
  size?: InputSize
  type?: React.HTMLInputTypeAttribute
  className?: string
  allowClear?: boolean
  allowPasswordToggle?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(function InputField({
  id,
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  className,
  allowClear,
  allowPasswordToggle,
  leftIcon,
  rightIcon,
}, ref) {
  const [internalType, setInternalType] = React.useState(type)

  React.useEffect(() => setInternalType(type), [type])

  const describedById = React.useId()
  const hasError = Boolean(errorMessage) || invalid
  const showPasswordToggle = allowPasswordToggle && type === 'password'
  const showClear = allowClear && !!value && !disabled

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </label>
      )}

      <div
        className={cn(
          'relative flex items-center rounded-xl',
          hasError ? 'ring-2 ring-red-500' : '',
        )}
      >
        {leftIcon && <span className="absolute left-3">{leftIcon}</span>}

        <input
          ref={ref}
          id={id}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={describedById}
          type={internalType}
          className={cn(
            'input-base',
            variant === 'filled' && 'input-filled',
            variant === 'outlined' && 'input-outlined',
            variant === 'ghost' && 'input-ghost',
            size === 'sm' && 'input-sm',
            size === 'md' && 'input-md',
            size === 'lg' && 'input-lg',
            leftIcon && 'pl-10',
            (rightIcon || showClear || showPasswordToggle || loading) && 'pr-10',
            hasError ? 'border-red-500 focus:ring-red-500' : '',
            className
          )}
        />

        {loading && (
          <span aria-live="polite" aria-busy="true" role="status" className="absolute right-3">
            <span className="spinner" />
          </span>
        )}

        {!loading && showClear && (
          <button
            type="button"
            aria-label="Clear input"
            className="absolute right-3 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
            onClick={() => {
              // fire synthetic event for controlled pattern
              const event = Object.assign(new Event('input', { bubbles: true }), {
                target: { value: '' }
              })
              // @ts-expect-error - dispatching custom event to satisfy onChange
              onChange?.(event)
            }}
          >
            ×
          </button>
        )}

        {!loading && showPasswordToggle && (
          <button
            type="button"
            aria-label={internalType === 'password' ? 'Show password' : 'Hide password'}
            className="absolute right-3 text-gray-500 hover:text-gray-700 dark:text-gray-300 dark:hover:text-white"
            onClick={() => setInternalType((t) => (t === 'password' ? 'text' : 'password'))}
          >
            {internalType === 'password' ? '👁️' : '🙈'}
          </button>
        )}

        {!loading && rightIcon && <span className="absolute right-3">{rightIcon}</span>}
      </div>

      <div id={describedById} className="mt-1 text-sm">
        {hasError ? (
          <p className="text-red-600">{errorMessage}</p>
        ) : helperText ? (
          <p className="text-gray-500 dark:text-gray-400">{helperText}</p>
        ) : null}
      </div>
    </div>
  )
})
