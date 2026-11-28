package com.guitarist.tabs.service;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.guitarist.tabs.dto.ChordShapeResponse;
import com.guitarist.tabs.repository.ChordShapeRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChordShapeService {

    private final ChordShapeRepository chordShapeRepository;

    public List<ChordShapeResponse> findAll() {
        return chordShapeRepository.findAllByOrderByNameAsc().stream().map(ChordShapeResponse::from).toList();
    }

    /** Shapes for the given chord names, skipping names with no stored shape. */
    public List<ChordShapeResponse> findByNames(List<String> names) {
        Set<String> unique = new LinkedHashSet<>();
        names.forEach(n -> unique.add(n.strip()));
        return chordShapeRepository.findByNameIn(List.copyOf(unique)).stream()
                .map(ChordShapeResponse::from).toList();
    }
}
