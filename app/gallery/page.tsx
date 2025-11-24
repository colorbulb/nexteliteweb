import { ContentGallery } from '@/components/ContentGallery'

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold text-center">Gallery</h1>
          <p className="text-center mt-4 text-primary-100">
            Explore our collection of photos and videos
          </p>
        </div>
      </div>
      <ContentGallery />
    </div>
  )
}

