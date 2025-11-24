import { motion } from 'framer-motion'
import { useLanguage } from '../contexts/LanguageContext'

export default function PageTemplate({ sections = [] }) {
  const { lang } = useLanguage()

  const getLocalized = (obj) => {
    if (typeof obj === 'object' && obj !== null && (obj.en || obj.zh)) {
      return obj[lang] || obj.en || obj.zh
    }
    return obj
  }

  return (
    <div className="min-h-screen pt-20 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {sections.map((section, index) => {
          const isEven = index % 2 === 0
          const imageLeft = section.layout === 'image-left' || (section.layout === 'alternate' && isEven)
          const imageRight = section.layout === 'image-right' || (section.layout === 'alternate' && !isEven)

          return (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`mb-16 ${section.className || ''}`}
            >
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                imageRight ? 'lg:grid-flow-dense' : ''
              }`}>
                {/* Image */}
                {(section.image || section.video) && (
                  <motion.div
                    initial={{ opacity: 0, x: imageLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                    className={`${imageRight ? 'lg:col-start-2' : ''}`}
                  >
                    <div className="glass rounded-3xl overflow-hidden">
                      {section.video ? (
                        <video
                          src={section.video}
                          controls
                          className="w-full h-auto"
                          poster={section.image}
                        />
                      ) : section.image ? (
                        <img
                          src={section.image}
                          alt={getLocalized(section.title)}
                          className="w-full h-auto object-cover"
                        />
                      ) : null}
                    </div>
                  </motion.div>
                )}

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: imageLeft ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                  className={`${imageRight ? 'lg:col-start-1 lg:row-start-1' : ''}`}
                >
                  <div className="glass rounded-3xl p-8 lg:p-12">
                    {section.title && (
                      <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                        <span className="text-gradient">{getLocalized(section.title)}</span>
                      </h2>
                    )}
                    {section.subtitle && (
                      <p className="text-xl text-primary-400 mb-6">
                        {getLocalized(section.subtitle)}
                      </p>
                    )}
                    {section.content && (
                      <div
                        className="prose prose-invert max-w-none text-gray-300"
                        dangerouslySetInnerHTML={{ __html: getLocalized(section.content) }}
                      />
                    )}
                    {section.text && (
                      <p className="text-lg text-gray-300 leading-relaxed">
                        {getLocalized(section.text)}
                      </p>
                    )}
                    {section.items && section.items.length > 0 && (
                      <ul className="space-y-4 mt-6">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start space-x-3">
                            <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 flex-shrink-0" />
                            <span className="text-gray-300">{getLocalized(item)}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.section>
          )
        })}
      </div>
    </div>
  )
}

