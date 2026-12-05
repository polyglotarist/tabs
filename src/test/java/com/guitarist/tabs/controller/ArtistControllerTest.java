package com.guitarist.tabs.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.BDDMockito.given;
import static org.mockito.BDDMockito.willThrow;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.guitarist.tabs.dto.ArtistRequest;
import com.guitarist.tabs.dto.ArtistResponse;
import com.guitarist.tabs.dto.SongResponse;
import com.guitarist.tabs.service.ArtistService;
import com.guitarist.tabs.service.SongService;
import org.springframework.context.annotation.Import;
import com.guitarist.tabs.config.JwtConfig;
import com.guitarist.tabs.config.SecurityConfig;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.test.context.support.WithAnonymousUser;

@WebMvcTest(ArtistController.class)
@Import({SecurityConfig.class, JwtConfig.class})
@WithMockUser
class ArtistControllerTest {

    private static final ArtistResponse NEIL = new ArtistResponse(1L, "Neil Young", "Canadian");

    @Autowired
    MockMvc mvc;

    @MockitoBean
    ArtistService artistService;

    @MockitoBean
    SongService songService;

    @Test
    void list_returnsArtists() throws Exception {
        given(artistService.findAll()).willReturn(List.of(NEIL));

        mvc.perform(get("/api/artists"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Neil Young"));
    }

    @Test
    void list_withSearch_searches() throws Exception {
        given(artistService.search("neil")).willReturn(List.of(NEIL));

        mvc.perform(get("/api/artists").param("search", "neil"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void getById_returnsArtist() throws Exception {
        given(artistService.findById(1L)).willReturn(NEIL);

        mvc.perform(get("/api/artists/1")).andExpect(status().isOk()).andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void getSongs_returnsArtistSongs() throws Exception {
        given(songService.findByArtistId(1L)).willReturn(List.of(
                new SongResponse(1L, "Heart of Gold", 1L, "Neil Young", "G", 2, 120, "Beginner", "")));

        mvc.perform(get("/api/artists/1/songs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Heart of Gold"));
    }

    @Test
    void create_valid_returns201() throws Exception {
        given(artistService.create(any(ArtistRequest.class))).willReturn(NEIL);

        mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Neil Young\",\"bio\":\"Canadian\"}"))
                .andExpect(status().isCreated());
    }

    @Test
    void create_blankName_returns400() throws Exception {
        mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.name").exists());
    }

    @Test
    void create_duplicateName_returns409() throws Exception {
        given(artistService.create(any(ArtistRequest.class)))
                .willThrow(new DataIntegrityViolationException("duplicate key"));

        mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Neil Young\"}"))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.title").value("Conflict"));
    }

    @Test
    void update_returns200() throws Exception {
        given(artistService.update(eq(1L), any(ArtistRequest.class))).willReturn(NEIL);

        mvc.perform(put("/api/artists/1").contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Neil Young\"}"))
                .andExpect(status().isOk());
    }

    @Test
    void delete_withSongs_returns409() throws Exception {
        willThrow(new DataIntegrityViolationException("has songs")).given(artistService).delete(1L);

        mvc.perform(delete("/api/artists/1")).andExpect(status().isConflict());
    }

    @Test
    void delete_returns204() throws Exception {
        mvc.perform(delete("/api/artists/2")).andExpect(status().isNoContent());
    }

    @Test
    @WithAnonymousUser
    void writes_whenSignedOut_return401() throws Exception {
        mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Joni Mitchell\"}"))
                .andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/artists/2")).andExpect(status().isUnauthorized());
    }
}
