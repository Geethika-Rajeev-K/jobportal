package com.kiwisoft.jobportal.ratelimit;

import java.io.IOException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    private final Map<String, Bucket> cache =
            new ConcurrentHashMap<>();

    private Bucket createBucket() {

        Bandwidth limit =
                Bandwidth.classic(
                        5,
                        Refill.greedy(
                                5,
                                Duration.ofMinutes(1)));

        return Bucket.builder()
                .addLimit(limit)
                .build();
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain)
            throws ServletException, IOException {

        String path =
                request.getRequestURI();

        if (!path.equals("/auth/login")) {

            filterChain.doFilter(
                    request,
                    response);

            return;
        }

        String ip =
                request.getRemoteAddr();

        Bucket bucket =
                cache.computeIfAbsent(
                        ip,
                        k -> createBucket());

        if (!bucket.tryConsume(1)) {

            response.setStatus(429);

            response.getWriter().write(
                    "Too many login attempts. Try again later.");

            return;
        }

        filterChain.doFilter(
                request,
                response);
    }
}
