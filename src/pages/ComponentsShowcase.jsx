import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Card, Modal, Tabs, ProgressBar, Badge, Tooltip, 
  Skeleton, Carousel, Timeline, CurriculumPath, Table,
  Input, Textarea, Select, Checkbox, Radio
} from '../components'
import { 
  BookOpen, CheckCircle, Mail, Calendar, 
  User, Settings, Sparkles, Home, Award
} from 'lucide-react'

export default function ComponentsShowcase() {
  const [modalOpen, setModalOpen] = useState(false)
  const [progress, setProgress] = useState(65)

  const tabs = [
    { 
      id: 'overview', 
      label: 'Overview', 
      icon: Home,
      content: (
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white">Welcome to Components Showcase</h3>
          <p className="text-gray-400">This page demonstrates all reusable components available in your project.</p>
        </div>
      )
    },
    { 
      id: 'cards', 
      label: 'Cards', 
      icon: BookOpen,
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            title="Default Card"
            description="This is a default card variant"
            icon={BookOpen}
            variant="default"
          />
          <Card
            title="Elevated Card"
            description="This card has elevated shadow"
            icon={Award}
            variant="elevated"
          />
          <Card
            title="Outlined Card"
            description="This card has a border outline"
            icon={Sparkles}
            variant="outlined"
          />
        </div>
      )
    },
    { 
      id: 'forms', 
      label: 'Forms', 
      icon: Settings,
      content: (
        <div className="space-y-6 max-w-2xl">
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            icon={Mail}
          />
          <Textarea
            label="Message"
            placeholder="Enter your message"
            rows={4}
          />
          <Select
            label="Course Level"
            options={[
              { value: '1', label: 'Level 1' },
              { value: '2', label: 'Level 2' },
              { value: '3', label: 'Level 3' },
            ]}
            placeholder="Select level"
          />
          <Checkbox label="I agree to the terms and conditions" />
          <Radio
            label="Preferred Language"
            name="language"
            options={[
              { value: 'en', label: 'English' },
              { value: 'zh', label: '繁體中文' },
            ]}
          />
        </div>
      )
    },
  ]

  const timelineItems = [
    {
      date: '2024-01-15',
      title: 'Course Started',
      description: 'Introduction to Logic and Reasoning',
      completed: true,
      icon: CheckCircle,
    },
    {
      date: '2024-02-01',
      title: 'Mid-term Assessment',
      description: 'Complete first module assessment',
      active: true,
    },
    {
      date: '2024-02-15',
      title: 'Advanced Topics',
      description: 'Begin advanced logic concepts',
    },
  ]

  const curriculumModules = [
    {
      title: 'Introduction to Logic',
      description: 'Learn the fundamentals of logical reasoning',
      duration: '2 hours',
      lessons: ['Basic Concepts', 'Logical Operators', 'Truth Tables'],
      progress: 100,
    },
    {
      title: 'Argument Analysis',
      description: 'Master the art of analyzing arguments',
      duration: '3 hours',
      lessons: ['Premises and Conclusions', 'Identifying Fallacies'],
      progress: 50,
    },
    {
      title: 'Debate Techniques',
      description: 'Advanced debate and persuasion methods',
      duration: '4 hours',
      lessons: ['Rhetoric', 'Counter-arguments'],
      progress: 0,
    },
  ]

  const tableHeaders = [
    { key: 'name', label: 'Student Name', sortable: true },
    { key: 'course', label: 'Course', sortable: true },
    { key: 'progress', label: 'Progress', sortable: true },
  ]

  const tableRows = [
    { name: 'John Doe', course: 'Logic 101', progress: '85%' },
    { name: 'Jane Smith', course: 'Debate Mastery', progress: '92%' },
    { name: 'Bob Johnson', course: 'Logic 101', progress: '78%' },
  ]

  const carouselItems = [
    <div key="1" className="h-64 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">Slide 1</div>,
    <div key="2" className="h-64 bg-gradient-to-r from-accent-500 to-accent-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">Slide 2</div>,
    <div key="3" className="h-64 bg-gradient-to-r from-success-500 to-success-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">Slide 3</div>,
  ]

  return (
    <div className="min-h-screen pt-20 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="text-gradient">Components Showcase</span>
          </h1>
          <p className="text-xl text-gray-400">
            Explore all reusable components available in your project
          </p>
        </motion.div>

        {/* Tabs Component */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Tabs Component</h2>
          <Tabs tabs={tabs} defaultTab="overview" />
        </section>

        {/* Progress Bars */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Progress Bars</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 text-white">Linear Progress</h3>
              <ProgressBar value={progress} max={100} variant="linear" color="primary" />
              <div className="mt-4 flex space-x-2">
                <button onClick={() => setProgress(Math.max(0, progress - 10))} className="px-4 py-2 glass rounded-lg text-white">-10</button>
                <button onClick={() => setProgress(Math.min(100, progress + 10))} className="px-4 py-2 glass rounded-lg text-white">+10</button>
              </div>
            </div>
            <div className="glass rounded-2xl p-6 flex flex-col items-center">
              <h3 className="text-xl font-bold mb-4 text-white">Circular Progress</h3>
              <ProgressBar value={progress} max={100} variant="circular" color="primary" />
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Badges</h2>
          <div className="flex flex-wrap gap-4">
            <Badge variant="default">Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="gray">Gray</Badge>
            <Badge variant="default" icon={CheckCircle}>With Icon</Badge>
            <Badge variant="default" onDismiss={() => alert('Dismissed!')}>Dismissible</Badge>
          </div>
        </section>

        {/* Tooltips */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Tooltips</h2>
          <div className="flex flex-wrap gap-4">
            <Tooltip content="This is a top tooltip" position="top">
              <button className="px-4 py-2 glass rounded-lg text-white">Hover Top</button>
            </Tooltip>
            <Tooltip content="This is a bottom tooltip" position="bottom">
              <button className="px-4 py-2 glass rounded-lg text-white">Hover Bottom</button>
            </Tooltip>
            <Tooltip content="This is a left tooltip" position="left">
              <button className="px-4 py-2 glass rounded-lg text-white">Hover Left</button>
            </Tooltip>
            <Tooltip content="This is a right tooltip" position="right">
              <button className="px-4 py-2 glass rounded-lg text-white">Hover Right</button>
            </Tooltip>
          </div>
        </section>

        {/* Skeleton Loaders */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Skeleton Loaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="80%" />
              <Skeleton variant="text" width="60%" />
            </div>
            <div className="flex items-center space-x-4">
              <Skeleton variant="circular" width="40px" />
              <div className="flex-1 space-y-2">
                <Skeleton variant="text" width="100%" />
                <Skeleton variant="text" width="70%" />
              </div>
            </div>
            <Skeleton variant="card" />
          </div>
        </section>

        {/* Carousel */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Carousel</h2>
          <Carousel
            items={carouselItems}
            autoPlay={true}
            interval={3000}
            showDots={true}
            showArrows={true}
          />
        </section>

        {/* Timeline */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Timeline</h2>
          <div className="glass rounded-2xl p-8">
            <Timeline items={timelineItems} orientation="vertical" />
          </div>
        </section>

        {/* Curriculum Path */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Curriculum Path</h2>
          <div className="glass rounded-2xl p-8">
            <CurriculumPath
              modules={curriculumModules}
              currentModule={1}
              onModuleClick={(index) => alert(`Clicked module ${index + 1}`)}
            />
          </div>
        </section>

        {/* Table */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Table</h2>
          <Table
            headers={tableHeaders}
            rows={tableRows}
            striped={true}
            hoverable={true}
            sortable={true}
            onRowClick={(row) => alert(`Clicked: ${row.name}`)}
          />
        </section>

        {/* Modal */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-white">Modal</h2>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setModalOpen(true)}
            className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg font-semibold"
          >
            Open Modal
          </motion.button>
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Example Modal"
            size="md"
          >
            <div className="space-y-4">
              <p className="text-gray-300">This is a modal dialog. You can put any content here.</p>
              <p className="text-gray-300">Press ESC or click outside to close.</p>
            </div>
          </Modal>
        </section>
      </div>
    </div>
  )
}

