package com.guitarist.tabs.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.guitarist.tabs.dto.ChordShapeResponse;
import com.guitarist.tabs.service.ChordShapeService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/chords")
@RequiredArgsConstructor
public class ChordShapeController {

    private final ChordShapeService chordShapeService;

    /** All shapes, or only those named, e.g. {@code /api/chords?names=G,Em7,C}. */
    @GetMapping
    public List<ChordShapeResponse> get(@RequestParam(required = false) List<String> names) {
        if (names == null || names.isEmpty()) {
            return chordShapeService.findAll();
        }
        return chordShapeService.findByNames(names);
    }
}
