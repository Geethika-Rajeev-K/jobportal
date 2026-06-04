package com.kiwisoft.jobportal.entity;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "jobs")
public class Job {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // MANY JOBS -> ONE CLIENT
    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    // MANY JOBS -> ONE USER
    @ManyToOne
    @JoinColumn(name = "created_by")
    private User createdBy;

    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "vacancy_count")
    private Integer vacancyCount = 1;

    @Enumerated(EnumType.STRING)
    private Status status = Status.open;

    // ONE JOB -> MANY JOB PARTNERS
    @OneToMany(mappedBy = "job", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<JobPartner> assignedPartners;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public enum Status {
        open,
        closed,
        paused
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