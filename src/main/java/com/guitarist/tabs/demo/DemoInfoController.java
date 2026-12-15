package com.guitarist.tabs.demo;

import java.time.Instant;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

/** Tells the web app whether this is the public demo, and when its songs are reset. */
@RestController
public class DemoInfoController {

    public record DemoInfo(boolean demo, Instant nextResetAt) {
    }

    /** Present only with the demo profile. */
    private final ObjectProvider<DemoReset> demoReset;

    public DemoInfoController(ObjectProvider<DemoReset> demoReset) {
        this.demoReset = demoReset;
    }

    @GetMapping("/api/demo-info")
    public DemoInfo info() {
        DemoReset reset = demoReset.getIfAvailable();
        return reset == null ? new DemoInfo(false, null) : new DemoInfo(true, reset.nextResetAt());
    }
}
