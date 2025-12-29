# Mini Event Platform - MERN Stack

A full-stack event management platform built with MongoDB, Express.js, React.js, and Node.js.

## 🚀 Features Implemented

### Core Features
- ✅ **User Authentication**: Secure JWT-based registration and login
- ✅ **Event Management**: Full CRUD operations for events
- ✅ **Image Upload**: Support for event image uploads
- ✅ **RSVP System**: Join/leave events with capacity enforcement
- ✅ **Concurrency Handling**: Race condition prevention for simultaneous RSVPs
- ✅ **Responsive Design**: Mobile-first, fully responsive UI
- ✅ **User Dashboard**: View created events and RSVPs

### Bonus Features
- ✅ **Search & Filtering**: Search events by title, filter by date
- ✅ **AI Integration**: Auto-generate event descriptions using AI
- ✅ **Advanced UI/UX**: Form validation, loading states, error handling

## 📦 Prerequisites

Before running this project, install:

1. **Node.js (v18 or higher)** - [Download here](https://nodejs.org/)
2. **MongoDB Atlas Account** - [Sign up here](https://www.mongodb.com/cloud/atlas)

## 🛠️ Local Development Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd eventplatform
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🔐 RSVP Concurrency & Capacity Handling - Technical Explanation

### The Challenge
When multiple users attempt to RSVP to an event simultaneously (especially for the last available spot), race conditions can occur leading to overbooking.

### Our Solution: MongoDB Atomic Operations + Transactions

We implemented a **multi-layered approach** to ensure data integrity:

#### 1. Atomic Updates with `findOneAndUpdate`
```javascript
const event = await Event.findOneAndUpdate(
  {
    _id: eventId,
    $expr: { $lt: [{ $size: "$attendees" }, "$capacity"] }
  },
  { $addToSet: { attendees: userId } },
  { new: true, runValidators: true }
);
```

**How it works:**
- `$expr` with `$lt` ensures the attendees count is less than capacity
- `$addToSet` prevents duplicate RSVPs (idempotent operation)
- The entire operation is **atomic** - MongoDB guarantees no other operation can modify the document between the check and update

#### 2. MongoDB Transactions (for critical operations)
```javascript
const session = await mongoose.startSession();
session.startTransaction();

try {
  const event = await Event.findById(eventId).session(session);
  
  if (event.attendees.length >= event.capacity) {
    throw new Error('Event is full');
  }
  
  if (event.attendees.includes(userId)) {
    throw new Error('Already registered');
  }
  
  event.attendees.push(userId);
  await event.save({ session });
  
  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
  throw error;
} finally {
  session.endSession();
}
```

**Benefits:**
- **ACID compliance**: All-or-nothing execution
- **Isolation**: Other operations see either the old or new state, never partial updates
- **Rollback capability**: Automatic rollback on errors

#### 3. Optimistic Locking with Version Keys
```javascript
const eventSchema = new Schema({
  // ... other fields
  __v: { type: Number, select: false }
}, { 
  optimisticConcurrency: true 
});
```

This adds an additional layer by versioning documents and rejecting stale updates.

### Why This Approach Works
1. **Database-level enforcement**: Logic runs at the database layer, not application layer
2. **No race conditions**: Atomic operations are serialized by MongoDB
3. **Scalable**: Works across multiple server instances
4. **Reliable**: Leverages MongoDB's proven concurrency control mechanisms

## 🌐 Deployment

### Backend (Render/Railway)
1. Create a new Web Service
2. Connect your GitHub repository
3. Set build command: `cd server && npm install`
4. Set start command: `cd server && npm start`
5. Add environment variables from `.env`

### Frontend (Vercel/Netlify)
1. Connect your GitHub repository
2. Set build command: `cd client && npm run build`
3. Set publish directory: `client/build`
4. Add environment variable: `REACT_APP_API_URL=<your-backend-url>/api`

### Database (MongoDB Atlas)
1. Create a cluster on MongoDB Atlas
2. Whitelist all IPs (0.0.0.0/0) for deployment
3. Copy connection string to backend `.env`

## 📁 Project Structure

```
eventplatform/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Auth context
│   │   ├── services/      # API services
│   │   └── App.js
│   └── package.json
├── server/                # Express backend
│   ├── config/           # Database config
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Auth middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── utils/            # Helper functions
│   └── server.js
└── README.md
```

## 🧪 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Events
- `GET /api/events` - Get all events (with search/filter)
- `GET /api/events/:id` - Get single event
- `POST /api/events` - Create event (authenticated)
- `PUT /api/events/:id` - Update event (authenticated, owner only)
- `DELETE /api/events/:id` - Delete event (authenticated, owner only)

### RSVP
- `POST /api/events/:id/rsvp` - RSVP to event (authenticated)
- `DELETE /api/events/:id/rsvp` - Cancel RSVP (authenticated)

### User
- `GET /api/users/dashboard` - Get user's events and RSVPs (authenticated)

## 🎨 Technologies Used

### Frontend
- React.js
- React Router
- Axios
- Context API for state management
- CSS3 with modern design patterns

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Cloudinary for image storage

## 📝 License

MIT License - feel free to use this project for learning purposes.

## 👨‍💻 Author

Created as part of the Full Stack Developer Intern technical screening.
