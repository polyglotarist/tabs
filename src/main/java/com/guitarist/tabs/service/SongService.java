package com.guitarist.tabs.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.guitarist.tabs.dto.SongRequest;
import com.guitarist.tabs.dto.SongResponse;
import com.guitarist.tabs.dto.TransposeResponse;
import com.guitarist.tabs.entity.Song;
import com.guitarist.tabs.exception.NotFoundException;
import com.guitarist.tabs.repository.SongRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SongService {

    private static final Logger log = LoggerFactory.getLogger(SongService.class);

    private final SongRepository songRepository;
    private final ArtistService artistService;
    private final TransposeService transposeService;

    public List<SongResponse> findAll() {
        return map(songRepository.findAllByOrderByTitleAsc());
    }

    public List<SongResponse> searchByTitle(String title) {
        log.debug("Searching songs by title='{}'", title);
        return map(songRepository.findByTitleContainingIgnoreCaseOrderByTitleAsc(title.strip()));
    }

    public List<SongResponse> searchByArtist(String artistName) {
        log.debug("Searching songs by artist name='{}'", artistName);
        return map(songRepository.findByArtist_NameContainingIgnoreCaseOrderByTitleAsc(artistName.strip()));
    }

    public List<SongResponse> findByArtistId(Long artistId) {
        artistService.getEntity(artistId);
        return map(songRepository.findByArtist_IdOrderByTitleAsc(artistId));
    }

    public SongResponse findById(Long id) {
        return SongResponse.from(getEntity(id));
    }

    @Transactional
    public SongResponse create(SongRequest request) {
        Song song = new Song();
        apply(song, request);
        Song saved = songRepository.save(song);
        log.info("Created song id={} title='{}' artistId={}", saved.getId(), saved.getTitle(), request.artistId());
        return SongResponse.from(saved);
    }

    @Transactional
    public SongResponse update(Long id, SongRequest request) {
        Song existing = getEntity(id);
        apply(existing, request);
        log.info("Updated song id={} title='{}'", id, existing.getTitle());
        return SongResponse.from(songRepository.save(existing));
    }

    @Transactional
    public void delete(Long id) {
        songRepository.delete(getEntity(id));
        log.info("Deleted song id={}", id);
    }

    public TransposeResponse transpose(Long id, int semitones, boolean useFlats) {
        Song song = getEntity(id);
        String body = song.getBody() == null ? "" : song.getBody();
        return new TransposeResponse(
                song.getId(),
                song.getTitle(),
                song.getOriginalKey(),
                transposeService.transposeChord(song.getOriginalKey(), semitones, useFlats),
                semitones,
                useFlats,
                transposeService.transposeBody(body, semitones, useFlats));
    }

    private Song getEntity(Long id) {
        return songRepository.findWithArtistById(id).orElseThrow(() -> new NotFoundException("Song", id));
    }

    private void apply(Song song, SongRequest request) {
        song.setArtist(artistService.getEntity(request.artistId()));
        song.setTitle(request.title().strip());
        song.setOriginalKey(request.originalKey());
        song.setCapo(request.capo());
        song.setTempo(request.tempo());
        song.setDifficulty(request.difficulty());
        song.setBody(request.body());
    }

    private static List<SongResponse> map(List<Song> songs) {
        return songs.stream().map(SongResponse::from).toList();
    }
}
