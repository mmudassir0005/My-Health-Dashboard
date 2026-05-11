package service;

import model.User;
import model.Workout;
import model.Goal;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class WorkoutService {
    public void logWorkout(User user, String type, int duration, int calories) {
        Workout workout = new Workout(LocalDate.now(), type, duration, calories);
        user.addWorkout(workout);
    }

    public void setGoal(User user, String description) {
        Goal goal = new Goal(description);
        user.addGoal(goal);
    }

    public void markGoalAchieved(User user, int goalIndex) {
        List<Goal> goals = user.getGoals();
        if (goalIndex >= 0 && goalIndex < goals.size()) {
            goals.get(goalIndex).setAchieved(true);
        }
    }
}