package controller;

import model.User;
import model.Goal;
import service.UserService;
import service.WorkoutService;
import util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/goals")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class GoalController {

    @Autowired
    private WorkoutService workoutService;

    @Autowired
    private UserService userService;

    @Autowired
    private JwtUtil jwtUtil;

    private String extractUsername(String token) {
        if (token != null && token.startsWith("Bearer ")) {
            return jwtUtil.extractUsername(token.substring(7));
        }
        return null;
    }

    @PostMapping
    public ResponseEntity<?> setGoal(
            @RequestHeader(value = "Authorization") String token,
            @RequestBody Map<String, String> request) {

        String username = extractUsername(token);
        if (username == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User user = userService.getUserByUsername(username);
        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        String description = request.get("description");
        if (description == null || description.isEmpty()) {
            return ResponseEntity.badRequest().body("Goal description is required");
        }

        workoutService.setGoal(user, description);

        return ResponseEntity.ok("Goal set successfully");
    }

    @GetMapping
    public ResponseEntity<?> getGoals(@RequestHeader(value = "Authorization") String token) {
        String username = extractUsername(token);
        if (username == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User user = userService.getUserByUsername(username);
        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        List<Goal> goals = user.getGoals();
        return ResponseEntity.ok(goals);
    }

    @PutMapping("/{goalIndex}/achieve")
    public ResponseEntity<?> markGoalAchieved(
            @RequestHeader(value = "Authorization") String token,
            @PathVariable int goalIndex) {

        String username = extractUsername(token);
        if (username == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User user = userService.getUserByUsername(username);
        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        workoutService.markGoalAchieved(user, goalIndex);

        return ResponseEntity.ok("Goal marked as achieved");
    }
}
