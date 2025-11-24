import { useState, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BookOpen, Clock, Users, Award, CheckCircle } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { getCourseBySlug } from '../lib/courses'
import Accordion from '../components/Accordion'
import LearningPath from '../components/LearningPath'
import Table from '../components/Table'

export default function CourseDetail() {
  const { slug } = useParams()
  const { translate, lang } = useLanguage()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadCourse = async () => {
      if (slug) {
        const courseData = await getCourseBySlug(slug)
        setCourse(courseData)
      }
      setLoading(false)
    }
    loadCourse()
  }, [slug])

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

  if (!course) {
    return <Navigate to="/courses" replace />
  }

  // Default course data structure
  const defaultCourse = {
    id: '1',
    level: 'Level 1',
    title: { en: 'Introduction to Logic', zh: '邏輯入門' },
    description: {
      en: 'Learn the fundamentals of logical reasoning and critical thinking. This course covers basic logical structures, argument analysis, and problem-solving techniques.',
      zh: '學習邏輯推理和批判性思維的基礎。本課程涵蓋基本邏輯結構、論證分析和問題解決技巧。',
    },
    curriculum: [
      {
        title: { en: 'Week 1: Foundations of Logic', zh: '第1週：邏輯基礎' },
        content: {
          en: 'Introduction to logical thinking, basic concepts, and terminology. Understanding premises and conclusions.',
          zh: '邏輯思維介紹、基本概念和術語。理解前提和結論。',
        },
      },
      {
        title: { en: 'Week 2: Logical Structures', zh: '第2週：邏輯結構' },
        content: {
          en: 'Exploring different types of logical structures: deductive, inductive, and abductive reasoning.',
          zh: '探索不同類型的邏輯結構：演繹、歸納和溯因推理。',
        },
      },
    ],
    learningPath: [
      {
        title: { en: 'Understand Basic Concepts', zh: '理解基本概念' },
        description: { en: 'Master fundamental logical terms', zh: '掌握基本邏輯術語' },
        details: [
          { en: 'Premises and conclusions', zh: '前提和結論' },
          { en: 'Logical operators', zh: '邏輯運算符' },
        ],
      },
      {
        title: { en: 'Analyze Arguments', zh: '分析論證' },
        description: { en: 'Learn to break down complex arguments', zh: '學習分解複雜論證' },
        details: [
          { en: 'Argument structure', zh: '論證結構' },
          { en: 'Identifying fallacies', zh: '識別謬誤' },
        ],
      },
    ],
    schedule: {
      headers: { en: ['Week', 'Topic', 'Duration'], zh: ['週', '主題', '時長'] },
      rows: [
        { en: ['1', 'Foundations', '2 hours'], zh: ['1', '基礎', '2小時'] },
        { en: ['2', 'Structures', '2 hours'], zh: ['2', '結構', '2小時'] },
      ],
    },
  }

  // Merge with loaded course data
  const finalCourse = {
    ...defaultCourse,
    ...course,
    curriculum: course.curriculum || defaultCourse.curriculum,
    learningPath: course.learningPath || defaultCourse.learningPath,
    schedule: course.schedule || defaultCourse.schedule,
  }

  const getLocalized = (obj) => {
    if (typeof obj === 'object' && obj !== null && (obj.en || obj.zh)) {
      return obj[lang] || obj.en || obj.zh
    }
    return obj
  }

  return (
    <div className="min-h-screen pt-20 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center space-x-2 mb-4">
            <span className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-full text-sm font-semibold">
              {finalCourse.level}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            {getLocalized(finalCourse.title)}
          </h1>
        </motion.div>

        {/* Course Media */}
        {(finalCourse.image || finalCourse.video) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            {finalCourse.video ? (
              <div className="glass rounded-2xl overflow-hidden">
                <video
                  src={finalCourse.video}
                  controls
                  className="w-full h-auto max-h-[600px]"
                  poster={finalCourse.image}
                />
              </div>
            ) : finalCourse.image ? (
              <div className="glass rounded-2xl overflow-hidden">
                <img
                  src={finalCourse.image}
                  alt={getLocalized(finalCourse.title)}
                  className="w-full h-auto max-h-[600px] object-cover"
                />
              </div>
            ) : null}
          </motion.div>
        )}

        {/* Course Description */}
        {finalCourse.description && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="glass rounded-2xl p-8">
              <h2 className="text-3xl font-bold mb-6 text-white">
                {lang === 'en' ? 'Course Description' : '課程描述'}
              </h2>
              <div
                className="prose prose-invert max-w-none text-gray-300"
                dangerouslySetInnerHTML={{ __html: getLocalized(finalCourse.description) }}
              />
            </div>
          </motion.section>
        )}

        {/* Course Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {[
            { icon: Award, label: { en: 'Level', zh: '級別' }, value: finalCourse.level },
            { icon: Clock, label: { en: 'Duration', zh: '時長' }, value: finalCourse.duration || { en: '8 weeks', zh: '8週' } },
            { icon: Users, label: { en: 'Students', zh: '學生' }, value: finalCourse.students ? `${finalCourse.students}+` : '0+' },
            { icon: BookOpen, label: { en: 'Modules', zh: '模組' }, value: finalCourse.curriculum?.length ? `${finalCourse.curriculum.length}` : '0' },
          ].map((info, index) => {
            const Icon = info.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass rounded-2xl p-6 text-center"
              >
                <Icon className="h-8 w-8 text-primary-400 mx-auto mb-3" />
                <div className="text-sm text-gray-400 mb-1">{getLocalized(info.label)}</div>
                <div className="text-2xl font-bold text-white">{getLocalized(info.value)}</div>
              </motion.div>
            )
          })}
        </div>

        {/* Learning Path */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 text-white">
            {lang === 'en' ? 'Learning Path' : '學習路徑'}
          </h2>
          <div className="glass rounded-2xl p-8">
            {finalCourse.learningPath && finalCourse.learningPath.length > 0 ? (
              <LearningPath
                steps={finalCourse.learningPath.map((step) => ({
                  title: getLocalized(step.title),
                  description: getLocalized(step.description),
                  details: step.details?.map((d) => getLocalized(d)),
                }))}
              />
            ) : (
              <p className="text-gray-400">No learning path available</p>
            )}
          </div>
        </motion.section>

        {/* Curriculum Accordion */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-6 text-white">
            {lang === 'en' ? 'Curriculum' : '課程大綱'}
          </h2>
          {finalCourse.curriculum && finalCourse.curriculum.length > 0 ? (
            <Accordion
              items={finalCourse.curriculum.map((item) => ({
                title: getLocalized(item.title),
                content: typeof (item.content || item.description) === 'string' && (item.content || item.description).includes('<')
                  ? getLocalized(item.content || item.description)
                  : getLocalized(item.content || item.description),
                isHtml: typeof (item.content || item.description) === 'string' && (item.content || item.description).includes('<'),
              }))}
            />
          ) : (
            <p className="text-gray-400">No curriculum available</p>
          )}
        </motion.section>

        {/* Schedule Table */}
        {finalCourse.schedule && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-3xl font-bold mb-6 text-white">
              {lang === 'en' ? 'Course Schedule' : '課程時間表'}
            </h2>
            <Table
              headers={getLocalized(finalCourse.schedule.headers)}
              rows={finalCourse.schedule.rows.map((row) => getLocalized(row))}
              striped
              hoverable
            />
          </motion.section>
        )}
      </div>
    </div>
  )
}

