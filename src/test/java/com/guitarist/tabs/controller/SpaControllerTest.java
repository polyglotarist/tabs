package com.guitarist.tabs.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.context.annotation.Import;
import com.guitarist.tabs.config.JwtConfig;
import com.guitarist.tabs.config.SecurityConfig;

@WebMvcTest(SpaController.class)
@Import({SecurityConfig.class, JwtConfig.class})
class SpaControllerTest {

    @Autowired
    MockMvc mvc;

    @ParameterizedTest
    @ValueSource(strings = {"/songs/4", "/songs/new", "/songs/4/edit", "/artists", "/artists/2", "/signin", "/register"})
    void reactRoutes_forwardToIndexHtml(String path) throws Exception {
        mvc.perform(get(path)).andExpect(status().isOk()).andExpect(forwardedUrl("/index.html"));
    }
}
