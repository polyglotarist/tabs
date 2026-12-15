package com.guitarist.tabs.integration;

import static org.hamcrest.Matchers.greaterThanOrEqualTo;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.BeforeEach;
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

    /** "Bearer ..." for a user registered fresh for each test (rolled back with the test). */
    String auth;

    @BeforeEach
    void signIn() throws Exception {
        String body = mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON)
                        .content("""
                            {"email":"player-%d@example.com","password":"strum-along-42","displayName":"Test Player"}
                            """.formatted(System.nanoTime())))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        auth = "Bearer " + body.replaceAll(".*\"token\":\"([^\"]+)\".*", "$1");
    }

    @Test
    void apiDocs_load() throws Exception {
        mvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.paths['/api/songs']").exists());
    }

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
        String artist = mvc.perform(post("/api/artists").header("Authorization", auth).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Joni Mitchell\",\"bio\":\"Canadian songwriter\"}"))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        String artistId = artist.replaceAll(".*\"id\":(\\d+).*", "$1");

        mvc.perform(post("/api/songs").header("Authorization", auth).contentType(MediaType.APPLICATION_JSON).content("""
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
        mvc.perform(post("/api/artists").header("Authorization", auth).contentType(MediaType.APPLICATION_JSON)
                        .content("{\"name\":\"Neil Young\"}"))
                .andExpect(status().isConflict());
    }

    @Test
    void deleteArtistWithSongs_returns409() throws Exception {
        String body = mvc.perform(get("/api/artists").param("search", "Neil Young"))
                .andReturn().getResponse().getContentAsString();
        String id = body.replaceAll("^\\[\\{\"id\":(\\d+).*", "$1");

        mvc.perform(delete("/api/artists/" + id).header("Authorization", auth)).andExpect(status().isConflict());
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

    @Test
    void signedOut_canRead_butNotWrite() throws Exception {
        mvc.perform(get("/api/songs")).andExpect(status().isOk());
        mvc.perform(post("/api/artists").contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Joni Mitchell\"}"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.detail").value("Sign in to add or change songs and artists"));
        mvc.perform(delete("/api/songs/" + idOf("Heart of Gold"))).andExpect(status().isUnauthorized());
    }

    @Test
    void aForgedOrBrokenToken_isRejected() throws Exception {
        mvc.perform(post("/api/artists").header("Authorization", "Bearer not.a.token")
                        .contentType(MediaType.APPLICATION_JSON).content("{\"name\":\"Joni Mitchell\"}"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void register_thenSignIn_withAnyCaseEmail_andAskWhoIAm() throws Exception {
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content("""
                        {"email":"Joni@Example.com","password":"blue-valentine","displayName":"Joni"}"""))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.user.email").value("joni@example.com"))
                .andExpect(jsonPath("$.expiresInSeconds").value(43200));

        String body = mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content("""
                        {"email":"JONI@example.com","password":"blue-valentine"}"""))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        String token = body.replaceAll(".*\"token\":\"([^\"]+)\".*", "$1");

        mvc.perform(get("/api/auth/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.displayName").value("Joni"));
    }

    @Test
    void register_sameEmailTwice_returns409() throws Exception {
        String body = """
                {"email":"twice@example.com","password":"long-enough","displayName":"Twice"}""";
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isCreated());
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content(body))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.detail").value("An account with this email already exists"));
    }

    @Test
    void register_shortPassword_returns400WithFieldError() throws Exception {
        mvc.perform(post("/api/auth/register").contentType(MediaType.APPLICATION_JSON).content("""
                        {"email":"short@example.com","password":"short","displayName":"Short"}"""))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.password").value("must be 8 to 72 characters"));
    }

    @Test
    void login_wrongPasswordOrUnknownEmail_sameAnswer() throws Exception {
        for (String body : new String[] {
                "{\"email\":\"nobody@example.com\",\"password\":\"whatever-123\"}",
                "{\"email\":\"twice@example.com\",\"password\":\"wrong-password\"}"}) {
            mvc.perform(post("/api/auth/login").contentType(MediaType.APPLICATION_JSON).content(body))
                    .andExpect(status().isUnauthorized())
                    .andExpect(jsonPath("$.detail").value("Wrong email or password"));
        }
    }

    @Test
    void me_withoutToken_returns401() throws Exception {
        mvc.perform(get("/api/auth/me")).andExpect(status().isUnauthorized());
    }

    private String idOf(String title) throws Exception {
        String body = mvc.perform(get("/api/songs").param("title", title))
                .andReturn().getResponse().getContentAsString();
        return body.replaceAll("^\\[\\{\"id\":(\\d+).*", "$1");
    }
}
