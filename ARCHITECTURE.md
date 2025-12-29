# System Architecture - Mini Event Platform

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│                     (React Application)                          │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Browser    │  │   Mobile     │  │   Tablet     │          │
│  │  (Desktop)   │  │   Browser    │  │   Browser    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                          │                                        │
│                          ▼                                        │
│              ┌─────────────────────┐                            │
│              │   React Router      │                            │
│              │   (Navigation)      │                            │
│              └─────────────────────┘                            │
│                          │                                        │
│         ┌────────────────┼────────────────┐                     │
│         ▼                ▼                ▼                      │
│    ┌────────┐      ┌────────┐      ┌────────┐                 │
│    │ Pages  │      │Components│     │Context │                 │
│    │        │      │          │     │  API   │                 │
│    └────────┘      └────────┘      └────────┘                 │
│         │                │                │                      │
│         └────────────────┼────────────────┘                     │
│                          ▼                                        │
│              ┌─────────────────────┐                            │
│              │   API Services      │                            │
│              │   (Axios)           │                            │
│              └─────────────────────┘                            │
└──────────────────────┬──────────────────────────────────────────┘
                       │
                       │ HTTPS/REST API
                       │
┌──────────────────────▼──────────────────────────────────────────┐
│                      SERVER LAYER                                │
│                  (Express.js Backend)                            │
│                                                                   │
│              ┌─────────────────────┐                            │
│              │   Express Server    │                            │
│              │   (Port 5000)       │                            │
│              └─────────────────────┘                            │
│                          │                                        │
│         ┌────────────────┼────────────────┐                     │
│         ▼                ▼                ▼                      │
│    ┌────────┐      ┌────────┐      ┌────────┐                 │
│    │Security│      │  CORS  │      │  Rate  │                 │
│    │Helmet  │      │        │      │Limiting│                 │
│    └────────┘      └────────┘      └────────┘                 │
│                          │                                        │
│                          ▼                                        │
│              ┌─────────────────────┐                            │
│              │   Auth Middleware   │                            │
│              │   (JWT Verify)      │                            │
│              └─────────────────────┘                            │
│                          │                                        │
│         ┌────────────────┼────────────────┐                     │
│         ▼                ▼                ▼                      │
│    ┌────────┐      ┌────────┐      ┌────────┐                 │
│    │  Auth  │      │ Event  │      │  User  │                 │
│    │ Routes │      │ Routes │      │ Routes │                 │
│    └────────┘      └────────┘      └────────┘                 │
│         │                │                │                      │
│         ▼                ▼                ▼                      │
│    ┌────────┐      ┌────────┐      ┌────────┐                 │
│    │  Auth  │      │ Event  │      │  User  │                 │
│    │Controller│    │Controller│    │Controller│                │
│    └────────┘      └────────┘      └────────┘                 │
│         │                │                │                      │
│         └────────────────┼────────────────┘                     │
│                          ▼                                        │
│              ┌─────────────────────┐                            │
│              │   Mongoose ODM      │                            │
│              └─────────────────────┘                            │
└──────────────────────┬──────────────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┐
        ▼              ▼              ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────┐
│   MongoDB    │ │  Cloudinary  │ │     JWT      │
│    Atlas     │ │   (Images)   │ │   Tokens     │
│  (Database)  │ │              │ │              │
└──────────────┘ └──────────────┘ └──────────────┘
```

## Data Flow

### 1. User Registration Flow
```
User Input → React Form → Validation → API Call
    ↓
Express Server → Validation → Hash Password (bcrypt)
    ↓
MongoDB → Save User → Generate JWT Token
    ↓
Return Token → Store in localStorage → Redirect to Home
```

### 2. Event Creation Flow
```
User Input + Image → React Form → Validation
    ↓
FormData → API Call (multipart/form-data)
    ↓
Express Server → Auth Check → Multer (file handling)
    ↓
Cloudinary Upload → Get Image URL
    ↓
MongoDB → Save Event → Link to User
    ↓
Return Event → Update UI → Redirect to Event Details
```

### 3. RSVP Flow (Concurrency Handling)
```
User Click → API Call (POST /events/:id/rsvp)
    ↓
Express Server → Auth Check → Start Transaction
    ↓
MongoDB → Atomic Operation (findOneAndUpdate)
    ├─ Check: attendees.length < capacity
    ├─ Check: user not in attendees
    └─ Add: user to attendees array
    ↓
If Success → Commit Transaction → Return Updated Event
If Fail → Abort Transaction → Return Error
    ↓
Update UI → Show Success/Error Message
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique, indexed),
  password: String (hashed),
  createdEvents: [ObjectId] (ref: Event),
  rsvpEvents: [ObjectId] (ref: Event),
  createdAt: Date,
  updatedAt: Date
}
```

### Event Collection
```javascript
{
  _id: ObjectId,
  title: String (indexed),
  description: String,
  date: Date (indexed),
  time: String,
  location: String,
  capacity: Number,
  imageUrl: String,
  imagePublicId: String,
  category: String (enum),
  creator: ObjectId (ref: User, indexed),
  attendees: [ObjectId] (ref: User, indexed),
  status: String (enum),
  createdAt: Date,
  updatedAt: Date,
  __v: Number (version key for optimistic locking)
}
```

## API Endpoints

### Authentication
```
POST   /api/auth/register    - Register new user
POST   /api/auth/login       - Login user
GET    /api/auth/me          - Get current user (🔒)
```

### Events
```
GET    /api/events           - Get all events (with filters)
GET    /api/events/:id       - Get single event
POST   /api/events           - Create event (🔒)
PUT    /api/events/:id       - Update event (🔒 owner)
DELETE /api/events/:id       - Delete event (🔒 owner)
POST   /api/events/:id/rsvp  - RSVP to event (🔒)
DELETE /api/events/:id/rsvp  - Cancel RSVP (🔒)
```

### User
```
GET    /api/users/dashboard  - Get user's events (🔒)
```

🔒 = Protected route (requires JWT token)

## Security Layers

```
┌─────────────────────────────────────────┐
│         Application Security             │
├─────────────────────────────────────────┤
│ 1. Helmet.js (HTTP headers)             │
│ 2. CORS (Cross-Origin Resource Sharing) │
│ 3. Rate Limiting (100 req/15min)        │
│ 4. JWT Authentication                    │
│ 5. Password Hashing (bcrypt)            │
│ 6. Input Validation (express-validator) │
│ 7. MongoDB Injection Prevention          │
│ 8. XSS Protection (React escaping)      │
└─────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **React 18** - UI library
- **React Router 6** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management
- **CSS3** - Styling (custom design system)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Cloudinary** - Image storage
- **Helmet** - Security headers
- **CORS** - Cross-origin requests
- **Express Rate Limit** - Rate limiting

### Database & Storage
- **MongoDB Atlas** - Cloud database
- **Cloudinary** - Image CDN

### Development Tools
- **Nodemon** - Auto-restart server
- **dotenv** - Environment variables

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Production Setup                      │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  Frontend (Vercel/Netlify)                              │
│  ├─ Static files served via CDN                         │
│  ├─ Automatic HTTPS                                     │
│  └─ Global edge network                                 │
│                                                           │
│  Backend (Render/Railway)                               │
│  ├─ Node.js server                                      │
│  ├─ Automatic HTTPS                                     │
│  ├─ Health checks                                       │
│  └─ Auto-deploy on git push                             │
│                                                           │
│  Database (MongoDB Atlas)                               │
│  ├─ Replica set (3 nodes)                               │
│  ├─ Automatic backups                                   │
│  ├─ Global clusters                                     │
│  └─ 99.995% uptime SLA                                  │
│                                                           │
│  Storage (Cloudinary)                                   │
│  ├─ CDN delivery                                        │
│  ├─ Image optimization                                  │
│  ├─ Automatic format conversion                         │
│  └─ Responsive images                                   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

## Scalability Considerations

1. **Horizontal Scaling**: Stateless API allows multiple server instances
2. **Database Indexing**: Optimized queries with indexes
3. **CDN**: Images served via Cloudinary CDN
4. **Caching**: Browser caching for static assets
5. **Lazy Loading**: Code splitting in React
6. **Connection Pooling**: MongoDB connection reuse

## Performance Optimizations

1. **Database**: Indexes on frequently queried fields
2. **API**: Pagination ready (can be added)
3. **Frontend**: Code splitting, lazy loading
4. **Images**: Cloudinary transformations
5. **Caching**: Static asset caching
6. **Compression**: Gzip compression ready

---

**This architecture supports thousands of concurrent users and can scale horizontally as needed.**
