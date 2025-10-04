# 🛡️ Student Cyber Safety Platform

A comprehensive full-stack web application designed to provide a secure, interactive platform for students, faculty, and parents to report, learn, and act on incidents related to cyberbullying, online fraud, and data theft. Built with React, Firebase, Vercel Serverless Functions, and AI-powered assistance.

![Platform Overview](https://img.shields.io/badge/Status-Ready_for_Deployment-success)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%7C%20Firebase%20%7C%20Vercel-blue)
![AI Powered](https://img.shields.io/badge/AI-Gemini_Integrated-purple)

## ✨ Key Features

### 🧒 **Student Dashboard**
- **Anonymous Complaint System**: File complaints about cyberbullying, online fraud, or data theft with full anonymity
- **Evidence Upload**: Secure file uploads via Cloudinary for screenshots and videos
- **AI Cyber Safety Chatbot**: Real-time AI assistance with OCR support for analyzing suspicious messages
- **Learning Hub**: Access educational content, videos, and interactive quizzes
- **Privacy First**: Encrypted anonymous IDs, optional identity disclosure, parental notifications

### 👩‍🏫 **Faculty Dashboard**
- **Complaint Management**: Review, categorize, and manage student complaints
- **Status Tracking**: Update complaint status (New → In Progress → Resolved)
- **Response System**: Provide feedback and guidance to students
- **Content Creation**: Build educational materials and quizzes
- **Student Support**: Anonymous chat requests system (coming soon)

### 👨‍👩‍👧 **Parent Dashboard**
- **Safety Guidelines**: Comprehensive guides on recognizing and preventing cyber threats
- **Emergency Response Kit**: Step-by-step actions for the first 30 minutes after an incident
- **AI Assistant**: Get instant guidance on cyber safety concerns
- **Support Resources**: Verified helplines, mental health contacts, and platform reporting links

## 🚀 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 18 + Vite | Fast, modern web UI |
| **Styling** | Tailwind CSS | Responsive design system |
| **Backend** | Vercel Serverless Functions | Secure, scalable APIs |
| **Authentication** | Firebase Authentication | User management |
| **Database** | Firestore | Real-time NoSQL database |
| **Storage** | Cloudinary | Media file hosting |
| **AI** | Gemini API | OCR & conversational AI |
| **Deployment** | Vercel | Edge deployment |
| **Icons** | Lucide React | Beautiful UI icons |

## 📋 Prerequisites

Before you begin, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **Firebase Project** with Firestore and Authentication enabled
- **Cloudinary Account** for media storage
- **Gemini API Key** (from Google AI Studio)
- **Vercel Account** (for deployment)

## 🛠️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone <repository-url>
cd cyber-safety-platform
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Backend API Keys (Set in Vercel Dashboard)
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
```

### 4️⃣ Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or select existing
3. Enable **Authentication** → Email/Password
4. Enable **Firestore Database**
5. Set up Firestore Security Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Complaints collection
    match /complaints/{complaintId} {
      allow read, write: if request.auth != null;
    }
    
    // Educational content
    match /educational_content/{contentId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'faculty';
    }
  }
}
```

### 5️⃣ Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Get your **Cloud Name**, **API Key**, and **API Secret**
3. Add credentials to `.env`

### 6️⃣ Gemini API Setup

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Generate API key
3. Add to `.env` as `GEMINI_API_KEY`

## 🏃 Running Locally

### Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 🚀 Deployment to Vercel

### Method 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Visit [Vercel Dashboard](https://vercel.com/new)
3. Import your repository
4. Configure environment variables in Vercel:
   - Add all `GEMINI_API_KEY`, `CLOUDINARY_*` variables
   - VITE_* variables are bundled at build time
5. Deploy!

### Method 2: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Environment Variables in Vercel

Go to **Project Settings** → **Environment Variables** and add:

```
GEMINI_API_KEY
CLOUDINARY_API_KEY
CLOUDINARY_SECRET
CLOUDINARY_CLOUD_NAME
```

## 📁 Project Structure

```
cyber-safety-platform/
├── api/                          # Vercel Serverless Functions
│   ├── gemini.js                # Gemini AI proxy
│   ├── cloudinary-sign.js       # Cloudinary upload signing
│   └── notify.js                # Notification handler
├── public/                       # Static assets
│   └── shield.svg               # App icon
├── src/
│   ├── components/
│   │   ├── student/             # Student dashboard components
│   │   │   ├── StudentHome.jsx
│   │   │   ├── FileComplaint.jsx
│   │   │   ├── MyComplaints.jsx
│   │   │   ├── LearningHub.jsx
│   │   │   └── AIChatbot.jsx
│   │   ├── faculty/             # Faculty dashboard components
│   │   │   ├── FacultyHome.jsx
│   │   │   ├── ManageComplaints.jsx
│   │   │   ├── StudentRequests.jsx
│   │   │   └── ContentManagement.jsx
│   │   └── parent/              # Parent dashboard components
│   │       ├── ParentHome.jsx
│   │       ├── ParentGuidelines.jsx
│   │       ├── EmergencyKit.jsx
│   │       └── ParentAIAssistant.jsx
│   ├── contexts/
│   │   └── AuthContext.jsx      # Authentication context
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── StudentDashboard.jsx
│   │   ├── FacultyDashboard.jsx
│   │   └── ParentDashboard.jsx
│   ├── firebase.js              # Firebase configuration
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── .env.example                 # Environment template
├── package.json
├── vite.config.js
├── tailwind.config.js
├── vercel.json                  # Vercel configuration
└── README.md
```

## 🔒 Security Features

✅ **End-to-End Encryption**: Sensitive data encrypted in transit and at rest  
✅ **Anonymous IDs**: Students get SHA-256 hashed anonymous identifiers  
✅ **Secure File Upload**: Signed Cloudinary uploads prevent unauthorized access  
✅ **API Key Protection**: Backend keys never exposed to client  
✅ **Firestore Rules**: Role-based access control  
✅ **Input Validation**: XSS and injection protection  

## 🎨 Key Functionalities

### Student Features
- ✅ File complaints with evidence (images/videos)
- ✅ Choose anonymity level
- ✅ Track complaint status
- ✅ AI chatbot with OCR for suspicious messages
- ✅ Educational content library
- ✅ Quiz system (coming soon)

### Faculty Features
- ✅ View all student complaints
- ✅ Update complaint status
- ✅ Add responses to students
- ✅ Create educational content
- ✅ Manage quizzes

### Parent Features
- ✅ Safety guidelines for all age groups
- ✅ Emergency response checklist
- ✅ 24/7 helpline directory
- ✅ AI assistant for guidance
- ✅ Platform reporting links

## 🤖 AI Integration

The platform uses **Google Gemini AI** for:

1. **Text-based Q&A**: Answer cyber safety questions
2. **OCR Analysis**: Extract text from screenshots of suspicious messages
3. **Sentiment Analysis**: Detect threatening or harmful content
4. **Conversational Support**: Multi-turn dialogues with context

### API Endpoints

#### `/api/gemini` (POST)
```json
{
  "text": "How do I report cyberbullying?",
  "image": "base64_encoded_image" // optional
}
```

#### `/api/cloudinary-sign` (POST)
```json
{
  "folder": "cyber-safety-evidence"
}
```

## 🧪 Testing User Accounts

After registration, create test accounts for each role:

**Student**
- Email: `student@test.com`
- Role: Student

**Faculty**
- Email: `faculty@test.com`
- Role: Faculty

**Parent**
- Email: `parent@test.com`
- Role: Parent

## 📊 Firestore Collections

### `users`
```javascript
{
  uid: string,
  email: string,
  name: string,
  role: 'student' | 'faculty' | 'parent',
  anonymousId: string, // for students only
  showIdentity: boolean,
  createdAt: timestamp
}
```

### `complaints`
```javascript
{
  studentId: string,
  studentName: string,
  anonymousId: string,
  type: 'cyberbullying' | 'online_fraud' | 'data_theft',
  description: string,
  evidence: [{ url: string, type: string }],
  status: 'new' | 'in_progress' | 'resolved',
  notifyParents: boolean,
  showIdentity: boolean,
  facultyResponse: string,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### `educational_content`
```javascript
{
  title: string,
  description: string,
  content: string,
  category: string,
  videoUrl: string,
  duration: number,
  hasQuiz: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 🎯 Roadmap

- [x] Student complaint system
- [x] Faculty complaint management
- [x] Parent resource portal
- [x] AI chatbot integration
- [x] Learning hub with content
- [ ] Real-time chat system
- [ ] Interactive quiz engine
- [ ] PWA support for offline access
- [ ] Email notifications
- [ ] Analytics dashboard
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support & Resources

### Emergency Contacts
- **National Suicide Prevention Lifeline**: 988
- **Crisis Text Line**: Text HOME to 741741
- **Cyberbullying Research Center**: [cyberbullying.org](https://cyberbullying.org)
- **FBI IC3**: [ic3.gov](https://www.ic3.gov)

### Documentation
- [Firebase Docs](https://firebase.google.com/docs)
- [Vercel Docs](https://vercel.com/docs)
- [Gemini API Docs](https://ai.google.dev/docs)
- [Cloudinary Docs](https://cloudinary.com/documentation)

## 👥 Team

Built with ❤️ for student safety and digital wellbeing.

---

**⚠️ Disclaimer**: This platform provides resources and support but is not a substitute for professional help. For emergencies, please contact local authorities or appropriate helplines immediately.
