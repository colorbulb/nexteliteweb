import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  icon: Icon,
  onDismiss,
  className = '',
}) {
  const variants = {
    default: 'bg-primary-500/20 text-primary-400 border-primary-500/30',
    success: 'bg-success-500/20 text-success-400 border-success-500/30',
    accent: 'bg-accent-500/20 text-accent-400 border-accent-500/30',
    gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  }

  const sizes = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-1.5',
    lg: 'text-base px-4 py-2',
  }

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className={`
        inline-flex items-center space-x-1.5 rounded-full border
        ${variants[variant]} ${sizes[size]} ${className}
      `}
    >
      {Icon && <Icon className="h-3 w-3" />}
      <span>{children}</span>
      {onDismiss && (
        <motion.button
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.8 }}
          onClick={onDismiss}
          className="ml-1 hover:opacity-70"
        >
          <X className="h-3 w-3" />
        </motion.button>
      )}
    </motion.span>
  )
}

