import { motion } from 'framer-motion'
import { CheckCircle, Circle, ArrowRight } from 'lucide-react'

export default function LearningPath({ steps, currentStep = 0 }) {
  return (
    <div className="relative">
      {/* Connection line */}
      <div className="absolute left-6 top-12 bottom-12 w-0.5 bg-gradient-to-b from-primary-500 to-primary-600" />
      
      <div className="space-y-8">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep
          const isCurrent = index === currentStep
          const isUpcoming = index > currentStep
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start space-x-4"
            >
              {/* Icon */}
              <div className="relative z-10">
                <motion.div
                  animate={isCurrent ? {
                    scale: [1, 1.2, 1],
                  } : {}}
                  transition={{ duration: 1, repeat: isCurrent ? Infinity : 0 }}
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    isCompleted
                      ? 'bg-success-500'
                      : isCurrent
                      ? 'bg-primary-500'
                      : 'bg-gray-700'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-6 w-6 text-white" />
                  ) : (
                    <Circle className="h-6 w-6 text-white" />
                  )}
                </motion.div>
              </div>
              
              {/* Content */}
              <div className="flex-1 pt-1">
                <div className={`text-sm font-semibold mb-1 ${
                  isCompleted ? 'text-success-400' : isCurrent ? 'text-primary-400' : 'text-gray-400'
                }`}>
                  Step {index + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 mb-3">{step.description}</p>
                {step.details && (
                  <ul className="space-y-1 text-sm text-gray-500">
                    {step.details.map((detail, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <ArrowRight className="h-4 w-4 text-primary-400 mt-0.5 flex-shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

