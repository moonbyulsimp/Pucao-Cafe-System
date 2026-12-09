package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.AppNotification;
import com.pucaocafe.backend.Entity.AppUser;
import com.pucaocafe.backend.Repository.NotificationRepository;
import com.pucaocafe.backend.Repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class AuthService {
    private final UserRepository userRepository;
    private final NotificationRepository notificationRepository;

    public AuthService(UserRepository userRepository, NotificationRepository notificationRepository) {
        this.userRepository = userRepository;
        this.notificationRepository = notificationRepository;
    }

    public ResponseEntity<?> login(Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        String password = body.getOrDefault("password", "");

        var userOpt = userRepository.findByEmailIgnoreCase(email);
        if (userOpt.isEmpty() || !userOpt.get().getPasswordHash().equals(password)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Incorrect email or password"));
        }

        AppUser user = userOpt.get();
        if (!Boolean.TRUE.equals(user.getIsActive())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                    .body(Map.of("error", "This account has been deactivated"));
        }

        return ResponseEntity.ok(user);
    }

    public ResponseEntity<?> register(Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email is already registered"));
        }

        AppUser user = new AppUser();
        user.setFullName(body.getOrDefault("fullName", "Customer"));
        user.setEmail(email);
        user.setContactNumber(body.getOrDefault("contactNumber", ""));
        user.setPasswordHash(body.getOrDefault("password", ""));
        user.setRole("customer");
        user.setIsActive(true);

        return ResponseEntity.ok(userRepository.save(user));
    }

    public List<AppUser> getStaffAccounts() {
        return userRepository.findByRoleInOrderByCreatedAtDesc(List.of("staff", "admin"));
    }

    public ResponseEntity<?> createStaff(Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", "Email is already registered"));
        }

        AppUser staff = new AppUser();
        staff.setFullName(body.getOrDefault("fullName", "Staff Member"));
        staff.setEmail(email);
        staff.setContactNumber(body.getOrDefault("contactNumber", ""));
        staff.setPasswordHash(body.getOrDefault("password", ""));
        staff.setRole(body.getOrDefault("role", "staff"));
        staff.setIsActive(true);

        return ResponseEntity.ok(userRepository.save(staff));
    }

    public ResponseEntity<AppUser> updateUser(Long id, Map<String, Object> body) {
        return userRepository.findById(id)
                .map(existing -> {
                    if (body.containsKey("fullName")) {
                        existing.setFullName(String.valueOf(body.get("fullName")));
                    }
                    if (body.containsKey("contactNumber")) {
                        existing.setContactNumber(String.valueOf(body.get("contactNumber")));
                    }
                    if (body.containsKey("savedAddress")) {
                        existing.setSavedAddress(String.valueOf(body.get("savedAddress")));
                    }
                    if (body.containsKey("isActive")) {
                        existing.setIsActive(Boolean.valueOf(String.valueOf(body.get("isActive"))));
                    }
                    return ResponseEntity.ok(userRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public List<AppNotification> getNotifications(Long userId) {
        return notificationRepository.findByUserIDOrderByCreatedAtDesc(userId);
    }

    public ResponseEntity<AppNotification> markNotificationRead(Long id) {
        return notificationRepository.findById(id)
                .map(notification -> {
                    notification.setIsRead(true);
                    return ResponseEntity.ok(notificationRepository.save(notification));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Void> markAllNotificationsRead(Long userId) {
        List<AppNotification> notifications = notificationRepository.findByUserIDOrderByCreatedAtDesc(userId);

        for (AppNotification notification : notifications) {
            if (!Boolean.TRUE.equals(notification.getIsRead())) {
                notification.setIsRead(true);
            }
        }

        notificationRepository.saveAll(notifications);
        return ResponseEntity.noContent().build();
    }
}
