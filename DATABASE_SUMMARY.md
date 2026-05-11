# Health Tracker - Database Summary

## Current Database: MySQL with Spring Data JPA

Your Health Tracker application has been upgraded to use **MySQL database** instead of in-memory HashMap storage.

---

## Quick Facts

| Aspect | Details |
|--------|---------|
| **Database** | MySQL 8.0+ |
| **ORM** | Spring Data JPA (Hibernate) |
| **Database Name** | `health_tracker` |
| **Tables** | 3 (users, workouts, goals) |
| **Driver** | mysql-connector-java 8.0.33 |
| **Connection Port** | 3306 (default MySQL) |

---

## What Is MySQL?

**MySQL** is a popular open-source relational database management system (RDBMS) that:
- Stores data in structured tables with rows and columns
- Supports multiple users and concurrent access
- Persists data even after application restarts
- Is ACID-compliant for data consistency
- Widely used in production applications

**Why MySQL for your app?**
- ✅ Persistent data storage
- ✅ Scalable to thousands of users
- ✅ Better performance than in-memory storage
- ✅ Industry standard for web applications
- ✅ Easy to backup and recover

---

## Database Architecture

```
┌─────────────────────────────────────────┐
│      React Frontend (Port 3000)         │
│  (Displays UI and sends API requests)   │
└──────────────────┬──────────────────────┘
                   │ (HTTP API calls)
                   │
┌──────────────────▼──────────────────────┐
│   Spring Boot Backend (Port 8888)       │
│  (Processes requests and business logic)│
└──────────────────┬──────────────────────┘
                   │ (JDBC Connection)
                   │
┌──────────────────▼──────────────────────┐
│   Spring Data JPA + Hibernate           │
│  (Converts Java objects to SQL)         │
└──────────────────┬──────────────────────┘
                   │ (SQL Queries)
                   │
┌──────────────────▼──────────────────────┐
│   MySQL Server (Port 3306)              │
│  ┌──────────────────────────────────┐  │
│  │  Database: health_tracker        │  │
│  │  ├── Table: users               │  │
│  │  ├── Table: workouts            │  │
│  │  └── Table: goals               │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

---

## Database Tables

### 1. **users** Table
Stores user account information

| Column | Type | Description |
|--------|------|-------------|
| `id` | BIGINT | Primary key, auto-increment |
| `username` | VARCHAR(255) | Unique username, cannot be null |
| `password` | VARCHAR(255) | Password hash, cannot be null |
| `created_at` | TIMESTAMP | When user was created |
| `updated_at` | TIMESTAMP | When user was last updated |

**Sample Data:**
```
id | username | password | created_at
---|----------|----------|------------
1  | john_doe | pass123  | 2026-02-19 10:30:00
2  | jane_smith| pass456  | 2026-02-19 11:45:00
```

### 2. **workouts** Table
Stores workout history for each user

| Column | Type | Description |
|--------|------|-------------|
| `id` | BIGINT | Primary key, auto-increment |
| `user_id` | BIGINT | Foreign key to users table |
| `date` | DATE | Date of the workout |
| `type` | VARCHAR(100) | Type (Running, Cycling, etc.) |
| `duration` | INT | Duration in minutes |
| `calories_burned` | INT | Calories burned |

**Sample Data:**
```
id | user_id | date       | type    | duration | calories_burned
---|---------|------------|---------|----------|----------------
1  | 1       | 2026-02-19 | Running | 30       | 300
2  | 1       | 2026-02-18 | Cycling | 45       | 400
3  | 2       | 2026-02-19 | Swimming| 20       | 250
```

### 3. **goals** Table
Stores fitness goals for each user

| Column | Type | Description |
|--------|------|-------------|
| `id` | BIGINT | Primary key, auto-increment |
| `user_id` | BIGINT | Foreign key to users table |
| `description` | VARCHAR(500) | Goal description |
| `achieved` | BOOLEAN | Whether goal is achieved |

**Sample Data:**
```
id | user_id | description          | achieved
---|---------|----------------------|----------
1  | 1       | Run 5K in 30 minutes | false
2  | 1       | Lose 10 pounds       | true
3  | 2       | Complete 30 workouts | false
```

---

## How Data Flows

### User Registration Flow
```
1. Frontend sends POST /api/auth/register
   └─> Username: "john_doe", Password: "pass123"

2. AuthController receives request
   └─> Calls UserService.register()

3. UserService
   └─> Checks UserRepository.findByUsername()
   └─> If not exists, creates new User object
   └─> Calls userRepository.save()

4. Spring Data JPA (Hibernate)
   └─> Converts User object to SQL INSERT query
   └─> INSERT INTO users (username, password) VALUES (...)

5. MySQL Database
   └─> Executes SQL query
   └─> Saves data to disk
   └─> Returns success

6. Frontend
   └─> User redirected to login/dashboard
```

### Log Workout Flow
```
1. Frontend sends POST /api/workouts/log
   └─> Type: "Running", Duration: 30, Calories: 300

2. WorkoutController validates JWT token
   └─> Extracts username from token

3. WorkoutService
   └─> Gets user from UserRepository
   └─> Creates new Workout object
   └─> Sets user reference
   └─> Calls workoutRepository.save()

4. Hibernate
   └─> Converts Workout to SQL INSERT
   └─> INSERT INTO workouts (user_id, date, type, ...) VALUES (...)

5. MySQL
   └─> Saves to workouts table
   └─> Records linked to user via foreign key

6. Frontend
   └─> Shows success message
```

---

## Installation Steps

### 1️⃣ Install MySQL

**Windows:**
- Download from: https://dev.mysql.com/downloads/mysql/
- Run installer and follow instructions
- Default port: 3306

**Mac:**
```bash
brew install mysql
brew services start mysql
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mysql-server
sudo service mysql start
```

### 2️⃣ Create Database

```bash
mysql -u root -p
```

Then paste:
```sql
CREATE DATABASE health_tracker;
```

### 3️⃣ Update Connection (if needed)

Edit: `files/src/resources/application.properties`

```properties
# If MySQL has password
spring.datasource.password=your_mysql_password

# If MySQL is on different server
spring.datasource.url=jdbc:mysql://your-server:3306/health_tracker
```

### 4️⃣ Run Application

```bash
cd "c:\Education\PROJECTS\Health tracker system"
mvn spring-boot:run
```

The app will:
- Auto-create tables (if using `ddl-auto=update`)
- Connect to MySQL
- Start REST API on port 8888

### 5️⃣ Verify Connection

```bash
mysql -u root -p health_tracker
```

```sql
SHOW TABLES;
SELECT * FROM users;
```

---

## Key Files Changed/Added

| File | Change | Purpose |
|------|--------|---------|
| `pom.xml` | Added JPA & MySQL deps | Maven configuration |
| `application.properties` | MySQL config | Database connection |
| `model/User.java` | Added `@Entity` | JPA entity mapping |
| `model/Workout.java` | Added `@Entity` | JPA entity mapping |
| `model/Goal.java` | Added `@Entity` | JPA entity mapping |
| `repository/UserRepository.java` | NEW | Data access layer |
| `repository/WorkoutRepository.java` | NEW | Data access layer |
| `repository/GoalRepository.java` | NEW | Data access layer |
| `service/UserService.java` | Refactored | Uses repository, not HashMap |
| `database_setup.sql` | NEW | SQL schema file |
| `MYSQL_SETUP.md` | NEW | Detailed setup guide |

---

## Dependencies Added

```xml
<!-- Spring Data JPA -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>

<!-- MySQL Driver -->
<dependency>
    <groupId>mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

---

## Resume Points - Database

Add these to your resume:

• **Database Integration**: Integrated MySQL database with Spring Data JPA and Hibernate, replacing in-memory HashMap storage with persistent relational database for user data, workouts, and goals.

• **JPA Entity Mapping**: Designed and implemented JPA entities with proper annotations (@Entity, @Table, @Column, @ManyToOne, @OneToMany) for object-relational mapping between Java objects and MySQL tables.

• **Repository Pattern**: Created Spring Data JPA repositories with Custom query methods for efficient data access layer, enabling CRUD operations and business logic separation.

• **Database Schema Design**: Designed relational database schema with 3 tables (users, workouts, goals), foreign key relationships, indexes, and constraints ensuring data integrity and performance.

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| "Unknown database" | Run `CREATE DATABASE health_tracker;` |
| "Connection refused" | Ensure MySQL is running: `mysql --version` |
| "Access denied" | Update password in `application.properties` |
| "Table error" | Delete database and restart (auto-create tables) |

---

## Next: Production Readiness

To deploy to production:

1. Use strong MySQL password
2. Set `ddl-auto=validate` (don't auto-create)
3. Run database backups
4. Use connection pooling
5. Enable SSL connections
6. Monitor database performance

---

## Summary

✅ **Your app now uses MySQL!**
- Data persists across restarts
- Supports multiple concurrent users
- Scalable to production
- Enterprise-ready architecture

For detailed setup instructions, see **MYSQL_SETUP.md**
