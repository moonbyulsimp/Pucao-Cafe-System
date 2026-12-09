package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.AppNotification;
import com.pucaocafe.backend.Entity.AppUser;
import com.pucaocafe.backend.Repository.NotificationRepository;
import com.pucaocafe.backend.Repository.UserRepository;
import org.springframework.stereotype.Service;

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

    public void createInAppNotification(Long userId, String title, String message) {
        if (userId == null)
            return;
        AppNotification n = new AppNotification();
        n.setUserID(userId);
        n.setTitle(title);
        n.setMessage(message);
        n.setIsRead(false);
        notificationRepository.save(n);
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

        createInAppNotification(resolvedCustomerId, customerTitle, customerMessage);
        notifyStaff(staffTitle, staffMessage);
    }

    public void notifyStaff(String title, String message) {
        List<AppUser> staffUsers = userRepository.findByRoleInOrderByCreatedAtDesc(List.of("staff", "admin"))
                .stream()
                .filter(u -> Boolean.TRUE.equals(u.getIsActive()))
                .toList();

        for (AppUser staff : staffUsers) {
            createInAppNotification(staff.getId(), title, message);
        }
    }
}
