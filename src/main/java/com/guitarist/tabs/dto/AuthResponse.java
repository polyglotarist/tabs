package com.guitarist.tabs.dto;

/** A signed-in session: send the token as "Authorization: Bearer ..." until it expires. */
public record AuthResponse(String token, long expiresInSeconds, UserResponse user) {
}
