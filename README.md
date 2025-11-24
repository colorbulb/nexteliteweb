# NextElite Education Center - Fancy React CMS

A stunning, highly animated React.js web application with Content Management System (CMS) for an education center.

## ✨ Features

- 🎨 **Fancy Animations**: Built with Framer Motion, GSAP, and React Spring
- 🎭 **Interactive UI**: Hover effects, transitions, and micro-interactions
- 📸 **Content Management**: Upload and manage photos and videos
- 🔐 **Firebase Authentication**: Role-based access control
- 👨‍🏫 **Role-based Access**: Teachers and Superadmins can manage content
- 📱 **Fully Responsive**: Works beautifully on all devices
- 🎥 **Video/Photo Upload**: Drag-and-drop file uploads with animations
- 📱 **Instagram Integration**: Link content to Instagram posts
- 🌟 **Modern Design**: Glass morphism, gradients, and particle effects

## 🚀 Tech Stack

- **React 18** with Vite
- **Framer Motion** - Smooth animations
- **GSAP** - Advanced animations
- **React Spring** - Physics-based animations
- **Tailwind CSS** - Styling
- **Firebase** - Backend (Auth, Firestore, Storage)
- **React Router** - Navigation
- **React Hot Toast** - Notifications

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## 🔥 Firebase Setup

1. Enable Firestore Database in Firebase Console
2. Enable Storage in Firebase Console
3. Enable Email/Password authentication
4. Set up security rules (see below)

### Firestore Security Rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /content/{contentId} {
      allow read: if resource.data.published == true || request.auth != null;
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Security Rules:
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 👤 User Roles

- **Teacher**: Can create, edit, and delete content
- **Superadmin**: Same as teacher (currently same permissions)

## 🎨 Animation Features

- Smooth page transitions
- Hover effects on all interactive elements
- Scroll-triggered animations
- Particle effects
- Glass morphism UI
- Gradient animations
- 3D transforms
- Loading animations

## 📁 Project Structure

```
src/
├── components/     # Reusable components
├── contexts/       # React contexts
├── lib/           # Firebase utilities
├── pages/         # Page components
└── App.jsx        # Main app component
```

## 🚢 Deployment

### Firebase Hosting:
```bash
npm run build
firebase deploy
```

## 🎯 Key Pages

- **Home**: Animated hero section with particle effects
- **Gallery**: Interactive content gallery with filters
- **About**: Animated stats and values
- **Login/Signup**: Beautiful authentication forms
- **Admin**: Full-featured CMS dashboard

## 💡 Tips

- All animations are optimized for performance
- Use Chrome DevTools to inspect animation performance
- Customize colors in `tailwind.config.js`
- Modify animations in component files

## 📝 License

MIT

