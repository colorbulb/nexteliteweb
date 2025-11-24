import { motion } from 'framer-motion'

export default function Card({
  title,
  description,
  image,
  icon: Icon,
  variant = 'default',
  hoverable = true,
  onClick,
  children,
  footer,
  className = '',
}) {
  const variants = {
    default: 'glass',
    elevated: 'glass shadow-2xl',
    outlined: 'glass border-2 border-primary-500/30',
    filled: 'bg-primary-500/10 border border-primary-500/20',
  }

  return (
    <motion.div
      whileHover={hoverable ? { y: -5, scale: 1.02 } : {}}
      whileTap={hoverable ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`
        ${variants[variant]} rounded-2xl overflow-hidden
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={{ willChange: hoverable ? 'transform' : 'auto' }}
    >
      {image && (
        <div className="relative h-48 overflow-hidden">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      
      <div className="p-6">
        {Icon && (
          <div className="mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <Icon className="h-6 w-6 text-white" />
            </div>
          </div>
        )}
        
        {title && (
          <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        )}
        
        {description && (
          <p className="text-gray-400 mb-4">{description}</p>
        )}
        
        {children}
      </div>
      
      {footer && (
        <div className="px-6 py-4 border-t border-white/10 bg-white/5">
          {footer}
        </div>
      )}
    </motion.div>
  )
}

