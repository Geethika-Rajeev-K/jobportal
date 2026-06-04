package com.kiwisoft.jobportal.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "candidates")
public class Candidate {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "passport_number")
    private String passportNumber;


    @Column(name = "phone_normalized")
    private String phoneNormalized;

    private String email;

    @Column(name = "full_name", nullable = false)
    private String fullName;

    private LocalDate dob;

    private String nationality;

    // USER WHO CREATED CANDIDATE
    @ManyToOne
    @JoinColumn(name = "created_by_user_id")
    private User createdByUser;

    // PARTNER WHO CREATED CANDIDATE
    @ManyToOne
    @JoinColumn(name = "created_by_partner_id")
    private Partner createdByPartner;

    @Enumerated(EnumType.STRING)
    @Column(name = "canonical_status")
    private CandidateStatus canonicalStatus =
            CandidateStatus.active;

    @OneToOne(mappedBy = "candidate",
              cascade = CascadeType.ALL)
    private CandidateProfile profile;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public enum CandidateStatus {
        active,
        merged,
        deleted
    }

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}