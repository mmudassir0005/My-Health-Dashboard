import model.User;
import service.UserService;
import service.WorkoutService;
import util.InputHelper;

public class Main {
    private static UserService userService = new UserService();
    private static WorkoutService workoutService = new WorkoutService();
    private static User currentUser = null;

    public static void main(String[] args) {
        System.out.println("=== Fitness Tracker App ===");
        while (true) {
            if (currentUser == null) {
                System.out.println("\n1. Register\n2. Login\n3. Exit");
                int choice = InputHelper.getInt("Select option: ");
                switch (choice) {
                    case 1: register(); break;
                    case 2: login(); break;
                    case 3: System.exit(0);
                    default: System.out.println("Invalid choice.");
                }
            } else {
                System.out.println("\n1. Log Workout\n2. View Workouts\n3. Set Goal\n4. View Goals\n5. Mark Goal as Achieved\n6. Logout");
                int choice = InputHelper.getInt("Select option: ");
                switch (choice) {
                    case 1: logWorkout(); break;
                    case 2: viewWorkouts(); break;
                    case 3: setGoal(); break;
                    case 4: viewGoals(); break;
                    case 5: markGoalAchieved(); break;
                    case 6: currentUser = null; break;
                    default: System.out.println("Invalid choice.");
                }
            }
        }
    }

    private static void register() {
        String username = InputHelper.getString("Choose username: ");
        String password = InputHelper.getString("Choose password: ");
        if (userService.register(username, password)) {
            System.out.println("Registration successful.");
        } else {
            System.out.println("Username already exists.");
        }
    }

    private static void login() {
        String username = InputHelper.getString("Username: ");
        String password = InputHelper.getString("Password: ");
        currentUser = userService.login(username, password);
        if (currentUser == null) {
            System.out.println("Invalid credentials.");
        } else {
            System.out.println("Welcome, " + currentUser.getUsername() + "!");
        }
    }

    private static void logWorkout() {
        String type = InputHelper.getString("Workout type (e.g., Running): ");
        int duration = InputHelper.getInt("Duration (minutes): ");
        int calories = InputHelper.getInt("Calories burned: ");
        workoutService.logWorkout(currentUser, type, duration, calories);
        System.out.println("Workout logged!");
    }

    private static void viewWorkouts() {
        System.out.println("\n=== Workout History ===");
        if (currentUser.getWorkouts().isEmpty()) {
            System.out.println("No workouts yet.");
        } else {
            currentUser.getWorkouts().forEach(System.out::println);
        }
    }

    private static void setGoal() {
        String goalDesc = InputHelper.getString("Enter goal description: ");
        workoutService.setGoal(currentUser, goalDesc);
        System.out.println("Goal set!");
    }

    private static void viewGoals() {
        System.out.println("\n=== Your Goals ===");
        if (currentUser.getGoals().isEmpty()) {
            System.out.println("No goals set.");
        } else {
            int idx = 1;
            for (var goal : currentUser.getGoals()) {
                System.out.println(idx++ + ". " + goal);
            }
        }
    }

    private static void markGoalAchieved() {
        viewGoals();
        int idx = InputHelper.getInt("Enter goal number to mark as achieved: ") - 1;
        workoutService.markGoalAchieved(currentUser, idx);
        System.out.println("Goal marked as achieved.");
    }
}