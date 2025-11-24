import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import PageTemplate from '../components/PageTemplate'
import { getSiteContent } from '../lib/siteContent'
import { motion } from 'framer-motion'

export default function PageTemplatePage() {
  const { slug } = useParams()
  const [content, setContent] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadContent()
  }, [slug])

  const loadContent = async () => {
    try {
      const siteContent = await getSiteContent()
      const pageContent = siteContent?.pages?.[slug] || siteContent?.[`page_${slug}`]
      setContent(pageContent)
    } catch (error) {
      console.error('Error loading page content:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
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

  if (!content || !content.sections || content.sections.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Page Not Found</h1>
          <p className="text-gray-400">This page has no content yet.</p>
        </div>
      </div>
    )
  }

  return <PageTemplate sections={content.sections} />
}

