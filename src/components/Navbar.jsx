import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LogOut, User, Home, Settings, Sparkles, BookOpen, ChevronDown } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import { logout } from '../lib/auth'
import LanguageSwitcher from './LanguageSwitcher'

export default function Navbar() {
  const { user, userRole } = useAuth()
  const { translate } = useLanguage()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Error logging out:', error)
    }
  }

  const isAdmin = userRole?.role === 'teacher' || userRole?.role === 'superadmin'

  const navLinks = [
    { path: '/', label: translate('nav.home'), icon: Home },
    { path: '/gallery', label: translate('nav.gallery'), icon: Sparkles },
    { path: '/about', label: translate('nav.about'), icon: User },
  ]

  const courseLevels = ['Level 1', 'Level 2', 'Level 3', 'Advanced']

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-dark shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2"
          >
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="relative"
                style={{ willChange: 'transform' }}
              >
                <Sparkles className="h-8 w-8 text-primary-400 group-hover:text-primary-300 transition-colors" />
                <div className="absolute inset-0 bg-primary-500 rounded-full blur-xl opacity-50" />
              </motion.div>
              <span className="text-2xl font-bold text-gradient">NextElite</span>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = location.pathname === link.path
              return (
                <Link key={link.path} to={link.path}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative px-4 py-2 rounded-lg transition-all ${
                      isActive
                        ? 'text-primary-400'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-primary-500/20 rounded-lg"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <div className="relative flex items-center space-x-2">
                      <Icon className="h-4 w-4" />
                      <span className="font-medium">{link.label}</span>
                    </div>
                  </motion.div>
                </Link>
              )
            })}

            {/* Courses Dropdown */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onHoverStart={() => setCoursesOpen(true)}
                onHoverEnd={() => setCoursesOpen(false)}
                onClick={() => setCoursesOpen(!coursesOpen)}
                className={`relative px-4 py-2 rounded-lg transition-all flex items-center space-x-2 ${
                  location.pathname.startsWith('/courses')
                    ? 'text-primary-400'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span className="font-medium">{translate('nav.courses')}</span>
                <motion.div
                  animate={{ rotate: coursesOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {coursesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    onHoverStart={() => setCoursesOpen(true)}
                    onHoverEnd={() => setCoursesOpen(false)}
                    className="absolute top-full mt-2 left-0 glass rounded-lg overflow-hidden min-w-[150px]"
                  >
                    <Link to="/courses">
                      <div className="px-4 py-2 hover:bg-white/10 text-white transition-colors">
                        {translate('nav.courses')}
                      </div>
                    </Link>
                    {courseLevels.map((level) => (
                      <Link key={level} to={`/courses?level=${level}`}>
                        <div className="px-4 py-2 hover:bg-primary-500/20 text-gray-300 hover:text-primary-400 transition-colors border-t border-white/10">
                          {level}
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {isAdmin && (
              <Link to="/admin">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="ml-4 px-4 py-2 glass rounded-lg flex items-center space-x-2 text-white hover:bg-white/20 transition-all"
                >
                  <Settings className="h-4 w-4" />
                  <span>{translate('nav.admin')}</span>
                </motion.button>
              </Link>
            )}

            {/* Language Switcher */}
            <div className="ml-4">
              <LanguageSwitcher />
            </div>

            {user ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="ml-4 flex items-center space-x-4"
              >
                <div className="flex items-center space-x-2 text-sm text-gray-300">
                  <User className="h-4 w-4" />
                  <span>{user.displayName || user.email}</span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg flex items-center space-x-2 transition-all border border-red-500/30"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </motion.button>
              </motion.div>
            ) : (
              <div className="ml-4 flex items-center space-x-2">
                <Link to="/signup">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 text-primary-400 hover:text-primary-300 transition-colors"
                  >
                    Sign Up
                  </motion.button>
                </Link>
                <Link to="/login">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-lg transition-all shadow-lg shadow-primary-500/50"
                  >
                    Login
                  </motion.button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-dark border-t border-white/10"
          >
            <div className="px-4 py-4 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon
                const isActive = location.pathname === link.path
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <motion.div
                      whileHover={{ x: 10 }}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        isActive
                          ? 'bg-primary-500/20 text-primary-400'
                          : 'text-gray-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{link.label}</span>
                    </motion.div>
                  </Link>
                )
              })}
              <Link to="/courses" onClick={() => setMobileMenuOpen(false)}>
                <motion.div
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-all"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>{translate('nav.courses')}</span>
                </motion.div>
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={() => setMobileMenuOpen(false)}>
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-white/10 hover:text-white transition-all"
                  >
                    <Settings className="h-5 w-5" />
                    <span>{translate('nav.admin')}</span>
                  </motion.div>
                </Link>
              )}
              <div className="pt-4 border-t border-white/10">
                <LanguageSwitcher />
              </div>
              {user ? (
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <div className="px-4 py-2 text-sm text-gray-400">
                    {user.displayName || user.email}
                  </div>
                  <motion.button
                    whileHover={{ x: 10 }}
                    onClick={() => {
                      handleLogout()
                      setMobileMenuOpen(false)
                    }}
                    className="w-full text-left flex items-center space-x-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/20 transition-all"
                  >
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                  </motion.button>
                </div>
              ) : (
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <motion.div
                      whileHover={{ x: 10 }}
                      className="px-4 py-3 rounded-lg text-primary-400 hover:bg-primary-500/20 transition-all text-center"
                    >
                      Sign Up
                    </motion.div>
                  </Link>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <motion.div
                      whileHover={{ x: 10 }}
                      className="px-4 py-3 rounded-lg bg-gradient-to-r from-primary-500 to-primary-600 text-white transition-all text-center"
                    >
                      Login
                    </motion.div>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
