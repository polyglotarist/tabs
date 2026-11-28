package com.guitarist.tabs.dto;

import com.guitarist.tabs.entity.Song;

public record SongResponse(
        Long id,
        String title,
        Long artistId,
        String artistName,
        String originalKey,
        Integer capo,
        Integer tempo,
        String difficulty,
        String body) {

    public static SongResponse from(Song song) {
        return new SongResponse(
                song.getId(),
                song.getTitle(),
                song.getArtist().getId(),
                song.getArtist().getName(),
                song.getOriginalKey(),
                song.getCapo(),
                song.getTempo(),
                song.getDifficulty(),
                song.getBody());
    }
}
