package com.capgemini.backend.controllers;

import com.capgemini.backend.entities.Doctor;
import com.capgemini.backend.repositories.DoctorRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class DoctorController {

    private final DoctorRepository doctorRepo;

    public DoctorController(DoctorRepository doctorRepo) { this.doctorRepo = doctorRepo; }

    @GetMapping("/doctors")
    public List<Doctor> list(@RequestParam(required = false) Long specialtyId) {
        return specialtyId == null ? doctorRepo.findAll()
                : doctorRepo.findBySpecialty_Id(specialtyId);
    }

}
