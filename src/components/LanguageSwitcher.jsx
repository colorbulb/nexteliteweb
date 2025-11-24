import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Languages } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

export default function LanguageSwitcher() {
  const { lang, changeLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 glass rounded-lg hover:bg-white/10 transition-all"
      >
        <Languages className="h-4 w-4" />
        <span className="font-medium">{lang === 'en' ? 'EN' : '中文'}</span>
      </motion.button>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 right-0 glass rounded-lg overflow-hidden min-w-[120px] z-50"
          >
          <button
            onClick={() => {
              changeLanguage('en')
              setIsOpen(false)
            }}
            className={`w-full px-4 py-2 text-left hover:bg-white/10 transition-colors ${
              lang === 'en' ? 'bg-primary-500/20 text-primary-400' : 'text-white'
            }`}
          >
            English
          </button>
          <button
            onClick={() => {
              changeLanguage('zh')
              setIsOpen(false)
            }}
            className={`w-full px-4 py-2 text-left hover:bg-white/10 transition-colors ${
              lang === 'zh' ? 'bg-primary-500/20 text-primary-400' : 'text-white'
            }`}
          >
            繁體中文
          </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

