package com.kiwisoft.jobportal.entity;

import java.time.LocalDateTime;
import java.util.UUID;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "applications")
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // CANDIDATE APPLIED
    @ManyToOne
    @JoinColumn(name = "candidate_id")
    private Candidate candidate;

    // JOB APPLIED
    @ManyToOne
    @JoinColumn(name = "job_id")
    private Job job;

    @Enumerated(EnumType.STRING)
    private ApplicationStatus status =
            ApplicationStatus.SUBMITTED;

    @Column(name = "applied_at")
    private LocalDateTime appliedAt;

    public enum ApplicationStatus {
        SUBMITTED,
        SHORTLISTED,
        INTERVIEW,
        SELECTED,
        REJECTED
    }

    @PrePersist
    public void onCreate() {
        appliedAt = LocalDateTime.now();
    }
}