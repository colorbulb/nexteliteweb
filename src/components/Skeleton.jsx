import { motion } from 'framer-motion'

export default function Skeleton({
  variant = 'text',
  width,
  height,
  className = '',
  count = 1,
}) {
  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
    card: 'rounded-2xl',
  }

  const baseClasses = `bg-gray-700 animate-pulse ${variants[variant]} ${className}`

  if (variant === 'card') {
    return (
      <div className="glass rounded-2xl p-6 space-y-4">
        <div className="h-6 bg-gray-700 rounded w-3/4 animate-pulse" />
        <div className="h-4 bg-gray-700 rounded w-full animate-pulse" />
        <div className="h-4 bg-gray-700 rounded w-5/6 animate-pulse" />
      </div>
    )
  }

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className={baseClasses}
          style={{
            width: width || '100%',
            height: height || (variant === 'circular' ? width : '1rem'),
          }}
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.1,
          }}
        />
      ))}
    </>
  )
}

