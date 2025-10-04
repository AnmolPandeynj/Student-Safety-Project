# 🚀 Quick Setup Guide

Get your Cyber Safety Platform running in 15 minutes!

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template
cp .env.example .env

# 3. Add your API keys to .env (see below)

# 4. Start development server
npm run dev
```

Visit `http://localhost:3000` 🎉

## 🔑 Getting API Keys

### Firebase (5 minutes)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create new project → Enable Authentication & Firestore
3. Get config from Project Settings → Your apps → Web
4. Copy values to `.env`

### Cloudinary (2 minutes)

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. Dashboard shows: Cloud Name, API Key, API Secret
3. Copy to `.env`

### Gemini API (2 minutes)

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create API Key
3. Copy to `.env`

## 📝 .env Template

```env
# Firebase
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123

# APIs (for Vercel functions)
GEMINI_API_KEY=AIzaSy...
CLOUDINARY_API_KEY=123456789
CLOUDINARY_SECRET=abc123...
CLOUDINARY_CLOUD_NAME=your-cloud-name
```

## 🧪 Test the App

### 1. Register Users

Create one account for each role:
- Student
- Faculty  
- Parent

### 2. Test Features

**As Student:**
- File a complaint with screenshot
- Use AI chatbot
- Browse learning hub

**As Faculty:**
- View complaints
- Update status
- Create content

**As Parent:**
- Read guidelines
- View emergency kit
- Use AI assistant

## 🚀 Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new)

## ⚠️ Common Issues

### "Module not found" error
```bash
rm -rf node_modules package-lock.json
npm install
```

### Firebase "Permission denied"
- Check Firestore rules are set correctly
- Ensure user is authenticated

### API functions not working locally
- Vercel functions only work when deployed
- Test AI/upload features after deploying

### Dark mode not persisting
- Clear browser cache
- Check localStorage in DevTools

## 📚 Next Steps

1. ✅ Review [README.md](README.md) for full documentation
2. ✅ Check [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
3. ✅ Set up Firestore security rules (see DEPLOYMENT.md)
4. ✅ Configure proper authentication domains in Firebase

## 🆘 Need Help?

- Check the troubleshooting section in DEPLOYMENT.md
- Review Firebase/Vercel documentation
- Open an issue on GitHub

---

**Ready to go?** Run `npm run dev` and start building! 🚀
