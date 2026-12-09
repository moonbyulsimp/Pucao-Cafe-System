package com.pucaocafe.backend.Controller;

import com.pucaocafe.backend.Entity.AppNotification;
import com.pucaocafe.backend.Entity.AppUser;
import com.pucaocafe.backend.Service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class AuthController {
    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        return authService.login(body);
    }

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
        return authService.register(body);
    }

    @GetMapping("/users/staff")
    public List<AppUser> getStaffAccounts() {
        return authService.getStaffAccounts();
    }

    @PostMapping("/users/staff")
    public ResponseEntity<?> createStaff(@RequestBody Map<String, String> body) {
        return authService.createStaff(body);
    }

    @PutMapping("/users/{id}")
    public ResponseEntity<AppUser> updateUser(
            @PathVariable Long id,
            @RequestBody Map<String, Object> body) {
        return authService.updateUser(id, body);
    }

    @GetMapping("/notifications/{userId}")
    public List<AppNotification> getNotifications(@PathVariable Long userId) {
        return authService.getNotifications(userId);
    }

    @PatchMapping("/notifications/{id}/read")
    public ResponseEntity<AppNotification> markNotificationRead(@PathVariable Long id) {
        return authService.markNotificationRead(id);
    }

    @PatchMapping("/notifications/user/{userId}/read-all")
    public ResponseEntity<Void> markAllNotificationsRead(@PathVariable Long userId) {
        return authService.markAllNotificationsRead(userId);
    }
}
