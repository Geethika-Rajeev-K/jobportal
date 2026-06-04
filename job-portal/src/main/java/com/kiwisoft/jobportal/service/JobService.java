package com.kiwisoft.jobportal.service;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.entity.Job;
import com.kiwisoft.jobportal.entity.JobPartner;
import com.kiwisoft.jobportal.entity.Partner;
import com.kiwisoft.jobportal.entity.Role;
import com.kiwisoft.jobportal.entity.User;

import com.kiwisoft.jobportal.repository.ClientRepository;
import com.kiwisoft.jobportal.repository.JobPartnerRepository;
import com.kiwisoft.jobportal.repository.JobRepository;
import com.kiwisoft.jobportal.repository.PartnerRepository;
import com.kiwisoft.jobportal.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobService {

    private final JobRepository jobRepository;

    private final ClientRepository clientRepository;

    private final PartnerRepository partnerRepository;

    private final UserRepository userRepository;

    private final JobPartnerRepository jobPartnerRepository;

    // CREATE JOB
    public Job createJob(
            UUID clientId,
            UUID userId,
            Job job) {

        Client client = clientRepository.findById(clientId)
                .orElseThrow(() ->
                        new RuntimeException("Client not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        // CLIENT CAN CREATE ONLY OWN JOBS
        if (user.getRole() == Role.CLIENT) {

            if (user.getClient() == null ||
                    !user.getClient().getId().equals(clientId)) {

                throw new RuntimeException(
                        "Client can create only own jobs");
            }
        }

        // ONLY CLIENT / ADMIN / SUPERADMIN
        if (user.getRole() != Role.CLIENT &&
                user.getRole() != Role.ADMIN &&
                user.getRole() != Role.SUPER_ADMIN) {

            throw new RuntimeException(
                    "Unauthorized role");
        }

        job.setClient(client);

        job.setCreatedBy(user);

        return jobRepository.save(job);
    }

    // GET ALL JOBS
    public List<Job> getAllJobs() {

        return jobRepository.findAll();
    }

    // GET JOB BY ID
    public Job getJobById(UUID id) {

        return jobRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Job not found"));
    }

    // CLIENT OWN JOBS
    public List<Job> getJobsByClient(UUID clientId) {

        Client client = clientRepository.findById(clientId)
                .orElseThrow(() ->
                        new RuntimeException("Client not found"));

        return jobRepository.findByClient(client);
    }

    // ASSIGN JOB TO PARTNER
    public String assignJobToPartner(
            UUID jobId,
            UUID partnerId) {

        Job job = getJobById(jobId);

        Partner partner = partnerRepository.findById(partnerId)
                .orElseThrow(() ->
                        new RuntimeException("Partner not found"));

        JobPartner jobPartner = new JobPartner();

        jobPartner.setJob(job);

        jobPartner.setPartner(partner);

        jobPartnerRepository.save(jobPartner);

        return "Job assigned to partner successfully";
    }

    // PARTNER ASSIGNED JOBS
    public List<Job> getPartnerJobs(UUID partnerId) {

        Partner partner = partnerRepository.findById(partnerId)
                .orElseThrow(() ->
                        new RuntimeException("Partner not found"));

        List<JobPartner> jobPartners =
                jobPartnerRepository.findByPartner(partner);

        List<Job> jobs = new ArrayList<>();

        for (JobPartner jp : jobPartners) {

            jobs.add(jp.getJob());
        }

        return jobs;
    }

    // UPDATE JOB
    public Job updateJob(UUID id, Job updatedJob) {

        Job job = getJobById(id);

        job.setTitle(updatedJob.getTitle());

        job.setDescription(updatedJob.getDescription());

        job.setVacancyCount(
                updatedJob.getVacancyCount());

        job.setStatus(updatedJob.getStatus());

        return jobRepository.save(job);
    }

    // DELETE JOB
    public String deleteJob(UUID id) {

        Job job = getJobById(id);

        jobRepository.delete(job);

        return "Job deleted successfully";
    }
    
 // CLOSE JOB
    public String closeJob(UUID id) {

        Job job = getJobById(id);

        job.setStatus(Job.Status.closed);

        jobRepository.save(job);

        return "Job closed successfully";
    }
}