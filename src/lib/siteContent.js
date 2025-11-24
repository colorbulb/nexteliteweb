import { 
  collection, 
  doc, 
  setDoc, 
  getDoc,
  getDocs,
  updateDoc,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

// Default site content structure
const defaultContent = {
  hero: {
    title: 'NextElite',
    subtitle: 'Education Center',
    description: 'Empowering minds through logic, debate, and critical thinking. Experience excellence in education with our innovative approach to learning.',
    ctaPrimary: 'Explore Gallery',
    ctaSecondary: 'Learn More',
  },
  stats: [
    { value: '500+', label: 'Students', icon: 'Users' },
    { value: '98%', label: 'Success Rate', icon: 'Award' },
    { value: '50+', label: 'Teachers', icon: 'BookOpen' },
    { value: '24/7', label: 'Support', icon: 'Sparkles' },
  ],
  features: [
    { 
      icon: 'Brain', 
      title: 'Logic & Reasoning', 
      description: 'Develop critical thinking skills through structured logic training' 
    },
    { 
      icon: 'MessageSquare', 
      title: 'Debate Mastery', 
      description: 'Master the art of persuasive argumentation and public speaking' 
    },
    { 
      icon: 'Users', 
      title: 'Expert Teachers', 
      description: 'Learn from experienced educators dedicated to your success' 
    },
    { 
      icon: 'Award', 
      title: 'Proven Results', 
      description: 'Track record of outstanding achievements in competitions' 
    },
  ],
  about: {
    title: 'About NextElite',
    mission: 'To provide exceptional education that empowers students to reach their full potential through logic, debate, and critical thinking.',
    values: [
      { icon: 'Brain', title: 'Critical Thinking', description: 'We foster analytical minds' },
      { icon: 'MessageSquare', title: 'Debate Excellence', description: 'Master the art of argumentation' },
      { icon: 'Target', title: 'Precision', description: 'Attention to detail in every lesson' },
      { icon: 'Users', title: 'Community', description: 'Building a strong learning community' },
    ],
  },
}

export const getSiteContent = async (section = null) => {
  try {
    if (section) {
      const docRef = doc(db, 'siteContent', section);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      }
      // Return default if not found
      return defaultContent[section] || null;
    } else {
      // Get all sections
      const querySnapshot = await getDocs(collection(db, 'siteContent'));
      const content = {};
      querySnapshot.forEach((doc) => {
        content[doc.id] = doc.data();
      });
      
      // Merge with defaults for missing sections
      Object.keys(defaultContent).forEach(key => {
        if (!content[key]) {
          content[key] = defaultContent[key];
        }
      });
      
      return content;
    }
  } catch (error) {
    console.error('Error getting site content:', error);
    return section ? defaultContent[section] : defaultContent;
  }
};

export const updateSiteContent = async (section, data) => {
  try {
    const docRef = doc(db, 'siteContent', section);
    await setDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now(),
    }, { merge: true });
  } catch (error) {
    console.error('Error updating site content:', error);
    throw error;
  }
};

export const initializeSiteContent = async () => {
  try {
    // Initialize all sections with defaults if they don't exist
    for (const [section, data] of Object.entries(defaultContent)) {
      const docRef = doc(db, 'siteContent', section);
      const docSnap = await getDoc(docRef);
      if (!docSnap.exists()) {
        await setDoc(docRef, {
          ...data,
          createdAt: Timestamp.now(),
          updatedAt: Timestamp.now(),
        });
      }
    }
  } catch (error) {
    console.error('Error initializing site content:', error);
  }
};

