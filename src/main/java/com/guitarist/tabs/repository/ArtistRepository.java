package com.guitarist.tabs.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.guitarist.tabs.entity.Artist;

@Repository
public interface ArtistRepository extends JpaRepository<Artist, Long> {

    Optional<Artist> findByName(String name);

    List<Artist> findAllByOrderByNameAsc();

    List<Artist> findByNameContainingIgnoreCaseOrderByNameAsc(String name);
}
