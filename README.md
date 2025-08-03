# Zen Todo App - Full Stack Application

A modern, full-stack todo application built with React (Frontend) and Node.js (Backend) with authentication features. **No database setup required** - uses local file storage!

## 🚀 Features

### Frontend (React + TypeScript)
- **Modern UI**: Built with React, TypeScript, and Tailwind CSS
- **Authentication**: User registration and login with JWT tokens
- **Todo Management**: Create, read, update, and delete todos
- **Real-time Updates**: Instant UI updates with backend synchronization
- **Responsive Design**: Works on desktop and mobile devices
- **Toast Notifications**: User-friendly feedback for all actions

### Backend (Node.js + Express)
- **RESTful API**: Complete CRUD operations for todos
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Local Storage**: File-based storage using JSON files (no database required!)
- **Security**: Input validation, rate limiting, and CORS protection
- **Error Handling**: Comprehensive error handling and logging

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** or **yarn**

**No database setup required!** The application uses local file storage.

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd zen-todo-app
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

The backend will automatically create a `data` directory for storage. You can customize the location in `config.env`:

```bash
# Backend Environment Variables
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
DATA_DIR=./data
```

**Important**: 
- Replace `your-super-secret-jwt-key-change-this-in-production` with a strong secret key
- The `DATA_DIR` specifies where user and todo data will be stored

### 4. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd ../zen-todo-auth
npm install
```

## 🚀 Running the Application

### Option 1: Run Backend and Frontend Separately

#### Start the Backend Server

```bash
# From the backend directory
cd backend
npm run dev
```

The backend will start on `http://localhost:3001`

#### Start the Frontend Development Server

```bash
# From the frontend directory
cd zen-todo-auth
npm run dev
```

The frontend will start on `http://localhost:5173`

### Option 2: Run Both Simultaneously (Recommended)

You can run both servers simultaneously by opening two terminal windows:

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd zen-todo-auth
npm run dev
```

### Option 3: Use the Root Scripts

From the root directory:
```bash
# Install all dependencies
npm run install:all

# Start both servers
npm run dev
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Todos (All protected routes)
- `GET /api/todos` - Get all todos for the user
- `POST /api/todos` - Create a new todo
- `GET /api/todos/:id` - Get a specific todo
- `PUT /api/todos/:id` - Update a todo
- `PATCH /api/todos/:id/toggle` - Toggle todo completion
- `DELETE /api/todos/:id` - Delete a todo
- `DELETE /api/todos` - Delete all completed todos

### Health Check
- `GET /api/health` - Server health check

## 💾 Data Storage

The application uses local file storage in the `./data` directory:

```
data/
├── users.json    # User accounts and authentication data
└── todos.json    # Todo items for all users
```

**Benefits of Local Storage:**
- ✅ No database setup required
- ✅ Data persists between server restarts
- ✅ Easy to backup and migrate
- ✅ Works offline
- ✅ No external dependencies

## 🗄️ Data Schema

### User Data (users.json)
```javascript
{
  id: String,
  email: String,
  password: String (hashed),
  name: String,
  createdAt: String (ISO date),
  lastLogin: String (ISO date)
}
```

### Todo Data (todos.json)
```javascript
{
  id: String,
  text: String,
  completed: Boolean,
  userId: String,
  priority: String ('low' | 'medium' | 'high'),
  dueDate: String (ISO date, optional),
  createdAt: String (ISO date),
  updatedAt: String (ISO date)
}
```

## 🔧 Development

### Backend Development
- **Hot Reload**: The backend uses nodemon for automatic server restart
- **Environment**: Development mode with detailed error messages
- **Logging**: Console logging for debugging
- **Storage**: Data automatically saved to JSON files

### Frontend Development
- **Hot Reload**: Vite provides fast hot module replacement
- **TypeScript**: Full type safety and IntelliSense
- **Tailwind CSS**: Utility-first CSS framework

## 🧪 Testing the Application

1. **Start both servers** (backend and frontend)
2. **Open your browser** and navigate to `http://localhost:5173`
3. **Register a new account** or login with existing credentials
4. **Create, edit, and delete todos** to test the functionality
5. **Test authentication** by logging out and logging back in
6. **Check the data files** in `./data` directory to see stored data

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Secure authentication with expiration
- **Input Validation**: Server-side validation for all inputs
- **Rate Limiting**: Protection against brute force attacks
- **CORS**: Configured for secure cross-origin requests
- **Helmet**: Security headers for Express

## 🚀 Production Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Use a strong JWT secret
3. Ensure the data directory is writable
4. Set up proper CORS origins
5. Deploy to platforms like Heroku, Railway, or AWS

### Frontend Deployment
1. Build the application: `npm run build`
2. Deploy the `dist` folder to platforms like Vercel, Netlify, or AWS S3
3. Update the API base URL in `src/services/api.ts`

## 📁 Project Structure

```
zen-todo-app/
├── backend/
│   ├── utils/
│   │   └── storage.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── todos.js
│   ├── data/           # Auto-created storage directory
│   │   ├── users.json
│   │   └── todos.json
│   ├── config.env
│   ├── package.json
│   └── server.js
└── zen-todo-auth/
    ├── src/
    │   ├── components/
    │   │   ├── AuthForm.tsx
    │   │   ├── TodoApp.tsx
    │   │   └── ui/
    │   ├── pages/
    │   │   └── Index.tsx
    │   ├── services/
    │   │   └── api.ts
    │   └── App.tsx
    ├── package.json
    └── README.md
```

## 🐛 Troubleshooting

### Common Issues

1. **Data Directory Error**
   - Ensure the application has write permissions to the data directory
   - Check that the DATA_DIR path is correct in config.env

2. **CORS Errors**
   - Check that the frontend URL is included in CORS configuration
   - Verify the backend is running on the correct port

3. **Authentication Issues**
   - Clear browser localStorage
   - Check JWT token expiration
   - Verify the JWT_SECRET is set correctly

4. **Port Conflicts**
   - Backend default: 3001
   - Frontend default: 5173
   - Change ports in config files if needed

5. **Data Persistence**
   - Data is stored in `./data` directory
   - Backup the data directory for data safety
   - Data persists between server restarts

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Ensure all prerequisites are installed
4. Verify environment variables are set correctly
5. Check the data directory permissions

---

**Happy Coding! 🎉** 