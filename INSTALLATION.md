# Installation Guide - Mini Event Platform

## Step 1: Install Node.js

1. Visit https://nodejs.org/
2. Download the **LTS (Long Term Support)** version for Windows
3. Run the installer and follow the installation wizard
4. Accept all default settings
5. Verify installation by opening PowerShell and running:
   ```powershell
   node --version
   npm --version
   ```
   You should see version numbers for both commands.

## Step 2: Set Up MongoDB Atlas (Cloud Database)

1. Go to https://www.mongodb.com/cloud/atlas
2. Click "Try Free" and create an account
3. Create a new cluster (choose the FREE tier)
4. Wait for the cluster to be created (2-3 minutes)
5. Click "Connect" on your cluster
6. Add your current IP address (or use 0.0.0.0/0 for all IPs)
7. Create a database user with username and password
8. Choose "Connect your application"
9. Copy the connection string (looks like: `mongodb+srv://username:password@cluster...`)
10. Save this connection string - you'll need it later!

## Step 3: Set Up Cloudinary (Image Storage)

1. Go to https://cloudinary.com/
2. Sign up for a free account
3. After logging in, go to the Dashboard
4. You'll see:
   - Cloud Name
   - API Key
   - API Secret
5. Save these three values - you'll need them later!

## Step 4: Install Project Dependencies

Open PowerShell and navigate to your project folder:

```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform
```

### Install Backend Dependencies:
```powershell
cd server
npm install
```

### Install Frontend Dependencies:
```powershell
cd ../client
npm install
```

## Step 5: Configure Environment Variables

### Backend Configuration:

1. Navigate to the `server` folder
2. Copy `.env.example` to `.env`:
   ```powershell
   cd ../server
   copy .env.example .env
   ```
3. Open `.env` in a text editor (Notepad, VS Code, etc.)
4. Replace the placeholder values:
   ```env
   PORT=5000
   MONGODB_URI=<your_mongodb_atlas_connection_string>
   JWT_SECRET=my_super_secret_jwt_key_12345678901234567890
   NODE_ENV=development
   CLOUDINARY_CLOUD_NAME=<your_cloudinary_cloud_name>
   CLOUDINARY_API_KEY=<your_cloudinary_api_key>
   CLOUDINARY_API_SECRET=<your_cloudinary_api_secret>
   ```

### Frontend Configuration:

1. Navigate to the `client` folder
2. Copy `.env.example` to `.env`:
   ```powershell
   cd ../client
   copy .env.example .env
   ```
3. The default value should work for local development:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   ```

## Step 6: Run the Application

You need to run both backend and frontend simultaneously.

### Option 1: Two PowerShell Windows

**Window 1 - Backend:**
```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\server
npm run dev
```

**Window 2 - Frontend:**
```powershell
cd C:\Users\vishwatejamanda\.gemini\antigravity\scratch\eventplatform\client
npm start
```

### Option 2: Using VS Code Terminal

1. Open VS Code
2. Open the `eventplatform` folder
3. Open Terminal (Ctrl + `)
4. Split the terminal (click the split icon)
5. In first terminal: `cd server && npm run dev`
6. In second terminal: `cd client && npm start`

## Step 7: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

The React app should automatically open in your browser!

## Troubleshooting

### "npm is not recognized"
- Node.js is not installed properly. Reinstall Node.js and restart PowerShell.

### "Cannot find module"
- Run `npm install` again in the respective folder (server or client)

### MongoDB connection error
- Check your MongoDB Atlas connection string
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify username and password are correct

### Port already in use
- Change the PORT in server/.env to a different number (e.g., 5001)
- Update REACT_APP_API_URL in client/.env accordingly

### Image upload not working
- Verify Cloudinary credentials are correct
- Check that the `uploads` folder exists in the server directory

## Next Steps

1. Create an account on the platform
2. Create your first event
3. Test the RSVP functionality
4. Explore the dashboard

## For Deployment

See the main README.md for deployment instructions to:
- Backend: Render or Railway
- Frontend: Vercel or Netlify
- Database: Already on MongoDB Atlas!
