import { motion } from 'framer-motion'
import { CheckCircle, Circle } from 'lucide-react'

export default function Timeline({
  items,
  orientation = 'vertical',
  variant = 'default',
}) {
  if (orientation === 'horizontal') {
    return (
      <div className="relative">
        <div className="absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-500 to-primary-600" />
        <div className="relative flex justify-between">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center z-10
                ${item.completed
                  ? 'bg-success-500'
                  : item.active
                  ? 'bg-primary-500'
                  : 'bg-gray-700'
                }
              `}>
                {item.completed ? (
                  <CheckCircle className="h-6 w-6 text-white" />
                ) : item.icon ? (
                  <item.icon className="h-6 w-6 text-white" />
                ) : (
                  <Circle className="h-6 w-6 text-white" />
                )}
              </div>
              <div className="mt-4 text-center max-w-[150px]">
                <div className={`text-sm font-semibold mb-1 ${
                  item.completed ? 'text-success-400' : item.active ? 'text-primary-400' : 'text-gray-400'
                }`}>
                  {item.date}
                </div>
                <div className="text-white font-medium">{item.title}</div>
                {item.description && (
                  <div className="text-xs text-gray-400 mt-1">{item.description}</div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="relative">
      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-primary-600" />
      <div className="space-y-8">
        {items.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative flex items-start space-x-4"
          >
            <div className={`
              relative z-10 w-12 h-12 rounded-full flex items-center justify-center
              ${item.completed
                ? 'bg-success-500'
                : item.active
                ? 'bg-primary-500'
                : 'bg-gray-700'
              }
            `}>
              {item.completed ? (
                <CheckCircle className="h-6 w-6 text-white" />
              ) : item.icon ? (
                <item.icon className="h-6 w-6 text-white" />
              ) : (
                <Circle className="h-6 w-6 text-white" />
              )}
            </div>
            <div className="flex-1 pt-1">
              <div className={`text-sm font-semibold mb-1 ${
                item.completed ? 'text-success-400' : item.active ? 'text-primary-400' : 'text-gray-400'
              }`}>
                {item.date}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              {item.description && (
                <p className="text-gray-400">{item.description}</p>
              )}
              {item.content && (
                <div className="mt-3 glass rounded-lg p-4">
                  {item.content}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

