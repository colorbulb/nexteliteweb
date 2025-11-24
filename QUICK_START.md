# Quick Start Guide

## 🎨 View Reusable Components

**Visit:** `http://localhost:3000/components`

This page showcases all 13 reusable components with live examples:
- Card, Modal, Tabs, ProgressBar, Badge, Tooltip
- Skeleton, Carousel, Timeline, CurriculumPath, Table
- Form Components (Input, Textarea, Select, Checkbox, Radio)

## 📖 How to Use Components

### Import Components
```jsx
import { 
  Card, Modal, Tabs, ProgressBar, Badge, Tooltip,
  Skeleton, Carousel, Timeline, CurriculumPath, Table,
  Input, Textarea, Select, Checkbox, Radio
} from '@/components'
```

### Quick Examples

**Card:**
```jsx
<Card
  title="My Card"
  description="Card description"
  icon={BookOpen}
  variant="default"
/>
```

**Modal:**
```jsx
const [open, setOpen] = useState(false)
<Modal isOpen={open} onClose={() => setOpen(false)} title="Title">
  Content here
</Modal>
```

**Progress Bar:**
```jsx
<ProgressBar value={75} max={100} variant="linear" />
```

See `COMPONENTS_GUIDE.md` for full documentation!

## 🔧 Admin Panel Fixes

All Admin tabs are now working:
- ✅ Gallery - Manage photos/videos
- ✅ Hero Section - Edit homepage hero
- ✅ Features - Manage feature cards
- ✅ Statistics - Update stats
- ✅ About Page - Edit about content
- ✅ Menu - Manage navigation menu (NEW!)
- ✅ Translations - Manage English/Chinese translations (NEW!)

## 📝 Next Steps

1. Visit `/components` to see all components
2. Check `COMPONENTS_GUIDE.md` for detailed usage
3. Use components in your pages by importing from `@/components`
4. Manage content through Admin panel at `/admin`

