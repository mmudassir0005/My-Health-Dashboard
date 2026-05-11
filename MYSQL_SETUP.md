# MySQL Database Setup for Health Tracker

## Database Information

**Database Name:** `health_tracker`  
**Database Type:** MySQL 8.0+  
**ORM:** Spring Data JPA with Hibernate

---

## Prerequisites

1. **MySQL Server** installed and running
2. **MySQL Client** or **MySQL Workbench** (optional, for GUI management)
3. Java application configured to connect to MySQL

---

## Step 1: Create the Database

### Option A: Using MySQL Command Line

```bash
mysql -u root -p
```

Then run:
```sql
CREATE DATABASE health_tracker;
USE health_tracker;
```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Click "Create a new SQL tab for executing queries"
3. Copy-paste the SQL from `database_setup.sql`
4. Click "Execute All"

---

## Step 2: Database Schema

The application uses 3 main tables:

### Users Table
```sql
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Relationships:**
- One user has many workouts
- One user has many goals

### Workouts Table
```sql
CREATE TABLE workouts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    date DATE NOT NULL,
    type VARCHAR(100) NOT NULL,
    duration INT NOT NULL,
    calories_burned INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Fields:**
- `user_id`: Foreign key to users table
- `date`: Date of the workout
- `type`: Type of workout (Running, Cycling, etc.)
- `duration`: Duration in minutes
- `calories_burned`: Calories burned during workout

### Goals Table
```sql
CREATE TABLE goals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    description VARCHAR(500) NOT NULL,
    achieved BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

**Fields:**
- `user_id`: Foreign key to users table
- `description`: Goal description
- `achieved`: Boolean flag for goal completion status

---

## Step 3: Configure Application

### application.properties Configuration

The application is already configured to use MySQL with these settings:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/health_tracker?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
```

**Configuration Details:**

| Property | Value | Description |
|----------|-------|-------------|
| `url` | `jdbc:mysql://localhost:3306/health_tracker` | MySQL server address and database name |
| `username` | `root` | MySQL username (change if different) |
| `password` | (empty) | MySQL password (update if you set one) |
| `ddl-auto` | `update` | Auto-create/update tables (use `create` for fresh start) |

### Update Password (If Needed)

Edit `files/src/resources/application.properties`:

```properties
spring.datasource.password=your_mysql_password
```

---

## Step 4: Start the Application

### Option A: Maven

```bash
cd "c:\Education\PROJECTS\Health tracker system"
mvn spring-boot:run
```

### Option B: IDE

1. Right-click on `HealthTrackerApplication.java`
2. Click "Run"

The application will:
1. Start Spring Boot
2. Connect to MySQL
3. Auto-create tables (if `ddl-auto=update`)

---

## Step 5: Verify Database Connection

### Check If Tables Were Created

```bash
mysql -u root -p health_tracker
```

Then run:
```sql
SHOW TABLES;
DESC users;
DESC workouts;
DESC goals;
```

You should see output showing the 3 tables.

---

## Database Entities (JPA)

The application uses JPA entities mapped to database tables:

### User Entity
```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Workout> workouts;

    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Goal> goals;
}
```

### Workout Entity
```java
@Entity
@Table(name = "workouts")
public class Workout {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private String type;

    @Column(nullable = false)
    private int duration;

    @Column(nullable = false)
    private int caloriesBurned;
}
```

### Goal Entity
```java
@Entity
@Table(name = "goals")
public class Goal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;

    @Column(nullable = false)
    private String description;

    @Column(nullable = false)
    private boolean achieved;
}
```

---

## Repositories (Data Access Layer)

Spring Data JPA repositories handle all database operations:

### UserRepository
```java
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByUsername(String username);
}
```

### WorkoutRepository
```java
@Repository
public interface WorkoutRepository extends JpaRepository<Workout, Long> {
}
```

### GoalRepository
```java
@Repository
public interface GoalRepository extends JpaRepository<Goal, Long> {
}
```

---

## Common Database Operations

### Find User by Username
```java
userRepository.findByUsername("john_doe");
```

### Save a User
```java
User user = new User("john_doe", "password123");
userRepository.save(user);
```

### Get All Workouts
```java
List<Workout> workouts = workoutRepository.findAll();
```

### Delete a Goal
```java
goalRepository.deleteById(goalId);
```

### Update User
```java
User user = userRepository.findById(userId).get();
user.setPassword("newPassword");
userRepository.save(user);
```

---

## Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
**Solution:** Update the password in `application.properties`:
```properties
spring.datasource.password=your_actual_mysql_password
```

### Error: "Unknown database 'health_tracker'"
**Solution:** Create the database first using the SQL script

### Error: "Table already exists"
**Solution:** Change `ddl-auto` in `application.properties`:
```properties
spring.jpa.hibernate.ddl-auto=update  # or 'create' to recreate tables
```

### Connection Timeout
**Solution:** Ensure MySQL is running:
```bash
mysql --version
```

---

## Production Configuration

For production, update `application.properties`:

```properties
# Production database
spring.datasource.url=jdbc:mysql://prod-server:3306/health_tracker
spring.datasource.username=prod_user
spring.datasource.password=secure_password

# Don't auto-update schema in production
spring.jpa.hibernate.ddl-auto=validate

# Hide SQL queries
spring.jpa.show-sql=false
```

---

## Backup & Migration

### Backup Database
```bash
mysqldump -u root -p health_tracker > health_tracker_backup.sql
```

### Restore Database
```bash
mysql -u root -p health_tracker < health_tracker_backup.sql
```

---

## Related Files

- **Entity Classes:**
  - `files/src/model/User.java`
  - `files/src/model/Workout.java`
  - `files/src/model/Goal.java`

- **Repositories:**
  - `files/src/repository/UserRepository.java`
  - `files/src/repository/WorkoutRepository.java`
  - `files/src/repository/GoalRepository.java`

- **Services:**
  - `files/src/service/UserService.java`
  - `files/src/service/WorkoutService.java`

- **Configuration:**
  - `files/src/resources/application.properties`
  - `pom.xml` (MySQL and JPA dependencies)

---

## What Changed from In-Memory Storage

| Before (HashMap) | After (MySQL) |
|-----------------|---------------|
| Data lost on restart | Data persisted |
| Limited to single instance | Multi-server capable |
| HashMap<String, User> | Relational database |
| No concurrent access | Thread-safe database |
| No data validation | Database constraints |

---

## Next Steps

1. ✅ Create `health_tracker` database
2. ✅ Update MySQL credentials if needed
3. ✅ Run the application
4. ✅ Test registration/login (data now saves to DB)
5. ✅ Create workouts and goals (persisted in database)

The application is now fully configured to use MySQL! All user data, workouts, and goals will be saved to the database and persist even after the application restarts. 🎉
