# 🚀 Quick Deployment Reference

## Your Credentials (Already Configured)

### MongoDB Atlas:
```
Username: harshithadb
Password: Sindoor05
Database: eventplatform
```

### Cloudinary:
```
Cloud Name: dr56kutin
API Key: 111264484948464
API Secret: 373hXgtoCAI1Is9idg3KXyfNWBw
```

---

## Deployment Steps (Quick Version)

### 1️⃣ GitHub (5 minutes)

```powershell
# Run the setup script
powershell -ExecutionPolicy Bypass -File git-setup.ps1

# Then follow the instructions to push to GitHub
```

### 2️⃣ Render - Backend (10 minutes)

1. Go to https://render.com
2. Sign up with GitHub
3. New Web Service → Select your repo
4. Settings:
   - Root Directory: `server`
   - Build: `npm install`
   - Start: `npm start`
5. Add environment variables (see below)
6. Deploy!

**Environment Variables for Render:**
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

### 3️⃣ Vercel - Frontend (5 minutes)

1. Go to https://vercel.com
2. Sign up with GitHub
3. Import your repo
4. Settings:
   - Root Directory: `client`
   - Framework: Create React App
5. Add environment variable:
   ```
   REACT_APP_API_URL=https://your-backend.onrender.com/api
   ```
6. Deploy!

### 4️⃣ Update Backend URL (2 minutes)

1. Go back to Render
2. Update `FRONTEND_URL` with your Vercel URL
3. Save (auto-redeploys)

---

## 🎯 After Deployment

### Your URLs:
```
GitHub: https://github.com/YOUR_USERNAME/event-platform
Backend: https://event-platform-api.onrender.com
Frontend: https://event-platform.vercel.app
```

### Test:
1. Visit your frontend URL
2. Register a new account
3. Create an event
4. Upload an image
5. RSVP to the event

---

## 📞 Need Help?

See **DEPLOYMENT_GUIDE.md** for detailed step-by-step instructions!

---

## ⚡ Quick Commands

### Push updates:
```powershell
git add .
git commit -m "Update message"
git push
```

### Both services auto-deploy on push!

---

**Total Time: ~20 minutes to full deployment! 🚀**
