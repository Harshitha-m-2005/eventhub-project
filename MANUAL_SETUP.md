# Manual Setup Guide - No Script Needed

Follow these steps exactly in order. No automation, just simple commands.

---

## ✅ Prerequisites Check

Before starting, make sure you have:
- [ ] Node.js installed (download from https://nodejs.org/ if not)
- [ ] Internet connection
- [ ] Your MongoDB credentials (you have them!)
- [ ] Cloudinary account (sign up at https://cloudinary.com/ - takes 2 minutes)

---

## Step 1: Verify Node.js Installation

Open PowerShell and run:

```powershell
node --version
npm --version
```

You should see version numbers. If not, install Node.js first from https://nodejs.org/

---

## Step 2: Navigate to Project

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform
```

---

## Step 3: Install Backend Dependencies

```powershell
cd server
npm install
```

Wait for it to complete (2-3 minutes). You'll see a progress bar.

---

## Step 4: Install Frontend Dependencies

```powershell
cd ..\client
npm install
```

Wait for it to complete (3-5 minutes).

---

## Step 5: Create Backend Environment File

```powershell
cd ..\server
copy .env.example .env
```

Now open the `.env` file:

```powershell
notepad .env
```

**Replace ALL the content** with this:

```env
PORT=5000
MONGODB_URI=mongodb+srv://harshithadb:Sindoor05@railway.kmmivbs.mongodb.net/eventplatform?retryWrites=true&w=majority&appName=railway
JWT_SECRET=my_super_secret_jwt_key_for_event_platform_2024_secure_token
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=YOUR_CLOUD_NAME_HERE
CLOUDINARY_API_KEY=YOUR_API_KEY_HERE
CLOUDINARY_API_SECRET=YOUR_API_SECRET_HERE
```

**IMPORTANT:** Replace the last 3 lines with your actual Cloudinary credentials:

### How to Get Cloudinary Credentials:

1. Go to https://cloudinary.com/
2. Sign up (FREE account)
3. After login, you'll see the Dashboard
4. Copy these values:
   - **Cloud Name** (e.g., `dxyz123abc`)
   - **API Key** (e.g., `123456789012345`)
   - **API Secret** (click "Reveal" button to see it)

5. Replace in your `.env` file:
   - `YOUR_CLOUD_NAME_HERE` → paste your Cloud Name
   - `YOUR_API_KEY_HERE` → paste your API Key
   - `YOUR_API_SECRET_HERE` → paste your API Secret

**Save the file** (Ctrl + S) and close Notepad.

---

## Step 6: Create Frontend Environment File

```powershell
cd ..\client
copy .env.example .env
```

The default content is fine! You don't need to edit this file.

To verify, you can check:
```powershell
notepad .env
```

It should contain:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Close Notepad (no changes needed).

---

## Step 7: Start the Backend Server

Open a **NEW PowerShell window** (keep this one open).

In the new window:

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\server
npm run dev
```

**Wait for these messages:**
- `✅ MongoDB Connected: railway.kmmivbs.mongodb.net`
- `🚀 Server running in development mode on port 5000`

**Keep this window open!** Don't close it.

---

## Step 8: Start the Frontend

Open **ANOTHER NEW PowerShell window** (you should now have 2 windows open).

In this new window:

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\client
npm start
```

Wait for:
- Compilation to complete
- Browser to automatically open to http://localhost:3000

**Keep this window open too!**

---

## Step 9: Test the Application

Your browser should now show the Event Platform!

### Test 1: Register an Account
1. Click "Sign Up" button
2. Fill in:
   - Name: Your name
   - Email: your@email.com
   - Password: password123
   - Confirm Password: password123
3. Click "Sign Up"
4. You should be logged in and see the home page

### Test 2: Create an Event
1. Click "Create Event" in the navbar
2. Fill in:
   - Title: "My First Event"
   - Description: "This is a test event"
   - Date: Tomorrow's date
   - Time: 18:00
   - Location: "Online"
   - Capacity: 10
   - Category: "Meetup"
   - Image: (optional) Upload any image
3. Click "Create Event"
4. You should see your event on the home page!

### Test 3: Test RSVP
1. Logout (click Logout button)
2. Click "Sign Up" and create a different account
3. You should see the event you created
4. Click "RSVP" button
5. The button should change to "Cancel RSVP"
6. Click "View Details" to see yourself in the attendee list

### Test 4: Check Dashboard
1. Click "Dashboard" in navbar
2. You should see:
   - "Events I'm Attending" section with your RSVP'd event
3. Logout and login with your first account
4. Click "Dashboard"
5. You should see:
   - "Events I Created" section with your created event

---

## ✅ Success!

If all tests passed, your application is working perfectly! 🎉

---

## 🆘 Troubleshooting

### Backend won't start

**Error: "Cannot find module"**
```powershell
cd server
npm install
```

**Error: "MongoDB connection failed"**
- Check your `.env` file has the correct MongoDB URI
- Make sure there are no extra spaces
- Connection string should be:
  ```
  mongodb+srv://harshithadb:Sindoor05@railway.kmmivbs.mongodb.net/eventplatform?retryWrites=true&w=majority&appName=railway
  ```

**Error: "Port 5000 already in use"**
- Close any other applications using port 5000
- Or change PORT in `.env` to 5001

### Frontend won't start

**Error: "Cannot find module"**
```powershell
cd client
npm install
```

**Error: "Failed to compile"**
- Check the error message
- Make sure backend is running first

### Images won't upload

**Error: "Image upload failed"**
- Verify your Cloudinary credentials in `server\.env`
- Make sure all 3 values are correct (Cloud Name, API Key, API Secret)
- No quotes around the values

---

## 📝 Quick Reference

### Your MongoDB Connection String:
```
mongodb+srv://harshithadb:Sindoor05@railway.kmmivbs.mongodb.net/eventplatform?retryWrites=true&w=majority&appName=railway
```

### To Stop the Servers:
Press `Ctrl + C` in each PowerShell window

### To Restart:

**Backend:**
```powershell
cd server
npm run dev
```

**Frontend:**
```powershell
cd client
npm start
```

---

## 🎯 What You Should Have Now

- ✅ Backend running on http://localhost:5000
- ✅ Frontend running on http://localhost:3000
- ✅ MongoDB connected
- ✅ Can create accounts
- ✅ Can create events
- ✅ Can upload images
- ✅ Can RSVP to events
- ✅ Dashboard working

---

## 📚 Next Steps

Once everything is working:

1. **Explore the features** - Try search, filters, etc.
2. **Read FEATURES.md** - See what's implemented
3. **Read DEPLOYMENT.md** - When ready to deploy
4. **Read README.md** - For submission details

---

## 💡 Pro Tips

1. **Keep both PowerShell windows open** while using the app
2. **Check the terminal for errors** if something doesn't work
3. **Clear browser cache** if you see old data
4. **Use Ctrl + C** to stop the servers when done

---

**You're all set! Enjoy your Event Platform! 🚀**
