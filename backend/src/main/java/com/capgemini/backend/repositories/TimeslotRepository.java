package com.capgemini.backend.repositories;

import com.capgemini.backend.entities.Timeslot;
import com.capgemini.backend.enums.Status;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface TimeslotRepository extends JpaRepository<Timeslot, Long> {
    List<Timeslot> findByDoctor_IdAndStatusAndStartAtAfter(Long doctorId, Status status, LocalDateTime after);
}

