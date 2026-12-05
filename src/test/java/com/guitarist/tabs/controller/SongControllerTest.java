package com.guitarist.tabs.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyBoolean;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.BDDMockito.given;
import static org.mockito.BDDMockito.willThrow;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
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
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.guitarist.tabs.dto.SongRequest;
import com.guitarist.tabs.dto.SongResponse;
import com.guitarist.tabs.dto.TransposeResponse;
import com.guitarist.tabs.exception.NotFoundException;
import com.guitarist.tabs.service.SongService;
import org.springframework.context.annotation.Import;
import com.guitarist.tabs.config.JwtConfig;
import com.guitarist.tabs.config.SecurityConfig;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.test.context.support.WithAnonymousUser;

@WebMvcTest(SongController.class)
@Import({SecurityConfig.class, JwtConfig.class})
@WithMockUser
class SongControllerTest {

    private static final SongResponse HEART_OF_GOLD =
            new SongResponse(1L, "Heart of Gold", 1L, "Neil Young", "G", 2, 120, "Beginner", "[G]I want to live");

    private static final String VALID_BODY = """
            {"artistId":1,"title":"Heart of Gold","originalKey":"G","capo":2,"tempo":120,
             "difficulty":"Beginner","body":"[G]I want to live"}""";

    @Autowired
    MockMvc mvc;

    @MockitoBean
    SongService songService;

    @Test
    void list_returnsAllSongsWithArtistName() throws Exception {
        given(songService.findAll()).willReturn(List.of(HEART_OF_GOLD));

        mvc.perform(get("/api/songs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)))
                .andExpect(jsonPath("$[0].artistName").value("Neil Young"))
                .andExpect(jsonPath("$[0].hibernateLazyInitializer").doesNotExist());
    }

    @Test
    void list_withTitle_searchesByTitle() throws Exception {
        given(songService.searchByTitle("heart")).willReturn(List.of(HEART_OF_GOLD));

        mvc.perform(get("/api/songs").param("title", "heart"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].title").value("Heart of Gold"));
    }

    @Test
    void list_withArtist_searchesByArtist() throws Exception {
        given(songService.searchByArtist("neil")).willReturn(List.of(HEART_OF_GOLD));

        mvc.perform(get("/api/songs").param("artist", "neil"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void getById_found_returns200() throws Exception {
        given(songService.findById(1L)).willReturn(HEART_OF_GOLD);

        mvc.perform(get("/api/songs/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.originalKey").value("G"));
    }

    @Test
    void getById_missing_returns404ProblemWithoutStackTrace() throws Exception {
        given(songService.findById(999L)).willThrow(new NotFoundException("Song", 999L));

        mvc.perform(get("/api/songs/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.title").value("Not found"))
                .andExpect(jsonPath("$.detail").value("Song not found: 999"))
                .andExpect(jsonPath("$.trace").doesNotExist());
    }

    @Test
    void getById_nonNumericId_returns400() throws Exception {
        mvc.perform(get("/api/songs/abc")).andExpect(status().isBadRequest());
    }

    @Test
    void create_valid_returns201() throws Exception {
        given(songService.create(any(SongRequest.class))).willReturn(HEART_OF_GOLD);

        mvc.perform(post("/api/songs").contentType(MediaType.APPLICATION_JSON).content(VALID_BODY))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1));
    }

    @Test
    void create_invalid_returns400WithFieldErrors() throws Exception {
        String body = """
                {"title":"","originalKey":"H","capo":20,"difficulty":"Expert"}""";

        mvc.perform(post("/api/songs").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.artistId").exists())
                .andExpect(jsonPath("$.errors.title").exists())
                .andExpect(jsonPath("$.errors.originalKey").value("must be a key like G, F#, Bb or Am"))
                .andExpect(jsonPath("$.errors.capo").exists())
                .andExpect(jsonPath("$.errors.difficulty").exists());
        verify(songService, never()).create(any());
    }

    @Test
    void update_valid_returns200() throws Exception {
        given(songService.update(eq(1L), any(SongRequest.class))).willReturn(HEART_OF_GOLD);

        mvc.perform(put("/api/songs/1").contentType(MediaType.APPLICATION_JSON).content(VALID_BODY))
                .andExpect(status().isOk());
    }

    @Test
    void delete_returns204() throws Exception {
        mvc.perform(delete("/api/songs/1")).andExpect(status().isNoContent());
        verify(songService).delete(1L);
    }

    @Test
    void delete_missing_returns404() throws Exception {
        willThrow(new NotFoundException("Song", 5L)).given(songService).delete(5L);

        mvc.perform(delete("/api/songs/5")).andExpect(status().isNotFound());
    }

    @Test
    void transpose_returnsNewKeyAndBody() throws Exception {
        given(songService.transpose(1L, 2, false)).willReturn(
                new TransposeResponse(1L, "Heart of Gold", "G", "A", 2, false, "[A]I want to live"));

        mvc.perform(get("/api/songs/1/transpose").param("semitones", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.newKey").value("A"))
                .andExpect(jsonPath("$.transposedBody").value("[A]I want to live"));
    }

    @Test
    void transpose_outOfRange_returns400() throws Exception {
        mvc.perform(get("/api/songs/1/transpose").param("semitones", "40"))
                .andExpect(status().isBadRequest());
        verify(songService, never()).transpose(anyLong(), anyInt(), anyBoolean());
    }

    @Test
    void transpose_missingSemitones_returns400() throws Exception {
        mvc.perform(get("/api/songs/1/transpose")).andExpect(status().isBadRequest());
    }

    @Test
    @WithAnonymousUser
    void writes_whenSignedOut_return401Problem_andNeverReachTheService() throws Exception {
        mvc.perform(post("/api/songs").contentType(MediaType.APPLICATION_JSON).content(VALID_BODY))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.title").value("Sign-in required"));
        mvc.perform(put("/api/songs/1").contentType(MediaType.APPLICATION_JSON).content(VALID_BODY))
                .andExpect(status().isUnauthorized());
        mvc.perform(delete("/api/songs/1")).andExpect(status().isUnauthorized());

        verify(songService, never()).create(any());
        verify(songService, never()).update(anyLong(), any());
        verify(songService, never()).delete(anyLong());
    }

    @Test
    @WithAnonymousUser
    void reads_whenSignedOut_stillWork() throws Exception {
        given(songService.findAll()).willReturn(List.of(HEART_OF_GOLD));

        mvc.perform(get("/api/songs")).andExpect(status().isOk());
    }
}
