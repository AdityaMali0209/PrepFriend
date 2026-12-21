package com.prepfriend.backend.dto;

import java.time.Instant;

import com.prepfriend.backend.enums.Role;

public record UserResponse(
    Long id,
    String fullName,
    String email,
    Role role,
    boolean verified,
    boolean active,
    Instant createdAt
) {
}