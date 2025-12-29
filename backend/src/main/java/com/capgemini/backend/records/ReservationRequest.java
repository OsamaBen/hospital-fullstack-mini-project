package com.capgemini.backend.records;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ReservationRequest(
        @NotBlank String patientName,
        @Email String patientEmail
) {
}
