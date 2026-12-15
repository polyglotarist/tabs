package com.guitarist.tabs.integration;

import static org.assertj.core.api.Assertions.assertThat;

import com.guitarist.tabs.dto.ChordShapeResponse;
import com.guitarist.tabs.entity.Song;
import com.guitarist.tabs.repository.SongRepository;
import com.guitarist.tabs.service.ChordShapeService;
import com.guitarist.tabs.service.TransposeService;
import java.util.Set;
import java.util.TreeSet;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;

/** The songs the migrations come with: every chord has a diagram, in the song's own key and in all the others. */
@SpringBootTest
@Transactional
class StarterSongbookTest {

    private static final Pattern BRACKETS = Pattern.compile("\\[([^\\]]+)]");
    private static final Pattern SECTION = Pattern.compile("(Intro|Verse|Chorus|Bridge|Solo|Outro)( \\d+)?");

    @Autowired SongRepository songs;
    @Autowired ChordShapeService chordShapes;
    @Autowired TransposeService transposer;

    @Test
    void everyChordHasADiagram_inEveryKey() {
        Set<String> known = chordShapes.findAll().stream().map(ChordShapeResponse::name).collect(Collectors.toSet());
        Set<String> missing = new TreeSet<>();
        for (Song song : songs.findAll()) {
            for (int semitones = 0; semitones < 12; semitones++) {
                for (boolean flats : new boolean[]{false, true}) {
                    Matcher m = BRACKETS.matcher(transposer.transposeBody(song.getBody(), semitones, flats));
                    while (m.find()) {
                        if (!SECTION.matcher(m.group(1)).matches() && !known.contains(m.group(1))) {
                            missing.add(song.getTitle() + ": " + m.group(1));
                        }
                    }
                }
            }
        }
        assertThat(missing).isEmpty();
    }

    @Test
    void theSongbookStartsWithSomethingForEveryLevel() {
        assertThat(songs.findAll()).extracting(Song::getDifficulty).contains("Beginner", "Intermediate", "Advanced");
        assertThat(songs.count()).isGreaterThan(45);
    }
}
