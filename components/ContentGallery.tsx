'use client'

import { useEffect, useState } from 'react';
import { getContent, ContentItem } from '@/lib/content';
import { Play, Image as ImageIcon, ExternalLink } from 'lucide-react';

export function ContentGallery() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const items = await getContent(true); // Only published content
        setContent(items);
      } catch (error) {
        console.error('Error fetching content:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContent();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <div id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">Our Gallery</h2>
      
      {content.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No content available yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {content.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              {item.type === 'video' ? (
                <div className="relative aspect-video bg-gray-900">
                  <video
                    src={item.url}
                    className="w-full h-full object-cover"
                    controls
                    poster={item.thumbnailUrl}
                  />
                  <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded flex items-center">
                    <Play className="h-4 w-4 mr-1" />
                    Video
                  </div>
                </div>
              ) : (
                <div className="relative aspect-square bg-gray-100">
                  <img
                    src={item.url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded flex items-center">
                    <ImageIcon className="h-4 w-4 mr-1" />
                    Photo
                  </div>
                </div>
              )}
              
              <div className="p-4">
                <h3 className="font-semibold text-lg mb-2 text-gray-900">{item.title}</h3>
                {item.description && (
                  <p className="text-gray-600 text-sm mb-3">{item.description}</p>
                )}
                {item.instagramUrl && (
                  <a
                    href={item.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 text-sm flex items-center"
                  >
                    <ExternalLink className="h-4 w-4 mr-1" />
                    View on Instagram
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

