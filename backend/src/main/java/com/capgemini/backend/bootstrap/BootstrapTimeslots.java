package com.capgemini.backend.bootstrap;

import com.capgemini.backend.entities.Timeslot;
import com.capgemini.backend.repositories.DoctorRepository;
import com.capgemini.backend.repositories.TimeslotRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

@Configuration
public class BootstrapTimeslots {

    @Bean
    CommandLineRunner fillSlots(DoctorRepository dRepo, TimeslotRepository tRepo) {
        return args -> {
            var doctors = dRepo.findAll();
            var now = LocalDateTime.now().withMinute(0).withSecond(0).withNano(0);
            for (var d : doctors) {
                for (int i = 1; i <= 5; i++) {
                    var slot = new Timeslot();
                    slot.setDoctor(d);
                    slot.setStartAt(now.plusDays(1).plusHours(i));
                    slot.setEndAt(now.plusDays(1).plusHours(i+1));
                    tRepo.save(slot);
                }
            }
        };
    }
}

