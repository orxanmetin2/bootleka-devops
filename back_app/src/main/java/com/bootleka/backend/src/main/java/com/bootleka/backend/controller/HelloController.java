package com.bootleka.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class HelloController {

    @GetMapping("/hello")
    public Response getHello() {
        return new Response("Hello from Bootleka Backend! 🚀", "SUCCESS");
    }

    @GetMapping("/health")
    public Response getHealth() {
        return new Response("Backend is healthy!", "OK");
    }

    static class Response {
        public String message;
        public String status;

        public Response(String message, String status) {
            this.message = message;
            this.status = status;
        }
    }
}
