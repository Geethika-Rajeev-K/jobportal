package com.kiwisoft.jobportal.service;

import java.util.Date;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.kiwisoft.jobportal.dto.LoginRequest;
import com.kiwisoft.jobportal.entity.BlacklistedToken;
import com.kiwisoft.jobportal.entity.PasswordResetToken;
import com.kiwisoft.jobportal.entity.RefreshToken;
import com.kiwisoft.jobportal.entity.User;
import com.kiwisoft.jobportal.repository.BlacklistedTokenRepository;
import com.kiwisoft.jobportal.repository.PasswordResetRepository;
import com.kiwisoft.jobportal.repository.RefreshTokenRepository;
import com.kiwisoft.jobportal.repository.UserRepository;
import com.kiwisoft.jobportal.security.JwtUtil;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    
    private final UserRepository userRepository;

    
    private final RefreshTokenRepository refreshTokenRepository;

    
    private final BlacklistedTokenRepository blacklistedTokenRepository;

  
    private PasswordResetRepository passwordResetRepository;

    
    private final JwtUtil jwtUtil;

   
    private final PasswordEncoder passwordEncoder;

    // ================= REGISTER =================

    public String register(User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "User already exists";
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setIsActive(true);

        userRepository.save(user);

        return "User registered successfully";
    }

    // ================= LOGIN =================

    public Map<String, String> login(LoginRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException("Invalid password");
        }

        String accessToken = jwtUtil.generateAccessToken(user);
        String refreshToken = jwtUtil.generateRefreshToken(user);

        RefreshToken tokenEntity = new RefreshToken();
        tokenEntity.setToken(refreshToken);
        tokenEntity.setEmail(user.getEmail());
        tokenEntity.setRevoked(false);

        refreshTokenRepository.save(tokenEntity);

        return Map.of(
                "accessToken", accessToken,
                "refreshToken", refreshToken
        );
    }

    // ================= REFRESH TOKEN =================

    public Map<String, String> refreshToken(
            Map<String, String> request) {

        String refreshToken = request.get("refreshToken");

        RefreshToken tokenEntity =
                refreshTokenRepository.findByToken(refreshToken)
                        .orElseThrow(() ->
                                new RuntimeException("Token not found"));

        if (tokenEntity.isRevoked()) {
            return Map.of(
                    "error",
                    "Token revoked. Please login again."
            );
        }

        if (!jwtUtil.validateToken(refreshToken)
                || jwtUtil.isTokenExpired(refreshToken)) {

            throw new RuntimeException(
                    "Invalid or expired refresh token");
        }

        String email = jwtUtil.extractUsername(refreshToken);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        String newAccessToken =
                jwtUtil.generateAccessToken(user);

        return Map.of("accessToken", newAccessToken);
    }

    // ================= LOGOUT =================

    public String logout(
            String authHeader,
            Map<String, String> request) {

        if (authHeader == null
                || !authHeader.startsWith("Bearer ")) {

            throw new RuntimeException(
                    "Missing Authorization header");
        }

        String accessToken = authHeader.substring(7);

        String refreshToken = request.get("refreshToken");

        BlacklistedToken blackToken = new BlacklistedToken();

        blackToken.setToken(accessToken);

        blackToken.setExpiryDate(
                jwtUtil.extractClaims(accessToken)
                        .getExpiration());

        blacklistedTokenRepository.save(blackToken);

        RefreshToken tokenEntity =
                refreshTokenRepository.findByToken(refreshToken)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Refresh token not found"));

        tokenEntity.setRevoked(true);

        refreshTokenRepository.save(tokenEntity);

        return "Logged out successfully";
    }

    // ================= FORGOT PASSWORD =================

    public Map<String, String> forgotPassword(
            Map<String, String> request) {

        String email = request.get("email");

        userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        String otp = String.valueOf(
                (int)(Math.random() * 900000) + 100000);

        PasswordResetToken token =
                new PasswordResetToken();

        token.setEmail(email);
        token.setOtp(otp);

        token.setExpiryTime(
                new Date(
                        System.currentTimeMillis()
                                + 5 * 60 * 1000
                )
        );

        passwordResetRepository.save(token);

        return Map.of(
                "message", "OTP sent",
                "otp", otp
        );
    }

    // ================= RESET PASSWORD =================

    public String resetPassword(
            Map<String, String> request) {

        String email = request.get("email");
        String otp = request.get("otp");
        String newPassword = request.get("newPassword");

        PasswordResetToken token =
                passwordResetRepository
                        .findByEmailAndOtp(email, otp)
                        .orElseThrow(() ->
                                new RuntimeException("Invalid OTP"));

        if (token.getExpiryTime().before(new Date())) {
            throw new RuntimeException("OTP expired");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        user.setPassword(
                passwordEncoder.encode(newPassword));

        userRepository.save(user);

        return "Password reset successful";
    }
}