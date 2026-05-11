# Health Tracker System - Full Stack Application

This is a complete Health Tracker application with a Java Spring Boot REST API backend and React TypeScript frontend with JWT authentication.

## Features

✅ **User Authentication**
- JWT-based login/registration
- Secure password handling
- Token-based API authorization

✅ **Workout Management**
- Log workouts with type, duration, and calories burned
- View workout history
- Track fitness progress

✅ **Goal Management**
- Set fitness goals
- Mark goals as achieved
- Track goal progress

✅ **Responsive UI**
- Modern React frontend with routing
- Beautiful UI with Tailwind-inspired styling
- Protected routes for authenticated users

## Project Structure

```
Health tracker system/
├── files/src/                          # Backend Java code
│   ├── HealthTrackerApplication.java   # Spring Boot entry point
│   ├── Main.java                       # CLI application (original)
│   ├── controller/                     # REST API controllers
│   │   ├── AuthController.java         # Authentication endpoints
│   │   ├── WorkoutController.java      # Workout endpoints
│   │   └── GoalController.java         # Goal endpoints
│   ├── model/                          # Data models
│   │   ├── User.java
│   │   ├── Workout.java
│   │   └── Goal.java
│   ├── service/                        # Business logic
│   │   ├── UserService.java
│   │   └── WorkoutService.java
│   ├── util/                           # Utilities
│   │   ├── InputHelper.java
│   │   └── JwtUtil.java                # JWT token handling
│   └── resources/
│       └── application.properties       # Spring Boot configuration
├── frontend/                           # React TypeScript frontend
│   ├── src/
│   │   ├── pages/                      # Page components
│   │   │   ├── Login.tsx
│   │   │   ├── Register.tsx
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Workouts.tsx
│   │   │   ├── LogWorkout.tsx
│   │   │   ├── Goals.tsx
│   │   │   └── SetGoal.tsx
│   │   ├── components/                 # Reusable components
│   │   │   └── ProtectedRoute.tsx
│   │   ├── hooks/                      # React hooks
│   │   │   └── useAuth.ts
│   │   ├── services/                   # API services
│   │   │   └── api.ts
│   │   ├── styles/                     # CSS files
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── main.tsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .env
└── pom.xml                             # Maven configuration
```

## Prerequisites

- Java 11 or higher
- Maven 3.6 or higher
- Node.js 16+ and npm
- Git

## Backend Setup (Java Spring Boot)

### 1. Navigate to backend directory
```bash
cd "Health tracker system"
```

### 2. Build the project with Maven
```bash
mvn clean install
```

### 3. Run the Spring Boot application
```bash
mvn spring-boot:run
```

The backend will start on `http://localhost:8080`

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user (returns JWT token)
- `GET /api/auth/validate` - Validate JWT token

#### Workouts
- `POST /api/workouts/log` - Log a new workout
- `GET /api/workouts` - Get user's workouts

#### Goals
- `POST /api/goals` - Set a new goal
- `GET /api/goals` - Get user's goals
- `PUT /api/goals/{goalIndex}/achieve` - Mark goal as achieved

## Frontend Setup (React + TypeScript)

### 1. Navigate to frontend directory
```bash
cd "Health tracker system/frontend"
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create .env file (if not exists)
```env
VITE_API_URL=http://localhost:8080/api
```

### 4. Start the development server
```bash
npm run dev
```

The frontend will open at `http://localhost:3000`

### Build for production
```bash
npm run build
```

## How to Use

### 1. Register a New Account
- Go to the Register page
- Enter your desired username and password
- Click Register button
- You'll be automatically logged in and redirected to the dashboard

### 2. Login
- Enter your username and password
- Click Login button
- You'll be redirected to the dashboard

### 3. Log a Workout
- From the dashboard, click "Log New Workout"
- Select workout type (Running, Cycling, Swimming, etc.)
- Enter duration in minutes
- Enter calories burned
- Click "Log Workout"

### 4. View Workouts
- Click "View Workouts" from the dashboard
- See your complete workout history with dates and details

### 5. Set Goals
- Click "Set New Goal" from the dashboard
- Enter goal description (e.g., "Run 5K in under 30 minutes")
- Click "Set Goal"

### 6. Manage Goals
- Click "View Goals" from the dashboard
- Mark goals as achieved once completed
- View achieved goals with a check mark

## API Request/Response Examples

### Register
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}

Response:
{
  "message": "Registration successful"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}

Response:
{
  "token": "eyJhbGciOiJIUzUxMiJ9...",
  "username": "john_doe"
}
```

### Log Workout
```bash
POST /api/workouts/log
Authorization: Bearer {token}
Content-Type: application/json

{
  "type": "Running",
  "duration": 30,
  "calories": 300
}

Response:
{
  "message": "Workout logged successfully"
}
```

### Set Goal
```bash
POST /api/goals
Authorization: Bearer {token}
Content-Type: application/json

{
  "description": "Complete 50 workouts"
}

Response:
{
  "message": "Goal set successfully"
}
```

## JWT Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. **Token Generation**: When a user logs in, a JWT token is generated and returned
2. **Token Storage**: The token is stored in localStorage on the client
3. **Token Usage**: The token is sent with every API request in the Authorization header
4. **Token Validation**: The server validates the token for protected endpoints
5. **Token Expiration**: Tokens expire after 24 hours

## Security Notes

- Passwords are stored in plain text (for demonstration). In production, use bcrypt or similar
- The JWT secret key should be changed in production
- Use HTTPS in production
- Implement rate limiting on login endpoints
- Add CSRF protection for production deployment

## Technologies Used

### Backend
- Java 11+
- Spring Boot 3.0
- Spring Security
- JWT (JJWT)
- Maven

### Frontend
- React 18
- TypeScript
- React Router v6
- Axios
- Vite
- CSS3

## Troubleshooting

### Backend won't start
- Ensure Java is installed: `java -version`
- Ensure Maven is installed: `mvn -version`
- Clear Maven cache: `mvn clean`
- Check if port 8080 is available

### Frontend won't connect to backend
- Ensure backend is running on `http://localhost:8080`
- Check `.env` file has correct `VITE_API_URL`
- Check browser console for CORS errors
- Ensure CORS is enabled in Spring Boot (configured in `application.properties`)

### Port conflicts
- Change backend port in `application.properties`: `server.port=8081`
- Change frontend port in `vite.config.ts`: `port: 3001`

## Future Enhancements

- [ ] Database integration (MySQL, PostgreSQL)
- [ ] Email verification
- [ ] Password reset functionality
- [ ] Social login (Google, GitHub)
- [ ] Workout statistics and charts
- [ ] Goal reminders and notifications
- [ ] User profile customization
- [ ] Mobile app (React Native)
- [ ] Advanced filtering and search
- [ ] Admin dashboard

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.
