package com.kiwisoft.jobportal.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.Candidate;

public interface CandidateRepository
        extends JpaRepository<Candidate, UUID> {

    // DUPLICATE CHECKS
    boolean existsByPassportNumber(
            String passportNumber);

    boolean existsByEmail(
            String email);

    boolean existsByPhoneNormalized(
            String phoneNormalized);

    // SOFT DELETE FILTER
    List<Candidate> findByCanonicalStatus(
            Candidate.CandidateStatus status);
    List<Candidate> findByCreatedByPartnerId(UUID partnerId);
}