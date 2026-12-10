package com.pucaocafe.backend.Repository;

import com.pucaocafe.backend.Entity.CafeOrder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<CafeOrder, Long>, JpaSpecificationExecutor<CafeOrder> {
    List<CafeOrder> findAllByOrderByCreatedAtDesc();
    List<CafeOrder> findByCustomerEmailOrderByCreatedAtDesc(String customerEmail);
    List<CafeOrder> findByCreatedAtGreaterThanEqualAndCreatedAtLessThanOrderByCreatedAtDesc(
            LocalDateTime startDate,
            LocalDateTime endDate
    );
}