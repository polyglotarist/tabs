package com.guitarist.tabs.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * The React app handles these routes in the browser. When someone opens or refreshes one
 * directly, serve index.html and let React Router render the page.
 */
@Controller
public class SpaController {

    @GetMapping({"/songs", "/songs/new", "/songs/{id}", "/songs/{id}/edit", "/artists", "/artists/{id}", "/signin", "/register"})
    public String forward() {
        return "forward:/index.html";
    }
}
