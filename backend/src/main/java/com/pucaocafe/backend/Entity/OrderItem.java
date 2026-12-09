package com.pucaocafe.backend.Entity;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "order_items")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "item_id")
    private Long itemID;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false)
    @JsonBackReference
    private CafeOrder order;

    @Column(name = "product_id")
    private Long productID;

    @Column(name = "product_name", nullable = false, length = 140)
    private String productName;

    @Column(name = "unit_price", nullable = false, precision = 10, scale = 2)
    private BigDecimal unitPrice;

    @Column(nullable = false)
    private Integer quantity = 1;

    @Column(name = "options_summary", nullable = false, columnDefinition = "text")
    private String optionsSummary = "";

    @Column(name = "option_total", nullable = false, precision = 10, scale = 2)
    private BigDecimal optionTotal = BigDecimal.ZERO;

    @Column(nullable = false, columnDefinition = "text")
    private String notes = "";

    public OrderItem() {
    }

    public Long getItemID() {
        return itemID;
    }

    public void setItemID(Long itemID) {
        this.itemID = itemID;
    }

    public CafeOrder getOrder() {
        return order;
    }

    public void setOrder(CafeOrder order) {
        this.order = order;
    }

    public Long getProductID() {
        return productID;
    }

    public void setProductID(Long productID) {
        this.productID = productID;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public BigDecimal getUnitPrice() {
        return unitPrice;
    }

    public void setUnitPrice(BigDecimal unitPrice) {
        this.unitPrice = unitPrice;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public String getOptionsSummary() {
        return optionsSummary;
    }

    public void setOptionsSummary(String optionsSummary) {
        this.optionsSummary = optionsSummary;
    }

    public BigDecimal getOptionTotal() {
        return optionTotal;
    }

    public void setOptionTotal(BigDecimal optionTotal) {
        this.optionTotal = optionTotal;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }
}
