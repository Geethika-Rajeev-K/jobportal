package com.kiwisoft.jobportal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.entity.Job;
import com.kiwisoft.jobportal.service.JobService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/jobs")
public class JobController {

    private final JobService jobService;

    // LIST ALL JOBS
    @GetMapping
    public List<Job> getAllJobs() {

        return jobService.getAllJobs();
    }

    // CREATE JOB
    @PostMapping("/{clientId}/{userId}")
    public Job createJob(
            @PathVariable UUID clientId,
            @PathVariable UUID userId,
            @RequestBody Job job) {

        return jobService.createJob(
                clientId,
                userId,
                job);
    }

    // GET JOB DETAILS
    @GetMapping("/{id:[0-9a-fA-F\\-]{36}}")
    public Job getJobById(
            @PathVariable UUID id) {

        return jobService.getJobById(id);
    }

    // UPDATE JOB
    @PutMapping("/{id}")
    public Job updateJob(
            @PathVariable UUID id,
            @RequestBody Job updatedJob) {

        return jobService.updateJob(
                id,
                updatedJob);
    }

    // CLOSE JOB
    @PostMapping("/{id}/close")
    public String closeJob(
            @PathVariable UUID id) {

        return jobService.closeJob(id);
    }

    // ASSIGN JOB TO PARTNER
    @PostMapping("/{jobId}/assign/{partnerId}")
    public String assignJobToPartner(
            @PathVariable UUID jobId,
            @PathVariable UUID partnerId) {

        return jobService.assignJobToPartner(
                jobId,
                partnerId);
    }

    // PARTNER ASSIGNED JOBS
    @GetMapping("/partner/{partnerId}")
    public List<Job> getPartnerJobs(
            @PathVariable UUID partnerId) {

        return jobService.getPartnerJobs(partnerId);
    }

    // CLIENT OWN JOBS
    @GetMapping("/client/{clientId}")
    public List<Job> getClientJobs(
            @PathVariable UUID clientId) {

        return jobService.getJobsByClient(clientId);
    }

    // ALL APPLICATIONS OF JOB
    @GetMapping("/{id}/applications")
    public String getJobApplications(
            @PathVariable UUID id) {

        return "Applications for Job ID : " + id;
    }
}