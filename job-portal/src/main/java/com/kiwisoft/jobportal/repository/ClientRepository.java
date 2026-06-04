package com.kiwisoft.jobportal.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.Client;

public interface ClientRepository extends JpaRepository<Client, UUID> {

    boolean existsByName(String name);
}
