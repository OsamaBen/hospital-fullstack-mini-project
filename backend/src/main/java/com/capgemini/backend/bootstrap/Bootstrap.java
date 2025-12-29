package com.capgemini.backend.bootstrap;

import com.capgemini.backend.entities.Doctor;
import com.capgemini.backend.entities.Specialty;
import com.capgemini.backend.repositories.DoctorRepository;
import com.capgemini.backend.repositories.SpecialtyRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class Bootstrap {
    @Bean
    CommandLineRunner initData(SpecialtyRepository sRepo, DoctorRepository dRepo) {
        return args -> {
            var cardio = new Specialty(); cardio.setName("Cardiologie");
            var derm   = new Specialty(); derm.setName("Dermatologie");
            var neuro  = new Specialty(); neuro.setName("Neurologie");
            sRepo.save(cardio); sRepo.save(derm); sRepo.save(neuro);

            var d1 = new Doctor(); d1.setFullName("Dr. Osama Benbaha"); d1.setSpecialty(cardio);
            var d2 = new Doctor(); d2.setFullName("Dr. Asma El Ghomri"); d2.setSpecialty(derm);
            var d3 = new Doctor(); d3.setFullName("Dr. Youness El Jahidi"); d3.setSpecialty(neuro);
            dRepo.save(d1); dRepo.save(d2); dRepo.save(d3);
        };
    }
}

