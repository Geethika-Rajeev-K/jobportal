package com.kiwisoft.jobportal.entity;

import java.time.LocalDateTime;
import java.util.UUID;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "candidate_profiles")
public class CandidateProfile {

    @Id
    private UUID candidateId;

    @OneToOne
    @MapsId
    @JoinColumn(name = "candidate_id")
    private Candidate candidate;

    @Column(columnDefinition = "TEXT")
    private String experience;

    @Column(columnDefinition = "TEXT")
    private String education;

    @Column(
            name = "custom_fields",
            columnDefinition = "TEXT")
    private String customFields;

    @Column(name = "last_indexed_at")
    private LocalDateTime lastIndexedAt;
}