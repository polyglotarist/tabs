package com.guitarist.tabs.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;

import java.util.List;
import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.guitarist.tabs.dto.SongRequest;
import com.guitarist.tabs.dto.SongResponse;
import com.guitarist.tabs.dto.TransposeResponse;
import com.guitarist.tabs.entity.Artist;
import com.guitarist.tabs.entity.Song;
import com.guitarist.tabs.exception.NotFoundException;
import com.guitarist.tabs.repository.SongRepository;

@ExtendWith(MockitoExtension.class)
class SongServiceTest {

    @Mock
    SongRepository songRepository;

    @Mock
    ArtistService artistService;

    SongService songService;

    Artist neil;
    Song song;

    @BeforeEach
    void setUp() {
        songService = new SongService(songRepository, artistService, new TransposeService());
        neil = new Artist();
        neil.setId(1L);
        neil.setName("Neil Young");
        song = new Song();
        song.setId(10L);
        song.setArtist(neil);
        song.setTitle("Heart of Gold");
        song.setOriginalKey("G");
        song.setBody("[G]I want to [Em7]give");
    }

    @Test
    void findAll_mapsToDtos() {
        given(songRepository.findAllByOrderByTitleAsc()).willReturn(List.of(song));

        List<SongResponse> result = songService.findAll();

        assertThat(result).singleElement().satisfies(r -> {
            assertThat(r.artistName()).isEqualTo("Neil Young");
            assertThat(r.artistId()).isEqualTo(1L);
        });
    }

    @Test
    void searches_stripWhitespace() {
        given(songRepository.findByTitleContainingIgnoreCaseOrderByTitleAsc("heart")).willReturn(List.of(song));
        given(songRepository.findByArtist_NameContainingIgnoreCaseOrderByTitleAsc("neil")).willReturn(List.of(song));

        assertThat(songService.searchByTitle("  heart ")).hasSize(1);
        assertThat(songService.searchByArtist(" neil")).hasSize(1);
    }

    @Test
    void findByArtistId_missingArtist_throws() {
        given(artistService.getEntity(9L)).willThrow(new NotFoundException("Artist", 9L));

        assertThatThrownBy(() -> songService.findByArtistId(9L)).isInstanceOf(NotFoundException.class);
    }

    @Test
    void findByArtistId_returnsSongs() {
        given(artistService.getEntity(1L)).willReturn(neil);
        given(songRepository.findByArtist_IdOrderByTitleAsc(1L)).willReturn(List.of(song));

        assertThat(songService.findByArtistId(1L)).hasSize(1);
    }

    @Test
    void findById_missing_throwsNotFound() {
        given(songRepository.findWithArtistById(99L)).willReturn(Optional.empty());

        assertThatThrownBy(() -> songService.findById(99L))
                .isInstanceOf(NotFoundException.class)
                .hasMessage("Song not found: 99");
    }

    @Test
    void create_resolvesArtistAndTrimsTitle() {
        given(artistService.getEntity(1L)).willReturn(neil);
        given(songRepository.save(any(Song.class))).willAnswer(inv -> {
            Song s = inv.getArgument(0);
            s.setId(11L);
            return s;
        });

        SongResponse created = songService.create(
                new SongRequest(1L, "  Old Man ", "D", 0, 70, "Beginner", "[D]Old man"));

        assertThat(created.id()).isEqualTo(11L);
        assertThat(created.title()).isEqualTo("Old Man");
        assertThat(created.artistName()).isEqualTo("Neil Young");
    }

    @Test
    void update_changesFields() {
        given(songRepository.findWithArtistById(10L)).willReturn(Optional.of(song));
        given(artistService.getEntity(1L)).willReturn(neil);
        given(songRepository.save(song)).willReturn(song);

        SongResponse updated = songService.update(10L,
                new SongRequest(1L, "Heart of Gold (Live)", "A", 0, 118, "Intermediate", "[A]x"));

        assertThat(updated.title()).isEqualTo("Heart of Gold (Live)");
        assertThat(updated.originalKey()).isEqualTo("A");
        assertThat(updated.difficulty()).isEqualTo("Intermediate");
    }

    @Test
    void delete_missing_throwsAndDeletesNothing() {
        given(songRepository.findWithArtistById(5L)).willReturn(Optional.empty());

        assertThatThrownBy(() -> songService.delete(5L)).isInstanceOf(NotFoundException.class);
        verify(songRepository, never()).delete(any());
    }

    @Test
    void delete_existing_deletes() {
        given(songRepository.findWithArtistById(10L)).willReturn(Optional.of(song));

        songService.delete(10L);

        verify(songRepository).delete(song);
    }

    @Test
    void transpose_shiftsKeyAndBody() {
        given(songRepository.findWithArtistById(10L)).willReturn(Optional.of(song));

        TransposeResponse r = songService.transpose(10L, 2, false);

        assertThat(r.newKey()).isEqualTo("A");
        assertThat(r.transposedBody()).isEqualTo("[A]I want to [F#m7]give");
    }

    @Test
    void transpose_nullBody_returnsEmptyBody() {
        song.setBody(null);
        given(songRepository.findWithArtistById(10L)).willReturn(Optional.of(song));

        assertThat(songService.transpose(10L, 1, true).transposedBody()).isEmpty();
    }
}
