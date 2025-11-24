import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react'
import { getSiteContent } from '../lib/siteContent'
import { useLanguage } from '../contexts/LanguageContext'
import toast from 'react-hot-toast'

export default function Contact() {
  const [content, setContent] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    const siteContent = await getSiteContent()
    setContent(siteContent?.contact)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      // Here you would send the form data to your backend/Firebase
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      toast.success('Message sent successfully!')
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
    } catch (error) {
      toast.error('Failed to send message')
    } finally {
      setSubmitting(false)
    }
  }

  const defaultContent = {
    heroTitle: { en: 'Contact Us', zh: '聯絡我們' },
    heroSubtitle: { en: 'Get in touch with us', zh: '與我們聯繫' },
    description: { en: 'We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.', zh: '我們很樂意聽到您的消息。請發送訊息給我們，我們會盡快回覆。' },
    contactInfo: {
      email: { en: 'info@nextelite.com', zh: 'info@nextelite.com' },
      phone: { en: '+852 1234 5678', zh: '+852 1234 5678' },
      address: { en: '123 Education Street, Hong Kong', zh: '香港教育街123號' },
      hours: { en: 'Mon-Fri: 9:00 AM - 6:00 PM', zh: '週一至週五：上午9:00 - 下午6:00' },
    },
    formTitle: { en: 'Send us a Message', zh: '發送訊息' },
    formFields: {
      name: { en: 'Name', zh: '姓名' },
      email: { en: 'Email', zh: '電子郵件' },
      phone: { en: 'Phone', zh: '電話' },
      subject: { en: 'Subject', zh: '主題' },
      message: { en: 'Message', zh: '訊息' },
      submit: { en: 'Send Message', zh: '發送訊息' },
    },
  }

  const contact = content || defaultContent
  const { lang } = useLanguage()

  const getLocalized = (obj) => {
    if (typeof obj === 'object' && obj !== null && (obj.en || obj.zh)) {
      return obj[lang] || obj.en || obj.zh
    }
    return obj
  }

  return (
    <div className="min-h-screen pt-20 pb-20 px-4 relative">
      {content?.backgroundImage && (
        <div 
          className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${content.backgroundImage})`,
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
            <span className="text-gradient">{getLocalized(contact.heroTitle)}</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-4">
            {getLocalized(contact.heroSubtitle)}
          </p>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            {getLocalized(contact.description)}
          </p>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-8 text-white">
              {getLocalized(contact.formTitle)}
            </h2>
            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: contact.contactInfo?.email },
                { icon: Phone, label: 'Phone', value: contact.contactInfo?.phone },
                { icon: MapPin, label: 'Address', value: contact.contactInfo?.address },
                { icon: Clock, label: 'Hours', value: contact.contactInfo?.hours },
              ].map((item, index) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="glass rounded-2xl p-6 flex items-start space-x-4"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{item.label}</h3>
                      <p className="text-gray-400">{getLocalized(item.value)}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="glass rounded-3xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <MessageSquare className="h-6 w-6 text-primary-400" />
                <h2 className="text-2xl font-bold text-white">
                  {getLocalized(contact.formTitle)}
                </h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {getLocalized(contact.formFields?.name)}
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {getLocalized(contact.formFields?.email)}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {getLocalized(contact.formFields?.phone)}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {getLocalized(contact.formFields?.subject)}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    {getLocalized(contact.formFields?.message)}
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows={5}
                    required
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={submitting}
                  className="w-full px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 disabled:opacity-50"
                >
                  <Send className="h-5 w-5" />
                  <span>{submitting ? 'Sending...' : getLocalized(contact.formFields?.submit)}</span>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

