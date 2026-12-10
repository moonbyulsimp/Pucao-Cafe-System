package com.pucaocafe.backend.Repository;

import com.pucaocafe.backend.Entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByIsArchivedFalseOrderByCategoryIDAscProductIDAsc();

    boolean existsByCategoryIDAndNameIgnoreCaseAndIsArchivedFalse(Long categoryID, String name);

    boolean existsByCategoryIDAndNameIgnoreCaseAndIsArchivedFalseAndProductIDNot(
            Long categoryID, String name, Long productID);

    long countByCategoryIDAndIsArchivedFalse(Long categoryID);

    boolean existsByCategoryID(Long categoryID);
}
