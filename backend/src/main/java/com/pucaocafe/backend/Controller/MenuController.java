package com.pucaocafe.backend.Controller;

import com.pucaocafe.backend.Entity.Category;
import com.pucaocafe.backend.Entity.Product;
import com.pucaocafe.backend.Service.MenuService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/menu")
public class MenuController {
    private final MenuService menuService;

    public MenuController(MenuService menuService) {
        this.menuService = menuService;
    }

    @GetMapping("/categories")
    public List<Category> getCategories() {
        return menuService.getCategories();
    }

    @PostMapping("/categories")
    public Category createCategory(@RequestBody Category category) {
        return menuService.createCategory(category);
    }

    @PutMapping("/categories/{id}")
    public ResponseEntity<Category> updateCategory(@PathVariable Long id, @RequestBody Category updated) {
        return menuService.updateCategory(id, updated);
    }

    @DeleteMapping("/categories/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id) {
        return menuService.deleteCategory(id);
    }

    @GetMapping("/products")
    public List<Product> getProducts() {
        return menuService.getProducts();
    }

    @PostMapping("/products")
    public Product createProduct(@RequestBody Product product) {
        return menuService.createProduct(product);
    }

    @PutMapping("/products/{id}")
    public ResponseEntity<Product> updateProduct(@PathVariable Long id, @RequestBody Product updated) {
        return menuService.updateProduct(id, updated);
    }

    @PatchMapping("/products/{id}/availability")
    public ResponseEntity<Product> toggleAvailability(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> body) {
        return menuService.toggleAvailability(id, body);
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<Void> archiveProduct(@PathVariable Long id) {
        return menuService.archiveProduct(id);
    }
}
