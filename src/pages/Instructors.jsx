import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Award, Mail, Linkedin, GraduationCap, BookOpen, Users } from 'lucide-react'
import { getSiteContent } from '../lib/siteContent'
import { useLanguage } from '../contexts/LanguageContext'

export default function Instructors() {
  const [content, setContent] = useState(null)
  const { lang } = useLanguage()

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    const siteContent = await getSiteContent()
    setContent(siteContent?.instructors)
  }

  const defaultContent = {
    heroTitle: { en: 'Our Instructors', zh: '我們的導師' },
    heroSubtitle: { en: 'Meet our expert educators', zh: '認識我們的專業教育工作者' },
    description: { en: 'Our team of experienced instructors is dedicated to helping you achieve your goals.', zh: '我們經驗豐富的導師團隊致力於幫助您實現目標。' },
    instructors: [],
  }

  const instructors = content || defaultContent

  const getLocalized = (obj) => {
    if (typeof obj === 'object' && obj !== null && (obj.en || obj.zh)) {
      return obj[lang] || obj.en || obj.zh
    }
    return obj
  }

  const instructorList = Array.isArray(instructors.instructors) ? instructors.instructors : []

  return (
    <div className="min-h-screen pt-20 pb-20 px-4 relative">
      {instructors?.backgroundImage && (
        <div 
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${instructors.backgroundImage})`,
            opacity: 0.3
          }}
        />
      )}
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">{getLocalized(instructors.heroTitle)}</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-4">
            {getLocalized(instructors.heroSubtitle)}
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {getLocalized(instructors.description)}
          </p>
        </motion.section>

        {/* Instructors Zigzag Pattern */}
        {instructorList.length > 0 ? (
          <div className="space-y-16">
            {instructorList.map((instructor, index) => {
              const isEven = index % 2 === 0
              const imageLeft = isEven
              
              return (
                <motion.section
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                    !imageLeft ? 'lg:grid-flow-dense' : ''
                  }`}>
                    {/* Image */}
                    <motion.div
                      initial={{ opacity: 0, x: imageLeft ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                      className={`${!imageLeft ? 'lg:col-start-2' : ''}`}
                    >
                      <div className="glass rounded-3xl overflow-hidden">
                        {instructor.image ? (
                          <img
                            src={instructor.image}
                            alt={getLocalized(instructor.name)}
                            className="w-full h-96 object-cover"
                          />
                        ) : (
                          <div className="w-full h-96 bg-gradient-to-br from-primary-500/20 to-primary-600/20 flex items-center justify-center">
                            <Users className="h-32 w-32 text-primary-400/50" />
                          </div>
                        )}
                      </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div
                      initial={{ opacity: 0, x: imageLeft ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                      className={`${!imageLeft ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                    >
                      <div className="glass rounded-3xl p-8 lg:p-12">
                        <h3 className="text-4xl font-bold text-white mb-3">
                          {getLocalized(instructor.name)}
                        </h3>
                        {instructor.title && (
                          <p className="text-xl text-primary-400 mb-6">
                            {getLocalized(instructor.title)}
                          </p>
                        )}
                        {instructor.bio && (
                          <p className="text-gray-300 text-lg leading-relaxed mb-6">
                            {getLocalized(instructor.bio)}
                          </p>
                        )}
                        
                        {instructor.qualifications && instructor.qualifications.length > 0 && (
                          <div className="mb-6">
                            <div className="flex items-center space-x-2 mb-3">
                              <GraduationCap className="h-5 w-5 text-primary-400" />
                              <span className="text-lg font-semibold text-gray-200">
                                {lang === 'en' ? 'Qualifications' : '資格'}
                              </span>
                            </div>
                            <ul className="space-y-2">
                              {instructor.qualifications.map((qual, i) => (
                                <li key={i} className="text-gray-400 flex items-center">
                                  <Award className="h-4 w-4 mr-3 text-primary-400 flex-shrink-0" />
                                  <span>{getLocalized(qual)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {instructor.specializations && instructor.specializations.length > 0 && (
                          <div className="mb-6">
                            <div className="flex items-center space-x-2 mb-3">
                              <BookOpen className="h-5 w-5 text-primary-400" />
                              <span className="text-lg font-semibold text-gray-200">
                                {lang === 'en' ? 'Specializations' : '專長'}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {instructor.specializations.map((spec, i) => (
                                <span
                                  key={i}
                                  className="px-3 py-1 bg-primary-500/20 text-primary-400 rounded-lg text-sm"
                                >
                                  {getLocalized(spec)}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center space-x-4 pt-6 border-t border-white/10">
                          {instructor.email && (
                            <motion.a
                              href={`mailto:${instructor.email}`}
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="text-gray-400 hover:text-primary-400 transition-colors"
                            >
                              <Mail className="h-6 w-6" />
                            </motion.a>
                          )}
                          {instructor.linkedin && (
                            <motion.a
                              href={instructor.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="text-gray-400 hover:text-primary-400 transition-colors"
                            >
                              <Linkedin className="h-6 w-6" />
                            </motion.a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.section>
              )
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <Users className="h-24 w-24 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 text-xl">
              {lang === 'en' ? 'No instructors available yet.' : '暫無導師資料。'}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

