package com.kiwisoft.jobportal.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.CandidateDocument;

public interface CandidateDocumentRepository
        extends JpaRepository<CandidateDocument, UUID> {

    List<CandidateDocument>
        findByCandidateId(UUID candidateId);
}