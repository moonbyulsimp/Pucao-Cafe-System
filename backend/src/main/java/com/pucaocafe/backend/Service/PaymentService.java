package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.CafeOrder;
import com.pucaocafe.backend.Entity.Payment;
import com.pucaocafe.backend.Repository.OrderRepository;
import com.pucaocafe.backend.Repository.PaymentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@Service
public class PaymentService {
    private static final int MAX_REFERENCE_LENGTH = 20;
    private final PaymentRepository paymentRepository;
    private final OrderRepository orderRepository;
    private final NotificationService notificationService;

    public PaymentService(
            PaymentRepository paymentRepository,
            OrderRepository orderRepository,
            NotificationService notificationService) {
        this.paymentRepository = paymentRepository;
        this.orderRepository = orderRepository;
        this.notificationService = notificationService;
    }

    public List<Payment> getAllPayments() {
        return paymentRepository.findAllByOrderBySubmittedAtDesc();
    }

    // Customers only get the payments that belong to their own orders
    public List<Payment> getPaymentsForCustomer(String email) {
        List<Long> orderIDs = orderRepository.findByCustomerEmailOrderByCreatedAtDesc(email)
                .stream()
                .map(CafeOrder::getOrderID)
                .toList();
        if (orderIDs.isEmpty()) {
            return List.of();
        }
        return paymentRepository.findByOrderIDInOrderBySubmittedAtDesc(orderIDs);
    }

    public String validateAndNormalizeReference(String rawReference) {
        if (rawReference == null || rawReference.isEmpty()) {
            throw new IllegalArgumentException("Reference number is required.");
        }
        if (rawReference.length() > MAX_REFERENCE_LENGTH && rawReference.matches("^[A-Za-z0-9]+$")) {
            throw new IllegalArgumentException("Reference number must not exceed 20 characters.");
        }
        if (!rawReference.matches("^[A-Za-z0-9]+$")) {
            throw new IllegalArgumentException("Only letters and numbers are allowed.");
        }
        return rawReference.toUpperCase(Locale.ROOT);
    }

    public Payment submitPayment(Payment payment) {
        if (payment == null) {
            throw new IllegalArgumentException("Payment details are required.");
        }
        payment.setReferenceNumber(validateAndNormalizeReference(payment.getReferenceNumber()));

        if (payment.getStatus() == null || payment.getStatus().isBlank()) {
            payment.setStatus("Pending");
        }
        payment.setSubmittedAt(OffsetDateTime.now());

        Payment saved = paymentRepository.save(payment);
        notifyForPayment(
                saved,
                "Payment submitted",
                "Payment reference " + saved.getReferenceNumber() + " (₱" + saved.getAmount()
                        + ") is pending verification.",
                "Payment submitted for verification",
                "Reference " + saved.getReferenceNumber() + " (₱" + saved.getAmount() + ") was submitted.",
                "Payment Submitted",
                "A payment of ₱" + saved.getAmount() + " (Ref: " + saved.getReferenceNumber()
                        + ") has been submitted for verification.");

        return saved;
    }

    public ResponseEntity<Payment> verifyPayment(Long id, Map<String, String> body) {
        return paymentRepository.findById(id)
                .map(existing -> {
                    String status = body.getOrDefault("status", "Successful");
                    existing.setStatus(status);
                    existing.setVerifiedAt(OffsetDateTime.now());

                    Payment saved = paymentRepository.save(existing);
                    notifyForPayment(
                            saved,
                            "Payment " + status,
                            "Your payment (Ref: " + saved.getReferenceNumber() + ") was marked " + status + ".",
                            "Payment marked " + status,
                            "Payment Ref " + saved.getReferenceNumber() + " was marked " + status + ".",
                            "Payment " + status,
                            "Payment (Ref: " + saved.getReferenceNumber() + ", Amount: ₱" + saved.getAmount()
                                    + ") has been marked " + status + ".");

                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Payment> refundPayment(Long id) {
        return paymentRepository.findById(id)
                .map(existing -> {
                    existing.setStatus("Refunded");
                    existing.setVerifiedAt(OffsetDateTime.now());

                    Payment saved = paymentRepository.save(existing);
                    notifyForPayment(
                            saved,
                            "Payment refunded",
                            "Your payment (Ref: " + saved.getReferenceNumber() + ") has been refunded.",
                            "Payment refunded",
                            "Payment Ref " + saved.getReferenceNumber() + " (₱" + saved.getAmount() + ") was refunded.",
                            "Payment Refunded",
                            "Payment (Ref: " + saved.getReferenceNumber() + ", Amount: ₱" + saved.getAmount()
                                    + ") has been refunded.");

                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    private void notifyForPayment(
            Payment payment,
            String customerTitle,
            String customerMsg,
            String staffTitle,
            String staffMsg,
            String subjectPrefix,
            String bodyText) {
        CafeOrder order = orderRepository.findById(payment.getOrderID()).orElse(null);
        Long userId = order != null ? order.getUserID() : null;
        String email = order != null ? order.getCustomerEmail() : null;
        String orderCode = order != null ? order.getOrderCode() : ("#" + payment.getOrderID());

        notificationService.notifyCustomerAndStaff(
                userId,
                email,
                customerTitle + " (" + orderCode + ")",
                customerMsg,
                staffTitle + " (" + orderCode + ")",
                staffMsg,
                "Pucào Café — " + subjectPrefix + " (" + orderCode + ")",
                bodyText + "\nOrder: " + orderCode);
    }
}
