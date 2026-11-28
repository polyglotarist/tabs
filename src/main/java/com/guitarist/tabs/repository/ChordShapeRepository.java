package com.guitarist.tabs.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.guitarist.tabs.entity.ChordShape;

@Repository
public interface ChordShapeRepository extends JpaRepository<ChordShape, Long> {

    Optional<ChordShape> findByName(String name);

    List<ChordShape> findAllByOrderByNameAsc();

    List<ChordShape> findByNameIn(List<String> names);
}
