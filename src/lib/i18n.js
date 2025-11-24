import { collection, doc, getDoc, setDoc, getDocs } from 'firebase/firestore'
import { db } from './firebase'

const defaultTranslations = {
  en: {
    nav: {
      home: 'Home',
      gallery: 'Gallery',
      courses: 'Courses',
      about: 'About',
      admin: 'Admin',
    },
    hero: {
      title: 'NextElite',
      subtitle: 'Education Center',
      description: 'Empowering minds through logic, debate, and critical thinking.',
    },
    common: {
      learnMore: 'Learn More',
      explore: 'Explore',
      viewMore: 'View More',
    },
  },
  zh: {
    nav: {
      home: '首頁',
      gallery: '畫廊',
      courses: '課程',
      about: '關於我們',
      admin: '管理',
    },
    hero: {
      title: 'NextElite',
      subtitle: '教育中心',
      description: '通過邏輯、辯論和批判性思維賦能思維。',
    },
    common: {
      learnMore: '了解更多',
      explore: '探索',
      viewMore: '查看更多',
    },
  },
}

let translations = { ...defaultTranslations }

export const getTranslations = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'translations'))
    const customTranslations = {}
    querySnapshot.forEach((doc) => {
      customTranslations[doc.id] = doc.data()
    })
    
    // Merge with defaults
    translations = {
      en: { ...defaultTranslations.en, ...customTranslations.en },
      zh: { ...defaultTranslations.zh, ...customTranslations.zh },
    }
    return translations
  } catch (error) {
    console.error('Error loading translations:', error)
    return translations
  }
}

export const updateTranslations = async (lang, key, value) => {
  try {
    const docRef = doc(db, 'translations', lang)
    const docSnap = await getDoc(docRef)
    const current = docSnap.exists() ? docSnap.data() : {}
    
    const keys = key.split('.')
    let obj = current
    for (let i = 0; i < keys.length - 1; i++) {
      if (!obj[keys[i]]) obj[keys[i]] = {}
      obj = obj[keys[i]]
    }
    obj[keys[keys.length - 1]] = value
    
    await setDoc(docRef, current, { merge: true })
    translations[lang] = { ...translations[lang], ...current }
  } catch (error) {
    console.error('Error updating translations:', error)
    throw error
  }
}

export const t = (key, lang = 'en') => {
  const keys = key.split('.')
  let value = translations[lang]
  for (const k of keys) {
    value = value?.[k]
    if (value === undefined) {
      // Fallback to English
      value = translations.en
      for (const k2 of keys) {
        value = value?.[k2]
      }
      break
    }
  }
  return value || key
}

export const getCurrentLang = () => {
  return localStorage.getItem('lang') || 'en'
}

export const setCurrentLang = (lang) => {
  localStorage.setItem('lang', lang)
}

