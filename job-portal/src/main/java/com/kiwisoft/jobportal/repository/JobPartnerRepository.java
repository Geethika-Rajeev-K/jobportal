package com.kiwisoft.jobportal.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.JobPartner;
import com.kiwisoft.jobportal.entity.Partner;

public interface JobPartnerRepository
        extends JpaRepository<JobPartner, UUID> {

    // FIND ALL JOBS ASSIGNED TO PARTNER
    List<JobPartner> findByPartner(Partner partner);
}