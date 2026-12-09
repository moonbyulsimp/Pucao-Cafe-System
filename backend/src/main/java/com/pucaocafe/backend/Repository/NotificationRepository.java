package com.pucaocafe.backend.Repository;

import com.pucaocafe.backend.Entity.AppNotification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<AppNotification, Long> {
    List<AppNotification> findByUserIDOrderByCreatedAtDesc(Long userID);
}
