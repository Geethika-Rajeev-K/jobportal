package com.kiwisoft.jobportal.repository;

import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.kiwisoft.jobportal.entity.PasswordResetToken;

public interface PasswordResetRepository extends JpaRepository<PasswordResetToken, UUID> {

	Optional<PasswordResetToken>
	findByEmailAndOtp(String email, String otp);  
}