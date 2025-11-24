import { motion } from 'framer-motion'
import { BookOpen, CheckCircle, Lock, Play } from 'lucide-react'

export default function CurriculumPath({
  modules,
  currentModule = 0,
  onModuleClick,
}) {
  return (
    <div className="space-y-6">
      {modules.map((module, index) => {
        const isCompleted = index < currentModule
        const isCurrent = index === currentModule
        const isLocked = index > currentModule

        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={!isLocked ? { x: 5 } : {}}
            onClick={() => !isLocked && onModuleClick?.(index)}
            className={`
              glass rounded-2xl p-6 cursor-pointer transition-all
              ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/10'}
              ${isCurrent ? 'ring-2 ring-primary-500' : ''}
            `}
          >
            <div className="flex items-start space-x-4">
              <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
                ${isCompleted
                  ? 'bg-success-500'
                  : isCurrent
                  ? 'bg-primary-500'
                  : 'bg-gray-700'
                }
              `}>
                {isCompleted ? (
                  <CheckCircle className="h-6 w-6 text-white" />
                ) : isCurrent ? (
                  <Play className="h-6 w-6 text-white" />
                ) : isLocked ? (
                  <Lock className="h-6 w-6 text-white" />
                ) : (
                  <BookOpen className="h-6 w-6 text-white" />
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <span className="text-sm text-primary-400 font-semibold">
                      Module {index + 1}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">
                      {module.title}
                    </h3>
                  </div>
                  {module.duration && (
                    <span className="text-sm text-gray-400">
                      {module.duration}
                    </span>
                  )}
                </div>

                {module.description && (
                  <p className="text-gray-400 mb-3">{module.description}</p>
                )}

                {module.lessons && module.lessons.length > 0 && (
                  <div className="space-y-2">
                    {module.lessons.map((lesson, lessonIndex) => (
                      <div
                        key={lessonIndex}
                        className="flex items-center space-x-2 text-sm text-gray-500"
                      >
                        <div className={`
                          w-1.5 h-1.5 rounded-full
                          ${isCompleted || (isCurrent && lessonIndex === 0)
                            ? 'bg-success-400'
                            : 'bg-gray-600'
                          }
                        `} />
                        <span>{lesson}</span>
                      </div>
                    ))}
                  </div>
                )}

                {module.progress !== undefined && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-400 mb-1">
                      <span>Progress</span>
                      <span>{module.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-primary-500 to-primary-600"
                        initial={{ width: 0 }}
                        animate={{ width: `${module.progress}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

