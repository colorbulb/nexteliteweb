import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, Upload, X, Save, Image as ImageIcon, Video, ExternalLink, Settings, Sparkles, Home, FileText, BarChart3, Zap, BookOpen, Mail, Users } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { getContent, createContent, updateContent, deleteContent } from '../lib/content'
import { getSiteContent, updateSiteContent, initializeSiteContent } from '../lib/siteContent'
import { uploadFile, deleteFile } from '../lib/storage'
import { updateTranslations, getTranslations } from '../lib/i18n'
import { getCourses, createCourse, updateCourse, deleteCourse } from '../lib/courses'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'
import HtmlEditor from '../components/HtmlEditor'
import toast from 'react-hot-toast'

const tabs = [
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'hero', label: 'Home Page', icon: Home },
  { id: 'about', label: 'About Page', icon: FileText },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'coursesPage', label: 'Courses Page', icon: BookOpen },
  { id: 'contact', label: 'Contact Page', icon: Mail },
  { id: 'instructors', label: 'Instructors', icon: Users },
  { id: 'pageTemplates', label: 'Page Templates', icon: FileText },
  { id: 'menu', label: 'Menu', icon: Settings },
  { id: 'translations', label: 'Translations', icon: Sparkles },
]

export default function Admin() {
  const [activeTab, setActiveTab] = useState('gallery')
  const [galleryContent, setGalleryContent] = useState([])
  const [siteContent, setSiteContent] = useState(null)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({})
  const { user } = useAuth()

  useEffect(() => {
    loadAllContent()
  }, [])

  const loadAllContent = async () => {
    try {
      await initializeSiteContent()
      const [gallery, site, coursesList] = await Promise.all([
        getContent(false),
        getSiteContent(),
        getCourses(false)
      ])
      setGalleryContent(gallery)
      setSiteContent(site)
      setCourses(coursesList)
    } catch (error) {
      console.error('Error loading content:', error)
      toast.error('Failed to load content')
    } finally {
      setLoading(false)
    }
  }

  const handleSaveSiteContent = async (section, data) => {
    try {
      await updateSiteContent(section, data)
      setSiteContent({ ...siteContent, [section]: data })
      toast.success(`${section} updated successfully!`)
    } catch (error) {
      console.error('Error saving site content:', error)
      toast.error('Failed to save content')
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

  return (
    <div className="min-h-screen pt-20 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <Settings className="h-8 w-8 text-primary-400" />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-gradient">CMS Dashboard</h1>
          </div>
          <p className="text-gray-400 text-lg">
            Manage all content across your website
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 glass rounded-2xl p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/50'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{tab.label}</span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'gallery' && (
              <GalleryManager
                content={galleryContent}
                onUpdate={loadAllContent}
                user={user}
              />
            )}
            {activeTab === 'hero' && (
              <HomePageEditor
                hero={siteContent?.hero}
                features={siteContent?.features}
                stats={siteContent?.stats}
                onSave={(section, data) => handleSaveSiteContent(section, data)}
              />
            )}
            {activeTab === 'about' && (
              <AboutEditor
                content={siteContent?.about}
                onSave={(data) => handleSaveSiteContent('about', data)}
              />
            )}
            {activeTab === 'courses' && (
              <CoursesEditor
                courses={courses}
                onUpdate={loadAllContent}
              />
            )}
            {activeTab === 'coursesPage' && (
              <CoursesPageEditor
                content={siteContent?.courses}
                onSave={(data) => handleSaveSiteContent('courses', data)}
              />
            )}
            {activeTab === 'contact' && (
              <ContactEditor
                content={siteContent?.contact}
                onSave={(data) => handleSaveSiteContent('contact', data)}
              />
            )}
            {activeTab === 'instructors' && (
              <InstructorsEditor
                content={siteContent?.instructors}
                onSave={(data) => handleSaveSiteContent('instructors', data)}
              />
            )}
            {activeTab === 'pageTemplates' && (
              <PageTemplatesEditor
                content={siteContent?.pages}
                onSave={(data) => handleSaveSiteContent('pages', data)}
              />
            )}
            {activeTab === 'menu' && (
              <MenuEditor onSave={loadAllContent} />
            )}
            {activeTab === 'translations' && (
              <TranslationsEditor />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

// Gallery Manager Component
function GalleryManager({ content, onUpdate, user }) {
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'photo',
    url: '',
    thumbnailUrl: '',
    instagramUrl: '',
    published: true,
  })
  const [uploading, setUploading] = useState(false)

  const handleFileUpload = async (file, type) => {
    setUploading(true)
    try {
      const timestamp = Date.now()
      const fileExtension = file.name.split('.').pop()
      const fileName = `${type}s/${timestamp}.${fileExtension}`
      const url = await uploadFile(file, fileName)
      setFormData({ ...formData, url, type })
      toast.success('File uploaded!')
    } catch (error) {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const photoDropzone = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    onDrop: (files) => files[0] && handleFileUpload(files[0], 'photo'),
    multiple: false,
  })

  const videoDropzone = useDropzone({
    accept: { 'video/*': ['.mp4', '.webm', '.ogg'] },
    onDrop: (files) => files[0] && handleFileUpload(files[0], 'video'),
    multiple: false,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        await updateContent(editingId, formData)
        toast.success('Updated!')
      } else {
        await createContent({ ...formData, createdBy: user?.uid || '' })
        toast.success('Created!')
      }
      resetForm()
      onUpdate()
    } catch (error) {
      toast.error('Failed to save')
    }
  }

  const handleDelete = async (id, url) => {
    if (!confirm('Delete this item?')) return
    try {
      if (url) {
        const urlParts = url.split('/')
        const filePath = urlParts.slice(urlParts.indexOf('o') + 1).join('/').split('?')[0]
        try {
          await deleteFile(decodeURIComponent(filePath))
        } catch {}
      }
      await deleteContent(id)
      toast.success('Deleted!')
      onUpdate()
    } catch (error) {
      toast.error('Delete failed')
    }
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      title: '',
      description: '',
      type: 'photo',
      url: '',
      thumbnailUrl: '',
      instagramUrl: '',
      published: true,
    })
  }

  return (
    <div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowForm(true)}
        className="mb-6 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold flex items-center space-x-2 shadow-lg shadow-primary-500/50"
      >
        <Plus className="h-5 w-5" />
        <span>Add Content</span>
      </motion.button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {content.map((item, index) => (
          <ContentCard
            key={item.id}
            item={item}
            index={index}
            onEdit={() => {
              setEditingId(item.id)
              setFormData({
                title: item.title,
                description: item.description || '',
                type: item.type,
                url: item.url,
                thumbnailUrl: item.thumbnailUrl || '',
                instagramUrl: item.instagramUrl || '',
                published: item.published ?? true,
              })
              setShowForm(true)
            }}
            onDelete={() => handleDelete(item.id, item.url)}
          />
        ))}
      </div>

      {showForm && (
        <ContentForm
          formData={formData}
          setFormData={setFormData}
          editingId={editingId}
          uploading={uploading}
          photoDropzone={photoDropzone}
          videoDropzone={videoDropzone}
          onSubmit={handleSubmit}
          onClose={resetForm}
        />
      )}
    </div>
  )
}

function ContentCard({ item, index, onEdit, onDelete }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass rounded-2xl overflow-hidden group"
    >
      <div className="relative aspect-video bg-gray-800">
        {item.type === 'video' ? (
          <video src={item.url} className="w-full h-full object-cover" muted loop playsInline />
        ) : (
          <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onEdit} className="p-2 glass rounded-lg text-white hover:bg-primary-500/50">
            <Edit className="h-4 w-4" />
          </motion.button>
          <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={onDelete} className="p-2 glass rounded-lg text-red-400 hover:bg-red-500/50">
            <Trash2 className="h-4 w-4" />
          </motion.button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${item.published ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
            {item.published ? 'Published' : 'Draft'}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 text-white">{item.title}</h3>
        {item.description && <p className="text-sm text-gray-400 line-clamp-2">{item.description}</p>}
      </div>
    </motion.div>
  )
}

function ContentForm({ formData, setFormData, editingId, uploading, photoDropzone, videoDropzone, onSubmit, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="max-w-2xl w-full glass rounded-3xl p-8 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">{editingId ? 'Edit' : 'Add'} Content</h2>
          <motion.button whileHover={{ rotate: 90 }} whileTap={{ scale: 0.9 }} onClick={onClose} className="text-gray-400 hover:text-white">
            <X className="h-6 w-6" />
          </motion.button>
        </div>
        <form onSubmit={onSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Title *</label>
            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500" rows={3} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Type</label>
            <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="photo">Photo</option>
              <option value="video">Video</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Upload {formData.type} *</label>
            {formData.type === 'photo' ? (
              <div {...photoDropzone.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-all glass">
                <input {...photoDropzone.getInputProps()} />
                {formData.url ? <><ImageIcon className="h-12 w-12 mx-auto text-green-400" /><p className="text-sm text-gray-300 mt-2">Uploaded!</p></> : <><Upload className="h-12 w-12 mx-auto text-gray-400" /><p className="text-sm text-gray-300 mt-2">Drag & drop or click</p></>}
              </div>
            ) : (
              <div {...videoDropzone.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-all glass">
                <input {...videoDropzone.getInputProps()} />
                {formData.url ? <><Video className="h-12 w-12 mx-auto text-green-400" /><p className="text-sm text-gray-300 mt-2">Uploaded!</p></> : <><Upload className="h-12 w-12 mx-auto text-gray-400" /><p className="text-sm text-gray-300 mt-2">Drag & drop or click</p></>}
              </div>
            )}
            {uploading && <p className="text-sm text-primary-400 mt-2">Uploading...</p>}
          </div>
          {formData.type === 'video' && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Thumbnail URL</label>
              <input type="url" value={formData.thumbnailUrl} onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Instagram URL</label>
            <input type="url" value={formData.instagramUrl} onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <div className="flex items-center">
            <input type="checkbox" id="published" checked={formData.published} onChange={(e) => setFormData({ ...formData, published: e.target.checked })} className="h-4 w-4 text-primary-600" />
            <label htmlFor="published" className="ml-2 text-sm text-gray-300">Published</label>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <motion.button type="button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onClose} className="px-6 py-3 glass border border-white/20 rounded-lg text-white">Cancel</motion.button>
            <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} disabled={uploading} className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold flex items-center space-x-2 disabled:opacity-50">
              <Save className="h-4 w-4" />
              <span>{editingId ? 'Update' : 'Create'}</span>
            </motion.button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

// Home Page Editor (combines Hero, Features, and Stats)
function HomePageEditor({ hero, features, stats, onSave }) {
  const [heroData, setHeroData] = useState(hero || {
    title: 'NextElite',
    subtitle: 'Education Center',
    description: '',
    ctaPrimary: 'Explore Gallery',
    ctaSecondary: 'Learn More',
    featuresTitle: 'Why Choose NextElite?',
    featuresSubtitle: 'Master logic, excel in debate, and develop critical thinking skills',
    ctaTitle: 'Ready to Master Logic & Debate?',
    ctaDescription: 'Join thousands of students developing critical thinking skills',
    ctaButton: 'Explore Our Programs',
    backgroundImage: '',
  })
  const [featuresData, setFeaturesData] = useState(Array.isArray(features) ? features : [])
  const [statsData, setStatsData] = useState(Array.isArray(stats) ? stats : [])

  const addFeature = () => {
    setFeaturesData([...featuresData, { icon: 'Brain', title: '', description: '' }])
  }

  const updateFeature = (index, field, value) => {
    const updated = [...featuresData]
    updated[index][field] = value
    setFeaturesData(updated)
  }

  const removeFeature = (index) => {
    setFeaturesData(featuresData.filter((_, i) => i !== index))
  }

  const addStat = () => {
    setStatsData([...statsData, { value: '', label: '', icon: 'Users' }])
  }

  const updateStat = (index, field, value) => {
    const updated = [...statsData]
    updated[index][field] = value
    setStatsData(updated)
  }

  const removeStat = (index) => {
    setStatsData(statsData.filter((_, i) => i !== index))
  }

  const handleBackgroundImageUpload = async (file) => {
    try {
      const timestamp = Date.now()
      const fileExtension = file.name.split('.').pop()
      const fileName = `home/background/${timestamp}.${fileExtension}`
      const url = await uploadFile(file, fileName)
      setHeroData({ ...heroData, backgroundImage: url })
      toast.success('Background image uploaded!')
    } catch (error) {
      toast.error('Upload failed')
    }
  }

  const bgDropzone = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    onDrop: (files) => files[0] && handleBackgroundImageUpload(files[0]),
    multiple: false,
  })

  const handleSave = () => {
    onSave('hero', heroData)
    onSave('features', featuresData)
    onSave('stats', statsData)
    toast.success('Home page content saved!')
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="glass rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-white">Hero Section</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Background Image (Transparent PNG recommended)</label>
            <div {...bgDropzone.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-4 text-center cursor-pointer hover:border-primary-500 transition-all glass">
              <input {...bgDropzone.getInputProps()} />
              {heroData.backgroundImage ? (
                <div>
                  <img src={heroData.backgroundImage} alt="Background" className="max-h-32 mx-auto mb-2 rounded opacity-50" />
                  <p className="text-xs text-gray-300">Click to replace</p>
                </div>
              ) : (
                <div>
                  <ImageIcon className="h-8 w-8 mx-auto text-gray-400" />
                  <p className="text-xs text-gray-300 mt-2">Drag & drop or click to upload</p>
                </div>
              )}
            </div>
          </div>
          {['title', 'subtitle', 'description', 'ctaPrimary', 'ctaSecondary'].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-300 mb-2 capitalize">{field}</label>
              {field === 'description' ? (
                <textarea value={heroData[field] || ''} onChange={(e) => setHeroData({ ...heroData, [field]: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" rows={3} />
              ) : (
                <input type="text" value={heroData[field] || ''} onChange={(e) => setHeroData({ ...heroData, [field]: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="glass rounded-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Features Section</h2>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addFeature} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
            <Plus className="h-4 w-4" />
          </motion.button>
        </div>
        <div className="space-y-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Features Title</label>
            <input type="text" value={heroData.featuresTitle || ''} onChange={(e) => setHeroData({ ...heroData, featuresTitle: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Features Subtitle</label>
            <textarea value={heroData.featuresSubtitle || ''} onChange={(e) => setHeroData({ ...heroData, featuresSubtitle: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" rows={2} />
          </div>
        </div>
        <div className="space-y-4">
          {featuresData.map((feature, index) => (
            <div key={index} className="glass rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium">Feature {index + 1}</span>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeFeature(index)} className="text-red-400">
                  <Trash2 className="h-4 w-4" />
                </motion.button>
              </div>
              <div className="space-y-2">
                <input type="text" placeholder="Icon (Brain, MessageSquare, etc.)" value={feature.icon} onChange={(e) => updateFeature(index, 'icon', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                <input type="text" placeholder="Title" value={feature.title} onChange={(e) => updateFeature(index, 'title', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                <textarea placeholder="Description" value={feature.description} onChange={(e) => updateFeature(index, 'description', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" rows={2} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Section */}
      <div className="glass rounded-2xl p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-white">Statistics Section</h2>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addStat} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
            <Plus className="h-4 w-4" />
          </motion.button>
        </div>
        <div className="space-y-4">
          {statsData.map((stat, index) => (
            <div key={index} className="glass rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium">Stat {index + 1}</span>
                <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeStat(index)} className="text-red-400">
                  <Trash2 className="h-4 w-4" />
                </motion.button>
              </div>
              <div className="space-y-2">
                <input type="text" placeholder="Value (e.g., 500+)" value={stat.value || ''} onChange={(e) => updateStat(index, 'value', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                <input type="text" placeholder="Label (e.g., Students)" value={stat.label || ''} onChange={(e) => updateStat(index, 'label', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                <input type="text" placeholder="Icon (Users, Award, BookOpen, Sparkles)" value={stat.icon || ''} onChange={(e) => updateStat(index, 'icon', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="glass rounded-2xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-white">CTA Section</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">CTA Title</label>
            <input type="text" value={heroData.ctaTitle || ''} onChange={(e) => setHeroData({ ...heroData, ctaTitle: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">CTA Description</label>
            <textarea value={heroData.ctaDescription || ''} onChange={(e) => setHeroData({ ...heroData, ctaDescription: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" rows={2} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">CTA Button Text</label>
            <input type="text" value={heroData.ctaButton || ''} onChange={(e) => setHeroData({ ...heroData, ctaButton: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" />
          </div>
        </div>
      </div>

      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleSave} className="w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold">
        Save All Home Page Changes
      </motion.button>
    </div>
  )
}

// Features Editor
function FeaturesEditor({ content, onSave }) {
  const [features, setFeatures] = useState(Array.isArray(content) ? content : [])

  const addFeature = () => {
    setFeatures([...features, { icon: 'Brain', title: '', description: '' }])
  }

  const updateFeature = (index, field, value) => {
    const updated = [...features]
    updated[index][field] = value
    setFeatures(updated)
  }

  const removeFeature = (index) => {
    setFeatures(features.filter((_, i) => i !== index))
  }

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Features</h2>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addFeature} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
          <Plus className="h-4 w-4" />
        </motion.button>
      </div>
      <div className="space-y-4">
        {features.map((feature, index) => (
          <div key={index} className="glass rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="text-white font-medium">Feature {index + 1}</span>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeFeature(index)} className="text-red-400">
                <Trash2 className="h-4 w-4" />
              </motion.button>
            </div>
            <div className="space-y-2">
              <input type="text" placeholder="Icon (Brain, MessageSquare, etc.)" value={feature.icon} onChange={(e) => updateFeature(index, 'icon', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              <input type="text" placeholder="Title" value={feature.title} onChange={(e) => updateFeature(index, 'title', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              <textarea placeholder="Description" value={feature.description} onChange={(e) => updateFeature(index, 'description', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" rows={2} />
            </div>
          </div>
        ))}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onSave(features)} className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold">
          Save Changes
        </motion.button>
      </div>
    </div>
  )
}

// Stats Editor
function StatsEditor({ content, onSave }) {
  const [stats, setStats] = useState(Array.isArray(content) ? content : [])

  const addStat = () => {
    setStats([...stats, { value: '', label: '', icon: 'Users' }])
  }

  const updateStat = (index, field, value) => {
    const updated = [...stats]
    updated[index][field] = value
    setStats(updated)
  }

  const removeStat = (index) => {
    setStats(stats.filter((_, i) => i !== index))
  }

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Statistics</h2>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addStat} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
          <Plus className="h-4 w-4" />
        </motion.button>
      </div>
      <div className="space-y-4">
        {stats.map((stat, index) => (
          <div key={index} className="glass rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="text-white font-medium">Stat {index + 1}</span>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeStat(index)} className="text-red-400">
                <Trash2 className="h-4 w-4" />
              </motion.button>
            </div>
            <div className="space-y-2">
              <input type="text" placeholder="Value (e.g., 500+)" value={stat.value || ''} onChange={(e) => updateStat(index, 'value', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              <input type="text" placeholder="Label (e.g., Students)" value={stat.label || ''} onChange={(e) => updateStat(index, 'label', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              <input type="text" placeholder="Icon (Users, Award, BookOpen, Sparkles)" value={stat.icon || ''} onChange={(e) => updateStat(index, 'icon', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
            </div>
          </div>
        ))}
        {stats.length === 0 && (
          <p className="text-gray-400 text-center py-8">No statistics yet. Click the + button to add one.</p>
        )}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onSave(stats)} className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold">
          Save Changes
        </motion.button>
      </div>
    </div>
  )
}

// About Editor
function AboutEditor({ content, onSave }) {
  const [formData, setFormData] = useState(content || {
    heroTitle: 'About NextElite',
    heroSubtitle: 'Empowering minds, shaping futures through excellence in education',
    title: 'About NextElite',
    mission: '',
    stats: [],
    values: [],
  })

  const addStat = () => {
    setFormData({
      ...formData,
      stats: [...(formData.stats || []), { value: '', label: '', icon: 'Users' }]
    })
  }

  const updateStat = (index, field, value) => {
    const updated = [...(formData.stats || [])]
    updated[index][field] = value
    setFormData({ ...formData, stats: updated })
  }

  const removeStat = (index) => {
    setFormData({
      ...formData,
      stats: (formData.stats || []).filter((_, i) => i !== index)
    })
  }

  const addValue = () => {
    setFormData({
      ...formData,
      values: [...(formData.values || []), { icon: 'Heart', title: '', description: '' }]
    })
  }

  const updateValue = (index, field, value) => {
    const updated = [...(formData.values || [])]
    updated[index][field] = value
    setFormData({ ...formData, values: updated })
  }

  const removeValue = (index) => {
    setFormData({
      ...formData,
      values: (formData.values || []).filter((_, i) => i !== index)
    })
  }

  return (
    <div className="glass rounded-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-white">About Page</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-primary-400 mb-4">Hero Section</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title</label>
              <input type="text" value={formData.heroTitle || ''} onChange={(e) => setFormData({ ...formData, heroTitle: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle</label>
              <textarea value={formData.heroSubtitle || ''} onChange={(e) => setFormData({ ...formData, heroSubtitle: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" rows={2} />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-primary-400 mb-4">Mission Section</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mission Title</label>
              <input type="text" value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Mission Text</label>
              <textarea value={formData.mission || ''} onChange={(e) => setFormData({ ...formData, mission: e.target.value })} className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white" rows={4} />
            </div>
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-primary-400">Statistics</h3>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addStat} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
              <Plus className="h-4 w-4" />
            </motion.button>
          </div>
          <div className="space-y-4">
            {(formData.stats || []).map((stat, index) => (
              <div key={index} className="glass rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium">Stat {index + 1}</span>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeStat(index)} className="text-red-400">
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
                <div className="space-y-2">
                  <input type="text" placeholder="Value" value={stat.value || ''} onChange={(e) => updateStat(index, 'value', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                  <input type="text" placeholder="Label" value={stat.label || ''} onChange={(e) => updateStat(index, 'label', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                  <input type="text" placeholder="Icon" value={stat.icon || ''} onChange={(e) => updateStat(index, 'icon', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-primary-400">Values</h3>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addValue} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
              <Plus className="h-4 w-4" />
            </motion.button>
          </div>
          <div className="space-y-4">
            {(formData.values || []).map((value, index) => (
              <div key={index} className="glass rounded-lg p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium">Value {index + 1}</span>
                  <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeValue(index)} className="text-red-400">
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
                <div className="space-y-2">
                  <input type="text" placeholder="Icon" value={value.icon || ''} onChange={(e) => updateValue(index, 'icon', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                  <input type="text" placeholder="Title" value={value.title || ''} onChange={(e) => updateValue(index, 'title', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                  <textarea placeholder="Description" value={value.description || ''} onChange={(e) => updateValue(index, 'description', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" rows={2} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onSave(formData)} className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold">
          Save Changes
        </motion.button>
      </div>
    </div>
  )
}

// Menu Editor
function MenuEditor({ onSave }) {
  const [menuItems, setMenuItems] = useState([
    { path: '/', label: { en: 'Home', zh: '首頁' }, icon: 'Home', visible: true },
    { path: '/gallery', label: { en: 'Gallery', zh: '畫廊' }, icon: 'Sparkles', visible: true },
    { path: '/courses', label: { en: 'Courses', zh: '課程' }, icon: 'BookOpen', visible: true },
    { path: '/about', label: { en: 'About', zh: '關於我們' }, icon: 'User', visible: true },
    { path: '/components', label: { en: 'Components', zh: '組件展示' }, icon: 'Zap', visible: true },
  ])

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const content = await getSiteContent('menu')
        if (content && content.items && Array.isArray(content.items)) {
          setMenuItems(content.items)
        }
      } catch (error) {
        console.error('Error loading menu:', error)
      }
    }
    loadMenu()
  }, [])

  const updateMenuItem = (index, field, value) => {
    const updated = [...menuItems]
    if (field === 'label') {
      updated[index].label = { ...updated[index].label, ...value }
    } else {
      updated[index][field] = value
    }
    setMenuItems(updated)
  }

  const addMenuItem = () => {
    setMenuItems([...menuItems, { path: '', label: { en: '', zh: '' }, icon: 'Home', visible: true }])
  }

  const removeMenuItem = (index) => {
    setMenuItems(menuItems.filter((_, i) => i !== index))
  }

  const handleSave = async () => {
    try {
      await updateSiteContent('menu', { items: menuItems })
      toast.success('Menu updated!')
      onSave()
    } catch (error) {
      toast.error('Failed to save menu')
    }
  }

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Menu Management</h2>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={addMenuItem} className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg">
          <Plus className="h-4 w-4" />
        </motion.button>
      </div>
      <div className="space-y-4">
        {menuItems.map((item, index) => (
          <div key={index} className="glass rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="text-white font-medium">Menu Item {index + 1}</span>
              <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => removeMenuItem(index)} className="text-red-400">
                <Trash2 className="h-4 w-4" />
              </motion.button>
            </div>
            <div className="space-y-2">
              <input type="text" placeholder="Path (e.g., /about)" value={item.path} onChange={(e) => updateMenuItem(index, 'path', e.target.value)} className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              <div className="grid grid-cols-2 gap-2">
                <input type="text" placeholder="Label (English)" value={item.label?.en || ''} onChange={(e) => updateMenuItem(index, 'label', { en: e.target.value })} className="px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
                <input type="text" placeholder="Label (繁體中文)" value={item.label?.zh || ''} onChange={(e) => updateMenuItem(index, 'label', { zh: e.target.value })} className="px-3 py-2 glass border border-white/20 rounded text-white text-sm" />
              </div>
              <div className="flex items-center">
                <input type="checkbox" id={`visible-${index}`} checked={item.visible} onChange={(e) => updateMenuItem(index, 'visible', e.target.checked)} className="h-4 w-4" />
                <label htmlFor={`visible-${index}`} className="ml-2 text-sm text-gray-300">Visible</label>
              </div>
            </div>
          </div>
        ))}
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleSave} className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold">
          Save Menu
        </motion.button>
      </div>
    </div>
  )
}

// Translations Editor
function TranslationsEditor() {
  const { translations } = useLanguage()
  const [currentLang, setCurrentLang] = useState('en')
  const [translationData, setTranslationData] = useState({})
  const [key, setKey] = useState('')
  const [value, setValue] = useState('')

  useEffect(() => {
    if (translations) {
      setTranslationData(translations[currentLang] || {})
    }
  }, [translations, currentLang])

  const handleAddTranslation = async () => {
    if (!key || !value) {
      toast.error('Please enter both key and value')
      return
    }
    try {
      await updateTranslations(currentLang, key, value)
      toast.success('Translation added!')
      setKey('')
      setValue('')
      const trans = await getTranslations()
      setTranslationData(trans[currentLang] || {})
    } catch (error) {
      toast.error('Failed to add translation')
    }
  }

  const flattenObject = (obj, prefix = '') => {
    const flattened = {}
    for (const k in obj) {
      const newKey = prefix ? `${prefix}.${k}` : k
      if (typeof obj[k] === 'object' && obj[k] !== null && !Array.isArray(obj[k])) {
        Object.assign(flattened, flattenObject(obj[k], newKey))
      } else {
        flattened[newKey] = obj[k]
      }
    }
    return flattened
  }

  const flattened = flattenObject(translationData)

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Translations</h2>
        <div className="flex space-x-2">
          {['en', 'zh'].map((l) => (
            <motion.button
              key={l}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCurrentLang(l)}
              className={`px-4 py-2 rounded-lg ${
                currentLang === l
                  ? 'bg-primary-500 text-white'
                  : 'bg-white/10 text-gray-300'
              }`}
            >
              {l === 'en' ? 'English' : '繁體中文'}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="space-y-4 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="Translation key (e.g., nav.home)" value={key} onChange={(e) => setKey(e.target.value)} className="px-4 py-3 glass border border-white/20 rounded-lg text-white" />
          <input type="text" placeholder="Translation value" value={value} onChange={(e) => setValue(e.target.value)} className="px-4 py-3 glass border border-white/20 rounded-lg text-white" />
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={handleAddTranslation} className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold">
          Add Translation
        </motion.button>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {Object.entries(flattened).map(([k, v]) => (
          <div key={k} className="glass rounded-lg p-3 flex justify-between items-center">
            <div>
              <div className="text-sm text-primary-400">{k}</div>
              <div className="text-white">{v}</div>
            </div>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} onClick={() => { setKey(k); setValue(v) }} className="text-primary-400">
              <Edit className="h-4 w-4" />
            </motion.button>
          </div>
        ))}
      </div>
    </div>
  )
}

// Courses Editor
function CoursesEditor({ courses, onUpdate }) {
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    title: { en: '', zh: '' },
    slug: '',
    description: { en: '', zh: '' },
    level: '',
    duration: { en: '', zh: '' },
    students: 0,
    image: '',
    video: '',
    curriculum: [],
    learningPath: [],
    published: true,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (!formData.slug) {
        toast.error('Slug is required (used for URL)')
        return
      }
      if (editingId) {
        await updateCourse(editingId, formData)
        toast.success('Course updated!')
      } else {
        await createCourse(formData)
        toast.success('Course created!')
      }
      resetForm()
      onUpdate()
    } catch (error) {
      toast.error('Failed to save course')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this course?')) return
    try {
      await deleteCourse(id)
      toast.success('Course deleted!')
      onUpdate()
    } catch (error) {
      toast.error('Delete failed')
    }
  }

  const resetForm = () => {
    setShowForm(false)
    setEditingId(null)
    setFormData({
      title: { en: '', zh: '' },
      slug: '',
      description: { en: '', zh: '' },
      level: '',
      duration: { en: '', zh: '' },
      students: 0,
      image: '',
      video: '',
      curriculum: [],
      learningPath: [],
      published: true,
    })
  }

  const handleFileUpload = async (file, type) => {
    setUploading(true)
    try {
      const timestamp = Date.now()
      const fileExtension = file.name.split('.').pop()
      const fileName = `courses/${timestamp}.${fileExtension}`
      const url = await uploadFile(file, fileName)
      setFormData({ ...formData, [type]: url })
      toast.success('File uploaded!')
    } catch (error) {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const imageDropzone = useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    onDrop: (files) => files[0] && handleFileUpload(files[0], 'image'),
    multiple: false,
  })

  const videoDropzone = useDropzone({
    accept: { 'video/*': ['.mp4', '.webm', '.ogg'] },
    onDrop: (files) => files[0] && handleFileUpload(files[0], 'video'),
    multiple: false,
  })

  const addLearningPathItem = () => {
    setFormData({
      ...formData,
      learningPath: [...(formData.learningPath || []), {
        title: { en: '', zh: '' },
        description: { en: '', zh: '' },
        details: [],
      }]
    })
  }

  const updateLearningPathItem = (index, field, value) => {
    const updated = [...(formData.learningPath || [])]
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      updated[index] = { ...updated[index], [parent]: { ...updated[index][parent], [child]: value } }
    } else if (field === 'details') {
      updated[index].details = value.split(',').map(s => s.trim()).filter(Boolean).map(d => ({ en: d, zh: d }))
    } else {
      updated[index][field] = value
    }
    setFormData({ ...formData, learningPath: updated })
  }

  const removeLearningPathItem = (index) => {
    setFormData({
      ...formData,
      learningPath: (formData.learningPath || []).filter((_, i) => i !== index)
    })
  }

  const addLearningPathDetail = (pathIndex) => {
    const updated = [...(formData.learningPath || [])]
    updated[pathIndex].details = [...(updated[pathIndex].details || []), { en: '', zh: '' }]
    setFormData({ ...formData, learningPath: updated })
  }

  const updateLearningPathDetail = (pathIndex, detailIndex, field, value) => {
    const updated = [...(formData.learningPath || [])]
    updated[pathIndex].details[detailIndex] = {
      ...updated[pathIndex].details[detailIndex],
      [field]: value
    }
    setFormData({ ...formData, learningPath: updated })
  }

  const removeLearningPathDetail = (pathIndex, detailIndex) => {
    const updated = [...(formData.learningPath || [])]
    updated[pathIndex].details = updated[pathIndex].details.filter((_, i) => i !== detailIndex)
    setFormData({ ...formData, learningPath: updated })
  }

  const addCurriculumItem = () => {
    setFormData({
      ...formData,
      curriculum: [...(formData.curriculum || []), { title: { en: '', zh: '' }, description: { en: '', zh: '' } }]
    })
  }

  const updateCurriculumItem = (index, field, value) => {
    const updated = [...(formData.curriculum || [])]
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      if (!updated[index]) {
        updated[index] = {}
      }
      if (!updated[index][parent]) {
        updated[index][parent] = {}
      }
      updated[index] = { 
        ...updated[index], 
        [parent]: { 
          ...updated[index][parent], 
          [child]: value 
        } 
      }
    } else {
      updated[index] = { ...updated[index], [field]: value }
    }
    setFormData(prev => ({ ...prev, curriculum: updated }))
  }

  const removeCurriculumItem = (index) => {
    setFormData({
      ...formData,
      curriculum: (formData.curriculum || []).filter((_, i) => i !== index)
    })
  }

  return (
    <div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setShowForm(true)}
        className="mb-6 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold flex items-center space-x-2 shadow-lg shadow-primary-500/50"
      >
        <Plus className="h-5 w-5" />
        <span>Add Course</span>
      </motion.button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass rounded-2xl overflow-hidden group"
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{course.title?.en || course.title || 'Untitled'}</h3>
                  <p className="text-sm text-primary-400">/{course.slug || 'no-slug'}</p>
                </div>
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => {
                      setEditingId(course.id)
                      setFormData({
                        title: course.title || { en: '', zh: '' },
                        slug: course.slug || '',
                        description: course.description || { en: '', zh: '' },
                        level: course.level || '',
                        duration: course.duration || { en: '', zh: '' },
                        students: course.students || 0,
                        image: course.image || '',
                        video: course.video || '',
                        curriculum: course.curriculum || [],
                        learningPath: course.learningPath || [],
                        published: course.published ?? true,
                      })
                      setShowForm(true)
                    }}
                    className="text-primary-400"
                  >
                    <Edit className="h-4 w-4" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleDelete(course.id)}
                    className="text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-2">{course.description?.en || course.description || 'No description'}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-gray-500">{course.level || 'No level'}</span>
                <span className={`text-xs px-2 py-1 rounded ${course.published ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'}`}>
                  {course.published ? 'Published' : 'Draft'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {showForm && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={resetForm}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-3xl p-8 max-w-6xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-white">{editingId ? 'Edit Course' : 'Create Course'}</h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={resetForm}
                className="text-gray-400 hover:text-white"
              >
                <X className="h-6 w-6" />
              </motion.button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Slug (URL path, e.g., "logic-basics")</label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                  required
                  placeholder="logic-basics"
                />
                <p className="text-xs text-gray-500 mt-1">Will be accessible at /courses/{formData.slug || 'slug'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Title (English)</label>
                  <input
                    type="text"
                    value={formData.title?.en || ''}
                    onChange={(e) => setFormData({ ...formData, title: { ...formData.title, en: e.target.value } })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Title (繁體中文)</label>
                  <input
                    type="text"
                    value={formData.title?.zh || ''}
                    onChange={(e) => setFormData({ ...formData, title: { ...formData.title, zh: e.target.value } })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description (English) - HTML Editor</label>
                <HtmlEditor
                  value={formData.description?.en || ''}
                  onChange={(value) => setFormData({ ...formData, description: { ...formData.description, en: value } })}
                  placeholder="Enter course description..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description (繁體中文) - HTML Editor</label>
                <HtmlEditor
                  value={formData.description?.zh || ''}
                  onChange={(value) => setFormData({ ...formData, description: { ...formData.description, zh: value } })}
                  placeholder="輸入課程描述..."
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Level</label>
                  <input
                    type="text"
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                    placeholder="Level 1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Duration (English)</label>
                  <input
                    type="text"
                    value={formData.duration?.en || ''}
                    onChange={(e) => setFormData({ ...formData, duration: { ...formData.duration, en: e.target.value } })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                    placeholder="8 weeks"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Number of Students</label>
                  <input
                    type="number"
                    value={formData.students || 0}
                    onChange={(e) => setFormData({ ...formData, students: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                    placeholder="120"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Course Image</label>
                <div {...imageDropzone.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-all glass">
                  <input {...imageDropzone.getInputProps()} />
                  {formData.image ? (
                    <div>
                      <img src={formData.image} alt="Course" className="max-h-32 mx-auto mb-2 rounded" />
                      <p className="text-sm text-gray-300">Click to replace</p>
                    </div>
                  ) : (
                    <div>
                      <ImageIcon className="h-12 w-12 mx-auto text-gray-400" />
                      <p className="text-sm text-gray-300 mt-2">Drag & drop or click to upload image</p>
                    </div>
                  )}
                </div>
                {uploading && <p className="text-sm text-primary-400 mt-2">Uploading...</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Course Video (Optional)</label>
                <div {...videoDropzone.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-8 text-center cursor-pointer hover:border-primary-500 transition-all glass">
                  <input {...videoDropzone.getInputProps()} />
                  {formData.video ? (
                    <div>
                      <Video className="h-12 w-12 mx-auto text-green-400 mb-2" />
                      <p className="text-sm text-gray-300">Video uploaded! Click to replace</p>
                    </div>
                  ) : (
                    <div>
                      <Video className="h-12 w-12 mx-auto text-gray-400" />
                      <p className="text-sm text-gray-300 mt-2">Drag & drop or click to upload video</p>
                    </div>
                  )}
                </div>
                {uploading && <p className="text-sm text-primary-400 mt-2">Uploading...</p>}
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-medium text-gray-300">Learning Path</label>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addLearningPathItem}
                    className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg text-sm"
                  >
                    <Plus className="h-4 w-4 inline mr-1" />
                    Add Step
                  </motion.button>
                </div>
                <div className="space-y-4">
                  {(formData.learningPath || []).map((item, index) => (
                    <div key={index} className="glass rounded-lg p-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-white font-medium">Step {index + 1}</span>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeLearningPathItem(index)}
                          className="text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <input
                          type="text"
                          placeholder="Title (English)"
                          value={item.title?.en || ''}
                          onChange={(e) => updateLearningPathItem(index, 'title.en', e.target.value)}
                          className="px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Title (繁體中文)"
                          value={item.title?.zh || ''}
                          onChange={(e) => updateLearningPathItem(index, 'title.zh', e.target.value)}
                          className="px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <textarea
                          placeholder="Description (English)"
                          value={item.description?.en || ''}
                          onChange={(e) => updateLearningPathItem(index, 'description.en', e.target.value)}
                          className="px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                          rows={2}
                        />
                        <textarea
                          placeholder="Description (繁體中文)"
                          value={item.description?.zh || ''}
                          onChange={(e) => updateLearningPathItem(index, 'description.zh', e.target.value)}
                          className="px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                          rows={2}
                        />
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs text-gray-400">Details</label>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => addLearningPathDetail(index)}
                            className="px-2 py-1 bg-primary-500/20 text-primary-400 rounded text-xs"
                          >
                            <Plus className="h-3 w-3 inline mr-1" />
                            Add Detail
                          </motion.button>
                        </div>
                        <div className="space-y-2">
                          {(item.details || []).map((detail, detailIndex) => (
                            <div key={detailIndex} className="flex items-center space-x-2">
                              <input
                                type="text"
                                placeholder="Detail (English)"
                                value={detail.en || ''}
                                onChange={(e) => updateLearningPathDetail(index, detailIndex, 'en', e.target.value)}
                                className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                              />
                              <input
                                type="text"
                                placeholder="Detail (繁體中文)"
                                value={detail.zh || ''}
                                onChange={(e) => updateLearningPathDetail(index, detailIndex, 'zh', e.target.value)}
                                className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                              />
                              <motion.button
                                type="button"
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => removeLearningPathDetail(index, detailIndex)}
                                className="text-red-400"
                              >
                                <Trash2 className="h-4 w-4" />
                              </motion.button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-sm font-medium text-gray-300">Curriculum / Course Structure</label>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={addCurriculumItem}
                    className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg text-sm"
                  >
                    <Plus className="h-4 w-4 inline mr-1" />
                    Add Item
                  </motion.button>
                </div>
                <div className="space-y-4">
                  {(formData.curriculum || []).map((item, index) => (
                    <div key={index} className="glass rounded-lg p-4">
                      <div className="flex justify-between mb-2">
                        <span className="text-white font-medium">Item {index + 1}</span>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeCurriculumItem(index)}
                          className="text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <input
                          type="text"
                          placeholder="Title (English)"
                          value={item.title?.en || ''}
                          onChange={(e) => updateCurriculumItem(index, 'title.en', e.target.value)}
                          className="px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Title (繁體中文)"
                          value={item.title?.zh || ''}
                          onChange={(e) => updateCurriculumItem(index, 'title.zh', e.target.value)}
                          className="px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">Content (English) - HTML Editor</label>
                        <HtmlEditor
                          value={item.content?.en || item.description?.en || ''}
                          onChange={(value) => updateCurriculumItem(index, 'content.en', value)}
                          placeholder="Enter curriculum content..."
                        />
                      </div>
                      <div className="mt-2">
                        <label className="text-xs text-gray-400 mb-1 block">Content (繁體中文) - HTML Editor</label>
                        <HtmlEditor
                          value={item.content?.zh || item.description?.zh || ''}
                          onChange={(value) => updateCurriculumItem(index, 'content.zh', value)}
                          placeholder="輸入課程內容..."
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="published"
                  checked={formData.published}
                  onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                  className="h-4 w-4 text-primary-600"
                />
                <label htmlFor="published" className="ml-2 text-sm text-gray-300">Published</label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetForm}
                  className="px-6 py-3 glass border border-white/20 rounded-lg text-white"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>{editingId ? 'Update' : 'Create'}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

// Courses Page Editor
function CoursesPageEditor({ content, onSave }) {
  const [formData, setFormData] = useState(content || {
    heroTitle: { en: 'Our Courses', zh: '我們的課程' },
    heroSubtitle: { en: 'Master logic and debate through structured courses', zh: '通過結構化課程掌握邏輯和辯論' },
    description: { en: 'Choose from our comprehensive range of courses designed to develop critical thinking and argumentation skills.', zh: '從我們全面的課程範圍中選擇，旨在培養批判性思維和論證技巧。' },
  })

  return (
    <div className="glass rounded-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-white">Courses Page Content</h2>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title (English)</label>
          <input
            type="text"
            value={formData.heroTitle?.en || ''}
            onChange={(e) => setFormData({ ...formData, heroTitle: { ...formData.heroTitle, en: e.target.value } })}
            className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title (繁體中文)</label>
          <input
            type="text"
            value={formData.heroTitle?.zh || ''}
            onChange={(e) => setFormData({ ...formData, heroTitle: { ...formData.heroTitle, zh: e.target.value } })}
            className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle (English)</label>
          <input
            type="text"
            value={formData.heroSubtitle?.en || ''}
            onChange={(e) => setFormData({ ...formData, heroSubtitle: { ...formData.heroSubtitle, en: e.target.value } })}
            className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle (繁體中文)</label>
          <input
            type="text"
            value={formData.heroSubtitle?.zh || ''}
            onChange={(e) => setFormData({ ...formData, heroSubtitle: { ...formData.heroSubtitle, zh: e.target.value } })}
            className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description (English)</label>
          <textarea
            value={formData.description?.en || ''}
            onChange={(e) => setFormData({ ...formData, description: { ...formData.description, en: e.target.value } })}
            className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
            rows={3}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">Description (繁體中文)</label>
          <textarea
            value={formData.description?.zh || ''}
            onChange={(e) => setFormData({ ...formData, description: { ...formData.description, zh: e.target.value } })}
            className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
            rows={3}
          />
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSave(formData)}
          className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold"
        >
          Save Changes
        </motion.button>
      </div>
    </div>
  )
}

// Contact Editor
function ContactEditor({ content, onSave }) {
  const [formData, setFormData] = useState(content || {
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
  })

  return (
    <div className="glass rounded-2xl p-8">
      <h2 className="text-2xl font-bold mb-6 text-white">Contact Page</h2>
      <div className="space-y-6">
        <div>
          <h3 className="text-xl font-semibold text-primary-400 mb-4">Hero Section</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title (English)</label>
                <input
                  type="text"
                  value={formData.heroTitle?.en || ''}
                  onChange={(e) => setFormData({ ...formData, heroTitle: { ...formData.heroTitle, en: e.target.value } })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title (繁體中文)</label>
                <input
                  type="text"
                  value={formData.heroTitle?.zh || ''}
                  onChange={(e) => setFormData({ ...formData, heroTitle: { ...formData.heroTitle, zh: e.target.value } })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle (English)</label>
                <input
                  type="text"
                  value={formData.heroSubtitle?.en || ''}
                  onChange={(e) => setFormData({ ...formData, heroSubtitle: { ...formData.heroSubtitle, en: e.target.value } })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle (繁體中文)</label>
                <input
                  type="text"
                  value={formData.heroSubtitle?.zh || ''}
                  onChange={(e) => setFormData({ ...formData, heroSubtitle: { ...formData.heroSubtitle, zh: e.target.value } })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (English)</label>
              <textarea
                value={formData.description?.en || ''}
                onChange={(e) => setFormData({ ...formData, description: { ...formData.description, en: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                rows={2}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (繁體中文)</label>
              <textarea
                value={formData.description?.zh || ''}
                onChange={(e) => setFormData({ ...formData, description: { ...formData.description, zh: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                rows={2}
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-primary-400 mb-4">Contact Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="text"
                value={formData.contactInfo?.email?.en || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  contactInfo: { ...formData.contactInfo, email: { en: e.target.value, zh: e.target.value } }
                })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone (English)</label>
              <input
                type="text"
                value={formData.contactInfo?.phone?.en || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  contactInfo: { ...formData.contactInfo, phone: { ...formData.contactInfo?.phone, en: e.target.value } }
                })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Address (English)</label>
              <input
                type="text"
                value={formData.contactInfo?.address?.en || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  contactInfo: { ...formData.contactInfo, address: { ...formData.contactInfo?.address, en: e.target.value } }
                })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hours (English)</label>
              <input
                type="text"
                value={formData.contactInfo?.hours?.en || ''}
                onChange={(e) => setFormData({
                  ...formData,
                  contactInfo: { ...formData.contactInfo, hours: { ...formData.contactInfo?.hours, en: e.target.value } }
                })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold text-primary-400 mb-4">Form Fields</h3>
          <div className="grid grid-cols-2 gap-4">
            {['name', 'email', 'phone', 'subject', 'message', 'submit'].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  {field.charAt(0).toUpperCase() + field.slice(1)} (English)
                </label>
                <input
                  type="text"
                  value={formData.formFields?.[field]?.en || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    formFields: { ...formData.formFields, [field]: { ...formData.formFields?.[field], en: e.target.value } }
                  })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                />
                <label className="block text-sm font-medium text-gray-300 mb-2 mt-2">
                  {field.charAt(0).toUpperCase() + field.slice(1)} (繁體中文)
                </label>
                <input
                  type="text"
                  value={formData.formFields?.[field]?.zh || ''}
                  onChange={(e) => setFormData({
                    ...formData,
                    formFields: { ...formData.formFields, [field]: { ...formData.formFields?.[field], zh: e.target.value } }
                  })}
                  className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                />
              </div>
            ))}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSave(formData)}
          className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold"
        >
          Save Changes
        </motion.button>
      </div>
    </div>
  )
}

// Instructors Editor
function InstructorsEditor({ content, onSave }) {
  const [formData, setFormData] = useState(content || {
    heroTitle: { en: 'Our Instructors', zh: '我們的導師' },
    heroSubtitle: { en: 'Meet our expert educators', zh: '認識我們的專業教育工作者' },
    description: { en: 'Our team of experienced instructors is dedicated to helping you achieve your goals.', zh: '我們經驗豐富的導師團隊致力於幫助您實現目標。' },
    instructors: [],
  })

  const addInstructor = () => {
    setFormData({
      ...formData,
      instructors: [...(formData.instructors || []), {
        name: { en: '', zh: '' },
        title: { en: '', zh: '' },
        bio: { en: '', zh: '' },
        image: '',
        email: '',
        linkedin: '',
        qualifications: [],
        specializations: [],
      }]
    })
  }

  const updateInstructor = (index, field, value) => {
    const updated = [...(formData.instructors || [])]
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      if (parent === 'name' || parent === 'title' || parent === 'bio') {
        updated[index] = { ...updated[index], [parent]: { ...updated[index][parent], [child]: value } }
      } else {
        updated[index][parent] = { ...updated[index][parent], [child]: value }
      }
    } else {
      updated[index][field] = value
    }
    setFormData({ ...formData, instructors: updated })
  }

  const removeInstructor = (index) => {
    setFormData({
      ...formData,
      instructors: (formData.instructors || []).filter((_, i) => i !== index)
    })
  }

  const addQualification = (instructorIndex) => {
    const updated = [...(formData.instructors || [])]
    updated[instructorIndex].qualifications = [...(updated[instructorIndex].qualifications || []), { en: '', zh: '' }]
    setFormData({ ...formData, instructors: updated })
  }

  const updateQualification = (instructorIndex, qualIndex, field, value) => {
    const updated = [...(formData.instructors || [])]
    updated[instructorIndex].qualifications[qualIndex] = {
      ...updated[instructorIndex].qualifications[qualIndex],
      [field]: value
    }
    setFormData({ ...formData, instructors: updated })
  }

  const removeQualification = (instructorIndex, qualIndex) => {
    const updated = [...(formData.instructors || [])]
    updated[instructorIndex].qualifications = updated[instructorIndex].qualifications.filter((_, i) => i !== qualIndex)
    setFormData({ ...formData, instructors: updated })
  }

  const addSpecialization = (instructorIndex) => {
    const updated = [...(formData.instructors || [])]
    updated[instructorIndex].specializations = [...(updated[instructorIndex].specializations || []), { en: '', zh: '' }]
    setFormData({ ...formData, instructors: updated })
  }

  const updateSpecialization = (instructorIndex, specIndex, field, value) => {
    const updated = [...(formData.instructors || [])]
    updated[instructorIndex].specializations[specIndex] = {
      ...updated[instructorIndex].specializations[specIndex],
      [field]: value
    }
    setFormData({ ...formData, instructors: updated })
  }

  const removeSpecialization = (instructorIndex, specIndex) => {
    const updated = [...(formData.instructors || [])]
    updated[instructorIndex].specializations = updated[instructorIndex].specializations.filter((_, i) => i !== specIndex)
    setFormData({ ...formData, instructors: updated })
  }

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Instructors Page</h2>
      </div>

      <div className="space-y-6 mb-8">
        <div>
          <h3 className="text-xl font-semibold text-primary-400 mb-4">Page Header</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title (English)</label>
              <input
                type="text"
                value={formData.heroTitle?.en || ''}
                onChange={(e) => setFormData({ ...formData, heroTitle: { ...formData.heroTitle, en: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Title (繁體中文)</label>
              <input
                type="text"
                value={formData.heroTitle?.zh || ''}
                onChange={(e) => setFormData({ ...formData, heroTitle: { ...formData.heroTitle, zh: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle (English)</label>
              <input
                type="text"
                value={formData.heroSubtitle?.en || ''}
                onChange={(e) => setFormData({ ...formData, heroSubtitle: { ...formData.heroSubtitle, en: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Hero Subtitle (繁體中文)</label>
              <input
                type="text"
                value={formData.heroSubtitle?.zh || ''}
                onChange={(e) => setFormData({ ...formData, heroSubtitle: { ...formData.heroSubtitle, zh: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (English)</label>
              <textarea
                value={formData.description?.en || ''}
                onChange={(e) => setFormData({ ...formData, description: { ...formData.description, en: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                rows={2}
              />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-300 mb-2">Description (繁體中文)</label>
              <textarea
                value={formData.description?.zh || ''}
                onChange={(e) => setFormData({ ...formData, description: { ...formData.description, zh: e.target.value } })}
                className="w-full px-4 py-3 glass border border-white/20 rounded-lg text-white"
                rows={2}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-primary-400">Instructors</h3>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={addInstructor}
            className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg"
          >
            <Plus className="h-4 w-4 inline mr-1" />
            Add Instructor
          </motion.button>
        </div>
        <div className="space-y-6">
          {(formData.instructors || []).map((instructor, index) => (
            <div key={index} className="glass rounded-lg p-6">
              <div className="flex justify-between mb-4">
                <span className="text-white font-medium">Instructor {index + 1}</span>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => removeInstructor(index)}
                  className="text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </motion.button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name (English)</label>
                    <input
                      type="text"
                      value={instructor.name?.en || ''}
                      onChange={(e) => updateInstructor(index, 'name.en', e.target.value)}
                      className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Name (繁體中文)</label>
                    <input
                      type="text"
                      value={instructor.name?.zh || ''}
                      onChange={(e) => updateInstructor(index, 'name.zh', e.target.value)}
                      className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Title (English)</label>
                    <input
                      type="text"
                      value={instructor.title?.en || ''}
                      onChange={(e) => updateInstructor(index, 'title.en', e.target.value)}
                      className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Title (繁體中文)</label>
                    <input
                      type="text"
                      value={instructor.title?.zh || ''}
                      onChange={(e) => updateInstructor(index, 'title.zh', e.target.value)}
                      className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Image URL</label>
                  <input
                    type="url"
                    value={instructor.image || ''}
                    onChange={(e) => updateInstructor(index, 'image', e.target.value)}
                    className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                    <input
                      type="email"
                      value={instructor.email || ''}
                      onChange={(e) => updateInstructor(index, 'email', e.target.value)}
                      className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">LinkedIn URL</label>
                    <input
                      type="url"
                      value={instructor.linkedin || ''}
                      onChange={(e) => updateInstructor(index, 'linkedin', e.target.value)}
                      className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Bio (English)</label>
                  <textarea
                    value={instructor.bio?.en || ''}
                    onChange={(e) => updateInstructor(index, 'bio.en', e.target.value)}
                    className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Bio (繁體中文)</label>
                  <textarea
                    value={instructor.bio?.zh || ''}
                    onChange={(e) => updateInstructor(index, 'bio.zh', e.target.value)}
                    className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                    rows={3}
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-300">Qualifications</label>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addQualification(index)}
                      className="px-2 py-1 bg-primary-500/20 text-primary-400 rounded text-xs"
                    >
                      <Plus className="h-3 w-3 inline mr-1" />
                      Add
                    </motion.button>
                  </div>
                  <div className="space-y-2">
                    {(instructor.qualifications || []).map((qual, qualIndex) => (
                      <div key={qualIndex} className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Qualification (English)"
                          value={qual.en || ''}
                          onChange={(e) => updateQualification(index, qualIndex, 'en', e.target.value)}
                          className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Qualification (繁體中文)"
                          value={qual.zh || ''}
                          onChange={(e) => updateQualification(index, qualIndex, 'zh', e.target.value)}
                          className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeQualification(index, qualIndex)}
                          className="text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-300">Specializations</label>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addSpecialization(index)}
                      className="px-2 py-1 bg-primary-500/20 text-primary-400 rounded text-xs"
                    >
                      <Plus className="h-3 w-3 inline mr-1" />
                      Add
                    </motion.button>
                  </div>
                  <div className="space-y-2">
                    {(instructor.specializations || []).map((spec, specIndex) => (
                      <div key={specIndex} className="flex items-center space-x-2">
                        <input
                          type="text"
                          placeholder="Specialization (English)"
                          value={spec.en || ''}
                          onChange={(e) => updateSpecialization(index, specIndex, 'en', e.target.value)}
                          className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                        <input
                          type="text"
                          placeholder="Specialization (繁體中文)"
                          value={spec.zh || ''}
                          onChange={(e) => updateSpecialization(index, specIndex, 'zh', e.target.value)}
                          className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                        />
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeSpecialization(index, specIndex)}
                          className="text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onSave(formData)}
        className="mt-6 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold"
      >
        Save All Changes
      </motion.button>
    </div>
  )
}

// Page Templates Editor
function PageTemplatesEditor({ content, onSave }) {
  const [pages, setPages] = useState(content || {})
  const [selectedPage, setSelectedPage] = useState(null)
  const [editingSection, setEditingSection] = useState(null)

  const addPage = () => {
    const slug = prompt('Enter page slug (e.g., "services"):')
    if (slug) {
      setPages({
        ...pages,
        [slug]: {
          slug,
          title: { en: '', zh: '' },
          sections: [],
        }
      })
      setSelectedPage(slug)
    }
  }

  const deletePage = (slug) => {
    if (confirm(`Delete page "${slug}"?`)) {
      const updated = { ...pages }
      delete updated[slug]
      setPages(updated)
      if (selectedPage === slug) {
        setSelectedPage(null)
      }
    }
  }

  const addSection = () => {
    if (!selectedPage) return
    const updated = { ...pages }
    updated[selectedPage].sections = [
      ...(updated[selectedPage].sections || []),
      {
        layout: 'alternate',
        title: { en: '', zh: '' },
        subtitle: { en: '', zh: '' },
        content: { en: '', zh: '' },
        text: { en: '', zh: '' },
        image: '',
        video: '',
        items: [],
      }
    ]
    setPages(updated)
  }

  const updateSection = (sectionIndex, field, value) => {
    if (!selectedPage) return
    const updated = { ...pages }
    const section = updated[selectedPage].sections[sectionIndex]
    if (field.includes('.')) {
      const [parent, child] = field.split('.')
      section[parent] = { ...section[parent], [child]: value }
    } else {
      section[field] = value
    }
    setPages(updated)
  }

  const removeSection = (sectionIndex) => {
    if (!selectedPage) return
    const updated = { ...pages }
    updated[selectedPage].sections = updated[selectedPage].sections.filter((_, i) => i !== sectionIndex)
    setPages(updated)
  }

  const addSectionItem = (sectionIndex) => {
    if (!selectedPage) return
    const updated = { ...pages }
    updated[selectedPage].sections[sectionIndex].items = [
      ...(updated[selectedPage].sections[sectionIndex].items || []),
      { en: '', zh: '' }
    ]
    setPages(updated)
  }

  const updateSectionItem = (sectionIndex, itemIndex, field, value) => {
    if (!selectedPage) return
    const updated = { ...pages }
    updated[selectedPage].sections[sectionIndex].items[itemIndex][field] = value
    setPages(updated)
  }

  const removeSectionItem = (sectionIndex, itemIndex) => {
    if (!selectedPage) return
    const updated = { ...pages }
    updated[selectedPage].sections[sectionIndex].items = updated[selectedPage].sections[sectionIndex].items.filter((_, i) => i !== itemIndex)
    setPages(updated)
  }

  const handleFileUpload = async (file, sectionIndex, type) => {
    try {
      const timestamp = Date.now()
      const fileExtension = file.name.split('.').pop()
      const fileName = `pages/${timestamp}.${fileExtension}`
      const url = await uploadFile(file, fileName)
      updateSection(sectionIndex, type, url)
      toast.success('File uploaded!')
    } catch (error) {
      toast.error('Upload failed')
    }
  }

  const imageDropzone = (sectionIndex) => useDropzone({
    accept: { 'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp'] },
    onDrop: (files) => files[0] && handleFileUpload(files[0], sectionIndex, 'image'),
    multiple: false,
  })

  const videoDropzone = (sectionIndex) => useDropzone({
    accept: { 'video/*': ['.mp4', '.webm', '.ogg'] },
    onDrop: (files) => files[0] && handleFileUpload(files[0], sectionIndex, 'video'),
    multiple: false,
  })

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Page Templates</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={addPage}
          className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg"
        >
          <Plus className="h-4 w-4 inline mr-1" />
          Add Page
        </motion.button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Page List */}
        <div className="lg:col-span-1">
          <h3 className="text-lg font-semibold text-white mb-4">Pages</h3>
          <div className="space-y-2">
            {Object.keys(pages).map((slug) => (
              <motion.div
                key={slug}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedPage(slug)}
                className={`glass rounded-lg p-4 cursor-pointer ${
                  selectedPage === slug ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-white">{slug}</div>
                    <div className="text-xs text-gray-400">/page/{slug}</div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation()
                      deletePage(slug)
                    }}
                    className="text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Page Editor */}
        {selectedPage && pages[selectedPage] && (
          <div className="lg:col-span-2">
            <div className="glass rounded-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-white">Edit: {selectedPage}</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addSection}
                  className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-lg"
                >
                  <Plus className="h-4 w-4 inline mr-1" />
                  Add Section
                </motion.button>
              </div>

              <div className="space-y-6">
                {(pages[selectedPage].sections || []).map((section, sectionIndex) => {
                  const imgDrop = imageDropzone(sectionIndex)
                  const vidDrop = videoDropzone(sectionIndex)
                  return (
                    <div key={sectionIndex} className="glass rounded-lg p-4">
                      <div className="flex justify-between mb-4">
                        <span className="text-white font-medium">Section {sectionIndex + 1}</span>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => removeSection(sectionIndex)}
                          className="text-red-400"
                        >
                          <Trash2 className="h-4 w-4" />
                        </motion.button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Layout</label>
                          <select
                            value={section.layout || 'alternate'}
                            onChange={(e) => updateSection(sectionIndex, 'layout', e.target.value)}
                            className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                          >
                            <option value="alternate">Alternate (Image Left/Right)</option>
                            <option value="image-left">Image Left</option>
                            <option value="image-right">Image Right</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Title (English)</label>
                            <input
                              type="text"
                              value={section.title?.en || ''}
                              onChange={(e) => updateSection(sectionIndex, 'title.en', e.target.value)}
                              className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Title (繁體中文)</label>
                            <input
                              type="text"
                              value={section.title?.zh || ''}
                              onChange={(e) => updateSection(sectionIndex, 'title.zh', e.target.value)}
                              className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Subtitle (English)</label>
                            <input
                              type="text"
                              value={section.subtitle?.en || ''}
                              onChange={(e) => updateSection(sectionIndex, 'subtitle.en', e.target.value)}
                              className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Subtitle (繁體中文)</label>
                            <input
                              type="text"
                              value={section.subtitle?.zh || ''}
                              onChange={(e) => updateSection(sectionIndex, 'subtitle.zh', e.target.value)}
                              className="w-full px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Content (English) - HTML</label>
                          <HtmlEditor
                            value={section.content?.en || ''}
                            onChange={(value) => updateSection(sectionIndex, 'content.en', value)}
                            placeholder="Enter HTML content..."
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Content (繁體中文) - HTML</label>
                          <HtmlEditor
                            value={section.content?.zh || ''}
                            onChange={(value) => updateSection(sectionIndex, 'content.zh', value)}
                            placeholder="輸入HTML內容..."
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Image</label>
                          <div {...imgDrop.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-4 text-center cursor-pointer hover:border-primary-500 transition-all glass">
                            <input {...imgDrop.getInputProps()} />
                            {section.image ? (
                              <div>
                                <img src={section.image} alt="Section" className="max-h-24 mx-auto mb-2 rounded" />
                                <p className="text-xs text-gray-300">Click to replace</p>
                              </div>
                            ) : (
                              <div>
                                <ImageIcon className="h-8 w-8 mx-auto text-gray-400" />
                                <p className="text-xs text-gray-300 mt-2">Drag & drop or click</p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Video (Optional)</label>
                          <div {...vidDrop.getRootProps()} className="border-2 border-dashed border-white/20 rounded-lg p-4 text-center cursor-pointer hover:border-primary-500 transition-all glass">
                            <input {...vidDrop.getInputProps()} />
                            {section.video ? (
                              <div>
                                <Video className="h-8 w-8 mx-auto text-green-400 mb-2" />
                                <p className="text-xs text-gray-300">Video uploaded! Click to replace</p>
                              </div>
                            ) : (
                              <div>
                                <Video className="h-8 w-8 mx-auto text-gray-400" />
                                <p className="text-xs text-gray-300 mt-2">Drag & drop or click</p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-medium text-gray-300">List Items (Optional)</label>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => addSectionItem(sectionIndex)}
                              className="px-2 py-1 bg-primary-500/20 text-primary-400 rounded text-xs"
                            >
                              <Plus className="h-3 w-3 inline mr-1" />
                              Add Item
                            </motion.button>
                          </div>
                          <div className="space-y-2">
                            {(section.items || []).map((item, itemIndex) => (
                              <div key={itemIndex} className="flex items-center space-x-2">
                                <input
                                  type="text"
                                  placeholder="Item (English)"
                                  value={item.en || ''}
                                  onChange={(e) => updateSectionItem(sectionIndex, itemIndex, 'en', e.target.value)}
                                  className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                                />
                                <input
                                  type="text"
                                  placeholder="Item (繁體中文)"
                                  value={item.zh || ''}
                                  onChange={(e) => updateSectionItem(sectionIndex, itemIndex, 'zh', e.target.value)}
                                  className="flex-1 px-3 py-2 glass border border-white/20 rounded text-white text-sm"
                                />
                                <motion.button
                                  type="button"
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => removeSectionItem(sectionIndex, itemIndex)}
                                  className="text-red-400"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </motion.button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSave(pages)}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold"
              >
                Save Page
              </motion.button>
            </div>
          </div>
        )}

        {!selectedPage && (
          <div className="lg:col-span-2 flex items-center justify-center glass rounded-lg p-12">
            <p className="text-gray-400">Select a page to edit or create a new one</p>
          </div>
        )}
      </div>
    </div>
  )
}
