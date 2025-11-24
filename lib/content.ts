import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc,
  query,
  orderBy,
  where,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase';

export interface ContentItem {
  id?: string;
  title: string;
  description?: string;
  type: 'video' | 'photo';
  url: string;
  thumbnailUrl?: string;
  instagramUrl?: string;
  createdAt?: Date;
  updatedAt?: Date;
  createdBy?: string;
  published?: boolean;
}

export const createContent = async (content: Omit<ContentItem, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'content'), {
      ...content,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      published: content.published ?? true,
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating content:', error);
    throw error;
  }
};

export const updateContent = async (id: string, content: Partial<ContentItem>) => {
  try {
    const docRef = doc(db, 'content', id);
    await updateDoc(docRef, {
      ...content,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating content:', error);
    throw error;
  }
};

export const deleteContent = async (id: string) => {
  try {
    await deleteDoc(doc(db, 'content', id));
  } catch (error) {
    console.error('Error deleting content:', error);
    throw error;
  }
};

export const getContent = async (publishedOnly: boolean = false): Promise<ContentItem[]> => {
  try {
    let q = query(collection(db, 'content'), orderBy('createdAt', 'desc'));
    
    if (publishedOnly) {
      q = query(collection(db, 'content'), where('published', '==', true), orderBy('createdAt', 'desc'));
    }
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate(),
      updatedAt: doc.data().updatedAt?.toDate(),
    })) as ContentItem[];
  } catch (error) {
    console.error('Error getting content:', error);
    throw error;
  }
};

export const getContentById = async (id: string): Promise<ContentItem | null> => {
  try {
    const docRef = doc(db, 'content', id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate(),
        updatedAt: docSnap.data().updatedAt?.toDate(),
      } as ContentItem;
    }
    return null;
  } catch (error) {
    console.error('Error getting content by id:', error);
    throw error;
  }
};

