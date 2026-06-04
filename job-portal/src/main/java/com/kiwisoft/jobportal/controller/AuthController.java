package com.kiwisoft.jobportal.controller;

import java.util.Map;


import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

import com.kiwisoft.jobportal.dto.ForgotPasswordRequest;
import com.kiwisoft.jobportal.dto.LoginRequest;
import com.kiwisoft.jobportal.dto.ResetPasswordRequest;
import com.kiwisoft.jobportal.entity.BlacklistedToken;
import com.kiwisoft.jobportal.entity.RefreshToken;
import com.kiwisoft.jobportal.entity.User;
import com.kiwisoft.jobportal.repository.BlacklistedTokenRepository;
import com.kiwisoft.jobportal.repository.RefreshTokenRepository;
import com.kiwisoft.jobportal.repository.UserRepository;
import com.kiwisoft.jobportal.security.JwtUtil;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/auth")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final RefreshTokenRepository refreshTokenRepository;
    private final BlacklistedTokenRepository blacklistedTokenRepository;

    // =========================
    // CSRF TOKEN ENDPOINT
    // =========================
    @GetMapping("/csrf")
    public CsrfToken csrf(CsrfToken token) {
        return token;
    }
    
    @PostMapping("/register")
    public String register(
            @RequestBody User user) {

        if (userRepository.findByEmail(
                user.getEmail()).isPresent()) {

            return "Email already exists";
        }

        user.setPassword(
                passwordEncoder.encode(
                        user.getPassword()));

        user.setIsActive(true);

        userRepository.save(user);

        return "Registration successful";
    }

    // =========================
    // LOGIN
    // =========================
    @PostMapping("/login")
    public Map<String, String> login(
            @RequestBody LoginRequest request,
            HttpServletResponse response) {

        User user = userRepository.findByEmail(
                request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new RuntimeException(
                    "Invalid password");
        }

        String accessToken =
                jwtUtil.generateAccessToken(user);

        String refreshToken =
                jwtUtil.generateRefreshToken(user);

        RefreshToken tokenEntity =
                new RefreshToken();

        tokenEntity.setToken(refreshToken);
        tokenEntity.setEmail(user.getEmail());
        tokenEntity.setRevoked(false);

        refreshTokenRepository.save(tokenEntity);

        Cookie accessCookie =
                new Cookie("accessToken",
                        accessToken);

        accessCookie.setHttpOnly(true);
        accessCookie.setPath("/");
        accessCookie.setMaxAge(60 * 60);

        Cookie refreshCookie =
                new Cookie("refreshToken",
                        refreshToken);

        refreshCookie.setHttpOnly(true);
        refreshCookie.setPath("/");
        refreshCookie.setMaxAge(
                7 * 24 * 60 * 60);

        response.addCookie(accessCookie);
        response.addCookie(refreshCookie);

        boolean isClient = false;

        if (user.getPartner() != null) {
            isClient = Boolean.TRUE.equals(
                    user.getPartner().getIsClient());
        }

        return Map.of(
        	    "message", "Login successful",
        	    "userId", user.getId().toString(),
        	    "accessToken", accessToken,
        	    "refreshToken", refreshToken,
        	    "role", user.getRole().name(),
        	    "email", user.getEmail(),
        	    "fullName", user.getFullName(),
        	    "isClient", String.valueOf(isClient),
        	    "partnerId",
        	    user.getPartner() != null
        	        ? user.getPartner().getId().toString()
        	        : ""
        	);
    }

    // =========================
    // LOGOUT
    // =========================
    @PostMapping("/logout")
    public String logout(
            HttpServletRequest request,
            HttpServletResponse response) {

        String accessToken = null;

        Cookie[] cookies =
                request.getCookies();

        if (cookies != null) {

            for (Cookie cookie : cookies) {

                if ("accessToken".equals(
                        cookie.getName())) {

                    accessToken =
                            cookie.getValue();

                    break;
                }
            }
        }

        // SAVE TOKEN TO BLACKLIST
        if (accessToken != null) {

            BlacklistedToken token =
                    new BlacklistedToken();

            token.setToken(accessToken);

            blacklistedTokenRepository
                    .save(token);
        }

        // DELETE ACCESS TOKEN COOKIE
        Cookie accessCookie =
                new Cookie(
                        "accessToken",
                        null);

        accessCookie.setPath("/");
        accessCookie.setHttpOnly(true);
        accessCookie.setMaxAge(0);

        // DELETE REFRESH TOKEN COOKIE
        Cookie refreshCookie =
                new Cookie(
                        "refreshToken",
                        null);

        refreshCookie.setPath("/");
        refreshCookie.setHttpOnly(true);
        refreshCookie.setMaxAge(0);

        response.addCookie(accessCookie);
        response.addCookie(refreshCookie);

        return "Logout successful";
    }
    
    @PostMapping("/forgot-password")
    public String forgotPassword(
            @RequestBody ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(
                request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"));

        return "User found. You can reset password now.";
    }
    
    @PostMapping("/reset-password")
    public String resetPassword(
            @RequestBody ResetPasswordRequest request) {

        User user = userRepository.findByEmail(
                request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found"));

        user.setPassword(
                passwordEncoder.encode(
                        request.getNewPassword()));

        userRepository.save(user);

        return "Password updated successfully";
    }
}