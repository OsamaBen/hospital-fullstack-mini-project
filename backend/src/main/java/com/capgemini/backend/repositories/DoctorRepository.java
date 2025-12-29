package com.capgemini.backend.repositories;

import com.capgemini.backend.entities.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DoctorRepository extends JpaRepository<Doctor,Long> {
    List<Doctor> findBySpecialty_Id(Long specialtyId);
}
