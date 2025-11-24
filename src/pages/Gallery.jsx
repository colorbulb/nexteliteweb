import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Image as ImageIcon, Video, ExternalLink, Filter } from 'lucide-react'
import { getContent } from '../lib/content'
import toast from 'react-hot-toast'

export default function Gallery() {
  const [content, setContent] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    fetchContent()
  }, [])

  const fetchContent = async () => {
    try {
      const items = await getContent(true)
      setContent(items)
    } catch (error) {
      console.error('Error fetching content:', error)
      toast.error('Failed to load gallery')
    } finally {
      setLoading(false)
    }
  }

  const filteredContent = filter === 'all' 
    ? content 
    : content.filter(item => item.type === filter)

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const item = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    show: { opacity: 1, scale: 1, y: 0 }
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

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 px-4"
      >
        <motion.h1
          className="text-6xl md:text-7xl font-bold mb-6"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <span className="text-gradient">Gallery</span>
        </motion.h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Explore our collection of photos and videos
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-center mb-12 px-4"
      >
        <div className="glass rounded-full p-2 flex gap-2">
          {[
            { value: 'all', label: 'All', icon: Filter },
            { value: 'photo', label: 'Photos', icon: ImageIcon },
            { value: 'video', label: 'Videos', icon: Video },
          ].map(({ value, label, icon: Icon }) => (
            <motion.button
              key={value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(value)}
              className={`px-6 py-3 rounded-full flex items-center space-x-2 transition-all ${
                filter === value
                  ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Gallery Grid */}
      {filteredContent.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-xl">No content available yet.</p>
        </div>
      ) : (
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredContent.map((item, index) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={index}
                  onClick={() => setSelectedItem(item)}
                  variants={item}
                />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full glass rounded-2xl overflow-hidden"
            >
              {selectedItem.type === 'video' ? (
                <video
                  src={selectedItem.url}
                  controls
                  className="w-full h-auto"
                  poster={selectedItem.thumbnailUrl}
                />
              ) : (
                <img
                  src={selectedItem.url}
                  alt={selectedItem.title}
                  className="w-full h-auto"
                />
              )}
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2 text-white">{selectedItem.title}</h3>
                {selectedItem.description && (
                  <p className="text-gray-300 mb-4">{selectedItem.description}</p>
                )}
                {selectedItem.instagramUrl && (
                  <a
                    href={selectedItem.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-primary-400 hover:text-primary-300"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>View on Instagram</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function GalleryCard({ item, index, onClick, variants }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      whileHover={{ y: -10, scale: 1.02 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="glass rounded-2xl overflow-hidden relative">
        {item.type === 'video' ? (
          <div className="relative aspect-square bg-gray-800">
            <video
              src={item.url}
              className="w-full h-full object-cover"
              muted
              loop
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
              >
                <Video className="h-8 w-8 text-white" />
              </motion.div>
            </div>
            <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full flex items-center space-x-1">
              <Video className="h-4 w-4 text-primary-400" />
              <span className="text-xs text-white">Video</span>
            </div>
          </div>
        ) : (
          <div className="relative aspect-square bg-gray-800 overflow-hidden">
            <motion.img
              src={item.url}
              alt={item.title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.3 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="absolute top-4 right-4 glass px-3 py-1 rounded-full flex items-center space-x-1">
              <ImageIcon className="h-4 w-4 text-primary-400" />
              <span className="text-xs text-white">Photo</span>
            </div>
          </div>
        )}
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-1 text-white group-hover:text-primary-400 transition-colors">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-sm text-gray-400 line-clamp-2">{item.description}</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

