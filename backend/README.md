# ShipMVP Backend API

Complete Express.js backend API for the ShipMVP platform with MongoDB, authentication, payments, and more.

## 🚀 Features

- ✅ User Authentication (JWT)
- ✅ Project Management
- ✅ Payment Integration (Stripe)
- ✅ Messaging System
- ✅ Admin Panel APIs
- ✅ File Upload Support
- ✅ Email Notifications
- ✅ Secure API with Middleware

## 📦 Tech Stack

- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT + bcrypt
- **Payments**: Stripe
- **Email**: Nodemailer
- **File Upload**: Multer

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

3. Update environment variables in `.env`:
   - MongoDB connection string
   - JWT secret
   - Stripe API keys
   - Email credentials

4. Make sure MongoDB is running (local or cloud)

## 🏃 Running the Server

### Development Mode (with auto-restart):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## 📡 API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `PUT /api/auth/updateprofile` - Update profile (Protected)
- `PUT /api/auth/updatepassword` - Update password (Protected)

### Projects (`/api/projects`)
- `GET /api/projects` - Get all user projects (Protected)
- `GET /api/projects/:id` - Get single project (Protected)
- `POST /api/projects` - Create new project (Protected)
- `PUT /api/projects/:id` - Update project (Protected)
- `DELETE /api/projects/:id` - Delete project (Protected)
- `POST /api/projects/:id/milestones` - Add milestone (Protected)

### Payments (`/api/payments`)
- `POST /api/payments/create-checkout-session` - Create Stripe checkout (Protected)
- `POST /api/payments/webhook` - Stripe webhook (Public - Stripe only)
- `GET /api/payments` - Get user payments (Protected)
- `GET /api/payments/:id` - Get single payment (Protected)

### Messages (`/api/messages`)
- `GET /api/messages` - Get all user messages (Protected)
- `GET /api/messages/project/:projectId` - Get project messages (Protected)
- `GET /api/messages/:id` - Get single message (Protected)
- `POST /api/messages` - Send new message (Protected)
- `PUT /api/messages/:id/read` - Mark as read (Protected)
- `DELETE /api/messages/:id` - Delete message (Protected)

### Users (`/api/users`)
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update profile (Protected)

### Admin (`/api/admin`)
- `GET /api/admin/dashboard` - Get dashboard stats (Admin only)
- `GET /api/admin/users` - Get all users (Admin only)
- `GET /api/admin/users/:id` - Get single user (Admin only)
- `PUT /api/admin/users/:id` - Update user (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)
- `GET /api/admin/projects` - Get all projects (Admin only)
- `PUT /api/admin/projects/:id` - Update project (Admin only)
- `GET /api/admin/payments` - Get all payments (Admin only)
- `GET /api/admin/messages` - Get all messages (Admin only)

## 🔐 Authentication

All protected routes require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NODE_ENV` | Environment (development/production) | Yes |
| `PORT` | Server port | Yes |
| `MONGODB_URI` | MongoDB connection string | Yes |
| `JWT_SECRET` | Secret for JWT signing | Yes |
| `JWT_EXPIRE` | JWT expiration time | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Yes |
| `EMAIL_HOST` | Email SMTP host | Optional |
| `EMAIL_PORT` | Email SMTP port | Optional |
| `EMAIL_USER` | Email username | Optional |
| `EMAIL_PASSWORD` | Email password | Optional |
| `FRONTEND_URL` | Frontend URL for redirects | Yes |

## 🗄️ Database Models

### User
- name, email, password, role, phone, company
- Authentication methods
- Password hashing

### Project
- name, description, client, package, status
- progress, budget, files, milestones
- Timestamps

### Payment
- user, project, amount, status
- Stripe payment ID and session ID
- Receipt URL

### Message
- sender, recipient, project, content
- Read status and timestamp
- File attachments support

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Admin role authorization
- Input validation
- Error handling middleware

## 📚 API Response Format

### Success Response:
```json
{
  "success": true,
  "data": { ... }
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Error message here"
}
```

## 🚀 Deployment

### MongoDB Setup (Production)
1. Create MongoDB Atlas account
2. Create cluster and database
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Stripe Setup
1. Create Stripe account
2. Get API keys from dashboard
3. Set up webhook endpoint
4. Update Stripe keys in `.env`

### Deploy to Render/Railway/Heroku
1. Push code to GitHub
2. Connect to hosting service
3. Set environment variables
4. Deploy

## 👨‍💻 Development

### Project Structure
```
backend/
├── config/           # Configuration files
│   └── db.js        # Database connection
├── models/          # Mongoose models
│   ├── User.js
│   ├── Project.js
│   ├── Payment.js
│   └── Message.js
├── routes/          # API routes
│   ├── auth.js
│   ├── projects.js
│   ├── payments.js
│   ├── messages.js
│   ├── users.js
│   └── admin.js
├── middleware/      # Custom middleware
│   ├── auth.js      # Authentication
│   └── errorHandler.js
├── .env             # Environment variables
├── .env.example     # Environment template
├── server.js        # Main server file
└── package.json     # Dependencies
```

## 📞 Support

For issues or questions, contact support@shipmvp.com

## 📄 License

MIT License
