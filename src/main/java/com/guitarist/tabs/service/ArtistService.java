package com.guitarist.tabs.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.guitarist.tabs.dto.ArtistRequest;
import com.guitarist.tabs.dto.ArtistResponse;
import com.guitarist.tabs.entity.Artist;
import com.guitarist.tabs.exception.NotFoundException;
import com.guitarist.tabs.repository.ArtistRepository;
import com.guitarist.tabs.repository.SongRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ArtistService {

    private static final Logger log = LoggerFactory.getLogger(ArtistService.class);

    private final ArtistRepository artistRepository;
    private final SongRepository songRepository;

    public List<ArtistResponse> findAll() {
        return artistRepository.findAllByOrderByNameAsc().stream().map(ArtistResponse::from).toList();
    }

    public List<ArtistResponse> search(String query) {
        log.debug("Searching artists with query='{}'", query);
        return artistRepository.findByNameContainingIgnoreCaseOrderByNameAsc(query.strip()).stream()
                .map(ArtistResponse::from).toList();
    }

    public ArtistResponse findById(Long id) {
        return ArtistResponse.from(getEntity(id));
    }

    @Transactional
    public ArtistResponse create(ArtistRequest request) {
        Artist artist = new Artist();
        apply(artist, request);
        Artist saved = artistRepository.saveAndFlush(artist);
        log.info("Created artist id={} name='{}'", saved.getId(), saved.getName());
        return ArtistResponse.from(saved);
    }

    @Transactional
    public ArtistResponse update(Long id, ArtistRequest request) {
        Artist existing = getEntity(id);
        apply(existing, request);
        Artist saved = artistRepository.saveAndFlush(existing);
        log.info("Updated artist id={}", saved.getId());
        return ArtistResponse.from(saved);
    }

    @Transactional
    public void delete(Long id) {
        Artist artist = getEntity(id);
        if (songRepository.existsByArtist_Id(id)) {
            throw new DataIntegrityViolationException("Artist " + id + " still has songs");
        }
        artistRepository.delete(artist);
        log.info("Deleted artist id={}", id);
    }

    Artist getEntity(Long id) {
        return artistRepository.findById(id).orElseThrow(() -> new NotFoundException("Artist", id));
    }

    private static void apply(Artist artist, ArtistRequest request) {
        artist.setName(request.name().strip());
        artist.setBio(request.bio());
    }
}
