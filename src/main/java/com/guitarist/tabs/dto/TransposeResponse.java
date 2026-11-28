package com.guitarist.tabs.dto;

public record TransposeResponse(
        Long songId,
        String title,
        String originalKey,
        String newKey,
        int semitones,
        boolean useFlats,
        String transposedBody) {
}
