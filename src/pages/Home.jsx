import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Sparkles, Brain, MessageSquare, Users, Award, Play, Zap, Target } from 'lucide-react'
import { gsap } from 'gsap'
import MazeGame from '../components/MazeGame'
import { getSiteContent } from '../lib/siteContent'

const iconMap = {
  Brain,
  MessageSquare,
  Users,
  Award,
  BookOpen: Sparkles,
  Target,
  Sparkles,
}

export default function Home() {
  const [content, setContent] = useState(null)
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  useEffect(() => {
    loadContent()
    animateParticles()
    animateFeatures()
  }, [])

  const loadContent = async () => {
    const siteContent = await getSiteContent()
    setContent(siteContent)
  }

  const animateParticles = () => {
    const particles = document.querySelectorAll('.particle')
    particles.forEach((particle, i) => {
      gsap.to(particle, {
        y: -100,
        x: Math.random() * 100 - 50,
        opacity: 0,
        duration: 3 + Math.random() * 2,
        repeat: -1,
        delay: i * 0.2,
        ease: 'power1.out',
      })
    })
  }

  const animateFeatures = () => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          gsap.to(entry.target, {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'back.out(1.7)',
          })
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.feature-card').forEach(card => {
      observer.observe(card)
    })
  }

  const defaultFeatures = [
    { icon: 'Brain', title: 'Logic & Reasoning', description: 'Develop critical thinking skills through structured logic training' },
    { icon: 'MessageSquare', title: 'Debate Mastery', description: 'Master the art of persuasive argumentation and public speaking' },
    { icon: 'Users', title: 'Expert Teachers', description: 'Learn from experienced educators dedicated to your success' },
    { icon: 'Award', title: 'Proven Results', description: 'Track record of outstanding achievements in competitions' },
  ]

  const defaultStats = [
    { value: '500+', label: 'Students' },
    { value: '98%', label: 'Success Rate' },
    { value: '50+', label: 'Teachers' },
    { value: '24/7', label: 'Support' },
  ]

  const defaultHero = {
    title: 'NextElite',
    subtitle: 'Education Center',
    description: 'Empowering minds through logic, debate, and critical thinking.',
    ctaPrimary: 'Explore Gallery',
    ctaSecondary: 'Learn More',
  }

  const features = Array.isArray(content?.features) ? content.features : defaultFeatures
  const stats = Array.isArray(content?.stats) ? content.stats : defaultStats
  const hero = content?.hero && typeof content.hero === 'object' ? { ...defaultHero, ...content.hero } : defaultHero

  // Ensure stats is always an array before rendering
  if (!Array.isArray(stats)) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full"
        />
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden">
      {/* Background Image */}
      {hero.backgroundImage && (
        <div 
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${hero.backgroundImage})`,
            opacity: 0.3
          }}
        />
      )}
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-primary-900/20 to-gray-900" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(14,165,233,0.15),transparent_50%)]" />
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="particle absolute w-1 h-1 bg-primary-400 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
              opacity: 0,
            }}
            animate={{
              y: -100,
              x: Math.random() * 100 - 50,
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "linear",
            }}
            style={{ willChange: 'transform, opacity' }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        style={{ opacity, scale }}
        className="min-h-screen flex items-center justify-center relative pt-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <motion.div
              animate={{ 
                rotate: 360
              }}
              transition={{ 
                rotate: { duration: 20, repeat: Infinity, ease: "linear" }
              }}
              className="inline-block mb-8"
              style={{ willChange: 'transform' }}
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ willChange: 'transform' }}
                >
                  <Brain className="h-24 w-24 text-primary-400 mx-auto" />
                </motion.div>
                <motion.div
                  className="absolute inset-0 bg-primary-500 rounded-full blur-2xl opacity-60"
                  style={{ willChange: 'transform' }}
                />
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="text-6xl md:text-8xl font-bold mb-6"
            >
              <motion.span
                className="text-gradient inline-block"
                style={{
                  backgroundSize: '200%',
                  willChange: 'background-position',
                }}
              >
                {hero.title}
              </motion.span>
              <br />
              <span className="text-white">{hero.subtitle}</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
            >
              {hero.description}
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
            >
              <Link to="/gallery">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(14, 165, 233, 0.6)" }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold text-lg overflow-hidden"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative flex items-center space-x-2">
                    <span>{hero.ctaPrimary}</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </motion.button>
              </Link>
              <Link to="/about">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 glass text-white rounded-lg font-semibold text-lg border border-white/20 hover:border-primary-500/50 transition-all hover:bg-white/20"
                >
                  {hero.ctaSecondary}
                </motion.button>
              </Link>
            </motion.div>

            {/* Interactive Maze Game */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="max-w-2xl mx-auto mb-16"
            >
              <MazeGame />
            </motion.div>

            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass rounded-lg p-6 text-center group cursor-pointer"
                  style={{ willChange: 'transform' }}
                >
                  <div className="text-3xl font-bold text-gradient mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 group-hover:text-primary-400 transition-colors">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 bg-white/50 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <section className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h2
              className="text-5xl md:text-6xl font-bold mb-4"
              animate={{ 
                backgroundPosition: ['0%', '100%'],
              }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            >
              {hero.featuresTitle || 'Why Choose NextElite?'}
            </motion.h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {hero.featuresSubtitle || 'Master logic, excel in debate, and develop critical thinking skills'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Sparkles
              return (
                <motion.div
                  key={index}
                  className="feature-card group"
                  initial={{ opacity: 0, y: 100, scale: 0.8 }}
                  whileHover={{ y: -15, scale: 1.05, rotateY: 5 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
                >
                  <div className="glass rounded-2xl p-8 h-full relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                      className="relative mb-6"
                    >
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary-500/50 transition-shadow">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-primary-400 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="relative py-32"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            className="glass rounded-3xl p-12 relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-primary-600/20 to-primary-500/20"
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
            />
            <div className="relative">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                {hero.ctaTitle || 'Ready to Master Logic & Debate?'}
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                {hero.ctaDescription || 'Join thousands of students developing critical thinking skills'}
              </p>
              <Link to="/gallery">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(14, 165, 233, 0.8)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold text-lg flex items-center space-x-2 mx-auto"
                >
                  <Play className="h-5 w-5" />
                  <span>{hero.ctaButton || 'Explore Our Programs'}</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}
