package com.capgemini.backend.controllers;

import com.capgemini.backend.enums.Status;
import com.capgemini.backend.records.ReservationRequest;
import com.capgemini.backend.repositories.TimeslotRepository;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class BookingController {

    private final TimeslotRepository repo;

    public BookingController(TimeslotRepository repo) { this.repo = repo; }

    @PostMapping("/doctors/{doctorId}/slots/{slotId}/book")
    @Transactional
    public ResponseEntity<?> book(@PathVariable Long doctorId,
                                     @PathVariable Long slotId,
                                     @Valid @RequestBody ReservationRequest req) {
        var slot = repo.findById(slotId).orElseThrow();
        if (!slot.getDoctor().getId().equals(doctorId)) return ResponseEntity.badRequest().build();

        if (slot.getStatus() == Status.RESERVED) {
            return ResponseEntity.status(409).body("Slot already reserved");
        }
        slot.setStatus(Status.RESERVED);
        slot.setReservedByName(req.patientName());
        slot.setReservedByEmail(req.patientEmail());
        repo.save(slot); // @Transactional + @Version protège contre les collisions

        return ResponseEntity.ok(slot);
    }
}
