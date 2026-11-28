package com.guitarist.tabs.integration;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

/**
 * Full stack against the real PostgreSQL schema and Flyway seed data. Each test rolls back.
 */
@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class TabsApiIntegrationTest {

    @Autowired
    MockMvc mvc;

    @Test
    void seededSongs_includeArtistNames() throws Exception {
        mvc.perform(get("/api/songs").param("title", "heart of gold"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].artistName").value("Neil Young"));
    }

    @Test
    void transposeSeededSong_endToEnd() throws Exception {
        String id = idOf("Heart of Gold");

        mvc.perform(get("/api/songs/" + id + "/transpose").param("semitones", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.originalKey").value("G"))
                .andExpect(jsonPath("$.newKey").value("A"));
    }

    @Test
    void createArtistAndSong_thenListArtistSongs() throws Exception {
        String artist = mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Joni Mitchell\",\"bio\":\"Canadian songwriter\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        String artistId = artist.replaceAll(".*\"id\":(\\d+).*", "$1");

        mvc.perform(post("/api/songs").contentType(MediaType.APPLICATION_JSON).content("""
                        {"artistId":%s,"title":"Big Yellow Taxi","originalKey":"E","capo":2,
                         "difficulty":"Beginner","body":"[E]They paved paradise"}""".formatted(artistId)))
                .andExpect(status().isCreated());

        mvc.perform(get("/api/artists/" + artistId + "/songs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].title").value("Big Yellow Taxi"));
    }

    @Test
    void duplicateArtist_returns409() throws Exception {
        mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Neil Young\"}"))
                .andExpect(status().isConflict());
    }

    @Test
    void deleteArtistWithSongs_returns409() throws Exception {
        String body = mvc.perform(get("/api/artists").param("search", "Neil Young"))
                .andReturn().getResponse().getContentAsString();
        String id = body.replaceAll("^\\[\\{\"id\":(\\d+).*", "$1");

        mvc.perform(delete("/api/artists/" + id)).andExpect(status().isConflict());
    }

    @Test
    void chordShapes_seeded() throws Exception {
        mvc.perform(get("/api/chords"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(20))));
        mvc.perform(get("/api/chords").param("names", "G,Em7,C,Nope"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(3)));
    }

    @Test
    void healthEndpoint_isUp() throws Exception {
        mvc.perform(get("/actuator/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    private String idOf(String title) throws Exception {
        String body = mvc.perform(get("/api/songs").param("title", title))
                .andReturn().getResponse().getContentAsString();
        return body.replaceAll("^\\[\\{\"id\":(\\d+).*", "$1");
    }
}
