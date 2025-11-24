# Reusable Components Guide

All components are now available in your project! Here's how to use them:

## 📦 Import Components

```jsx
import { 
  Card, Modal, Tabs, ProgressBar, Badge, Tooltip, 
  Skeleton, Carousel, Timeline, CurriculumPath, Table,
  Input, Textarea, Select, Checkbox, Radio
} from '@/components'
```

## 🎴 Card Component

```jsx
<Card
  title="Course Title"
  description="Course description"
  icon={BookOpen}
  variant="default" // default, elevated, outlined, filled
  hoverable={true}
  onClick={() => console.log('clicked')}
>
  {/* Custom content */}
</Card>
```

## 💬 Modal Component

```jsx
const [isOpen, setIsOpen] = useState(false)

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="md" // sm, md, lg, xl, full
>
  {/* Modal content */}
</Modal>
```

## 📑 Tabs Component

```jsx
<Tabs
  tabs={[
    { id: 'tab1', label: 'Tab 1', icon: Home, content: <div>Content 1</div> },
    { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> },
  ]}
  defaultTab="tab1"
  onChange={(tabId) => console.log(tabId)}
/>
```

## 📊 Progress Bar

```jsx
<ProgressBar
  value={75}
  max={100}
  variant="linear" // linear or circular
  color="primary" // primary, success, accent
  size="md" // sm, md, lg
  showLabel={true}
/>
```

## 🏷️ Badge Component

```jsx
<Badge
  variant="default" // default, success, accent, gray
  size="md" // sm, md, lg
  icon={CheckCircle}
  onDismiss={() => console.log('dismissed')}
>
  Badge Text
</Badge>
```

## 💡 Tooltip Component

```jsx
<Tooltip
  content="Tooltip text"
  position="top" // top, bottom, left, right
  delay={200}
>
  <button>Hover me</button>
</Tooltip>
```

## ⏳ Skeleton Loader

```jsx
<Skeleton variant="text" width="100%" height="1rem" />
<Skeleton variant="circular" width="40px" />
<Skeleton variant="card" />
<Skeleton variant="text" count={3} />
```

## 🎠 Carousel Component

```jsx
<Carousel
  items={[
    <div>Slide 1</div>,
    <div>Slide 2</div>,
    <div>Slide 3</div>,
  ]}
  autoPlay={true}
  interval={3000}
  showDots={true}
  showArrows={true}
/>
```

## 📅 Timeline Component

```jsx
<Timeline
  orientation="vertical" // vertical or horizontal
  items={[
    {
      date: '2024-01-01',
      title: 'Event Title',
      description: 'Event description',
      completed: true,
      icon: CheckCircle,
    },
    {
      date: '2024-02-01',
      title: 'Current Event',
      description: 'Current event description',
      active: true,
    },
  ]}
/>
```

## 📚 Curriculum Path Component

```jsx
<CurriculumPath
  modules={[
    {
      title: 'Module 1',
      description: 'Module description',
      duration: '2 hours',
      lessons: ['Lesson 1', 'Lesson 2'],
      progress: 100,
    },
    {
      title: 'Module 2',
      description: 'Module description',
      duration: '3 hours',
      lessons: ['Lesson 1', 'Lesson 2', 'Lesson 3'],
      progress: 50,
    },
  ]}
  currentModule={1}
  onModuleClick={(index) => console.log(index)}
/>
```

## 📋 Enhanced Table Component

```jsx
<Table
  headers={[
    { key: 'name', label: 'Name', sortable: true },
    { key: 'age', label: 'Age', sortable: true },
    'Email', // Simple string header
  ]}
  rows={[
    { name: 'John', age: 25, email: 'john@example.com' },
    { name: 'Jane', age: 30, email: 'jane@example.com' },
  ]}
  striped={true}
  hoverable={true}
  sortable={true}
  onRowClick={(row, index) => console.log(row)}
/>
```

## 📝 Form Components

```jsx
// Input
<Input
  label="Email"
  type="email"
  placeholder="Enter email"
  icon={Mail}
  error="Invalid email"
  success={false}
/>

// Textarea
<Textarea
  label="Message"
  placeholder="Enter message"
  rows={4}
  error="Required field"
/>

// Select
<Select
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
  ]}
  placeholder="Select country"
/>

// Checkbox
<Checkbox
  label="I agree to terms"
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
/>

// Radio
<Radio
  label="Gender"
  options={[
    { value: 'male', label: 'Male' },
    { value: 'female', label: 'Female' },
  ]}
  name="gender"
/>
```

## 🎨 Styling

All components use your existing design system:
- Glass morphism effects
- Primary color scheme
- Smooth animations
- Responsive design
- Dark theme optimized

## ⚡ Performance

All components are optimized for performance:
- `willChange` hints for GPU acceleration
- Reduced animation complexity
- Efficient re-renders
- Lazy loading support

Enjoy building with these components! 🚀

