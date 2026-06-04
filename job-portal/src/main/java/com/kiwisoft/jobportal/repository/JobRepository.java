package com.kiwisoft.jobportal.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.Client;
import com.kiwisoft.jobportal.entity.Job;
import com.kiwisoft.jobportal.entity.Partner;

public interface JobRepository
        extends JpaRepository<Job, UUID> {

    // CLIENT CAN SEE OWN JOBS
    List<Job> findByClient(Client client);

    // PARTNER CAN SEE ASSIGNED JOBS
    List<Job> findByAssignedPartnersContaining(Partner partner);
}