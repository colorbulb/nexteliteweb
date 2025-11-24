import { forwardRef } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

// Input Component
export const Input = forwardRef(({
  label,
  error,
  success,
  icon: Icon,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Icon className="h-5 w-5" />
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 glass border rounded-lg text-white
            ${Icon ? 'pl-10' : ''}
            ${error ? 'border-red-500 focus:ring-red-500' : success ? 'border-success-500 focus:ring-success-500' : 'border-white/20 focus:ring-primary-500'}
            focus:outline-none focus:ring-2 transition-all
            ${className}
          `}
          {...props}
        />
        {error && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <AlertCircle className="h-5 w-5 text-red-500" />
          </div>
        )}
        {success && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <CheckCircle className="h-5 w-5 text-success-500" />
          </div>
        )}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
})

// Textarea Component
export const Textarea = forwardRef(({
  label,
  error,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={`
          w-full px-4 py-3 glass border rounded-lg text-white
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:ring-primary-500'}
          focus:outline-none focus:ring-2 transition-all resize-none
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
})

// Select Component
export const Select = forwardRef(({
  label,
  error,
  options,
  placeholder,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <select
        ref={ref}
        className={`
          w-full px-4 py-3 glass border rounded-lg text-white
          ${error ? 'border-red-500 focus:ring-red-500' : 'border-white/20 focus:ring-primary-500'}
          focus:outline-none focus:ring-2 transition-all
          bg-transparent
          ${className}
        `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>{placeholder}</option>
        )}
        {options?.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-gray-800"
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
})

// Checkbox Component
export const Checkbox = forwardRef(({
  label,
  error,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      <label className="flex items-center space-x-3 cursor-pointer">
        <input
          ref={ref}
          type="checkbox"
          className={`
            w-4 h-4 text-primary-600 bg-transparent border-white/20 rounded
            focus:ring-primary-500 focus:ring-2
            ${error ? 'border-red-500' : ''}
            ${className}
          `}
          {...props}
        />
        {label && (
          <span className="text-sm text-gray-300">{label}</span>
        )}
      </label>
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
})

// Radio Component
export const Radio = forwardRef(({
  label,
  options,
  error,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-300 mb-2">
          {label}
        </label>
      )}
      <div className="space-y-2">
        {options?.map((option) => (
          <label key={option.value} className="flex items-center space-x-3 cursor-pointer">
            <input
              ref={ref}
              type="radio"
              value={option.value}
              className={`
                w-4 h-4 text-primary-600 bg-transparent border-white/20
                focus:ring-primary-500 focus:ring-2
                ${error ? 'border-red-500' : ''}
                ${className}
              `}
              {...props}
            />
            <span className="text-sm text-gray-300">{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'
Textarea.displayName = 'Textarea'
Select.displayName = 'Select'
Checkbox.displayName = 'Checkbox'
Radio.displayName = 'Radio'

