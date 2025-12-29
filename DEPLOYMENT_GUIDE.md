# 🚀 Complete Deployment Guide

## Step-by-Step Deployment to GitHub & Live Servers

Follow these steps to deploy your Event Platform!

---

## 📋 Prerequisites

Before deploying, make sure you have:
- ✅ Git installed on your computer
- ✅ GitHub account created
- ✅ MongoDB Atlas database (you already have this!)
- ✅ Cloudinary account (you already have this!)

---

## Part 1: Deploy to GitHub

### Step 1: Initialize Git Repository

Open PowerShell in your project folder and run:

```powershell
# Navigate to your project
cd c:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform

# Initialize git
git init

# Add all files
git add .

# Make first commit
git commit -m "Initial commit - Event Platform"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com
2. Click the **"+"** icon (top right) → **"New repository"**
3. Repository name: `event-platform` (or your choice)
4. Description: `MERN Stack Event Management Platform`
5. Keep it **Public** (or Private if you prefer)
6. **DO NOT** check "Initialize with README" (we already have files)
7. Click **"Create repository"**

### Step 3: Push to GitHub

GitHub will show you commands. Use these:

```powershell
# Add GitHub as remote
git remote add origin https://github.com/YOUR_USERNAME/event-platform.git

# Push to GitHub
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

---

## Part 2: Deploy Backend to Render

### Step 1: Sign Up for Render

1. Go to https://render.com
2. Click **"Get Started"**
3. Sign up with **GitHub** (easiest way)
4. Authorize Render to access your repositories

### Step 2: Create Web Service

1. Click **"New +"** → **"Web Service"**
2. Connect your `event-platform` repository
3. Configure:
   - **Name**: `event-platform-api`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: `Free`

### Step 3: Add Environment Variables

In Render dashboard, go to **"Environment"** tab and add:

```
PORT=5000
MONGODB_URI=mongodb+srv://harshithadb:Sindoor05@cluster0.mongodb.net/eventplatform?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
CLOUDINARY_CLOUD_NAME=dr56kutin
CLOUDINARY_API_KEY=111264484948464
CLOUDINARY_API_SECRET=373hXgtoCAI1Is9idg3KXyfNWBw
NODE_ENV=production
FRONTEND_URL=https://your-app.vercel.app
```

**Note**: You'll update `FRONTEND_URL` after deploying frontend!

### Step 4: Deploy

1. Click **"Create Web Service"**
2. Wait 5-10 minutes for deployment
3. Your backend URL will be: `https://event-platform-api.onrender.com`
4. **Copy this URL** - you'll need it for frontend!

---

## Part 3: Deploy Frontend to Vercel

### Step 1: Sign Up for Vercel

1. Go to https://vercel.com
2. Click **"Sign Up"**
3. Sign up with **GitHub**
4. Authorize Vercel

### Step 2: Import Project

1. Click **"Add New..."** → **"Project"**
2. Select your `event-platform` repository
3. Click **"Import"**

### Step 3: Configure Project

1. **Framework Preset**: `Create React App`
2. **Root Directory**: `client`
3. **Build Command**: `npm run build`
4. **Output Directory**: `build`
5. **Install Command**: `npm install`

### Step 4: Add Environment Variables

Click **"Environment Variables"** and add:

```
REACT_APP_API_URL=https://event-platform-api.onrender.com/api
```

**Replace with YOUR actual Render backend URL!**

### Step 5: Deploy

1. Click **"Deploy"**
2. Wait 3-5 minutes
3. Your frontend URL will be: `https://event-platform-xxx.vercel.app`
4. **Copy this URL**

---

## Part 4: Update Backend with Frontend URL

### Go Back to Render:

1. Open your backend service on Render
2. Go to **"Environment"** tab
3. Update `FRONTEND_URL` with your Vercel URL:
   ```
   FRONTEND_URL=https://event-platform-xxx.vercel.app
   ```
4. Click **"Save Changes"**
5. Service will auto-redeploy

---

## Part 5: Test Your Deployment

### Test Backend:

Visit: `https://event-platform-api.onrender.com/api/health`

You should see: `{"status":"OK"}`

### Test Frontend:

Visit your Vercel URL: `https://event-platform-xxx.vercel.app`

You should see your Event Platform!

### Test Full Flow:

1. ✅ Register a new user
2. ✅ Login
3. ✅ Create an event
4. ✅ RSVP to an event
5. ✅ View dashboard

---

## 🎯 Quick Commands Reference

### Push Updates to GitHub:

```powershell
git add .
git commit -m "Your update message"
git push
```

### Redeploy:

- **Render**: Auto-deploys on git push
- **Vercel**: Auto-deploys on git push

---

## 📝 Your Deployment URLs

After deployment, save these:

```
GitHub Repo: https://github.com/YOUR_USERNAME/event-platform
Backend API: https://event-platform-api.onrender.com
Frontend App: https://event-platform-xxx.vercel.app
```

---

## ⚠️ Important Notes

### Free Tier Limitations:

**Render (Backend):**
- ⚠️ Spins down after 15 minutes of inactivity
- ⚠️ First request after sleep takes 30-60 seconds
- ✅ Perfect for portfolio/demo projects

**Vercel (Frontend):**
- ✅ Always fast and responsive
- ✅ No sleep issues
- ✅ Great for production

### MongoDB Atlas:
- ✅ Already configured
- ✅ Free tier: 512MB storage
- ✅ Enough for demo/portfolio

### Cloudinary:
- ✅ Already configured
- ✅ Free tier: 25GB storage
- ✅ Enough for demo/portfolio

---

## 🔧 Troubleshooting

### Backend won't start:

1. Check environment variables in Render
2. Check MongoDB connection string
3. View logs in Render dashboard

### Frontend can't connect to backend:

1. Check `REACT_APP_API_URL` in Vercel
2. Make sure it ends with `/api`
3. Check CORS settings in backend

### Images not uploading:

1. Check Cloudinary credentials in Render
2. Make sure all 3 variables are set correctly

---

## 🎉 Success Checklist

After deployment, verify:

- ✅ Code pushed to GitHub
- ✅ Backend deployed on Render
- ✅ Frontend deployed on Vercel
- ✅ Environment variables set correctly
- ✅ MongoDB connected
- ✅ Cloudinary working
- ✅ Can register/login
- ✅ Can create events
- ✅ Can RSVP to events
- ✅ Images upload successfully

---

## 🚀 Next Steps

1. **Share your links** with friends/recruiters
2. **Add to resume** as a live project
3. **Update README** with deployment URLs
4. **Keep improving** the features

---

## 💡 Pro Tips

### Custom Domain (Optional):

**Vercel:**
1. Buy domain from Namecheap/GoDaddy
2. Add domain in Vercel settings
3. Update DNS records

**Render:**
1. Upgrade to paid plan ($7/month)
2. Add custom domain

### Keep Backend Awake:

Use a service like **UptimeRobot** (free):
1. Sign up at https://uptimerobot.com
2. Add monitor for your Render URL
3. Ping every 5 minutes
4. Prevents sleep!

---

**You're ready to deploy! Follow the steps above and your Event Platform will be live! 🚀**
