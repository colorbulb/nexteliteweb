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

export const createContent = async (content) => {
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

export const updateContent = async (id, content) => {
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

export const deleteContent = async (id) => {
  try {
    await deleteDoc(doc(db, 'content', id));
  } catch (error) {
    console.error('Error deleting content:', error);
    throw error;
  }
};

export const getContent = async (publishedOnly = false) => {
  try {
    let courses = [];
    
    // Get all content first
    try {
      const querySnapshot = await getDocs(collection(db, 'content'));
      courses = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
      }));
    } catch (error) {
      console.error('Error getting content:', error);
      return [];
    }

    // Filter by published status if needed
    if (publishedOnly) {
      courses = courses.filter(item => item.published === true);
    }

    // Sort by createdAt if available
    courses.sort((a, b) => {
      const aTime = a.createdAt?.getTime?.() || 0;
      const bTime = b.createdAt?.getTime?.() || 0;
      return bTime - aTime; // Descending order
    });

    return courses;
  } catch (error) {
    console.error('Error getting content:', error);
    return [];
  }
};

export const getContentById = async (id) => {
  try {
    const docRef = doc(db, 'content', id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data(),
        createdAt: docSnap.data().createdAt?.toDate(),
        updatedAt: docSnap.data().updatedAt?.toDate(),
      };
    }
    return null;
  } catch (error) {
    console.error('Error getting content by id:', error);
    throw error;
  }
};

