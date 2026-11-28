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
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.dao.DataIntegrityViolationException;

import com.guitarist.tabs.dto.ArtistRequest;
import com.guitarist.tabs.entity.Artist;
import com.guitarist.tabs.exception.NotFoundException;
import com.guitarist.tabs.repository.ArtistRepository;
import com.guitarist.tabs.repository.SongRepository;

@ExtendWith(MockitoExtension.class)
class ArtistServiceTest {

    @Mock
    ArtistRepository artistRepository;

    @Mock
    SongRepository songRepository;

    @InjectMocks
    ArtistService artistService;

    Artist neil;

    @BeforeEach
    void setUp() {
        neil = new Artist();
        neil.setId(1L);
        neil.setName("Neil Young");
    }

    @Test
    void findAll_and_search_mapToDtos() {
        given(artistRepository.findAllByOrderByNameAsc()).willReturn(List.of(neil));
        given(artistRepository.findByNameContainingIgnoreCaseOrderByNameAsc("neil")).willReturn(List.of(neil));

        assertThat(artistService.findAll()).extracting("name").containsExactly("Neil Young");
        assertThat(artistService.search(" neil ")).hasSize(1);
    }

    @Test
    void findById_missing_throws() {
        given(artistRepository.findById(2L)).willReturn(Optional.empty());

        assertThatThrownBy(() -> artistService.findById(2L)).isInstanceOf(NotFoundException.class);
    }

    @Test
    void create_trimsName() {
        given(artistRepository.saveAndFlush(any(Artist.class))).willAnswer(inv -> inv.getArgument(0));

        assertThat(artistService.create(new ArtistRequest("  Joni Mitchell ", "Canadian")).name())
                .isEqualTo("Joni Mitchell");
    }

    @Test
    void update_changesNameAndBio() {
        given(artistRepository.findById(1L)).willReturn(Optional.of(neil));
        given(artistRepository.saveAndFlush(neil)).willReturn(neil);

        assertThat(artistService.update(1L, new ArtistRequest("Neil Young", "Shakey")).bio()).isEqualTo("Shakey");
    }

    @Test
    void delete_withSongs_throwsConflict() {
        given(artistRepository.findById(1L)).willReturn(Optional.of(neil));
        given(songRepository.existsByArtist_Id(1L)).willReturn(true);

        assertThatThrownBy(() -> artistService.delete(1L)).isInstanceOf(DataIntegrityViolationException.class);
        verify(artistRepository, never()).delete(any());
    }

    @Test
    void delete_withoutSongs_deletes() {
        given(artistRepository.findById(1L)).willReturn(Optional.of(neil));
        given(songRepository.existsByArtist_Id(1L)).willReturn(false);

        artistService.delete(1L);

        verify(artistRepository).delete(neil);
    }
}
