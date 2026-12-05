package com.guitarist.tabs.controller;

import static org.hamcrest.Matchers.hasSize;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import com.guitarist.tabs.dto.ChordShapeResponse;
import com.guitarist.tabs.service.ChordShapeService;
import org.springframework.context.annotation.Import;
import com.guitarist.tabs.config.JwtConfig;
import com.guitarist.tabs.config.SecurityConfig;

@WebMvcTest(ChordShapeController.class)
@Import({SecurityConfig.class, JwtConfig.class})
class ChordShapeControllerTest {

    private static final ChordShapeResponse C = new ChordShapeResponse(1L, "C", "guitar", "x32010", "032010");

    @Autowired
    MockMvc mvc;

    @MockitoBean
    ChordShapeService chordShapeService;

    @Test
    void noNames_returnsAll() throws Exception {
        given(chordShapeService.findAll()).willReturn(List.of(C));

        mvc.perform(get("/api/chords")).andExpect(status().isOk()).andExpect(jsonPath("$", hasSize(1)));
    }

    @Test
    void names_returnsOnlyThose() throws Exception {
        given(chordShapeService.findByNames(List.of("C", "G"))).willReturn(List.of(C));

        mvc.perform(get("/api/chords").param("names", "C,G"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].frets").value("x32010"));
    }
}
