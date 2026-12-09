package com.pucaocafe.backend.Controller;

import com.pucaocafe.backend.Entity.Payment;
import com.pucaocafe.backend.Service.PaymentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @GetMapping
    public List<Payment> getPayments(@RequestParam(required = false) String email) {
        if (email != null && !email.isBlank()) {
            return paymentService.getPaymentsForCustomer(email);
        }
        return paymentService.getAllPayments();
    }

    @PostMapping
    public Payment submitPayment(@RequestBody Payment payment) {
        return paymentService.submitPayment(payment);
    }

    @PatchMapping("/{id}/verify")
    public ResponseEntity<Payment> verifyPayment(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return paymentService.verifyPayment(id, body);
    }

    @PatchMapping("/{id}/refund")
    public ResponseEntity<Payment> refundPayment(@PathVariable Long id) {
        return paymentService.refundPayment(id);
    }
}