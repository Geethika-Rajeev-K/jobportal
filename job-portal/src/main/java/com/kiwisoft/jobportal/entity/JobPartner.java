package com.kiwisoft.jobportal.entity;

import java.time.LocalDateTime;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;

@Entity
@Table(name = "job_partners")
public class JobPartner {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // MANY JOB PARTNERS -> ONE JOB
    @ManyToOne
    @JoinColumn(name = "job_id")
    @JsonIgnore
    private Job job;

    // MANY JOB PARTNERS -> ONE PARTNER
    @ManyToOne
    @JoinColumn(name = "partner_id")
    private Partner partner;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {

        createdAt = LocalDateTime.now();
    }

    // GETTERS AND SETTERS

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public Job getJob() {
        return job;
    }

    public void setJob(Job job) {
        this.job = job;
    }

    public Partner getPartner() {
        return partner;
    }

    public void setPartner(Partner partner) {
        this.partner = partner;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}