package com.pucaocafe.backend.Service;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class PaymentServiceReferenceValidationTest {

    private final PaymentService paymentService = new PaymentService(null, null, null);

    @Test
    void acceptsValidNumericAndAlphanumericReferences() {
        assertEquals("123456789012", paymentService.validateAndNormalizeReference("123456789012"));
        assertEquals("ABC123456789", paymentService.validateAndNormalizeReference("ABC123456789"));
        assertEquals("2026121012345678", paymentService.validateAndNormalizeReference("2026121012345678"));
        assertEquals("12345678901234567890", paymentService.validateAndNormalizeReference("12345678901234567890"));
    }

    @Test
    void convertsLowercaseLettersToUppercase() {
        assertEquals("BDO123456", paymentService.validateAndNormalizeReference("bdo123456"));
    }

    @Test
    void rejectsSpecialCharactersAndSpaces() {
        for (String invalid : new String[]{"ABC-12345", "ABC@12345", "ABC 12345", "ABC_12345"}) {
            IllegalArgumentException ex = assertThrows(
                    IllegalArgumentException.class,
                    () -> paymentService.validateAndNormalizeReference(invalid)
            );
            assertEquals("Only letters and numbers are allowed.", ex.getMessage());
        }
    }

    @Test
    void rejectsReferencesExceedingTwentyCharacters() {
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> paymentService.validateAndNormalizeReference("123456789012345678901")
        );
        assertEquals("Reference number must not exceed 20 characters.", ex.getMessage());
    }

    @Test
    void rejectsEmptyOrNullReference() {
        assertEquals(
                "Reference number is required.",
                assertThrows(IllegalArgumentException.class, () -> paymentService.validateAndNormalizeReference("")).getMessage()
        );
        assertEquals(
                "Reference number is required.",
                assertThrows(IllegalArgumentException.class, () -> paymentService.validateAndNormalizeReference(null)).getMessage()
        );
    }
}
