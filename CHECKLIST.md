# Setup Checklist - Mini Event Platform

Use this checklist to track your progress setting up the application.

## ☐ Phase 1: Prerequisites (30 minutes)

### Install Required Software
- [ ] Download Node.js LTS from https://nodejs.org/
- [ ] Install Node.js (accept all defaults)
- [ ] Restart your computer
- [ ] Open PowerShell and verify:
  - [ ] Run `node --version` (should show v18.x.x or higher)
  - [ ] Run `npm --version` (should show 9.x.x or higher)

### Create Cloud Accounts
- [ ] Create MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
  - [ ] Create a FREE cluster
  - [ ] Choose cloud provider (AWS recommended)
  - [ ] Choose region (closest to you)
  - [ ] Wait for cluster creation (2-3 minutes)
  - [ ] Click "Connect" → "Connect your application"
  - [ ] Copy connection string
  - [ ] Save connection string in a text file

- [ ] Create Cloudinary account at https://cloudinary.com/
  - [ ] Sign up for FREE account
  - [ ] Go to Dashboard
  - [ ] Copy Cloud Name
  - [ ] Copy API Key
  - [ ] Click "Reveal" and copy API Secret
  - [ ] Save all three values in a text file

### Optional but Recommended
- [ ] Install Git from https://git-scm.com/
- [ ] Install VS Code from https://code.visualstudio.com/

## ☐ Phase 2: Project Setup (15 minutes)

### Navigate to Project
- [ ] Open PowerShell
- [ ] Navigate to project folder:
  ```powershell
  cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform
  ```

### Install Backend Dependencies
- [ ] Navigate to server folder:
  ```powershell
  cd server
  ```
- [ ] Install dependencies:
  ```powershell
  npm install
  ```
- [ ] Wait for installation (2-3 minutes)
- [ ] Verify `node_modules` folder was created

### Install Frontend Dependencies
- [ ] Navigate to client folder:
  ```powershell
  cd ..\client
  ```
- [ ] Install dependencies:
  ```powershell
  npm install
  ```
- [ ] Wait for installation (3-5 minutes)
- [ ] Verify `node_modules` folder was created

## ☐ Phase 3: Configuration (10 minutes)

### Backend Environment Variables
- [ ] Navigate to server folder:
  ```powershell
  cd ..\server
  ```
- [ ] Copy example file:
  ```powershell
  copy .env.example .env
  ```
- [ ] Open `.env` file in text editor (Notepad or VS Code)
- [ ] Replace `MONGODB_URI` with your MongoDB Atlas connection string
- [ ] Replace `JWT_SECRET` with a random string (min 32 characters)
- [ ] Replace `CLOUDINARY_CLOUD_NAME` with your Cloudinary cloud name
- [ ] Replace `CLOUDINARY_API_KEY` with your Cloudinary API key
- [ ] Replace `CLOUDINARY_API_SECRET` with your Cloudinary API secret
- [ ] Save and close the file

### Frontend Environment Variables
- [ ] Navigate to client folder:
  ```powershell
  cd ..\client
  ```
- [ ] Copy example file:
  ```powershell
  copy .env.example .env
  ```
- [ ] Open `.env` file (default value should work)
- [ ] Verify it contains: `REACT_APP_API_URL=http://localhost:5000/api`
- [ ] Save and close the file

### MongoDB Atlas Configuration
- [ ] Go to MongoDB Atlas dashboard
- [ ] Click "Network Access" in left sidebar
- [ ] Click "Add IP Address"
- [ ] Click "Allow Access from Anywhere" (0.0.0.0/0)
- [ ] Click "Confirm"

## ☐ Phase 4: First Run (5 minutes)

### Start Backend Server
- [ ] Open PowerShell window #1
- [ ] Navigate to server folder:
  ```powershell
  cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\server
  ```
- [ ] Start development server:
  ```powershell
  npm run dev
  ```
- [ ] Wait for message: "✅ MongoDB Connected"
- [ ] Wait for message: "🚀 Server running in development mode on port 5000"
- [ ] Keep this window open!

### Start Frontend Application
- [ ] Open PowerShell window #2
- [ ] Navigate to client folder:
  ```powershell
  cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\client
  ```
- [ ] Start React app:
  ```powershell
  npm start
  ```
- [ ] Wait for compilation (30-60 seconds)
- [ ] Browser should automatically open to http://localhost:3000
- [ ] Keep this window open!

## ☐ Phase 5: Testing (15 minutes)

### Test User Registration
- [ ] Click "Sign Up" button
- [ ] Fill in registration form:
  - [ ] Name: Your name
  - [ ] Email: Your email
  - [ ] Password: At least 6 characters
  - [ ] Confirm Password: Same as password
- [ ] Click "Sign Up"
- [ ] Verify you're redirected to home page
- [ ] Verify you see your name in navbar

### Test Event Creation
- [ ] Click "Create Event" in navbar
- [ ] Fill in event form:
  - [ ] Title: "Test Event"
  - [ ] Description: "This is a test event"
  - [ ] Date: Tomorrow's date
  - [ ] Time: Any time
  - [ ] Location: "Test Location"
  - [ ] Capacity: 10
  - [ ] Category: Any category
  - [ ] Image: (optional) Upload an image
- [ ] Click "Create Event"
- [ ] Verify you're redirected to home page
- [ ] Verify your event appears in the list

### Test RSVP Functionality
- [ ] Logout (click Logout button)
- [ ] Register a new account (different email)
- [ ] Find the event you created
- [ ] Click "RSVP" button
- [ ] Verify button changes to "Cancel RSVP"
- [ ] Verify attendee count increases
- [ ] Click "View Details"
- [ ] Verify you see yourself in attendee list

### Test Dashboard
- [ ] Click "Dashboard" in navbar
- [ ] Verify you see "Events I'm Attending" section
- [ ] Verify your RSVP'd event appears
- [ ] Logout and login with first account
- [ ] Click "Dashboard"
- [ ] Verify you see "Events I Created" section
- [ ] Verify your created event appears

### Test Search & Filter
- [ ] Go to home page
- [ ] Type in search box
- [ ] Verify events filter in real-time
- [ ] Select a category from dropdown
- [ ] Verify only events in that category show
- [ ] Try different sort options
- [ ] Verify events reorder correctly

## ☐ Phase 6: Troubleshooting (If Needed)

### Common Issues

#### Backend won't start
- [ ] Check MongoDB connection string is correct
- [ ] Check all environment variables are set
- [ ] Check port 5000 is not in use
- [ ] Try deleting `node_modules` and running `npm install` again

#### Frontend won't start
- [ ] Check backend is running
- [ ] Check `REACT_APP_API_URL` in `.env`
- [ ] Try deleting `node_modules` and running `npm install` again
- [ ] Clear browser cache

#### Can't connect to MongoDB
- [ ] Check connection string has correct username/password
- [ ] Check IP whitelist in MongoDB Atlas (should be 0.0.0.0/0)
- [ ] Check internet connection

#### Images won't upload
- [ ] Check Cloudinary credentials are correct
- [ ] Check all three Cloudinary values are set
- [ ] Check image file size (must be under 5MB)
- [ ] Check file is an image type

## ☐ Phase 7: Deployment (Optional - 1-2 hours)

### Prepare for Deployment
- [ ] Read DEPLOYMENT.md file
- [ ] Create GitHub account (if you don't have one)
- [ ] Create GitHub repository
- [ ] Push code to GitHub:
  ```powershell
  git init
  git add .
  git commit -m "Initial commit"
  git remote add origin <your-repo-url>
  git push -u origin main
  ```

### Deploy Backend
- [ ] Create Render account
- [ ] Connect GitHub repository
- [ ] Configure web service
- [ ] Add environment variables
- [ ] Deploy and wait for completion
- [ ] Copy backend URL

### Deploy Frontend
- [ ] Create Vercel account
- [ ] Connect GitHub repository
- [ ] Configure project
- [ ] Add environment variable (backend URL)
- [ ] Deploy and wait for completion
- [ ] Copy frontend URL

### Update CORS
- [ ] Go to Render dashboard
- [ ] Update `FRONTEND_URL` environment variable
- [ ] Redeploy backend

### Test Production
- [ ] Visit your frontend URL
- [ ] Test all features
- [ ] Verify everything works

## ☐ Phase 8: Submission (For Internship)

### Prepare Submission
- [ ] Ensure code is on GitHub
- [ ] Ensure README.md is complete
- [ ] Ensure application is deployed
- [ ] Test deployed application thoroughly

### Submission Items
- [ ] Deployed Application URL: ___________________________
- [ ] GitHub Repository URL: ___________________________
- [ ] Backend API URL: ___________________________

### Final Checks
- [ ] All features working on deployed version
- [ ] README.md includes concurrency explanation
- [ ] README.md includes setup instructions
- [ ] README.md includes feature list
- [ ] No sensitive data in repository (.env files excluded)

## 📊 Progress Tracker

- [ ] Phase 1: Prerequisites (0/3 sections)
- [ ] Phase 2: Project Setup (0/2 sections)
- [ ] Phase 3: Configuration (0/3 sections)
- [ ] Phase 4: First Run (0/2 sections)
- [ ] Phase 5: Testing (0/5 sections)
- [ ] Phase 6: Troubleshooting (if needed)
- [ ] Phase 7: Deployment (0/4 sections)
- [ ] Phase 8: Submission (0/2 sections)

## 🎉 Completion

Once all checkboxes are checked, you have:
- ✅ A fully functional MERN stack application
- ✅ Local development environment set up
- ✅ All features tested and working
- ✅ Application deployed to production
- ✅ Ready for internship submission

## 📚 Reference Documents

Keep these files handy:
- **PROJECT_SUMMARY.md** - Overview and what to install
- **INSTALLATION.md** - Detailed setup instructions
- **QUICK_REFERENCE.md** - Common commands
- **DEPLOYMENT.md** - Deployment guide
- **FEATURES.md** - Complete feature list
- **ARCHITECTURE.md** - Technical architecture

## 💡 Tips

1. **Take your time** - Don't rush through the steps
2. **Read error messages** - They usually tell you what's wrong
3. **Check one thing at a time** - Easier to find issues
4. **Keep terminals open** - You need both running
5. **Save your credentials** - You'll need them for deployment

---

**Good luck! You've got this! 🚀**
