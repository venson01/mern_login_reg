# MERN Login & Registration Application

A full-stack authentication system built with **MERN** (MongoDB, Express, React, Node.js) that provides user registration and login functionality with JWT-based authentication.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Project Overview](#project-overview)
- [Contributing](#contributing)

## ✨ Features

- **User Registration**: Create new user accounts with name, email, and password
- **User Login**: Authenticate existing users with email and password
- **JWT Authentication**: Secure token-based authentication
- **Password Security**: Passwords are hashed using bcrypt
- **Email Validation**: Built-in email validation
- **Error Handling**: Comprehensive error messages for user feedback
- **Toast Notifications**: Real-time feedback using react-toastify
- **Responsive UI**: Beautiful, responsive interface with Tailwind CSS
- **CORS Support**: Cross-origin resource sharing enabled

## 🛠️ Tech Stack

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** (v5.2.1) - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** (v9.1.3) - MongoDB ODM
- **JWT** (jsonwebtoken v9.0.3) - Token-based authentication
- **bcrypt** (v6.0.0) - Password hashing
- **Validator** (v13.15.26) - Data validation
- **Nodemon** (v3.1.11) - Development auto-reload
- **CORS** (v2.8.5) - Cross-origin resource sharing

### Frontend

- **React** (v19.2.0) - UI library
- **Vite** (v7.2.4) - Build tool & dev server
- **Tailwind CSS** (v4.1.18) - Utility-first CSS framework
- **Axios** (v1.13.2) - HTTP client
- **React Toastify** (v11.0.5) - Toast notifications
- **Heroicons** (v2.2.0) - Beautiful SVG icons
- **Headless UI** (v2.2.9) - Unstyled accessible UI components
- **Tailwind Plus Elements** (v1.0.22) - Extended Tailwind CSS components
- **ESLint** (v9.39.1) - Code linting

## 🎨 UI Enhancements

This project has been enhanced with powerful UI libraries for better user experience:

- **Heroicons**: Professional SVG icon library for intuitive visual indicators
- **Headless UI**: Provides unstyled, accessible UI components that integrate seamlessly with Tailwind CSS
- **Tailwind Plus Elements**: Extended Tailwind CSS component library for pre-built, customizable UI elements

These additions enable the creation of a modern, professional interface with minimal effort while maintaining full design control through Tailwind CSS.

## 📁 Project Structure

```
Mern_login_reg/
├── backend/
│   ├── config/
│   │   └── mongodb.js          # MongoDB connection configuration
│   ├── controllers/
│   │   └── userControllers.js  # User authentication logic
│   ├── models/
│   │   └── userModel.js        # User schema definition
│   ├── routes/
│   │   └── userRoutes.js       # User API routes
│   ├── package.json            # Backend dependencies
│   └── server.js               # Express server entry point
│
├── frontend/
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── components/
│   │   ├── App.jsx             # Main app component
│   │   ├── Home.jsx            # Home page component
│   │   ├── Login.jsx           # Login/Registration component
│   │   ├── main.jsx            # React entry point
│   │   ├── index.css           # Global styles
│   │   └── assets/             # Images and other assets
│   ├── package.json            # Frontend dependencies
│   ├── vite.config.js          # Vite configuration
│   ├── eslint.config.js        # ESLint configuration
│   └── index.html              # HTML entry point
│
└── README.md                   # This file
```

## 📦 Prerequisites

Before you begin, ensure you have installed:

- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **MongoDB** (v4.0 or higher) - [Download](https://www.mongodb.com/try/download/community) or use MongoDB Atlas (cloud)

## 🚀 Installation

### 1. Clone or Download the Project

```bash
cd Mern_login_reg
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

**Optional**: If you want to add more UI components later, you can install additional packages:

```bash
npm install @heroicons/react @headlessui/react
```

## ⚙️ Configuration

### Backend Configuration

Create a `.env` file in the `backend` directory with the following variables:

```env
# Server Port
PORT=4000

# MongoDB Connection URI
MONGODB_URI=mongodb://localhost:27017/mern_login_reg

# OR if using MongoDB Atlas:
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/mern_login_reg

# JWT Secret Key (use a strong random string)
JWT_SECRET=your_jwt_secret_key_here

# Token Expiry Time (e.g., 7d, 24h)
JWT_EXPIRE=7d
```

### Frontend Configuration

Update the backend URL in [frontend/src/App.jsx](frontend/src/App.jsx):

```javascript
export const backendUrl = "http://localhost:4000";
```

Adjust the URL if your backend runs on a different port or domain.

## 🎯 Running the Application

### Start MongoDB

If using local MongoDB:

```bash
mongod
```

If using MongoDB Atlas, ensure your connection string is configured in `.env`.

### Start Backend Server

```bash
cd backend
npm run server
```

You should see:

```
🚀 Server started on port: 4000
💻 Server url: http://localhost:4000
```

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Build for Production

**Frontend:**

```bash
cd frontend
npm run build
```

This creates an optimized production build in the `dist` folder.

## 📡 API Endpoints

### Base URL: `http://localhost:4000`

#### 1. User Registration

- **Endpoint**: `POST /api/user/register`
- **Request Body**:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "User created successfully",
    "token": "jwt_token_here"
  }
  ```

#### 2. User Login

- **Endpoint**: `POST /api/user/login`
- **Request Body**:
  ```json
  {
    "email": "john@example.com",
    "password": "securePassword123"
  }
  ```
- **Response**:
  ```json
  {
    "success": true,
    "message": "Login successful",
    "token": "jwt_token_here"
  }
  ```

#### 3. Health Check

- **Endpoint**: `GET /`
- **Response**: `"API is working"`

## 📖 Project Overview

### How It Works

1. **User Registration**:
   - User enters name, email, and password on the frontend
   - Frontend sends a POST request to `/api/user/register`
   - Backend validates the data and checks if email already exists
   - Password is hashed using bcrypt
   - User is saved to MongoDB
   - JWT token is generated and returned

2. **User Login**:
   - User enters email and password
   - Frontend sends a POST request to `/api/user/login`
   - Backend retrieves the user from MongoDB by email
   - Password is compared with the hashed password using bcrypt
   - If credentials match, a JWT token is generated and returned
   - Frontend stores the token for authenticated requests

3. **Authentication**:
   - JWT token is stored in the frontend state or localStorage
   - Token can be used in Authorization headers for protected routes

### Key Technologies Explained

- **Express.js**: Handles HTTP requests and API routing
- **MongoDB**: Stores user data persistently
- **Mongoose**: Provides schema validation and database interaction
- **bcrypt**: Securely hashes passwords so they're never stored in plain text
- **JWT**: Creates encrypted tokens for stateless authentication
- **React**: Builds the interactive user interface
- **Tailwind CSS**: Provides beautiful styling with utility classes
- **Axios**: Makes HTTP requests from the frontend to the backend
- **Heroicons**: Offers high-quality SVG icons for improved UI/UX
- **Headless UI**: Delivers unstyled, accessible components for custom styling
- **Tailwind Plus Elements**: Provides pre-built component templates for faster development

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes (`git commit -m 'Add YourFeature'`)
4. Push to the branch (`git push origin feature/YourFeature`)
5. Open a Pull Request

## 📝 Notes

- Never commit the `.env` file to version control; keep sensitive credentials private
- Use strong passwords and JWT secrets in production
- Implement email verification for production applications
- Add rate limiting to prevent brute force attacks
- Consider implementing password reset functionality
- Use HTTPS in production

## 📄 License

This project is open source and available under the ISC License.

## ❓ Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify network connectivity if using MongoDB Atlas

### CORS Errors

- Ensure the frontend URL is whitelisted in the backend CORS configuration
- Update CORS settings in `backend/server.js` if needed

### Port Already in Use

- Change the port in `.env` for the backend
- Vite will automatically use the next available port for frontend

### Dependency Installation Issues

- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

---

**Happy Coding! 🎉**
