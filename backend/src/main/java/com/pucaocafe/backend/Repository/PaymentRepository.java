package com.pucaocafe.backend.Repository;

import com.pucaocafe.backend.Entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findAllByOrderBySubmittedAtDesc();

    List<Payment> findByOrderID(Long orderID);

    List<Payment> findByOrderIDInOrderBySubmittedAtDesc(List<Long> orderIDs);
}
