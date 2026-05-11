package controller;

import model.User;
import model.Workout;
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
@RequestMapping("/api/workouts")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001"})
public class WorkoutController {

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

    @PostMapping("/log")
    public ResponseEntity<?> logWorkout(
            @RequestHeader(value = "Authorization") String token,
            @RequestBody Map<String, Object> request) {

        String username = extractUsername(token);
        if (username == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User user = userService.getUserByUsername(username);
        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        String type = (String) request.get("type");
        int duration = ((Number) request.get("duration")).intValue();
        int calories = ((Number) request.get("calories")).intValue();

        workoutService.logWorkout(user, type, duration, calories);

        return ResponseEntity.ok("Workout logged successfully");
    }

    @GetMapping
    public ResponseEntity<?> getWorkouts(@RequestHeader(value = "Authorization") String token) {
        String username = extractUsername(token);
        if (username == null) {
            return ResponseEntity.status(401).body("Unauthorized");
        }

        User user = userService.getUserByUsername(username);
        if (user == null) {
            return ResponseEntity.status(404).body("User not found");
        }

        List<Workout> workouts = user.getWorkouts();
        return ResponseEntity.ok(workouts);
    }
}
