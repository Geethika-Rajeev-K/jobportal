package com.kiwisoft.jobportal.dto;

import java.util.UUID;

import lombok.Data;

@Data
public class JobRequest {

    private String title;

    private String description;

    private String location;

    private String status;

    // REQUIRED ONLY FOR ADMIN
    private UUID clientId;
}