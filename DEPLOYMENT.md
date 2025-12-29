# Deployment Guide - Mini Event Platform

This guide will help you deploy your MERN stack application to production.

## Prerequisites

- GitHub account
- MongoDB Atlas account (already set up)
- Cloudinary account (already set up)

## Part 1: Deploy Backend to Render

### Step 1: Prepare Your Code

1. Ensure your code is pushed to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

### Step 2: Create Render Account

1. Go to https://render.com/
2. Sign up with your GitHub account
3. Authorize Render to access your repositories

### Step 3: Deploy Backend

1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Configure the service:
   - **Name**: `eventplatform-api` (or your choice)
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free

4. Add Environment Variables (click "Advanced"):
   ```
   NODE_ENV=production
   MONGODB_URI=<your_mongodb_atlas_connection_string>
   JWT_SECRET=<your_jwt_secret>
   CLOUDINARY_CLOUD_NAME=<your_cloudinary_cloud_name>
   CLOUDINARY_API_KEY=<your_cloudinary_api_key>
   CLOUDINARY_API_SECRET=<your_cloudinary_api_secret>
   FRONTEND_URL=<will_add_after_frontend_deployment>
   ```

5. Click "Create Web Service"
6. Wait for deployment (5-10 minutes)
7. Copy your backend URL (e.g., `https://eventplatform-api.onrender.com`)

### Step 4: Update MongoDB Atlas

1. Go to MongoDB Atlas
2. Click "Network Access"
3. Click "Add IP Address"
4. Click "Allow Access from Anywhere" (0.0.0.0/0)
5. Confirm

## Part 2: Deploy Frontend to Vercel

### Step 1: Create Vercel Account

1. Go to https://vercel.com/
2. Sign up with your GitHub account
3. Authorize Vercel to access your repositories

### Step 2: Deploy Frontend

1. Click "Add New..." → "Project"
2. Import your GitHub repository
3. Configure the project:
   - **Framework Preset**: Create React App
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`

4. Add Environment Variable:
   ```
   REACT_APP_API_URL=<your_render_backend_url>/api
   ```
   Example: `https://eventplatform-api.onrender.com/api`

5. Click "Deploy"
6. Wait for deployment (2-5 minutes)
7. Copy your frontend URL (e.g., `https://eventplatform.vercel.app`)

### Step 3: Update Backend CORS

1. Go back to Render dashboard
2. Click on your backend service
3. Go to "Environment"
4. Update `FRONTEND_URL` to your Vercel URL
5. Save changes (this will redeploy)

## Part 3: Alternative - Deploy Frontend to Netlify

If you prefer Netlify over Vercel:

### Step 1: Create Netlify Account

1. Go to https://www.netlify.com/
2. Sign up with your GitHub account

### Step 2: Deploy

1. Click "Add new site" → "Import an existing project"
2. Choose GitHub and select your repository
3. Configure:
   - **Base directory**: `client`
   - **Build command**: `npm run build`
   - **Publish directory**: `client/build`

4. Add Environment Variable:
   - Key: `REACT_APP_API_URL`
   - Value: `<your_render_backend_url>/api`

5. Click "Deploy site"

## Part 4: Alternative Backend - Railway

If you prefer Railway over Render:

### Step 1: Create Railway Account

1. Go to https://railway.app/
2. Sign up with your GitHub account

### Step 2: Deploy Backend

1. Click "New Project" → "Deploy from GitHub repo"
2. Select your repository
3. Click on the deployed service
4. Go to "Settings"
5. Set Root Directory to `server`
6. Add environment variables (same as Render)
7. Go to "Settings" → "Networking" → "Generate Domain"
8. Copy your backend URL

## Testing Your Deployment

### Backend Health Check

Visit: `https://your-backend-url.com/api/health`

You should see:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

### Frontend Check

1. Visit your frontend URL
2. Try to register a new account
3. Create an event
4. Test RSVP functionality

## Common Deployment Issues

### Issue: Backend not connecting to MongoDB

**Solution:**
- Verify MongoDB Atlas connection string
- Ensure IP whitelist includes 0.0.0.0/0
- Check that username/password are correct

### Issue: CORS errors

**Solution:**
- Ensure `FRONTEND_URL` in backend matches your actual frontend URL
- Check that backend URL in frontend `.env` is correct

### Issue: Images not uploading

**Solution:**
- Verify Cloudinary credentials
- Check that all three Cloudinary variables are set correctly

### Issue: "Module not found" errors

**Solution:**
- Ensure `package.json` is in the correct directory
- Check that Root Directory is set correctly in deployment platform

### Issue: Build fails

**Solution:**
- Check build logs for specific errors
- Ensure all dependencies are in `package.json`, not `devDependencies`
- For backend, move `nodemon` to `devDependencies`

## Environment Variables Checklist

### Backend (Render/Railway)
- ✅ NODE_ENV
- ✅ MONGODB_URI
- ✅ JWT_SECRET
- ✅ CLOUDINARY_CLOUD_NAME
- ✅ CLOUDINARY_API_KEY
- ✅ CLOUDINARY_API_SECRET
- ✅ FRONTEND_URL

### Frontend (Vercel/Netlify)
- ✅ REACT_APP_API_URL

## Post-Deployment

1. Test all features:
   - User registration/login
   - Event creation
   - Image upload
   - RSVP functionality
   - Search and filters
   - Dashboard

2. Monitor your deployments:
   - Check logs for errors
   - Monitor MongoDB Atlas usage
   - Check Cloudinary usage

3. Share your links:
   - Frontend URL: Your main application
   - Backend URL: Your API (for testing)
   - GitHub Repository: Your source code

## Free Tier Limitations

- **Render**: Service sleeps after 15 min of inactivity (first request may be slow)
- **Vercel**: 100 GB bandwidth/month
- **Netlify**: 100 GB bandwidth/month
- **MongoDB Atlas**: 512 MB storage
- **Cloudinary**: 25 GB storage, 25 GB bandwidth/month

## Upgrading to Paid Plans

If you exceed free tier limits, consider:
- Render: $7/month for always-on service
- Vercel/Netlify: $20/month for pro features
- MongoDB Atlas: $9/month for 2GB storage
- Cloudinary: $89/month for advanced features

## Congratulations! 🎉

Your MERN stack application is now live and accessible to anyone on the internet!
