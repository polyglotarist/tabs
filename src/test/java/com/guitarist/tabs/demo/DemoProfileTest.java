package com.guitarist.tabs.demo;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.guitarist.tabs.repository.ArtistRepository;
import com.guitarist.tabs.repository.SongRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

/**
 * The public demo profile. It wipes its database (always due here: reset-after = 0), so it runs in a schema of its
 * own, demo_test, and never touches the songs in the developer's "public" schema.
 */
@SpringBootTest(properties = {
        "spring.datasource.url=${DB_URL:jdbc:postgresql://localhost:5432/tabs}?currentSchema=demo_test",
        "spring.datasource.username=${DB_USERNAME:postgres}",
        "spring.datasource.password=${DB_PASSWORD:devpass}",
        "spring.flyway.schemas=demo_test",
        "app.demo.reset-after=PT0S",
        "app.jwt.secret=dGVzdC1vbmx5LXNlY3JldC1rZXktdGhhdC1pcy0zMi1ieXRlcys="
})
@ActiveProfiles("demo")
@AutoConfigureMockMvc
class DemoProfileTest {

    @Autowired MockMvc mvc;
    @Autowired DemoReset demoReset;
    @Autowired SongRepository songs;
    @Autowired ArtistRepository artists;
    @Autowired JdbcTemplate jdbc;

    @Test
    void aReset_removesWhatVisitorsAdded_andPutsTheSampleSongsBack() throws Exception {
        assertThat(jdbc.queryForObject("SELECT current_schema()", String.class)).isEqualTo("demo_test");
        long before = songs.count();
        jdbc.update("INSERT INTO artist (name) VALUES ('A Visitor')");
        jdbc.update("DELETE FROM song WHERE title = 'Amazing Grace'");

        demoReset.resetIfDue();

        assertThat(songs.count()).isEqualTo(before);
        assertThat(artists.findAll()).extracting("name")
                .containsExactlyInAnyOrder("Traditional", "Robert Burns", "Stephen Foster");
        signIn().andExpect(status().isOk());
    }

    @Test
    void thePublicSongbook_hasOnlyPublicDomainSongs() throws Exception {
        mvc.perform(get("/api/songs")).andExpect(status().isOk()).andExpect(jsonPath("$.length()").value(10));
        for (String title : new String[]{"Heart of Gold", "The Sound of Silence", "Landslide"}) {
            mvc.perform(get("/api/songs").param("title", title)).andExpect(jsonPath("$.length()").value(0));
        }
    }

    @Test
    void demoInfo_isPublic_andSaysWhenTheSongsAreReset() throws Exception {
        mvc.perform(get("/api/demo-info"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.demo").value(true))
                .andExpect(jsonPath("$.nextResetAt").isNotEmpty());
    }

    private org.springframework.test.web.servlet.ResultActions signIn() throws Exception {
        return mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON)
                .content("{\"email\":\"%s\",\"password\":\"%s\"}".formatted(DemoReset.EMAIL, DemoReset.PASSWORD)));
    }
}
