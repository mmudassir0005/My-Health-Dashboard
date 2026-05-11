# Quick Start Guide

Get the Health Tracker application running in 5 minutes!

## Prerequisites
- Java 11+
- Maven
- Node.js 16+
- npm

## Step 1: Start the Backend (Spring Boot REST API)

Open PowerShell and run:

```powershell
# Navigate to project directory
cd "C:\Education\PROJECTS\Health tracker system"

# Build and run with Maven
mvn spring-boot:run
```

Wait for the message: `Tomcat started on port(s): 8080`

✅ Backend is running at: `http://localhost:8080`

## Step 2: Start the Frontend (React App)

Open a new PowerShell window:

```powershell
# Navigate to frontend directory
cd "C:\Education\PROJECTS\Health tracker system\frontend"

# Install dependencies (first time only)
npm install

# Start development server
npm run dev
```

The app will automatically open at: `http://localhost:3000`

## Step 3: Use the Application

### Create Account
1. Click "Register here" link
2. Enter username and password
3. Click Register
4. You're in! 🎉

### Test Features
1. **Log a Workout**: Click "Log New Workout"
   - Type: Running
   - Duration: 30 minutes
   - Calories: 250

2. **View Workouts**: Click "View Workouts"
   - See your logged workouts

3. **Set Goal**: Click "Set New Goal"
   - Description: Run 5K in 30 minutes

4. **Manage Goals**: Click "View Goals"
   - Mark goals as achieved

## Troubleshooting

### Backend won't start
```powershell
# Clear cache and rebuild
mvn clean install
mvn spring-boot:run
```

### Port 8080 already in use
Check what's using port 8080:
```powershell
netstat -ano | findstr :8080
```

### Frontend dependencies issue
```powershell
# Clear npm cache
npm cache clean --force
# Reinstall dependencies
rm node_modules
npm install
npm run dev
```

### CORS Error in Console
- Make sure backend is running
- Check backend console for errors

## Default Test Account

After registration, you can login with:
- **Username**: your_username
- **Password**: your_password

## API Endpoints (for testing with Postman)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `http://localhost:8080/api/auth/register` | Register user |
| POST | `http://localhost:8080/api/auth/login` | Login user |
| POST | `http://localhost:8080/api/workouts/log` | Log workout |
| GET | `http://localhost:8080/api/workouts` | Get all workouts |
| POST | `http://localhost:8080/api/goals` | Create goal |
| GET | `http://localhost:8080/api/goals` | Get all goals |

## Next Steps

- Explore the codebase in `frontend/src/pages/`
- Check the API in `files/src/controller/`
- Customize colors in `frontend/src/index.css`
- Deploy to production (see README.md for details)

## Need Help?

1. Check the main [README.md](README.md) for detailed documentation
2. Review the project structure in [README.md](README.md)
3. Check browser console (F12) for error messages
4. Check backend console for API errors

Enjoy! 🏋️ 💪
