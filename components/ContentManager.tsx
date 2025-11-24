'use client'

import { useState, useEffect } from 'react';
import { getContent, createContent, updateContent, deleteContent, ContentItem } from '@/lib/content';
import { uploadFile, deleteFile } from '@/lib/storage';
import { useAuth } from './AuthProvider';
import { Plus, Edit, Trash2, Upload, X, Save, Image as ImageIcon, Video, ExternalLink } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

export function ContentManager() {
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<Partial<ContentItem>>({
    title: '',
    description: '',
    type: 'photo',
    url: '',
    thumbnailUrl: '',
    instagramUrl: '',
    published: true,
  });
  const [uploading, setUploading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const items = await getContent(false); // Get all content for admin
      setContent(items);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file: File, type: 'photo' | 'video') => {
    setUploading(true);
    try {
      const timestamp = Date.now();
      const fileExtension = file.name.split('.').pop();
      const fileName = `${type}s/${timestamp}.${fileExtension}`;
      const url = await uploadFile(file, fileName);
      
      if (type === 'video') {
        setFormData({ ...formData, url, type: 'video' });
      } else {
        setFormData({ ...formData, url, type: 'photo' });
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Failed to upload file. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const photoDropzone = useDropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles[0]) {
        handleFileUpload(acceptedFiles[0], 'photo');
      }
    },
    multiple: false,
  });

  const videoDropzone = useDropzone({
    accept: {
      'video/*': ['.mp4', '.webm', '.ogg']
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles[0]) {
        handleFileUpload(acceptedFiles[0], 'video');
      }
    },
    multiple: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.url) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      if (editingId) {
        await updateContent(editingId, formData);
      } else {
        await createContent({
          ...formData as ContentItem,
          createdBy: user?.uid || '',
        });
      }
      
      setShowForm(false);
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        type: 'photo',
        url: '',
        thumbnailUrl: '',
        instagramUrl: '',
        published: true,
      });
      fetchContent();
    } catch (error) {
      console.error('Error saving content:', error);
      alert('Failed to save content. Please try again.');
    }
  };

  const handleEdit = (item: ContentItem) => {
    setEditingId(item.id || null);
    setFormData({
      title: item.title,
      description: item.description,
      type: item.type,
      url: item.url,
      thumbnailUrl: item.thumbnailUrl,
      instagramUrl: item.instagramUrl,
      published: item.published,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string, url: string) => {
    if (!confirm('Are you sure you want to delete this content?')) {
      return;
    }

    try {
      // Extract file path from URL and delete from storage
      const urlParts = url.split('/');
      const filePath = urlParts.slice(urlParts.indexOf('o') + 1).join('/').split('?')[0];
      try {
        await deleteFile(decodeURIComponent(filePath));
      } catch (error) {
        console.error('Error deleting file from storage:', error);
      }
      
      await deleteContent(id);
      fetchContent();
    } catch (error) {
      console.error('Error deleting content:', error);
      alert('Failed to delete content. Please try again.');
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      type: 'photo',
      url: '',
      thumbnailUrl: '',
      instagramUrl: '',
      published: true,
    });
  };

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Content Items</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          Add Content
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">
                  {editingId ? 'Edit Content' : 'Add New Content'}
                </h3>
                <button onClick={resetForm} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Content Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'photo' | 'video' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500"
                  >
                    <option value="photo">Photo</option>
                    <option value="video">Video</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Upload {formData.type === 'photo' ? 'Photo' : 'Video'} *
                  </label>
                  {formData.type === 'photo' ? (
                    <div
                      {...photoDropzone.getRootProps()}
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary-500"
                    >
                      <input {...photoDropzone.getInputProps()} />
                      {formData.url ? (
                        <div className="space-y-2">
                          <ImageIcon className="h-12 w-12 mx-auto text-green-500" />
                          <p className="text-sm text-gray-600">File uploaded successfully</p>
                          <p className="text-xs text-gray-500 truncate">{formData.url}</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="h-12 w-12 mx-auto text-gray-400" />
                          <p className="text-sm text-gray-600">
                            Drag & drop a photo here, or click to select
                          </p>
                          <p className="text-xs text-gray-500">PNG, JPG, GIF, WEBP</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div
                      {...videoDropzone.getRootProps()}
                      className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary-500"
                    >
                      <input {...videoDropzone.getInputProps()} />
                      {formData.url ? (
                        <div className="space-y-2">
                          <Video className="h-12 w-12 mx-auto text-green-500" />
                          <p className="text-sm text-gray-600">File uploaded successfully</p>
                          <p className="text-xs text-gray-500 truncate">{formData.url}</p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="h-12 w-12 mx-auto text-gray-400" />
                          <p className="text-sm text-gray-600">
                            Drag & drop a video here, or click to select
                          </p>
                          <p className="text-xs text-gray-500">MP4, WEBM, OGG</p>
                        </div>
                      )}
                    </div>
                  )}
                  {uploading && (
                    <p className="text-sm text-primary-600 mt-2">Uploading...</p>
                  )}
                </div>

                {formData.type === 'video' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Thumbnail URL (optional)
                    </label>
                    <input
                      type="url"
                      value={formData.thumbnailUrl}
                      onChange={(e) => setFormData({ ...formData, thumbnailUrl: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500"
                      placeholder="https://..."
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Instagram URL (optional)
                  </label>
                  <input
                    type="url"
                    value={formData.instagramUrl}
                    onChange={(e) => setFormData({ ...formData, instagramUrl: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500"
                    placeholder="https://instagram.com/p/..."
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="published"
                    checked={formData.published}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <label htmlFor="published" className="ml-2 block text-sm text-gray-700">
                    Published (visible on website)
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 flex items-center disabled:opacity-50"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {editingId ? 'Update' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white shadow rounded-lg overflow-hidden">
        {content.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No content items yet. Click "Add Content" to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Preview
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {content.map((item) => (
                  <tr key={item.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {item.type === 'video' ? (
                        <Video className="h-8 w-8 text-primary-600" />
                      ) : (
                        <ImageIcon className="h-8 w-8 text-primary-600" />
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{item.title}</div>
                      {item.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        {item.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          item.published
                            ? 'bg-green-100 text-green-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {item.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Edit className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => item.id && item.url && handleDelete(item.id, item.url)}
                          className="text-red-600 hover:text-red-900"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                        {item.instagramUrl && (
                          <a
                            href={item.instagramUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-900"
                          >
                            <ExternalLink className="h-5 w-5" />
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

