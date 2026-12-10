package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.CafeOrder;
import com.pucaocafe.backend.Entity.DeliveryZone;
import com.pucaocafe.backend.Entity.OrderItem;
import com.pucaocafe.backend.Repository.DeliveryZoneRepository;
import com.pucaocafe.backend.Repository.OrderRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import jakarta.persistence.criteria.Predicate;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.ZoneId;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final DeliveryZoneRepository zoneRepository;
    private final NotificationService notificationService;

    public OrderService(
            OrderRepository orderRepository,
            DeliveryZoneRepository zoneRepository,
            NotificationService notificationService) {
        this.orderRepository = orderRepository;
        this.zoneRepository = zoneRepository;
        this.notificationService = notificationService;
    }

    public List<CafeOrder> getOrders(String email) {
        if (email != null && !email.isBlank()) {
            return orderRepository.findByCustomerEmailOrderByCreatedAtDesc(email);
        }

        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    // One page of orders for the staff/admin Orders tab, newest first
    @Transactional(readOnly = true)
    public Map<String, Object> getOrdersPage(
            int page, int size, String status, String type, String search) {

        int safePage = Math.max(page, 0);
        int safeSize = Math.min(Math.max(size, 1), 100);

        Specification<CafeOrder> spec = (root, query, cb) -> {
            List<Predicate> rules = new ArrayList<>();
            if (status != null && !status.isBlank() && !"All".equalsIgnoreCase(status)) {
                rules.add(cb.equal(root.<String>get("status"), status));
            }
            if (type != null && !type.isBlank() && !type.startsWith("All")) {
                rules.add(cb.equal(root.<String>get("fulfillmentType"), type));
            }
            if (search != null && !search.isBlank()) {
                String like = "%" + search.trim().toLowerCase(Locale.ROOT) + "%";
                rules.add(cb.or(
                        cb.like(cb.lower(root.<String>get("orderCode")), like),
                        cb.like(cb.lower(root.<String>get("customerName")), like)));
            }
            return cb.and(rules.toArray(new Predicate[0]));
        };

        Page<CafeOrder> result = orderRepository.findAll(
                spec,
                PageRequest.of(safePage, safeSize, Sort.by(Sort.Direction.DESC, "createdAt")));

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("content", result.getContent());
        body.put("page", result.getNumber());
        body.put("size", result.getSize());
        body.put("totalElements", result.getTotalElements());
        body.put("totalPages", result.getTotalPages());
        return body;
    }

    @Transactional
    public CafeOrder createOrder(CafeOrder order) {

        if (order.getStatus() == null || order.getStatus().isBlank()) {
            order.setStatus("Pending");
        }

        order.setOrderCode(
                "T" + UUID.randomUUID().toString().replace("-", "")
        );

        if (order.getItems() != null) {
            for (OrderItem item : order.getItems()) {
                item.setOrder(order);
            }
        }

        CafeOrder saved = orderRepository.saveAndFlush(order);

        long orderID = saved.getOrderID();

        saved.setOrderCode(
                String.format(Locale.ROOT, "PC-%04d", orderID)
        );

        saved = orderRepository.saveAndFlush(saved);

        String summary = String.format(
                "Order %s (%s) — ₱%s",
                saved.getOrderCode(),
                saved.getFulfillmentType(),
                saved.getTotal());

        notificationService.notifyCustomerAndStaff(
                saved.getUserID(),
                saved.getCustomerEmail(),
                "Order " + saved.getOrderCode() + " placed",
                "Your order has been placed. Submit your QR payment reference to begin verification.",
                "New order " + saved.getOrderCode(),
                saved.getCustomerName() + " placed a " + saved.getFulfillmentType() + " order (₱" + saved.getTotal() + ").",
                "Pucào Café — Order " + saved.getOrderCode() + " Placed",
                "Hello " + saved.getCustomerName() + ",\n\n" + summary + " has been placed.\n\nThank you for ordering with Pucào Café!"
        );

        return saved;
    }

    public ResponseEntity<CafeOrder> updateOrderStatus(
            Long id,
            Map<String, String> body) {

        return orderRepository.findById(id)
                .map(existing -> {

                    if (body.containsKey("status")) {
                        existing.setStatus(body.get("status"));
                    }

                    if (body.containsKey("cancellationReason")) {
                        existing.setCancellationReason(
                                body.get("cancellationReason")
                        );
                    }

                    CafeOrder saved = orderRepository.save(existing);
                    String reasonSuffix = (saved.getCancellationReason() != null && !saved.getCancellationReason().isBlank())
                            ? " Reason: " + saved.getCancellationReason()
                            : "";

                    notificationService.notifyCustomerAndStaff(
                            saved.getUserID(),
                            saved.getCustomerEmail(),
                            "Order " + saved.getOrderCode()
                                    + " is now " + saved.getStatus(),
                            "Your order status was updated to "
                                    + saved.getStatus() + "." + reasonSuffix,
                            "Order " + saved.getOrderCode() + " updated",
                            saved.getOrderCode() + " (" + saved.getCustomerName() + ") is now " + saved.getStatus() + "." + reasonSuffix,
                            "Pucào Café — Order " + saved.getOrderCode() + " Status: " + saved.getStatus(),
                            "Hello " + saved.getCustomerName() + ",\n\nYour order " + saved.getOrderCode()
                                    + " status is now: " + saved.getStatus() + "." + reasonSuffix + "\n\nThank you,\nPucào Café"
                    );

                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public List<DeliveryZone> getZones() {
        return zoneRepository.findAllByOrderByZoneIDAsc();
    }

    public DeliveryZone createZone(DeliveryZone zone) {
        if (zone.getIsActive() == null) zone.setIsActive(true);
        return zoneRepository.save(zone);
    }

    public ResponseEntity<DeliveryZone> updateZone(
            Long id,
            DeliveryZone updated) {

        return zoneRepository.findById(id)
                .map(existing -> {

                    existing.setName(updated.getName());
                    existing.setFee(updated.getFee());
                    existing.setEstimatedTime(updated.getEstimatedTime());

                    if (updated.getIsActive() != null) {
                        existing.setIsActive(updated.getIsActive());
                    }

                    return ResponseEntity.ok(
                            zoneRepository.save(existing)
                    );
                })
                .orElse(ResponseEntity.notFound().build());
    }

public Map<String, Object> getReportSummary() {

    LocalDate today = LocalDate.now(ZoneId.of("Asia/Manila"));
    YearMonth currentMonth = YearMonth.from(today);

    LocalDate startDate = currentMonth.atDay(1);
    LocalDate endDate = currentMonth.atEndOfMonth();

    return getReportSummary(startDate, endDate);
}

    public Map<String, Object> getReportSummary(
            LocalDate startDate,
            LocalDate endDate) {

        if (startDate == null || endDate == null) {
            throw new IllegalArgumentException(
                    "Both start date and end date are required."
            );
        }

        if (startDate.isAfter(endDate)) {
            throw new IllegalArgumentException(
                    "Start date cannot be after end date."
            );
        }

        LocalDateTime start = startDate.atStartOfDay();
        LocalDateTime end = endDate.plusDays(1).atStartOfDay();

        List<CafeOrder> all = orderRepository
                .findByCreatedAtGreaterThanEqualAndCreatedAtLessThanOrderByCreatedAtDesc(
                        start,
                        end
                );

        BigDecimal totalSales = all.stream()
                .filter(order ->
                        !"Cancelled".equalsIgnoreCase(order.getStatus()))
                .map(CafeOrder::getTotal)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long pickupCount = all.stream()
                .filter(order ->
                        "Pickup".equalsIgnoreCase(order.getFulfillmentType()))
                .count();

        long deliveryCount = all.stream()
                .filter(order ->
                        "Delivery".equalsIgnoreCase(order.getFulfillmentType()))
                .count();

        return Map.of(
                "startDate", startDate.toString(),
                "endDate", endDate.toString(),
                "totalSales", totalSales,
                "orderCount", all.size(),
                "pickupCount", pickupCount,
                "deliveryCount", deliveryCount
        );
    }
}