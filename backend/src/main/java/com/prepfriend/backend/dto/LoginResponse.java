package com.prepfriend.backend.dto;

public record LoginResponse(
    String message,
    String accessToken,
    String tokenType,
    long expiresIn,
    UserResponse user
) {
}