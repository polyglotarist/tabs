package com.guitarist.tabs.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.guitarist.tabs.dto.SongRequest;
import com.guitarist.tabs.dto.SongResponse;
import com.guitarist.tabs.dto.TransposeResponse;
import com.guitarist.tabs.service.SongService;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/songs")
@RequiredArgsConstructor
public class SongController {

    private final SongService songService;

    @GetMapping
    public List<SongResponse> getAll(
            @RequestParam(required = false) String title,
            @RequestParam(required = false) String artist) {
        if (title != null && !title.isBlank()) {
            return songService.searchByTitle(title);
        }
        if (artist != null && !artist.isBlank()) {
            return songService.searchByArtist(artist);
        }
        return songService.findAll();
    }

    @GetMapping("/{id}")
    public SongResponse getById(@PathVariable Long id) {
        return songService.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public SongResponse create(@Valid @RequestBody SongRequest request) {
        return songService.create(request);
    }

    @PutMapping("/{id}")
    public SongResponse update(@PathVariable Long id, @Valid @RequestBody SongRequest request) {
        return songService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        songService.delete(id);
    }

    @GetMapping("/{id}/transpose")
    public TransposeResponse transpose(
            @PathVariable Long id,
            @RequestParam @Min(-11) @Max(11) int semitones,
            @RequestParam(defaultValue = "false") boolean useFlats) {
        return songService.transpose(id, semitones, useFlats);
    }
}
