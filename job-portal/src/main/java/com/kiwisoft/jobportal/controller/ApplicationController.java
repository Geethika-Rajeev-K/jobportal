package com.kiwisoft.jobportal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.Application;
import com.kiwisoft.jobportal.service.ApplicationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService applicationService;
    
    @GetMapping
    public List<Application> getAllApplications() {
        return applicationService.getAllApplications();
    }

    // APPLY CANDIDATE TO JOB - WITH BODY
    @PostMapping("/create")
    public Application applyToJob(@RequestBody ApplicationRequest request) {
        return applicationService.createApplication(
                request.getCandidateId(),
                request.getJobId());
    }

    // APPLICATION DETAIL
    @GetMapping("/{id}")
    public Application getApplication(@PathVariable UUID id) {
        return applicationService.getApplication(id);
    }

    // UPDATE APPLICATION
    @PutMapping("/{id}")
    public Application updateApplication(
            @PathVariable UUID id,
            @RequestBody Application request) {
        return applicationService.updateApplication(id, request);
    }

    // ALL JOBS OF CANDIDATE
    @GetMapping("/candidate/{id}")
    public List<Application> getCandidateApplications(@PathVariable UUID id) {
        return applicationService.getApplicationsByCandidate(id);
    }

    // ALL CANDIDATES OF JOB
    @GetMapping("/job/{jobId}")
    public List<Application> getJobApplications(@PathVariable UUID jobId) {
        return applicationService.getApplicationsByJob(jobId);
    }
}