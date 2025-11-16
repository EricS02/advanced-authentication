# Authentication Practice Application

A full-stack authentication system built with the MERN stack (MongoDB, Express, React, Node.js) featuring email verification, password reset, and secure session management.

## 🌟 Features

### Authentication & Security
- **User Registration** with email verification
- **Email Verification** using 6-digit verification codes
- **User Login** with JWT-based session management
- **Password Reset** flow with secure token-based reset links
- **Protected Routes** with authentication middleware
- **Secure Password Hashing** using bcryptjs
- **HTTP-only Cookies** for token storage (CSRF protection)
- **JWT Tokens** with 7-day expiration

### User Experience
- **Real-time Password Strength Meter** with visual feedback
- **Email Templates** with professional HTML styling
- **Toast Notifications** for user feedback
- **Loading States** and smooth animations
- **Responsive Design** with Tailwind CSS
- **Auto-submit** verification codes when all digits are entered
- **Welcome Email** sent after successful email verification

## 🛠️ Tech Stack

### Backend
- **Node.js** & **Express.js** - Server framework
- **MongoDB** with **Mongoose** - Database and ODM
- **JWT** (jsonwebtoken) - Token-based authentication
- **bcryptjs** - Password hashing
- **Mailtrap** - Email delivery service
- **cookie-parser** - Cookie handling
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Zustand** - State management
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## 📁 Project Structure

```
auth_practice/
├── backend/
│   ├── controllers/
│   │   └── auth.controller.js       # Authentication business logic
│   ├── db/
│   │   └── connectDB.js              # MongoDB connection setup
│   ├── middleware/
│   │   └── verifyToken.js            # JWT verification middleware
│   ├── routes/
│   │   └── auth.route.js             # API route definitions
│   └── server.js                      # Express server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/               # Reusable UI components
│   │   │   ├── FloatingShape.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── PasswordStrengthMeter.jsx
│   │   ├── pages/                    # Page components
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── EmailVerificationPage.jsx
│   │   │   ├── ForgotPasswordPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── ResetPasswordPage.jsx
│   │   │   └── SignUpPage.jsx
│   │   ├── store/
│   │   │   └── authStore.js          # Zustand state management
│   │   ├── utils/
│   │   ├── App.jsx                   # Main app with routing
│   │   └── main.jsx                  # React entry point
│   ├── vite.config.js
│   └── package.json
│
├── models/
│   └── User.js                       # Mongoose User schema
│
├── mailtrap/
│   ├── mailtrap.config.js            # Email service configuration
│   ├── emailTemplate.js              # HTML email templates
│   └── emails.js                     # Email sending functions
│
├── utils/
│   └── generateTokenAndSetCookie.js  # JWT token utilities
│
├── .env                              # Environment variables
├── package.json                      # Backend dependencies
└── README.md
```

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **pnpm** (v10.15.0 or higher) - Package manager
- **MongoDB Atlas Account** - For cloud database
- **Mailtrap Account** - For email functionality

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd auth_practice
```

### 2. Install Dependencies

```bash
# Install backend dependencies
pnpm install

# Install frontend dependencies
cd frontend
pnpm install
cd ..
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Database
MONGO_URI=your_mongodb_connection_string

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your_secret_key_here

# Email Service
MAIL_TRAP=your_mailtrap_api_token

# Frontend URL
CLIENT_URL=http://localhost:5173
```

**How to get these values:**

- **MONGO_URI**: Create a MongoDB Atlas cluster and get the connection string
- **JWT_SECRET**: Generate a secure random string (e.g., `openssl rand -base64 32`)
- **MAIL_TRAP**: Sign up at [Mailtrap.io](https://mailtrap.io) and get your API token
- **CLIENT_URL**: Your frontend URL (default Vite dev server is port 5173)

### 4. Set Up Mailtrap

1. Sign up for a free account at [Mailtrap.io](https://mailtrap.io)
2. Create a new project
3. Get your API token from the settings
4. Add the token to your `.env` file as `MAIL_TRAP`
5. Update the sender email in `mailtrap/mailtrap.config.js` if needed

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
pnpm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
pnpm run dev
```
Frontend will run on `http://localhost:5173`

### Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 📡 API Endpoints

Base URL: `http://localhost:5000/api/auth`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/signup` | Register a new user | No |
| POST | `/login` | Authenticate user | No |
| POST | `/logout` | Clear authentication cookie | No |
| POST | `/verify-email` | Verify email with 6-digit code | No |
| POST | `/forgot-password` | Request password reset email | No |
| POST | `/reset-password/:token` | Reset password with token | No |
| GET | `/check-auth` | Verify current session | Yes |

### Request/Response Examples

#### Signup
```javascript
// POST /api/auth/signup
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "name": "John Doe"
}

// Response
{
  "success": true,
  "message": "User created successfully",
  "user": {
    "email": "user@example.com",
    "name": "John Doe",
    "isVerified": false,
    "lastLogin": "2025-11-16T..."
  }
}
```

#### Login
```javascript
// POST /api/auth/login
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

// Response
{
  "success": true,
  "message": "Logged in successfully",
  "user": { ... }
}
```

#### Verify Email
```javascript
// POST /api/auth/verify-email
{
  "code": "123456"
}

// Response
{
  "success": true,
  "message": "Email verified successfully",
  "user": { ... }
}
```

#### Forgot Password
```javascript
// POST /api/auth/forgot-password
{
  "email": "user@example.com"
}

// Response
{
  "success": true,
  "message": "Password reset link was sent to your email"
}
```

#### Reset Password
```javascript
// POST /api/auth/reset-password/:token
{
  "password": "NewSecurePass123!"
}

// Response
{
  "success": true,
  "message": "Password reset successfully"
}
```

## 🗺️ Frontend Routes

| Route | Component | Description | Protection |
|-------|-----------|-------------|------------|
| `/` | DashboardPage | User dashboard with profile info | Protected |
| `/signup` | SignUpPage | User registration form | Redirect if authenticated |
| `/login` | LoginPage | User login form | Redirect if authenticated |
| `/verify-email` | EmailVerificationPage | Email verification with 6-digit code | None |
| `/forgot-password` | ForgotPasswordPage | Request password reset | Redirect if authenticated |
| `/reset-password/:token` | ResetPasswordPage | Reset password with token | Redirect if authenticated |

## 🗄️ Database Schema

### User Model

```javascript
{
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  resetPasswordToken: String,
  resetPasswordExpiresAt: Date,
  verificationToken: String,
  verificationTokenExpiresAt: Date,
  timestamps: true // createdAt, updatedAt
}
```

## 🔒 Security Features

1. **Password Hashing**: All passwords are hashed using bcryptjs with 10 salt rounds
2. **JWT Tokens**: Secure token-based authentication with 7-day expiration
3. **HTTP-only Cookies**: Tokens stored in HTTP-only cookies (not accessible via JavaScript)
4. **CSRF Protection**: SameSite cookie attribute set to 'strict'
5. **Email Verification**: Users must verify email before accessing protected resources
6. **Token Expiration**:
   - Verification tokens expire in 24 hours
   - Password reset tokens expire in 1 hour
7. **Secure Token Generation**: Crypto library used for password reset tokens
8. **Input Validation**: Server-side validation for all user inputs
9. **CORS Configuration**: Only allows requests from trusted origins

## 📧 Email Templates

The application includes three professionally designed HTML email templates:

1. **Verification Email**
   - Contains 6-digit verification code
   - 15-minute validity note
   - Green gradient styling

2. **Password Reset Email**
   - Clickable reset button
   - 1-hour expiration warning
   - Security notice

3. **Password Reset Success**
   - Confirmation message
   - Security recommendations
   - Contact support option

## 🎨 Key Features Breakdown

### Password Strength Meter
Real-time password validation with visual feedback:
- Minimum 6 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character

### Email Verification Flow
1. User signs up → Receives 6-digit code via email
2. User enters code on verification page
3. Auto-submits when all 6 digits are entered
4. On success → Sends welcome email
5. User can access protected dashboard

### Password Reset Flow
1. User clicks "Forgot Password"
2. Enters email → Receives reset link
3. Clicks link → Redirected to reset page
4. Enters new password → Password updated
5. Receives confirmation email
6. Auto-redirects to login page

## 🎯 Future Enhancements

- [ ] Two-factor authentication (2FA)
- [ ] OAuth integration (Google, GitHub)
- [ ] Rate limiting for API endpoints
- [ ] Account deletion functionality
- [ ] Profile picture upload
- [ ] Session management (view/revoke active sessions)
- [ ] Email change with verification
- [ ] Password change for authenticated users
- [ ] Remember me functionality
- [ ] Account lockout after failed login attempts

## 🐛 Troubleshooting

### Backend won't start
- Verify MongoDB connection string in `.env`
- Check if port 5000 is already in use
- Ensure all dependencies are installed

### Emails not sending
- Verify Mailtrap API token is correct
- Check sender email format in `mailtrap/mailtrap.config.js`
- Ensure `CLIENT_URL` points to frontend (port 5173)

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check CORS configuration in `backend/server.js`
- Ensure Axios base URL matches backend URL

### Authentication not persisting
- Check if cookies are being set (browser DevTools → Application → Cookies)
- Verify `withCredentials: true` in Axios configuration
- Ensure `JWT_SECRET` is set in `.env`

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Author

Built as a practice project for learning full-stack authentication with MERN stack.

---

**Note**: This is a development/practice application. For production use, additional security measures and optimizations should be implemented.
