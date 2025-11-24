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

export const createCourse = async (course) => {
  try {
    const docRef = await addDoc(collection(db, 'courses'), {
      ...course,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      published: course.published ?? true,
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating course:', error);
    throw error;
  }
};

export const updateCourse = async (id, course) => {
  try {
    const docRef = doc(db, 'courses', id);
    await updateDoc(docRef, {
      ...course,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating course:', error);
    throw error;
  }
};

export const deleteCourse = async (id) => {
  try {
    const docRef = doc(db, 'courses', id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error('Error deleting course:', error);
    throw error;
  }
};

export const getCourses = async (publishedOnly = false) => {
  try {
    let courses = [];
    
    // Try to get all courses first
    try {
      const querySnapshot = await getDocs(collection(db, 'courses'));
      courses = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error('Error getting courses:', error);
      return [];
    }

    // Filter by published status if needed
    if (publishedOnly) {
      courses = courses.filter(course => course.published === true);
    }

    // Sort by createdAt if available
    courses.sort((a, b) => {
      const aTime = a.createdAt?.toMillis?.() || a.createdAt || 0;
      const bTime = b.createdAt?.toMillis?.() || b.createdAt || 0;
      return bTime - aTime; // Descending order
    });

    return courses;
  } catch (error) {
    console.error('Error getting courses:', error);
    return [];
  }
};

export const getCourse = async (id) => {
  try {
    const docRef = doc(db, 'courses', id);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting course:', error);
    return null;
  }
};

export const getCourseBySlug = async (slug) => {
  try {
    const q = query(collection(db, 'courses'), where('slug', '==', slug));
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const doc = querySnapshot.docs[0];
      return { id: doc.id, ...doc.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting course by slug:', error);
    return null;
  }
};

