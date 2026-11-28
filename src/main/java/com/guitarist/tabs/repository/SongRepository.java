package com.guitarist.tabs.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.guitarist.tabs.entity.Song;

/**
 * Every finder loads the artist in the same query, so mapping to DTOs never triggers lazy loading.
 */
@Repository
public interface SongRepository extends JpaRepository<Song, Long> {

    @EntityGraph(attributePaths = "artist")
    List<Song> findAllByOrderByTitleAsc();

    @EntityGraph(attributePaths = "artist")
    Optional<Song> findWithArtistById(Long id);

    @EntityGraph(attributePaths = "artist")
    List<Song> findByTitleContainingIgnoreCaseOrderByTitleAsc(String title);

    @EntityGraph(attributePaths = "artist")
    List<Song> findByArtist_NameContainingIgnoreCaseOrderByTitleAsc(String artistName);

    @EntityGraph(attributePaths = "artist")
    List<Song> findByArtist_IdOrderByTitleAsc(Long artistId);

    boolean existsByArtist_Id(Long artistId);
}
