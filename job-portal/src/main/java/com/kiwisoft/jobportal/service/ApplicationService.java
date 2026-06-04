package com.kiwisoft.jobportal.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Application;
import com.kiwisoft.jobportal.entity.Candidate;
import com.kiwisoft.jobportal.entity.Job;
import com.kiwisoft.jobportal.repository.ApplicationRepository;
import com.kiwisoft.jobportal.repository.CandidateRepository;
import com.kiwisoft.jobportal.repository.JobRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRepository jobRepository;

    // APPLY CANDIDATE TO JOB
    public Application createApplication(
            UUID candidateId,
            UUID jobId) {

        Candidate candidate =
                candidateRepository.findById(candidateId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Candidate not found"));

        Job job =
                jobRepository.findById(jobId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Job not found"));

        Application application =
                new Application();

        application.setCandidate(candidate);
        application.setJob(job);

        return applicationRepository.save(
                application);
    }

    // GET APPLICATION
    public Application getApplication(
            UUID id) {

        return applicationRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Application not found"));
    }

    // UPDATE STATUS
    public Application updateApplication(
            UUID id,
            Application request) {

        Application application =
                getApplication(id);

        application.setStatus(
                request.getStatus());

        return applicationRepository.save(
                application);
    }

    // CANDIDATE APPLICATIONS
    public List<Application>
    getApplicationsByCandidate(
            UUID candidateId) {

        return applicationRepository
                .findByCandidateId(candidateId);
    }

    // JOB APPLICATIONS
    public List<Application>
    getApplicationsByJob(
            UUID jobId) {

        return applicationRepository
                .findByJobId(jobId);
    }
    
    public List<Application> getAllApplications() {

        return applicationRepository.findAll();
    }
    
    
}