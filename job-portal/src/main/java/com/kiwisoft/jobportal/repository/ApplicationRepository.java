package com.kiwisoft.jobportal.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.Application;

public interface ApplicationRepository
        extends JpaRepository<Application, UUID> {

    List<Application>
    findByCandidateId(UUID candidateId);

    List<Application>
    findByJobId(UUID jobId);
}