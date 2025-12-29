# ⚡ DO THIS NOW - 5 Minute Setup

Everything is ready! Just follow these exact steps.

---

## Step 1: Install Dependencies (if not done)

Open PowerShell:

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform

cd server
npm install

cd ..\client
npm install
```

Wait for both to complete.

---

## Step 2: Configure Backend Environment

```powershell
cd ..\server
copy .env.example .env
notepad .env
```

**DELETE EVERYTHING** in Notepad and paste this:

```env
PORT=5000
MONGODB_URI=mongodb+srv://harshithadb:Sindoor05@railway.kmmivbs.mongodb.net/eventplatform?retryWrites=true&w=majority&appName=railway
JWT_SECRET=my_super_secret_jwt_key_for_event_platform_2024_secure_token
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=dr56kutin
CLOUDINARY_API_KEY=111264484948464
CLOUDINARY_API_SECRET=373hXgtoCAI1Is9idg3KXyfNWBw
```

**Save** (Ctrl + S) and **close** Notepad.

---

## Step 3: Configure Frontend Environment

```powershell
cd ..\client
copy .env.example .env
```

Done! (The default is already correct)

---

## Step 4: Start Backend

**Open a NEW PowerShell window** and run:

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\server
npm run dev
```

Wait for:
```
✅ MongoDB Connected: railway.kmmivbs.mongodb.net
🚀 Server running in development mode on port 5000
```

**Keep this window open!**

---

## Step 5: Start Frontend

**Open ANOTHER NEW PowerShell window** and run:

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\client
npm start
```

Browser will automatically open to: **http://localhost:3000**

**Keep this window open too!**

---

## ✅ Test It!

1. Click **"Sign Up"**
2. Create an account
3. Click **"Create Event"**
4. Fill the form and upload an image
5. Click **"Create Event"**
6. See your event on the home page! 🎉

---

## 🆘 Problems?

### "npm is not recognized"
→ Install Node.js from https://nodejs.org/ first

### "MongoDB connection failed"
→ Check you copied the `.env` content exactly as shown above

### "Image upload failed"
→ Check Cloudinary credentials in `server\.env` are correct

### "Port already in use"
→ Close other applications or change PORT in `.env` to 5001

---

## 🎯 You Should See:

- ✅ Backend terminal: "MongoDB Connected"
- ✅ Frontend terminal: "Compiled successfully"
- ✅ Browser: Event Platform homepage
- ✅ Can register and login
- ✅ Can create events with images
- ✅ Can RSVP to events

---

## 📚 What's Next?

Once it's working:
- Test all features (search, filter, dashboard)
- Read **FEATURES.md** to see what's implemented
- Read **DEPLOYMENT.md** when ready to deploy
- Read **README.md** for submission details

---

**That's it! Start with Step 1 above! 🚀**
