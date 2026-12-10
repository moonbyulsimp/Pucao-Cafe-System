package com.pucaocafe.backend.Service;

import com.pucaocafe.backend.Entity.Category;
import com.pucaocafe.backend.Entity.Product;
import com.pucaocafe.backend.Repository.CategoryRepository;
import com.pucaocafe.backend.Repository.ProductRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Service
public class MenuService {
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final NotificationService notificationService;

    public MenuService(
            CategoryRepository categoryRepository,
            ProductRepository productRepository,
            NotificationService notificationService) {
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.notificationService = notificationService;
    }

    public List<Category> getCategories() {
        return categoryRepository.findAllByOrderBySortOrderAscCategoryIDAsc();
    }

    public Category createCategory(Category category) {
        validateCategory(category, null);
        if (category.getIsActive() == null)
            category.setIsActive(true);
        if (category.getSortOrder() == null || category.getSortOrder() <= 0)
            category.setSortOrder(nextSortOrder());
        return categoryRepository.save(category);
    }

    public ResponseEntity<Category> updateCategory(Long id, Category updated) {
        return categoryRepository.findById(id)
                .map(existing -> {
                    validateCategory(updated, id);
                    existing.setName(updated.getName());
                    if (updated.getSortOrder() != null && updated.getSortOrder() > 0)
                        existing.setSortOrder(updated.getSortOrder());
                    if (updated.getIsActive() != null)
                        existing.setIsActive(updated.getIsActive());
                    return ResponseEntity.ok(categoryRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Void> deleteCategory(Long id) {
        return categoryRepository.findById(id)
                .map(existing -> {

                    long activeProducts = productRepository.countByCategoryIDAndIsArchivedFalse(id);
                    if (activeProducts > 0) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                "Cannot delete category: it still has " + activeProducts
                                        + " active product(s). Move or archive them first.");
                    }

                    if (productRepository.existsByCategoryID(id)) {
                        throw new ResponseStatusException(HttpStatus.CONFLICT,
                                "Cannot delete category: it has archived products kept for order history.");
                    }
                    categoryRepository.delete(existing);
                    notificationService.notifyStaff(
                            "Category deleted",
                            existing.getName() + " was removed from the menu categories.");
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public List<Product> getProducts() {
        return productRepository.findByIsArchivedFalseOrderByCategoryIDAscProductIDAsc();
    }

    public Product createProduct(Product product) {
        validateProduct(product, null);
        if (product.getIsArchived() == null)
            product.setIsArchived(false);
        if (product.getIsAvailable() == null)
            product.setIsAvailable(true);
        if (product.getImageURL() == null)
            product.setImageURL("");
        if (product.getDescription() == null)
            product.setDescription("");
        return productRepository.save(product);
    }

    public ResponseEntity<Product> updateProduct(Long id, Product updated) {
        return productRepository.findById(id)
                .map(existing -> {
                    validateProduct(updated, id);
                    existing.setCategoryID(updated.getCategoryID());
                    existing.setName(updated.getName());
                    existing.setDescription(updated.getDescription() != null ? updated.getDescription() : "");
                    existing.setPrice(updated.getPrice());
                    existing.setIsAvailable(
                            updated.getIsAvailable() != null ? updated.getIsAvailable() : existing.getIsAvailable());
                    existing.setImageURL(
                            updated.getImageURL() != null ? updated.getImageURL() : existing.getImageURL());
                    existing.setSubheading(updated.getSubheading());
                    return ResponseEntity.ok(productRepository.save(existing));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Product> toggleAvailability(Long id, Map<String, Boolean> body) {
        return productRepository.findById(id)
                .map(existing -> {
                    if (Boolean.TRUE.equals(existing.getIsArchived())) {
                        throw new ResponseStatusException(
                                HttpStatus.CONFLICT, "Cannot change availability of an archived product");
                    }

                    boolean wasAvailable = Boolean.TRUE.equals(existing.getIsAvailable());
                    Boolean requested = body != null ? body.get("isAvailable") : null;
                    boolean nextAvailable = requested != null ? requested : !wasAvailable;

                    existing.setIsAvailable(nextAvailable);
                    Product saved = productRepository.save(existing);

                    if (wasAvailable != nextAvailable) {
                        String title = nextAvailable ? "Item back in stock" : "Item out of stock";
                        String message = saved.getName() + (nextAvailable
                                ? " is now available on the menu."
                                : " was marked out of stock.");
                        notificationService.notifyStaff(title, message);
                    }

                    return ResponseEntity.ok(saved);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    public ResponseEntity<Void> archiveProduct(Long id) {
        return productRepository.findById(id)
                .map(existing -> {
                    existing.setIsArchived(true);
                    existing.setIsAvailable(false);
                    productRepository.save(existing);
                    notificationService.notifyStaff(
                            "Product archived",
                            existing.getName() + " was archived and removed from the active menu.");
                    return ResponseEntity.noContent().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }

    private void validateCategory(Category category, Long existingCategoryId) {
        String trimmedName = category.getName() != null ? category.getName().trim() : "";
        if (trimmedName.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category name is required");
        }
        if (trimmedName.length() > 80) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category name must be 80 characters or less");
        }
        category.setName(trimmedName);

        boolean duplicateExists = existingCategoryId == null
                ? categoryRepository.existsByNameIgnoreCase(trimmedName)
                : categoryRepository.existsByNameIgnoreCaseAndCategoryIDNot(trimmedName, existingCategoryId);

        if (duplicateExists) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "A category with this name already exists");
        }
    }

    private int nextSortOrder() {
        return categoryRepository.findAll().stream()
                .map(Category::getSortOrder)
                .filter(order -> order != null)
                .max(Integer::compareTo)
                .orElse(0) + 1;
    }

    private void validateProduct(Product product, Long existingProductId) {
        if (product.getCategoryID() == null || !categoryRepository.existsById(product.getCategoryID())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid or missing categoryID");
        }

        String trimmedName = product.getName() != null ? product.getName().trim() : "";
        if (trimmedName.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Product name is required");
        }
        product.setName(trimmedName);

        if (product.getPrice() == null || product.getPrice().compareTo(BigDecimal.ZERO) <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Product price must be greater than zero");
        }

        if (product.getImageURL() != null && product.getImageURL().trim().toLowerCase().startsWith("data:")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Base64 data URLs are not allowed for imageURL. Use a hosted image URL or /menu/ path.");
        }

        boolean duplicateExists = existingProductId == null
                ? productRepository.existsByCategoryIDAndNameIgnoreCaseAndIsArchivedFalse(
                        product.getCategoryID(), trimmedName)
                : productRepository.existsByCategoryIDAndNameIgnoreCaseAndIsArchivedFalseAndProductIDNot(
                        product.getCategoryID(), trimmedName, existingProductId);

        if (duplicateExists) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "A product with this name already exists in the category");
        }
    }
}
