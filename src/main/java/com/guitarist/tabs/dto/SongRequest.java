package com.guitarist.tabs.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record SongRequest(
        @NotNull Long artistId,
        @NotBlank @Size(max = 255) String title,
        @NotBlank
        @Pattern(regexp = "^[A-G][#b]?m?$", message = "must be a key like G, F#, Bb or Am")
        String originalKey,
        @Min(0) @Max(12) Integer capo,
        @Min(20) @Max(300) Integer tempo,
        @Pattern(regexp = "^(Beginner|Intermediate|Advanced)$",
                message = "must be Beginner, Intermediate or Advanced")
        String difficulty,
        @Size(max = 50_000) String body) {
}
