// Instagram integration utilities
// Note: Instagram Basic Display API requires OAuth flow
// For now, we'll store Instagram URLs and fetch them via client-side

export interface InstagramPost {
  id: string;
  media_url: string;
  permalink: string;
  caption?: string;
  timestamp: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
}

// This is a placeholder for Instagram API integration
// You'll need to set up Instagram Basic Display API or Graph API
// and implement OAuth flow to get access tokens

export const fetchInstagramPosts = async (accessToken?: string): Promise<InstagramPost[]> => {
  // TODO: Implement Instagram API integration
  // This requires:
  // 1. Instagram App setup on Facebook Developers
  // 2. OAuth flow to get access token
  // 3. API calls to fetch user media
  
  if (!accessToken) {
    console.warn('Instagram access token not provided');
    return [];
  }
  
  try {
    // Example API call (adjust based on your Instagram API setup)
    const response = await fetch(
      `https://graph.instagram.com/me/media?fields=id,media_type,media_url,permalink,caption,timestamp&access_token=${accessToken}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch Instagram posts');
    }
    
    const data = await response.json();
    return data.data || [];
  } catch (error) {
    console.error('Error fetching Instagram posts:', error);
    return [];
  }
};

// Helper to extract Instagram post ID from URL
export const extractInstagramPostId = (url: string): string | null => {
  const match = url.match(/instagram\.com\/p\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
};

