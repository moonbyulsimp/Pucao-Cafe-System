package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.AppNotification;
import com.pucaocafe.backend.Entity.AppUser;
import com.pucaocafe.backend.Repository.NotificationRepository;
import com.pucaocafe.backend.Repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    private AppNotification buildNotification(Long userId, String title, String message) {
        AppNotification n = new AppNotification();
        n.setUserID(userId);
        n.setTitle(title);
        n.setMessage(message);
        n.setIsRead(false);
        return n;
    }

    public void createInAppNotification(Long userId, String title, String message) {
        if (userId == null)
            return;
        notificationRepository.save(buildNotification(userId, title, message));
    }

    public void notifyCustomerAndStaff(
            Long customerUserId,
            String customerEmail,
            String customerTitle,
            String customerMessage,
            String staffTitle,
            String staffMessage,
            String emailSubject,
            String emailBody) {

        Long resolvedCustomerId = customerUserId;
        if (resolvedCustomerId == null && customerEmail != null && !customerEmail.isBlank()) {
            resolvedCustomerId = userRepository.findByEmailIgnoreCase(customerEmail)
                    .map(AppUser::getId)
                    .orElse(null);
        }

        List<AppNotification> batch = new ArrayList<>();
        if (resolvedCustomerId != null) {
            batch.add(buildNotification(resolvedCustomerId, customerTitle, customerMessage));
        }

        List<AppUser> staffUsers = userRepository.findByRoleInOrderByCreatedAtDesc(List.of("staff", "admin"))
                .stream()
                .filter(u -> Boolean.TRUE.equals(u.getIsActive()))
                .toList();

        for (AppUser staff : staffUsers) {
            if (staff.getId() != null) {
                batch.add(buildNotification(staff.getId(), staffTitle, staffMessage));
            }
        }

        if (!batch.isEmpty()) {
            notificationRepository.saveAll(batch);
        }
    }

    public void notifyStaff(String title, String message) {
        List<AppNotification> batch = userRepository.findByRoleInOrderByCreatedAtDesc(List.of("staff", "admin"))
                .stream()
                .filter(u -> Boolean.TRUE.equals(u.getIsActive()) && u.getId() != null)
                .map(staff -> buildNotification(staff.getId(), title, message))
                .toList();

        if (!batch.isEmpty()) {
            notificationRepository.saveAll(batch);
        }
    }
}
