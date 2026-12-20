package com.prepfriend.backend.controller;

import java.util.Map;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.dao.DataAccessException;

@RestController
@RequestMapping("/api/database")
public class DatabaseController {

    private final JdbcTemplate jdbcTemplate;

    public DatabaseController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> checkDatabase() {

        try {
            Integer result = jdbcTemplate.queryForObject(
                    "SELECT 1", Integer.class);

            return ResponseEntity.ok(Map.of(
                    "status", "UP",
                    "database", "PostgreSQL",
                    "message", "Database connected successfully",
                    "result", result
            ));

        } catch (DataAccessException e) {

            return ResponseEntity.status(503).body(Map.of(
                    "status", "DOWN",
                    "message", "Database connection failed"
            ));
        }
    }
}