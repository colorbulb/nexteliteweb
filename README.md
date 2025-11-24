# NextElite Education Center - CMS Website

A responsive web application with Content Management System (CMS) for an education center, built with Next.js, Firebase, and TypeScript.

## Features

- 🔐 **Firebase Authentication** with role-based access control
- 👨‍🏫 **Role-based Access**: Teachers and Superadmins can manage content
- 📸 **Content Management**: Upload and manage photos and videos
- 🎥 **Video/Photo Upload**: Drag-and-drop file uploads to Firebase Storage
- 📱 **Instagram Integration**: Link content to Instagram posts
- 🎨 **Responsive Design**: Mobile-first, works on all devices
- 🚀 **Modern UI**: Built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase project set up (already configured)
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. The Firebase configuration is already set up in `lib/firebase.ts`

3. Set up Firebase Firestore:
   - Go to Firebase Console → Firestore Database
   - Create a database in production mode
   - Set up the following security rules:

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

4. Set up Firebase Storage:
   - Go to Firebase Console → Storage
   - Enable Storage
   - Set up security rules:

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

5. Create your first admin user:
   - Go to Firebase Console → Authentication
   - Enable Email/Password authentication
   - Create a user manually or use the signup flow
   - In Firestore, create a document in the `users` collection with:
     - Document ID: the user's UID
     - Fields:
       - `email`: user's email
       - `role`: "teacher" or "superadmin"
       - `displayName`: user's name (optional)
       - `createdAt`: timestamp

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
nexteliteweb/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin CMS dashboard
│   ├── gallery/           # Gallery page
│   ├── about/             # About page
│   ├── login/             # Login page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── AuthProvider.tsx   # Authentication context
│   ├── Navbar.tsx         # Navigation bar
│   ├── Hero.tsx           # Hero section
│   ├── ContentGallery.tsx # Content display
│   └── ContentManager.tsx # CMS content manager
├── lib/                   # Utility libraries
│   ├── firebase.ts        # Firebase initialization
│   ├── auth.ts            # Authentication functions
│   ├── storage.ts         # File upload functions
│   ├── content.ts         # Content CRUD operations
│   └── instagram.ts       # Instagram integration
└── public/                # Static assets
```

## User Roles

- **Teacher**: Can create, edit, and delete content
- **Superadmin**: Same as teacher (currently same permissions)

## Content Management

1. Log in with a teacher/superadmin account
2. Navigate to the Admin dashboard
3. Click "Add Content" to upload photos or videos
4. Fill in the form:
   - Title (required)
   - Description (optional)
   - Upload file (drag & drop or click to select)
   - Instagram URL (optional)
   - Published status
5. Click "Create" to save

## Instagram Integration

To fully integrate Instagram:

1. Set up Instagram Basic Display API or Graph API
2. Implement OAuth flow to get access tokens
3. Update `lib/instagram.ts` with your API credentials
4. The current implementation supports linking Instagram URLs to content

## Deployment

### Firebase Hosting

1. Build the project:
```bash
npm run build
```

2. Deploy to Firebase:
```bash
firebase deploy
```

Make sure you have Firebase CLI installed and are logged in.

## Security Notes

- Never commit Firebase credentials to version control
- Keep Firestore security rules up to date
- Regularly review user permissions
- Use environment variables for sensitive data in production

## Support

For issues or questions, please contact the development team.

