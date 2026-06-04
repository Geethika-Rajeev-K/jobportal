package com.kiwisoft.jobportal.controller;

import java.util.UUID;

import lombok.Data;

@Data
public class ApplicationRequest {

    private UUID candidateId;

    private UUID jobId;
}