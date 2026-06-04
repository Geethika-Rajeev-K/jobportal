package com.kiwisoft.jobportal.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.Partner;

public interface PartnerRepository extends JpaRepository<Partner, UUID> {

    boolean existsByName(String name);
}