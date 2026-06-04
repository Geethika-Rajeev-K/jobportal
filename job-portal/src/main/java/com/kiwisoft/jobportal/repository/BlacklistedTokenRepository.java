package com.kiwisoft.jobportal.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.BlacklistedToken;

public interface BlacklistedTokenRepository
        extends JpaRepository<BlacklistedToken, UUID> {

    Optional<BlacklistedToken> findByToken(String token);

    boolean existsByToken(String token);
}
