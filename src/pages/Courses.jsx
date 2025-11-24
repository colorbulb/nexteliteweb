import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, BookOpen, Users, Clock, Award, ArrowRight, Video } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getCourses } from '../lib/courses'
import { getSiteContent } from '../lib/siteContent'

export default function Courses() {
  const { translate, lang } = useLanguage()
  const [selectedLevel, setSelectedLevel] = useState(null)
  const [courses, setCourses] = useState([])
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCourses()
    loadContent()
  }, [])

  const loadCourses = async () => {
    try {
      const coursesList = await getCourses(true) // Only published courses
      setCourses(coursesList)
    } catch (error) {
      console.error('Error loading courses:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadContent = async () => {
    const siteContent = await getSiteContent()
    setContent(siteContent?.courses)
  }

  const defaultContent = {
    heroTitle: { en: 'Our Courses', zh: '我們的課程' },
    heroSubtitle: { en: 'Master logic and debate through structured courses', zh: '通過結構化課程掌握邏輯和辯論' },
    description: { en: 'Choose from our comprehensive range of courses designed to develop critical thinking and argumentation skills.', zh: '從我們全面的課程範圍中選擇，旨在培養批判性思維和論證技巧。' },
  }

  const coursesContent = content || defaultContent

  const getLocalized = (obj) => {
    if (typeof obj === 'object' && obj !== null && (obj.en || obj.zh)) {
      return obj[lang] || obj.en || obj.zh
    }
    return obj
  }

  // Get unique levels from courses
  const levels = Array.from(new Set(courses.map(c => c.level).filter(Boolean)))

  return (
    <div className="min-h-screen pt-20 pb-20 px-4 relative">
      {coursesContent?.backgroundImage && (
        <div 
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${coursesContent.backgroundImage})`,
            opacity: 0.3
          }}
        />
      )}
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">{getLocalized(coursesContent.heroTitle)}</span>
          </h1>
          <p className="text-xl text-gray-400 mb-2">
            {getLocalized(coursesContent.heroSubtitle)}
          </p>
          <p className="text-lg text-gray-500">
            {getLocalized(coursesContent.description)}
          </p>
        </motion.div>

        {/* Level Dropdown */}
        {levels.length > 0 && (
          <div className="mb-8">
            <div className="glass rounded-2xl p-2 inline-block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedLevel(null)}
                className={`px-6 py-3 rounded-xl mx-1 transition-all ${
                  selectedLevel === null
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {lang === 'en' ? 'All Courses' : '所有課程'}
              </motion.button>
              {levels.map((level) => (
                <motion.button
                  key={level}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedLevel(selectedLevel === level ? null : level)}
                  className={`px-6 py-3 rounded-xl mx-1 transition-all ${
                    selectedLevel === level
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {level}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Courses Grid */}
        {loading ? (
          <div className="text-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"
            />
          </div>
        ) : courses.length > 0 ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedLevel || 'all'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {courses
                .filter((course) => !selectedLevel || course.level === selectedLevel)
                .map((course, index) => (
                  <CourseCard key={course.id} course={course} index={index} />
                ))}
            </motion.div>
          </AnimatePresence>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 glass rounded-2xl"
          >
            <BookOpen className="h-16 w-16 text-primary-400 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              {lang === 'en' ? 'No courses available yet.' : '暫無課程。'}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}

function CourseCard({ course, index }) {
  const { lang } = useLanguage()
  const getLocalized = (obj) => {
    if (typeof obj === 'object' && obj !== null && (obj.en || obj.zh)) {
      return obj[lang] || obj.en || obj.zh
    }
    return obj
  }

  const title = getLocalized(course.title)
  const description = getLocalized(course.description)
  const duration = getLocalized(course.duration)
  
  // Strip HTML tags for preview
  const stripHtml = (html) => {
    if (!html) return ''
    const tmp = document.createElement('DIV')
    tmp.innerHTML = html
    return tmp.textContent || tmp.innerText || ''
  }
  const descriptionText = typeof description === 'string' && description.includes('<') 
    ? stripHtml(description) 
    : description

  return (
    <Link to={`/courses/${course.slug || course.id}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        whileHover={{ y: -10, scale: 1.02 }}
        className="glass rounded-2xl overflow-hidden cursor-pointer group h-full"
      >
        {course.image && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={course.image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            {course.video && (
              <div className="absolute top-2 right-2">
                <div className="px-2 py-1 bg-primary-500/80 rounded text-xs text-white flex items-center space-x-1">
                  <Video className="h-3 w-3" />
                  <span>Video</span>
                </div>
              </div>
            )}
          </div>
        )}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-full text-sm font-semibold">
              {course.level}
            </span>
            <BookOpen className="h-6 w-6 text-primary-400 group-hover:rotate-12 transition-transform" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
            {title}
          </h3>
          <p className="text-gray-400 mb-4 line-clamp-3">{descriptionText}</p>
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              {duration && (
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{duration}</span>
                </div>
              )}
              {course.students > 0 && (
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{course.students}+</span>
                </div>
              )}
            </div>
            <ArrowRight className="h-5 w-5 text-primary-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </Link>
  )
}

