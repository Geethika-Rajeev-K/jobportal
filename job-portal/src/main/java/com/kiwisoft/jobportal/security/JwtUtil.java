package com.kiwisoft.jobportal.security;

import java.security.Key;
import java.util.Date;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.kiwisoft.jobportal.entity.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    @Value("${jwt.secret}")
    private String SECRET;

    // GET SIGNING KEY
    private Key getSignKey() {

        return Keys.hmacShaKeyFor(
                SECRET.getBytes());
    }

    // EXTRACT CLAIMS
    public Claims extractClaims(String token) {

        return Jwts.parserBuilder()
                .setSigningKey(getSignKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    // VALIDATE TOKEN
    public boolean validateToken(String token) {

        try {

            Claims claims = extractClaims(token);

            return !isTokenExpired(token);

        } catch (Exception e) {

            return false;
        }
    }

    // CHECK TOKEN EXPIRATION
    public boolean isTokenExpired(String token) {

        return extractClaims(token)
                .getExpiration()
                .before(new Date());
    }

    // EXTRACT USERNAME
    public String extractUsername(String token) {

        return extractClaims(token)
                .getSubject();
    }

    // GENERATE ACCESS TOKEN
    public String generateAccessToken(User user) {

        return Jwts.builder()

                .setSubject(user.getEmail())

                .claim(
                        "role",
                        user.getRole().name()
                )

                .claim(
                        "fullName",
                        user.getFullName()
                )

                .claim(
                        "id",
                        user.getId().toString()
                )

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 15 * 60 * 1000
                        )
                )

                .signWith(
                        getSignKey(),
                        SignatureAlgorithm.HS256
                )

                .compact();
    }

    // GENERATE REFRESH TOKEN
    public String generateRefreshToken(User user) {

        return Jwts.builder()

                .setSubject(user.getEmail())

                .claim(
                        "id",
                        user.getId().toString()
                )

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 7L * 24 * 60 * 60 * 1000
                        )
                )

                .signWith(
                        getSignKey(),
                        SignatureAlgorithm.HS256
                )

                .compact();
    }

    // EXTRACT ROLE
    public String extractRole(String token) {

        return extractClaims(token)
                .get("role", String.class);
    }

    // EXTRACT USER UUID
    public UUID extractUserId(String token) {

        String id = extractClaims(token)
                .get("id", String.class);

        return UUID.fromString(id);
    }
}