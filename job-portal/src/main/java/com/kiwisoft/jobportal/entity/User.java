package com.kiwisoft.jobportal.entity;

import java.util.List;
import java.util.UUID;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(unique = true)
    private String email;

    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    private String fullName;

    private String contactPhone;

    @Enumerated(EnumType.STRING)
    private Role role;

    private Boolean isActive = true;

    // MANY USERS -> ONE PARTNER
    @ManyToOne
    @JoinColumn(name = "partner_id")
    private Partner partner;

    // MANY USERS -> ONE CLIENT
    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;

    // ONE USER -> MANY JOBS CREATED
    @OneToMany(mappedBy = "createdBy")
    @JsonIgnore
    private List<Job> createdJobs;

    public User() {
    }
}