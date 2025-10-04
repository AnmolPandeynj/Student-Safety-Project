# 🚀 Deployment Guide - Student Cyber Safety Platform

This guide provides step-by-step instructions for deploying the Cyber Safety Platform to Vercel.

## Prerequisites Checklist

Before deployment, ensure you have:

- [ ] GitHub repository with the project code
- [ ] Vercel account (free tier is sufficient)
- [ ] Firebase project with enabled services:
  - [ ] Authentication (Email/Password provider)
  - [ ] Firestore Database
- [ ] Cloudinary account with API credentials
- [ ] Gemini API key from Google AI Studio

## Step 1: Firebase Configuration

### 1.1 Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add Project"
3. Enter project name: `cyber-safety-platform`
4. Disable Google Analytics (optional)
5. Click "Create Project"

### 1.2 Enable Authentication

1. In Firebase Console, click **Authentication** → **Get Started**
2. Go to **Sign-in method** tab
3. Enable **Email/Password** provider
4. Click **Save**

### 1.3 Create Firestore Database

1. Click **Firestore Database** → **Create database**
2. Select **Start in test mode** (we'll add rules later)
3. Choose a location closest to your users
4. Click **Enable**

### 1.4 Set Firestore Security Rules

Go to **Firestore Database** → **Rules** and paste:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can only read/write their own document
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
      allow read: if request.auth != null && 
                     get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'faculty';
    }
    
    // Complaints collection
    match /complaints/{complaintId} {
      // Students can create and read their own complaints
      allow create: if request.auth != null;
      allow read: if request.auth != null && 
                     (resource.data.studentId == request.auth.uid ||
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'faculty');
      // Faculty can read and update all complaints
      allow update, delete: if request.auth != null && 
                                get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'faculty';
    }
    
    // Educational content
    match /educational_content/{contentId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && 
                      get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'faculty';
    }
  }
}
```

Click **Publish**

### 1.5 Get Firebase Config

1. Go to **Project Settings** (gear icon) → **General**
2. Scroll to "Your apps" → Click web icon `</>`
3. Register app with nickname: `cyber-safety-web`
4. Copy the `firebaseConfig` object
5. Save these values for Vercel environment variables

## Step 2: Cloudinary Setup

1. Sign up at [Cloudinary](https://cloudinary.com/)
2. After login, go to **Dashboard**
3. Copy these values:
   - **Cloud Name**
   - **API Key**
   - **API Secret** (click "reveal" to see it)
4. Save for Vercel environment variables

## Step 3: Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with Google account
3. Click **Create API Key**
4. Select your project or create new
5. Copy the generated API key
6. Save for Vercel environment variables

## Step 4: Deploy to Vercel

### Option A: GitHub Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com/new)
   - Click **Import Project**
   - Select your GitHub repository
   - Click **Import**

3. **Configure Build Settings**
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Add Environment Variables**
   
   Click **Environment Variables** and add:

   ```env
   # Firebase (Frontend)
   VITE_FIREBASE_API_KEY=<your-firebase-api-key>
   VITE_FIREBASE_AUTH_DOMAIN=<your-project>.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=<your-project-id>
   VITE_FIREBASE_STORAGE_BUCKET=<your-project>.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=<your-sender-id>
   VITE_FIREBASE_APP_ID=<your-app-id>

   # Backend APIs (Serverless Functions)
   GEMINI_API_KEY=<your-gemini-api-key>
   CLOUDINARY_API_KEY=<your-cloudinary-api-key>
   CLOUDINARY_SECRET=<your-cloudinary-secret>
   CLOUDINARY_CLOUD_NAME=<your-cloud-name>
   ```

   **Important**: Make sure to select **Production**, **Preview**, and **Development** for all variables.

5. **Deploy**
   - Click **Deploy**
   - Wait for build to complete (2-3 minutes)
   - You'll get a URL like: `https://your-project.vercel.app`

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod

# Follow prompts to:
# - Link to existing project or create new
# - Set up environment variables
```

## Step 5: Post-Deployment Verification

### 5.1 Test Registration

1. Visit your deployed URL
2. Click **Register**
3. Create a test account for each role:
   - Student: `student@test.com`
   - Faculty: `faculty@test.com`
   - Parent: `parent@test.com`

### 5.2 Test Key Features

**Student Dashboard:**
- [ ] File a complaint
- [ ] Upload evidence (screenshot/image)
- [ ] Use AI chatbot
- [ ] View learning content

**Faculty Dashboard:**
- [ ] View complaints
- [ ] Update complaint status
- [ ] Add response to student
- [ ] Create educational content

**Parent Dashboard:**
- [ ] View guidelines
- [ ] Access emergency kit
- [ ] Use AI assistant

### 5.3 Verify API Functions

Check Vercel Functions are working:

1. Go to Vercel Dashboard → Your Project → **Functions**
2. You should see:
   - `/api/gemini`
   - `/api/cloudinary-sign`
   - `/api/notify`
3. Click on each to see logs

## Step 6: Custom Domain (Optional)

1. In Vercel Dashboard → **Settings** → **Domains**
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update Firebase Authentication:
   - Go to Firebase Console → **Authentication** → **Settings**
   - Add your custom domain to **Authorized domains**

## Troubleshooting

### Build Fails

**Error**: `Module not found`
- **Fix**: Make sure all dependencies are in `package.json`
- Run: `npm install` locally and push `package-lock.json`

**Error**: `Environment variable not found`
- **Fix**: Add missing variables in Vercel Dashboard → **Settings** → **Environment Variables**
- Redeploy after adding

### API Functions Not Working

**Error**: `Failed to get AI response`
- **Fix**: Check Gemini API key is correct
- Verify it's set in **Production** environment
- Check Function logs in Vercel Dashboard

**Error**: `Failed to upload file`
- **Fix**: Verify Cloudinary credentials
- Make sure Cloud Name, API Key, and Secret are all set

### Firebase Errors

**Error**: `Permission denied` in Firestore
- **Fix**: Review and update Firestore Security Rules
- Make sure user authentication is working

**Error**: `Firebase: Error (auth/invalid-api-key)`
- **Fix**: Double-check Firebase config values
- Ensure no extra spaces or quotes in environment variables

### Dark Mode Not Working
- **Fix**: Add this to `index.html` in `<head>`:
  ```html
  <script>
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark')
    }
  </script>
  ```

## Monitoring & Maintenance

### View Logs
- Vercel Dashboard → Your Project → **Logs**
- Filter by Function, Source, or Time

### Monitor Usage
- Vercel Dashboard → Your Project → **Analytics**
- Check function invocations, bandwidth, build minutes

### Update Environment Variables
1. Vercel Dashboard → **Settings** → **Environment Variables**
2. Edit or add new variables
3. Redeploy for changes to take effect

### Continuous Deployment
- Every push to `main` branch automatically triggers deployment
- Pull requests create preview deployments
- Merge PR to deploy to production

## Security Best Practices

✅ **Never commit `.env` file to Git**  
✅ **Use different API keys for development and production**  
✅ **Regularly rotate API keys and secrets**  
✅ **Monitor Firebase Authentication for suspicious activity**  
✅ **Review Firestore Security Rules periodically**  
✅ **Keep dependencies updated**: `npm audit fix`  
✅ **Enable 2FA on Vercel, Firebase, and Cloudinary accounts**  

## Cost Optimization

### Free Tier Limits
- **Vercel**: 100GB bandwidth, 100 function invocations/day
- **Firebase**: 50K reads, 20K writes, 1GB storage/day
- **Cloudinary**: 25GB storage, 25GB bandwidth/month
- **Gemini API**: Check current quotas

### Tips to Stay Within Free Tier
- Implement pagination for large queries
- Cache frequent Firestore reads
- Compress images before upload
- Use Cloudinary's automatic optimization
- Rate limit API calls

## Backup Strategy

### Firestore Backups
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Export Firestore
firebase firestore:export gs://your-bucket/backup
```

### Schedule Regular Backups
- Use Firebase's automatic backups (Blaze plan)
- Or set up Cloud Scheduler (manual)

---

## Need Help?

- **Vercel Support**: [vercel.com/support](https://vercel.com/support)
- **Firebase Support**: [firebase.google.com/support](https://firebase.google.com/support)
- **Gemini API**: [ai.google.dev/support](https://ai.google.dev/support)

**Successfully Deployed?** 🎉 Your Cyber Safety Platform is now live and helping students stay safe online!
