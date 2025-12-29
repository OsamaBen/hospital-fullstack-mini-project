package com.capgemini.backend.controllers;


import com.capgemini.backend.entities.Timeslot;
import com.capgemini.backend.enums.Status;
import com.capgemini.backend.repositories.TimeslotRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api")
public class TimeslotController {

    private final TimeslotRepository repo;

    public TimeslotController(TimeslotRepository repo) { this.repo = repo; }

    @GetMapping("/doctors/{id}/slots")
    public List<Timeslot> available(@PathVariable Long id,
                                    @RequestParam(defaultValue = "AVAILABLE") Status status) {
        return repo.findByDoctor_IdAndStatusAndStartAtAfter(id, status, LocalDateTime.now());
    }
}

