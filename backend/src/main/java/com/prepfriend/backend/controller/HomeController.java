package com.prepfriend.backend.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class HomeController {

    @GetMapping("/hello")
    public Map<String, String> hello() {

        return Map.of(
            "message", "Welcome to PrepFriend Backend!",
            "status", "success"
        );
    }

    @GetMapping("/health")
    public Map<String, String> health() {

        return Map.of(
            "application", "PrepFriend",
            "status", "UP",
            "version", "1.0.0"
        );
    }
}