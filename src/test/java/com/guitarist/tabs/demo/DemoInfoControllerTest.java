package com.guitarist.tabs.demo;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.guitarist.tabs.config.JwtConfig;
import com.guitarist.tabs.config.SecurityConfig;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(DemoInfoController.class)
@Import({SecurityConfig.class, JwtConfig.class})
class DemoInfoControllerTest {

    @Autowired
    MockMvc mvc;

    @Test
    void outsideTheDemoProfile_itIsNotADemo() throws Exception {
        mvc.perform(get("/api/demo-info")).andExpect(status().isOk()).andExpect(jsonPath("$.demo").value(false));
    }
}
