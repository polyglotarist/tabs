package com.guitarist.tabs.demo;

import com.guitarist.tabs.dto.RegisterRequest;
import com.guitarist.tabs.repository.AppUserRepository;
import com.guitarist.tabs.service.AuthService;
import java.sql.Timestamp;
import java.time.Duration;
import java.time.Instant;
import org.flywaydb.core.Flyway;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

/**
 * Public demo only: puts the songbook back to the sample songs once the data is older than app.demo.reset-after,
 * and keeps the shared demo account available. Free hosts sleep when idle, so a fixed nightly time could be
 * missed; instead the age is checked at start-up and every hour. The data's age is when the first migration was
 * applied, read from Flyway's own history table.
 */
@Component
@Profile("demo")
@EnableScheduling
public class DemoReset implements CommandLineRunner {

    /** The one-tap account on the sign-in page; public on purpose. */
    public static final String EMAIL = "demo@tabs.test";
    public static final String PASSWORD = "strum-along";

    private static final Logger log = LoggerFactory.getLogger(DemoReset.class);

    private final Flyway flyway;
    private final JdbcTemplate jdbc;
    private final AppUserRepository users;
    private final AuthService authService;
    private final Duration resetAfter;

    public DemoReset(Flyway flyway, JdbcTemplate jdbc, AppUserRepository users, AuthService authService,
                     @Value("${app.demo.reset-after:PT24H}") Duration resetAfter) {
        this.flyway = flyway;
        this.jdbc = jdbc;
        this.users = users;
        this.authService = authService;
        this.resetAfter = resetAfter;
    }

    @Override
    public void run(String... args) {
        resetIfDue();
    }

    @Scheduled(cron = "0 0 * * * *")
    public synchronized void resetIfDue() {
        if (!Instant.now().isBefore(nextResetAt())) {
            log.info("Resetting the demo songbook");
            flyway.clean();
            flyway.migrate();
        }
        if (!users.existsByEmail(EMAIL)) {
            authService.register(new RegisterRequest(EMAIL, PASSWORD, "Demo Player"));
        }
    }

    public Instant nextResetAt() {
        Timestamp first = jdbc.queryForObject(
                "SELECT MIN(installed_on) FROM flyway_schema_history WHERE success", Timestamp.class);
        return (first == null ? Instant.now() : first.toInstant()).plus(resetAfter);
    }
}
