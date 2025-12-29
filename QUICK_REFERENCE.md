# Quick Reference - Common Commands

## First Time Setup

### 1. Install Node.js
Download from: https://nodejs.org/ (LTS version)

### 2. Install Dependencies
```powershell
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Setup Environment Variables
```powershell
# Backend
cd server
copy .env.example .env
# Edit .env with your MongoDB Atlas and Cloudinary credentials

# Frontend
cd ../client
copy .env.example .env
# Default values should work for local development
```

## Running the Application

### Development Mode (Recommended)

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

### Production Mode

**Backend:**
```powershell
cd server
npm start
```

**Frontend:**
```powershell
cd client
npm run build
# Then serve the build folder with a static server
```

## Useful Commands

### Package Management

```powershell
# Install a new package
npm install package-name

# Install as dev dependency
npm install --save-dev package-name

# Update all packages
npm update

# Check for outdated packages
npm outdated

# Remove a package
npm uninstall package-name
```

### Git Commands

```powershell
# Initialize repository
git init

# Check status
git status

# Add all files
git add .

# Commit changes
git commit -m "Your message"

# Push to GitHub
git push origin main

# Pull latest changes
git pull origin main

# Create new branch
git checkout -b feature-name

# Switch branches
git checkout branch-name
```

### MongoDB Atlas

**Connection String Format:**
```
mongodb+srv://username:password@cluster.mongodb.net/dbname?retryWrites=true&w=majority
```

**Replace:**
- `username` - Your MongoDB username
- `password` - Your MongoDB password
- `cluster` - Your cluster name
- `dbname` - Your database name (e.g., eventplatform)

### Cloudinary Setup

**Required Values:**
- Cloud Name: Found in Cloudinary Dashboard
- API Key: Found in Cloudinary Dashboard
- API Secret: Found in Cloudinary Dashboard (click "Reveal")

## Troubleshooting Commands

### Clear npm cache
```powershell
npm cache clean --force
```

### Reinstall dependencies
```powershell
# Delete node_modules and package-lock.json
rm -r node_modules
rm package-lock.json
npm install
```

### Check Node/npm versions
```powershell
node --version
npm --version
```

### Kill process on port (if port is in use)
```powershell
# Find process using port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

## Environment Variables Reference

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_secret_key_min_32_characters
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## API Endpoints Quick Reference

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (protected)
- `PUT /api/events/:id` - Update event (protected)
- `DELETE /api/events/:id` - Delete event (protected)
- `POST /api/events/:id/rsvp` - RSVP to event (protected)
- `DELETE /api/events/:id/rsvp` - Cancel RSVP (protected)

### User
- `GET /api/users/dashboard` - Get user dashboard (protected)

## Testing the API

### Using PowerShell (Invoke-RestMethod)

**Register:**
```powershell
$body = @{
    name = "Test User"
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/register" -Method POST -Body $body -ContentType "application/json"
```

**Login:**
```powershell
$body = @{
    email = "test@example.com"
    password = "password123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" -Method POST -Body $body -ContentType "application/json"
```

## Project Structure

```
eventplatform/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Context providers
│   │   ├── services/      # API services
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json
├── server/                # Express backend
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   ├── server.js         # Entry point
│   └── package.json
├── README.md
├── INSTALLATION.md
├── DEPLOYMENT.md
└── FEATURES.md
```

## Common Issues & Solutions

### Issue: "Cannot find module"
**Solution:** Run `npm install` in the correct directory

### Issue: "Port already in use"
**Solution:** Change PORT in .env or kill the process using that port

### Issue: "MongoDB connection failed"
**Solution:** Check connection string, IP whitelist, and credentials

### Issue: "CORS error"
**Solution:** Ensure FRONTEND_URL in backend .env matches your frontend URL

### Issue: "Token expired"
**Solution:** Login again to get a new token

## Keyboard Shortcuts (VS Code)

- `Ctrl + `` - Toggle terminal
- `Ctrl + Shift + `` - New terminal
- `Ctrl + P` - Quick file open
- `Ctrl + Shift + F` - Search in files
- `Ctrl + /` - Toggle comment
- `Alt + Up/Down` - Move line up/down
- `Ctrl + D` - Select next occurrence

## Helpful Resources

- **Node.js Docs**: https://nodejs.org/docs/
- **React Docs**: https://react.dev/
- **Express Docs**: https://expressjs.com/
- **MongoDB Docs**: https://docs.mongodb.com/
- **Mongoose Docs**: https://mongoosejs.com/docs/
- **Cloudinary Docs**: https://cloudinary.com/documentation

## Support

If you encounter issues:
1. Check the error message carefully
2. Look in the console/terminal for details
3. Verify all environment variables are set
4. Ensure all dependencies are installed
5. Check that services (MongoDB, Cloudinary) are accessible
6. Review the INSTALLATION.md guide

---

**Pro Tip:** Keep this file open in a separate tab for quick reference while developing!
