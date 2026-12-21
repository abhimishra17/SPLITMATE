package com.splitmate.controller;


import com.splitmate.dto.HealthResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;

@RestController
@RequestMapping("/api/health")
public class HealthController {
    @GetMapping
    public ResponseEntity<HealthResponse> checkHealth() {
        HealthResponse healthResponce = new HealthResponse(
                "UP",
                "SplitMate-backend",
                Instant.now());

        return ResponseEntity.ok(healthResponce);
    }
}
