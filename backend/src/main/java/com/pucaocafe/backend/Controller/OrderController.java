package com.pucaocafe.backend.Controller;

import com.pucaocafe.backend.Entity.CafeOrder;
import com.pucaocafe.backend.Entity.DeliveryZone;
import com.pucaocafe.backend.Service.OrderService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.time.LocalDate;
import org.springframework.format.annotation.DateTimeFormat;

@RestController
@RequestMapping("/api")
public class OrderController {
    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @GetMapping("/orders")
    public List<CafeOrder> getOrders(@RequestParam(required = false) String email) {
        return orderService.getOrders(email);
    }

    @GetMapping("/orders/paged")
    public Map<String, Object> getOrdersPage(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String search) {
        return orderService.getOrdersPage(page, size, status, type, search);
    }

    @PostMapping("/orders")
    public CafeOrder createOrder(@RequestBody CafeOrder order) {
        return orderService.createOrder(order);
    }

    @PatchMapping("/orders/{id}/status")
    public ResponseEntity<CafeOrder> updateOrderStatus(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        return orderService.updateOrderStatus(id, body);
    }

    @GetMapping("/delivery-zones")
    public List<DeliveryZone> getZones() {
        return orderService.getZones();
    }

    @PostMapping("/delivery-zones")
    public DeliveryZone createZone(@RequestBody DeliveryZone zone) {
        return orderService.createZone(zone);
    }

    @PutMapping("/delivery-zones/{id}")
    public ResponseEntity<DeliveryZone> updateZone(
            @PathVariable Long id,
            @RequestBody DeliveryZone updated) {
        return orderService.updateZone(id, updated);
    }

    @GetMapping("/reports/summary")
    public Map<String, Object> getReportSummary(
            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate startDate,

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate endDate) {

        if (startDate == null && endDate == null) {
            return orderService.getReportSummary();
        }

        return orderService.getReportSummary(startDate, endDate);
    }
}
