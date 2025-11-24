import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, BookOpen, Target, Heart, Lightbulb, Brain, MessageSquare, Sparkles } from 'lucide-react'

import { useState, useEffect } from 'react'
import { getSiteContent } from '../lib/siteContent'

const iconMap = {
  Users,
  Award,
  Target,
  BookOpen,
  Heart,
  Lightbulb,
  Brain,
  MessageSquare,
  Sparkles,
}

export default function About() {
  const [content, setContent] = useState(null)

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    const siteContent = await getSiteContent()
    setContent(siteContent?.about)
  }

  const defaultStats = [
    { value: '500+', label: 'Students', icon: 'Users' },
    { value: '50+', label: 'Teachers', icon: 'Award' },
    { value: '98%', label: 'Success Rate', icon: 'Target' },
    { value: '10+', label: 'Years Experience', icon: 'BookOpen' },
  ]

  const defaultValues = [
    { icon: 'Heart', title: 'Passion', description: 'We are passionate about education and student success' },
    { icon: 'Lightbulb', title: 'Innovation', description: 'Constantly evolving our teaching methods' },
    { icon: 'Target', title: 'Excellence', description: 'Striving for excellence in everything we do' },
    { icon: 'Users', title: 'Community', description: 'Building a strong learning community' },
  ]

  const stats = Array.isArray(content?.stats) && content.stats.length > 0 ? content.stats : defaultStats
  const values = Array.isArray(content?.values) && content.values.length > 0 ? content.values : defaultValues

  return (
    <div className="min-h-screen pt-20 relative">
      {content?.backgroundImage && (
        <div 
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${content.backgroundImage})`,
            opacity: 0.3
          }}
        />
      )}
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20 px-4"
      >
        <motion.h1
          className="text-6xl md:text-7xl font-bold mb-6"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          {content?.heroTitle || 'About'} <span className="text-gradient">NextElite</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-gray-400 max-w-3xl mx-auto"
        >
          {content?.heroSubtitle || 'Empowering minds, shaping futures through excellence in education'}
        </motion.p>
      </motion.section>

      {/* Stats */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = iconMap[stat.icon] || Users
              return (
                <StatCard key={index} stat={stat} index={index} Icon={Icon} />
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12 text-center"
          >
            <h2 className="text-4xl font-bold mb-6 text-gradient">{content?.title || 'Our Mission'}</h2>
            <p className="text-xl text-gray-300 leading-relaxed">
              {content?.mission || 'To provide exceptional education that empowers students to reach their full potential. We believe in creating a nurturing learning environment where every student can thrive and excel in their chosen path.'}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Our <span className="text-gradient">Values</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = iconMap[value.icon] || Heart
              return (
                <ValueCard key={index} value={value} index={index} Icon={Icon} />
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

function StatCard({ stat, index, Icon }) {
  const [ref, inView] = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.1, type: "spring" }}
      whileHover={{ y: -10, scale: 1.05 }}
      className="glass rounded-2xl p-8 text-center"
    >
      <motion.div
        animate={{ rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
        className="inline-block mb-4"
      >
        <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
          <Icon className="h-8 w-8 text-white" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
        className="text-4xl font-bold text-gradient mb-2"
      >
        {stat.value}
      </motion.div>
      <div className="text-gray-400">{stat.label}</div>
    </motion.div>
  )
}

function ValueCard({ value, index, Icon }) {
  const [ref, inView] = useInView({ triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10 }}
      className="glass rounded-2xl p-8 text-center group"
    >
      <motion.div
        whileHover={{ rotate: 360, scale: 1.1 }}
        transition={{ duration: 0.5 }}
        className="inline-block mb-6"
      >
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary-500/50 transition-shadow">
          <Icon className="h-10 w-10 text-white" />
        </div>
      </motion.div>
      <h3 className="text-2xl font-bold mb-3 text-white">{value.title}</h3>
      <p className="text-gray-400">{value.description}</p>
    </motion.div>
  )
}

