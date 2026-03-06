# Vishvakarma Tech Platform

A complete MVP building service platform with modern frontend and robust backend. Built with React, Express.js, MongoDB, and Stripe integration.

## 🚀 Features

### Frontend
- ✅ Beautiful landing page with services, pricing, and portfolio
- ✅ User authentication (Login/Signup)
- ✅ Client dashboard with project tracking
- ✅ Admin panel for managing users and projects
- ✅ Responsive design with modern UI/UX
- ✅ Real-time project updates

### Backend
- ✅ RESTful API with Express.js
- ✅ MongoDB database with Mongoose
- ✅ JWT authentication
- ✅ Stripe payment integration
- ✅ Project management system
- ✅ Messaging system
- ✅ Admin panel APIs
- ✅ Secure endpoints with middleware

## 📦 Tech Stack

**Frontend:**
- React 19
- React Router DOM
- Vite
- CSS3

**Backend:**
- Node.js
- Express.js
- MongoDB + Mongoose
- JSON Web Tokens (JWT)
- Stripe
- Nodemailer
- bcryptjs

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- Stripe account (for payments)

### 1. Clone the Repository
```bash
cd MVP
```

### 2. Backend Setup

```bash
cd backend
npm install
```

#### Configure Environment Variables
Create a `.env` file in the `backend` directory:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173

# MongoDB
MONGODB_URI=mongodb://localhost:27017/vishvakarmatech
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vishvakarmatech

# JWT
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d

# Stripe
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLISHABLE_KEY=pk_test_your_key
STRIPE_WEBHOOK_SECRET=whsec_your_secret

# Email (Optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

#### Start MongoDB

**Option A: Local MongoDB**
```bash
mongod
```

**Option B: MongoDB Atlas (Recommended for production)**
1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

#### Run Backend Server
```bash
npm run dev
```

Backend will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
# Open new terminal in MVP directory
npm install
```

#### Configure Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key
```

#### Run Frontend
```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 🏃 Running the Full Stack

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/signup` | Register new user |
| POST | `/auth/login` | Login user |
| GET | `/auth/me` | Get current user (Protected) |
| PUT | `/auth/updateprofile` | Update profile (Protected) |
| PUT | `/auth/updatepassword` | Update password (Protected) |

### Project Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/projects` | Get all user projects (Protected) |
| GET | `/projects/:id` | Get single project (Protected) |
| POST | `/projects` | Create project (Protected) |
| PUT | `/projects/:id` | Update project (Protected) |
| DELETE | `/projects/:id` | Delete project (Protected) |

### Payment Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/payments/create-checkout-session` | Create Stripe checkout (Protected) |
| GET | `/payments` | Get user payments (Protected) |

### Admin Endpoints (Admin only)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/dashboard` | Get dashboard stats |
| GET | `/admin/users` | Get all users |
| GET | `/admin/projects` | Get all projects |
| PUT | `/admin/projects/:id` | Update project status |

Full API documentation available in `/backend/README.md`

## 🗄️ Database Setup

### MongoDB Atlas (Cloud - Recommended)

1. **Create Account**: Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

2. **Create Cluster**:
   - Choose FREE tier (M0)
   - Select region closest to you
   - Click "Create Cluster"

3. **Create Database User**:
   - Go to Database Access
   - Add New Database User
   - Set username and password
   - Give "Read and write to any database" permission

4. **Allow Network Access**:
   - Go to Network Access
   - Add IP Address
   - Allow access from anywhere (0.0.0.0/0) for development

5. **Get Connection String**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Update `MONGODB_URI` in backend `.env`

### Local MongoDB

```bash
# Install MongoDB (macOS)
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf
```

## 💳 Stripe Setup

1. Create account at [stripe.com](https://stripe.com)
2. Get API keys from Dashboard > Developers > API keys
3. Use TEST keys for development
4. Update `.env` files with your keys

For webhooks (optional for local development):
```bash
# Install Stripe CLI
npm install -g stripe-cli

# Login
stripe login

# Forward webhooks
stripe listen --forward-to localhost:5000/api/payments/webhook
```

## 🧪 Testing

### Create Test User

**Option 1: Using Signup Page**
1. Go to `http://localhost:5173/signup`
2. Fill in the form
3. Click "Create Account"

**Option 2: Using API (via Postman/Thunder Client)**
```json
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

### Create Admin User

Connect to MongoDB and update a user's role:
```javascript
// Using MongoDB Compass or CLI
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```

## 📁 Project Structure

```
MVP/
├── backend/                 # Express.js backend
│   ├── config/             # Configuration files
│   ├── models/             # Mongoose models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── .env                # Environment variables
│   └── server.js           # Main server file
│
├── src/                    # React frontend
│   ├── components/         # Reusable components
│   ├── pages/              # Page components
│   ├── utils/              # Utility functions
│   │   └── api.js          # API calls
│   ├── App.jsx             # Main app component
│   └── main.jsx            # Entry point
│
├── public/                 # Static assets
├── .env                    # Frontend environment variables
└── package.json            # Frontend dependencies
```

## 🚀 Deployment

### Backend Deployment (Render/Railway)

1. Push code to GitHub
2. Create account on [Render](https://render.com) or [Railway](https://railway.app)
3. Create new Web Service
4. Connect GitHub repository
5. Set build command: `cd backend && npm install`
6. Set start command: `cd backend && npm start`
7. Add environment variables
8. Deploy!

### Frontend Deployment (Vercel/Netlify)

1. Push code to GitHub
2. Create account on [Vercel](https://vercel.com) or [Netlify](https://netlify.com)
3. Import project
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Add environment variables
7. Deploy!

## 🔐 Environment Variables

### Backend (.env)
```
NODE_ENV=production
PORT=5000
MONGODB_URI=<your_mongodb_atlas_uri>
JWT_SECRET=<strong_random_string>
JWT_EXPIRE=30d
STRIPE_SECRET_KEY=<your_stripe_secret>
STRIPE_PUBLISHABLE_KEY=<your_stripe_public>
STRIPE_WEBHOOK_SECRET=<your_webhook_secret>
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-api.com/api
VITE_STRIPE_PUBLISHABLE_KEY=<your_stripe_public>
```

## 📝 Available Scripts

### Frontend
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```bash
npm run dev          # Start with nodemon (auto-restart)
npm start            # Start production server
```

## 🐛 Troubleshooting

### Backend won't start
- Make sure MongoDB is running
- Check if PORT 5000 is available
- Verify environment variables in `.env`

### Frontend can't connect to backend
- Verify backend is running on http://localhost:5000
- Check `VITE_API_URL` in frontend `.env`
- Check browser console for CORS errors

### MongoDB connection failed
- Verify MongoDB is running (local) or connection string (Atlas)
- Check network access rules in MongoDB Atlas
- Verify username/password in connection string

### Stripe payments not working
- Verify Stripe keys are correct
- Use TEST mode keys for development
- Check Stripe dashboard for errors

## 📚 Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [Stripe API Reference](https://stripe.com/docs/api)

## 👨‍💻 Development

### Adding a New Feature

1. Create backend API endpoint in `backend/routes/`
2. Add function to `src/utils/api.js`
3. Create/update React component
4. Test the feature

### Code Style

- Use ES6+ features
- Follow existing code structure
- Add comments for complex logic
- Keep components small and focused

## 📄 License

MIT License

## 🤝 Support

For issues or questions, open an issue on GitHub or contact support@vishvakarmatech.com

---

**Built with ❤️ by Vishvakarma Tech Team**
#   v i s h v a  
 